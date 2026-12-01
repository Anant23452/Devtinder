import test from "node:test";
import assert from "node:assert/strict";
import { createApiClient, getApiErrorMessage } from "../src/utils/api.js";
import { createAppStore } from "../src/utils/appStore.js";

test("signout discards every account-specific cache", () => {
  const store = createAppStore();
  store.dispatch({ type: "user/addUser", payload: { _id: "first-user" } });
  store.dispatch({ type: "feed/addFeed", payload: [{ _id: "feed-user" }] });
  store.dispatch({ type: "connection/addConnection", payload: [{ _id: "connection" }] });
  store.dispatch({ type: "request/addRequest", payload: [{ _id: "request" }] });
  store.dispatch({ type: "user/removeUser" });
  assert.deepEqual(store.getState(), { user: null, feed: null, connection: null, request: null });
  store.dispatch({ type: "user/addUser", payload: { _id: "second-user" } });
  assert.equal(store.getState().connection, null);
});

test("protected API failures trigger session expiration, while a failed login stays on its form", async () => {
  let expired = 0;
  const client = createApiClient(() => { expired += 1; });
  assert.equal(client.defaults.withCredentials, true);
  const fail = (status) => (config) => Promise.reject({ response: { status }, config });
  await assert.rejects(client.get("/api/profile/view", { adapter: fail(401) }));
  assert.equal(expired, 1);
  await assert.rejects(client.post("/api/login", {}, { adapter: fail(401) }));
  assert.equal(expired, 1);
  await assert.rejects(client.get("/api/feed", { adapter: fail(500) }));
  assert.equal(expired, 1);
});

test("API errors render text and never fall back to Axios request configuration", () => {
  assert.equal(getApiErrorMessage({ response: { data: "Invalid credentials" } }), "Invalid credentials");
  assert.equal(getApiErrorMessage({ response: { data: { message: "Origin is not allowed." } } }), "Origin is not allowed.");
  assert.equal(getApiErrorMessage({ response: { data: { msg: "Payment unavailable" } } }), "Payment unavailable");
  const error = {
    response: { data: { message: { nested: "not text" } } },
    config: { data: JSON.stringify({ password: "submitted-password" }) },
  };
  assert.equal(getApiErrorMessage(error, "Please try again."), "Please try again.");
  assert.equal(typeof getApiErrorMessage({ response: { data: null } }), "string");
});
