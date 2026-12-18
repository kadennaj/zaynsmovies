# Zayn’s Movies

A responsive movie and TV catalogue with a Vidy player, fuzzy search, genre filters, My List and Continue Watching. This static project needs no package install, build command, account or API key.

## Vercel

Import `kadennaj/zaynsmovies` from GitHub. Select **Other**, use the repository root, leave build and output overrides off, and deploy. The included `vercel.json` supplies security headers. No environment variables are required.

## Local checks

Run `python3 -m http.server 8000` here and open http://localhost:8000. Run `node --test catalog.test.js` with a current Node release to check search, identifiers, player URLs and event validation.

## How it works

- Cinemeta provides movie and series listings, search, TMDB identifiers and episode metadata. A curated collection remains usable when the catalogue is offline. Search ranks spelling variants among local and previously loaded titles and also requests remote matches.
- Art is loaded from Cinemeta, MetaHub, TMDB and a [Dune publicity still](https://uk.movies.yahoo.com/dune-2s-ending-more-tragic-163200160.html). This product uses TMDB imagery but is not endorsed or certified by TMDB.
- Vidy refused playback in a pop-up-blocking iframe sandbox during testing. The player stays unloaded until the viewer explicitly chooses **Load Vidy** after a warning. Its standard third-party embed can display ads, open pop-ups or redirect. Closing the player clears that choice. A catalogue match does not guarantee the correct ID, a stream, HD, captions or particular languages. Choose available quality and subtitle tracks inside the player.
- Season and episode selection lives in the parent page so that each saved position has a known episode. The app accepts JSON playback events only from the current frame at the two configured Vidy origins. Continue Watching holds up to 60 entries in local storage. History and My List are per browser and site origin. Clearing site data erases both.
- External providers receive requests directly from the browser. Search terms are sent to Cinemeta. There are no first-party ad scripts, tracking pixels or analytics.

Use only content and artwork you have permission to display. Check provider availability and applicable terms before publishing.
