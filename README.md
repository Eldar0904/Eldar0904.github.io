# Chronicle landing page

The public landing page for Chronicle, served at **https://eldar0904.github.io/**. The playable app is a separate project at https://eldar0904.github.io/chronicle-history/.

It is a static site: React and Vite, built to plain files and published by GitHub Pages. There is no server or database.

## Run locally

```
npm install
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`. `npm run preview` serves that build.

## Publishing

Pushing to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repository's **Settings → Pages**, the source must be set to **GitHub Actions**.

## Playtest list signups

Signups go to [Buttondown](https://buttondown.com). Set your Buttondown username in `src/config.ts`. Until it is set, the form shows "Signups open soon" instead of posting anywhere.

The form is a normal HTML form post to Buttondown's embed endpoint that opens in a new tab, as Buttondown requires (it may show a CAPTCHA or an error page). Check the endpoint against **Settings → Embedding** in your Buttondown account.

Each signup sends:

- `email`
- `tag`: the chosen historical setting, if any. Buttondown creates the tag on first use.
- `metadata__utm_source`, `metadata__utm_medium`, `metadata__utm_campaign`: campaign labels from the visit's address, if present. The app's debrief links use these.
- `metadata__sample_choice`: the sample decision the visitor picked, if any.

Buttondown's docs say custom subscribe-form fields may need to be defined in its dashboard first. Confirmation emails and unsubscribe handling are Buttondown's.

## Pages

- `index.html` + `src/`: the landing page. Text lives in data lists at the top of `src/Landing.tsx`.
- `privacy/index.html`: the playtest list privacy notice.
- `public/assets/`: the app screenshot (`app-home.webp`, taken from the live app at 500 × 1040, scale 1.5) and the Cairo artwork used as the link-preview image. The Cairo artwork is an artistic interpretation, not a checked reconstruction.

The page uses the app's "tiles of empire" look: a light page, with each power's colours and decorative pattern. The Eras section mirrors the app's Journey tab (world → era → power → case): `eras`, `powers` and `otherWorlds` at the top of `src/Landing.tsx`. Keep them, their palettes and the list of cases in step with `content/index.ts` in the app repository. Each era lists the powers the app shows in it (every power that overlaps the era by 20 years or more).

## Other pages hosted here

- `public/aqjurek/`: the landing page, logos and social images for Ақжүрек (Aqjurek), a nanny directory for Kazakhstan, served at https://eldar0904.github.io/aqjurek/. Vite copies `public/` into the site unchanged. The source lives in the Eldar0904/aqjurek repository (`docs/`); copy changes from there.
- `public/nannies/`: the old address. Its page redirects to /aqjurek/; its images stay so older links keep working.
