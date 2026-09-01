# SDEV 355 — Final Programming Exercise Starter

A small Vite + React project for the final programming exercise. You will add client-side
routing, share the signed-in user with context, protect the ticket detail route, and build a
login form with validation.

## Running it

```
npm install
npm run dev
```

Then open the URL Vite prints (normally <http://localhost:5173>). Confirm the page loads
before you change anything.

## What is already here

- `src/data/tickets.js` — the support tickets, exported as `tickets`. Do not edit.
- `src/api/auth.js` — the fake `signIn` function. Do not edit.
- `src/pages/` — page components with their headings already written.
- `src/context/` — an empty folder for your auth context.
- `src/components/` — an empty folder for the other components you write.
- `src/index.css` — all the styling you need. You will not write any CSS. Do not edit.
- `src/main.jsx` — renders `<App />`. You should not need to change it.

React Router and React Hook Form are already installed — import them from `react-router-dom`
and `react-hook-form`. Do not add any other libraries.

**The exercise document handed out with this assessment is the source of truth.** If anything
here disagrees with it, the exercise document wins.

