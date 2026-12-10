# OpenArms

Volunteer-first website (KV6014, Route A). React 18 + Vite, Tailwind CSS, React Router,
Firebase (Authentication + Firestore), Vitest + React Testing Library.

## Run it

```
npm install
npm run dev        # opens the site at http://localhost:5173
npm test           # runs all tests once
npm run lint       # checks code style
npm run build      # makes the production build
```

## Connect Firebase

1. Copy `.env.example` to `.env`.
2. Paste the values from the Firebase console (Project settings > Your apps > Web app).
3. Never commit `.env`. It is ignored by Git.

## Team workflow

- Never work on `main`. Make a branch for each chunk, for example `feature/EX-03-booking`.
- Open a pull request. A teammate reviews it, and GitHub Actions must pass (lint, tests, build).
- Write the test first for any chunk that holds a rule (see the Log Task 4 plan).

## Where things are

| Folder | What it holds |
|---|---|
| `src/lib/matchScore.js` | Matching function (EX-02.1, 19 tests in `matchScore.test.js`) |
| `src/lib/firebase.js` | Firebase connection |
| `src/pages/` | One file per screen. Placeholders are replaced as chunks are built |
| `src/components/` | Shared parts such as the menu layout |
