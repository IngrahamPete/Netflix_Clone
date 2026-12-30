# React movie browser

A frontend exercise in routing, sign-in state and asynchronous loading. The home page groups movie metadata into horizontal rows. Selecting a card opens a trailer page for that movie. This is an educational interface, not a streaming service. It does not host films or reproduce a subscription backend.

## Where to look

| Area | Source | What to follow |
| --- | --- | --- |
| Sign-in and routing | [App](src/App.jsx), [Firebase setup](src/firebase.js) | How sign-in state affects navigation and where signup writes profile data |
| Catalogue | [Home](src/pages/Home/Home.jsx), [Title cards](src/components/TitleCard/TitleCard.jsx) | How a category selects a list of titles and a movie ID forms a route |
| Trailer metadata | [Player](src/pages/Player/Player.jsx) | How the selected ID becomes a request for video metadata |
| Local API | [Vite configuration](vite.config.js), [movie middleware](movie-api.mjs) | How the dev server handles a limited set of requests without passing its read token to the browser |

## Local development

Use Node.js 22, npm and your own test Firebase project. Enable email/password sign-in and configure Firestore rules for the `users` collection before testing sign-up. Use test accounts only.

1. Run `npm ci` in the repository root.
2. Copy [.env.example](.env.example) to `.env.local`. Paste the JSON for your Firebase web app into `VITE_FIREBASE_CONFIG` on one line. The Firebase web settings are visible to the client. Never use a service-account key here.
3. Set `TMDB_READ_TOKEN` to your own TMDB API read token, without the Bearer prefix. Keep this variable server-side and restart Vite after a change.
4. Run `npm run dev` and open the local URL printed by Vite.

## Checks

- `node --test movie-api.test.mjs` runs the route and error tests with a fake upstream. It needs no account, API token or external requests.
- `npm run build` builds the browser bundle. `npm run preview` serves it locally with the same metadata middleware.
- For a manual check, use a test account, browse a category, select a title that has a trailer and return to the catalogue. If the cards are empty, check the local API response before debugging the layout.

The development middleware runs in Vite, not on a static file host. A hosted build needs a separate server for the same routes. The player looks for a YouTube trailer and shows a fallback if the result set has none.

## Credits

This is an unofficial student exercise. The catalogue uses TMDB metadata and artwork. This product uses the TMDB API but is not endorsed or certified by TMDB. The project is not affiliated with Netflix.
