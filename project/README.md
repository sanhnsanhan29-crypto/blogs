# BlackTerry Frontend (Simple)

This is a simple React + Vite frontend that integrates with the provided BlackTerry backend APIs.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start dev server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:5173

## Notes

- OTP flow removed per request — login uses phone only.
- Login stores token and user in localStorage (keys: bt_token, bt_user).
- Some removal endpoints were not provided by backend; those actions are optimistic/local only — implement backend endpoints to make them persistent.
