# LearnJapanese project notes

## What this project is

A mobile-friendly Japanese study app built with React, TypeScript, and Vite. Study data and progress are stored in browser `localStorage`; there is no backend.

## Where to start

- `src/App.tsx` sets up the app navigation and routes.
- `src/pages/` contains the Home, Study, Review, and Settings screens.
- `src/components/` contains reusable study UI such as flashcards and the session timer.
- `src/data/` contains the Hiragana, Katakana, vocabulary, and travel phrase decks.
- `src/hooks/` contains session and spaced-repetition behavior; `src/stores/progress.ts` stores progress locally.
- `public/images/` contains the app illustrations. The README preview is `docs/screenshots/learnjapanese-home.png`.
- `README.md` documents the app, local development, and Docker deployment to the QNAP NAS.

## Local development

```bash
npm install       # first run, if dependencies are not installed
npm run dev       # start Vite at http://localhost:5173
```

Stop the development server with `Ctrl+C` in the terminal where it is running. To make a production build, run `npm run build`.

## Current UI direction

The selected direction is the bright, playful daily-study design: cobalt and lime accents, Japanese learning motifs, and an origami fox illustration. The main navigation has Home, Study, Review, and Settings. Preserve existing study flows and local progress behavior when changing the UI.

## Git workflow

The default branch is `main`. For this project, make changes on a `codex/` branch, push that branch, and open a pull request targeting `main`. Do not push project changes directly to `main`.
