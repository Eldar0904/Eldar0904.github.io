/**
 * Your Buttondown newsletter username: the last part of your Buttondown
 * address, e.g. "chronicle" for buttondown.com/chronicle.
 *
 * While this is empty, the signup form shows a "signups open soon" note
 * instead of posting anywhere, so the site is safe to deploy before the
 * Buttondown account exists.
 */
export const BUTTONDOWN_USERNAME = '';

/**
 * Buttondown's embedded-form endpoint. Buttondown requires a normal HTML
 * form POST here (not fetch), because it may show a CAPTCHA or an error
 * page. Confirm this against Settings → Embedding in your Buttondown account.
 */
export const buttondownAction = (username: string) =>
  `https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(username)}`;

/** The playable app, hosted from the chronicle-history repository. */
export const APP_URL = 'https://eldar0904.github.io/chronicle-history/';
