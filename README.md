# Chronicle landing page

Public marketing and waitlist site. The Cairo game prototype remains a separate project.

## Run

Use the Sites build helpers. `npm run dev -- --port 5175 --hostname 127.0.0.1` runs the local preview. The D1 migration under `drizzle/` must be applied to local preview state first. Hosted migrations are applied by Sites on publication.

## Signups

`/api/waitlist` validates consent and email, prevents duplicates, limits repeated submissions by an hourly IP hash, and stores signups in D1. It saves the optional preferred setting, sample decision, and `utm_source`, `utm_medium`, `utm_campaign` labels. A new signup receives a private removal link; the database stores only its hash. `/api/leave-list` accepts that token to delete the signup.

`/admin` requires ChatGPT sign-in and an email matching the server-only `OWNER_EMAIL` setting. `/api/admin/export` enforces the same restriction and escapes CSV formula prefixes. No email provider is configured: invitations and confirmation emails are not sent automatically. Export the list to an appropriate mailing tool when ready. Preserve consent and provide unsubscribe handling before sending.

Production `OWNER_EMAIL` is configured as a Sites secret. Local `.dev.vars` is ignored. Local test identities and signup data are not deployed.

## Attribution

Use advertising links such as `/?utm_source=instagram&utm_medium=reel&utm_campaign=historical_choices`. Attribution is attached to signups only. No page-view, impression or conversion-rate analytics are installed.

## Checks

`npx tsc --noEmit` checks types. With the local server and migrations available, `node scripts/check-waitlist.mjs` tests validation, origin protection, anonymous export rejection, duplicate handling and removal using synthetic addresses.

## Artwork and historical content

`public/assets/cairo.png` reuses the built-in-imagegen illustration from the Cairo prototype. It is an artistic interpretation, not a checked reconstruction. The initial sourced context comes from Egypt's Ministry of Tourism and Antiquities, Ashmolean Museum, and The Metropolitan Museum of Art. Fictional choices and future app features are identified on the page. Arabic primary-source research and specialist review remain future editorial work.
