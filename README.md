# OpenArms

A volunteer-first website (KV6014 Computing Group Project, Challenge 2, Route A).
Volunteers set their skills and free times, see short shifts ranked by match, book them,
and track their hours and badges.

**Live site:** https://openarms-bdfee.web.app

## Features
- Sign up, log in, password reset
- Profile: skills and weekly availability (day × morning/afternoon/evening)
- Discover: opportunities ranked by match % (60% skills, 40% availability), with a reason
- Booking: capacity checked in a Firestore transaction; double booking and clashes blocked
- My schedule: booked shifts in order, with cancel
- My impact: hours and badges from completed shifts only (badge rules in `src/config/badges.js`)
- Admin: sample data and marking shifts completed
- Firestore Security Rules: users see and change only their own data
- Organisation tools (EX-05, EX-06): designed in Figma, planned for the next sprints

## Tech
React 18 + Vite, React Router, Tailwind CSS, React Hook Form + Zod,
Firebase Authentication, Cloud Firestore, Firebase Hosting,
Vitest + React Testing Library, ESLint, Prettier, GitHub Actions.

## Run it
```
npm install
npm run dev      # http://localhost:5173
npm test         # 83 automated tests
npm run lint
npm run build
```
Copy `.env.example` to `.env` and add the Firebase web app values. `.env` is never committed.

## Team workflow
One branch per chunk, pull request, GitHub Actions must pass (lint, tests, build), then merge.