# Airambh Academy demo site

A demo website for **Airambh Academy, a fictitious training provider**, built for a capstone project. It is a
static React 18 + Vite single-page app with React Router, and it includes a floating chat assistant.

**Preview:** https://preview-szdf--airambh.amplify.app

## Local development

Needs Node.js 18 or later.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview   # serves the build; the chat API does not accept this origin
```

## Project layout

| Path | Contents |
|---|---|
| `src/pages/` | Home, Individuals, Teams, About, Contact, policy pages |
| `src/components/` | Layout, shared components, `ChatWidget.jsx` |
| `src/data/site.js` | Site content |
| `amplify.jsonc` | AWS Amplify Gen 3 build and hosting settings |

## How to deploy

Hosted on AWS Amplify Gen 3. With AWS credentials configured:

```bash
aws amplifygen3 deploy -e preview
```

## Chat widget

`src/components/ChatWidget.jsx` talks to an API whose code is in the separate `airambh-chatbot` repository.
`/chat` only accepts requests that carry a token, which is issued after a Cloudflare Turnstile check.

1. On the first question the widget runs Turnstile. It stays invisible unless Cloudflare asks for a click.
2. `POST /session` with `{ "turnstileToken": "..." }` returns `{ "token": "...", "expiresAt": 0 }`. The token
   is signed, lasts 30 minutes and is kept in `sessionStorage`.
3. `POST /chat` sends `Authorization: Bearer <token>` and `{ "message": "...", "previousQuestion": "..." }`.
   The reply holds `answer`, `sources` (shown as page links) and `fallback`.
4. On a `401` the widget drops the token, verifies again and retries once. A `429` means too many requests.

| Setting | Where |
|---|---|
| Chat URL | `VITE_CHAT_API_URL` at build time; otherwise the default in the widget. `/session` is derived from it. |
| Turnstile **site** key | `SITE_KEY` in the widget. Site keys are public by design. |

The Turnstile secret key and the token signing key are stored in AWS, never in this repository. Do not put
secrets in `VITE_*` variables: they are built into the public JavaScript.

The API accepts browser requests only from the preview URL and `http://localhost:5173`. To host the site
elsewhere, add the new address to the API's allowed origins and hostnames, and to the Turnstile widget.
