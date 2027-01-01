# SkyFitness

> The `release` branch serves a public, static homepage on Netlify. It shows the five fitness directions without connecting to Firebase, authentication, or account features. The complete React application and development instructions are maintained on `main`. For the public landing page alone, `npm ci` and `npm run build` are sufficient.

SkyFitness is a Russian-language fitness web application for browsing course descriptions, signing in, saving courses to a personal profile and tracking workout progress. It uses React, TypeScript, Redux Toolkit, Vite, Tailwind CSS and Firebase.

## Quick start

Prerequisites: Node.js 24 LTS and npm. The app builds without a Firebase account, but its course catalog, authentication and personal progress require a configured Firebase project.

```sh
git clone https://github.com/p1ck234/SkyFitness.git
cd SkyFitness
npm ci
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`. Open the URL shown by Vite (normally http://localhost:5173).

Without Firebase configuration the app displays a setup screen rather than connecting to an existing project. Fill the variables in `.env.local` and restart Vite when ready.

## Firebase setup

1. In a Firebase project you control, register a Web app. For local development, create a separate project, not the original shared project.
2. Copy the web app configuration into the corresponding `VITE_FIREBASE_*` variables in `.env.local`:

   | Environment variable | Firebase property |
   | --- | --- |
   | `VITE_FIREBASE_API_KEY` | `apiKey` |
   | `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
   | `VITE_FIREBASE_PROJECT_ID` | `projectId` |
   | `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
   | `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
   | `VITE_FIREBASE_APP_ID` | `appId` |

3. Enable Email/Password authentication, create a Cloud Firestore database and configure Cloud Storage for course images. Add your development and deployment origins to Firebase Authentication's authorized domains as needed.
4. Populate the `courses` collection with test course documents. See `docs/firebase.md` for the expected shape and review the development and security caveats before using live data.
5. Restart the Vite server.

Vite embeds these web configuration values into the client bundle. They are **not a substitute for Firebase Security Rules**, and must never contain a service-account JSON key, admin credential or other secret. Do not copy production user records or private Firebase data into the repository.

## Checks

```sh
npm run typecheck  # TypeScript
npm test           # node:test unit tests, no Firebase access
npm run build      # Production assets in dist/
npm run check      # All three checks used by CI
npm run lint       # ESLint on JavaScript and TypeScript source
```

The GitHub Actions workflow runs the type checker, unit tests and production build on pull requests and pushes to `main`. ESLint now checks TypeScript source too; the existing lint backlog is intentionally not suppressed, and lint is not yet a CI gate.

For a local production-build smoke test:

```sh
npm run build
npm run preview
```

Deploy `dist/` to a static SPA host with history fallback to `index.html`. Rebuild after setting Firebase Vite variables; setting them only at static server runtime will not change the bundle.

## Project layout

- `src/components/` — UI, courses, authentication and workouts
- `src/context/` and `src/store/` — application state
- `src/services/` — Firebase operations
- `src/utils/` — shared helpers
- `tests/` — local, network-independent unit tests
- `.github/workflows/` — CI configuration

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow. The project is distributed under the [ISC License](LICENSE). Third-party dependencies and separately licensed assets retain their respective licenses. User data and externally hosted fitness content are not covered by this license.
