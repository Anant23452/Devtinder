import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice.js";
import feedReducer from "./feedSlice.js";
import connectionReducer from "./connectionSlice.js";
import requestReducer from "./requestSlice.js";

// The appStore is the central Redux store (global warehouse) for the entire app.
const appReducer = combineReducers({
    user: userReducer,             // store.user -> Logged-in user's profile
    feed: feedReducer,             // store.feed -> Array of other developers to swipe on
    connection: connectionReducer, // store.connection -> Array of mutual connections (friends)
    request: requestReducer,           // store.request -> Array of incoming connection requests
});

const reducer = (state, action) => appReducer(
  action.type === "user/removeUser" ? undefined : state,
  action
);

// Logout and expired sessions discard all account-specific cached data.
export const createAppStore = () => configureStore({ reducer });
const appStore = createAppStore();

export default appStore;
