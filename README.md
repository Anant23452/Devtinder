# DevTinder

A React interface for a developer networking app. Create an account, edit your profile, browse developers, and review connection requests.

[Backend repository](https://github.com/Anant23452/Devtinder-backend) · [Authentication design](https://github.com/Anant23452/Devtinder-backend/blob/main/docs/authentication.md) · [Session tests](test/session.test.js)

## What is implemented

- Signup and login forms with loading and error feedback.
- Profile viewing and editing.
- Developer feed with interested/ignored actions.
- Incoming request review and accepted connection lists.
- Cookie-based session restoration.
- Shared handling of expired sessions and removal of account-specific Redux caches on logout.
- A premium page that clearly presents planned features as a preview.

This frontend does not currently include a chat screen or a completed payment checkout. The backend has authenticated chat endpoints and a Razorpay order-creation endpoint; those capabilities do not imply that paid memberships are complete.

## Stack

React · Vite · React Router · Redux Toolkit · Axios · Tailwind CSS · daisyUI

## Run locally

Use Node.js 22.12 or later. Start the [backend](https://github.com/Anant23452/Devtinder-backend#run-locally) first, then:

```bash
git clone https://github.com/Anant23452/Devtinder.git
cd Devtinder
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`. Use the same hostname for frontend and backend, and include that frontend origin in the backend's `CLIENT_ORIGINS`.

### API configuration

[src/utils/constant.js](src/utils/constant.js) selects `http://localhost:7777` (or the equivalent `127.0.0.1` URL) during local development. Outside local development it uses relative `/api` requests.

A production deployment therefore needs an HTTPS reverse proxy that forwards `/api/*` to the backend while removing the prefix, and serves the frontend's routes correctly. A static frontend deployment without that proxy will not provide a working API.

This frontend requires no private API keys. Never place a database URI, JWT signing secret, or Razorpay secret in a browser bundle or a `VITE_*` variable.

## Session behavior

1. Signup/login sends credentials to the backend using the shared Axios client.
2. The backend sets an HttpOnly cookie. The frontend never reads the token or stores it in localStorage.
3. The response contains public profile fields that are kept in Redux.
4. Reloading fetches `/profile/view` to restore the session.
5. A `401` from a protected endpoint clears the user, feed, requests, and connections, then returns to login. A failed login remains on the form so its error can be shown.
6. Logout calls the backend and resets the same account-specific state.

The companion backend documents the cookie attributes, expiry policy, and remaining limitations in its [authentication guide](https://github.com/Anant23452/Devtinder-backend/blob/main/docs/authentication.md).

## Project map

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Routes and Redux provider |
| `src/components/login.jsx` | Login and signup |
| `src/pages/Body.jsx` | Shared layout and session restoration |
| `src/pages/feed.jsx` | Developer feed |
| `src/pages/Request.jsx`, `Connection.jsx` | Request review and accepted connections |
| `src/utils/api.js` | Credentialed requests and session failure handling |
| `src/utils/appStore.js` | Redux setup and complete signout reset |
| `src/components/Premium.jsx` | Premium preview; no purchase or membership activation |

## Check a change

```bash
npm run lint
npm test
npm run build
```

The regression tests cover signout cache clearing and the distinction between expired protected sessions and rejected login credentials. CI runs linting, tests, and a production build.

## Next steps

- Add a chat screen using the backend's authenticated Socket.io contract.
- Complete server-verified payments before replacing the premium preview with checkout.
- Add browser-level coverage for signup, request review, and session expiry.
- Capture screenshots and record a demo after verifying the deployment end to end.

## Learning context

This is a Namaste Node.js / DevTinder learning project with AI-assisted development and documentation. The goal is to make the implementation understandable and testable, with implemented and planned features described accurately.
