# PopX - React JS Assignment

A pixel-matched React implementation of the PopX mobile app design (Welcome, Sign in, Create Account,
Account Settings), built with React 18, React Router, and Vite.

## Screens

| Route      | Screen                                    |
| ---------- | ------------------------------------------ |
| `/`        | Welcome screen                              |
| `/login`   | Sign in to your PopX account                |
| `/signup`  | Create your PopX account                    |
| `/account` | Account Settings (shown after login/signup) |

The mobile app frame is centered on the page, and navigation between all four screens works end to
end: **Welcome → Create Account / Login → Account Settings**.

## Tech stack

- React 18 + Vite
- React Router v6 (client-side routing)
- Plain CSS (no UI framework) - see `src/index.css` for the full design token set

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional, to sanity-check the production build locally
```

The static output is written to `dist/`.


## Notes

- Form validation: the Login button and Create Account button are disabled until all required
  fields are filled in, matching the design's grey/purple button states.
- The profile photo on the Account Settings screen uses a generated placeholder avatar
  (ui-avatars.com) since no source image asset was provided - swap `src/pages/Account.jsx`'s
  `img src` for a real asset if you have one.
