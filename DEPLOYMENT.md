# Deploying PokéBoost

Static site. No server, no database, no runtime environment beyond a file host.
Anything that can serve a directory over HTTPS will work.

---

## Build

```bash
pnpm install --frozen-lockfile
pnpm build
```

Requires **Node 20+** (the generators use native TypeScript type stripping,
which needs 22.6+; CI images on Node 22 or 24 are safest) and **pnpm 10**.

Output is `dist/`, roughly 4.5 MB, most of it photography:

```
dist/
  index.html
  sitemap.xml            generated from the route table + product data
  robots.txt             generated
  favicon.svg
  fonts/*.woff2          6 files, ~160 KB total
  images/*.webp          63 files, ~3.1 MB — five responsive widths per photo
  images/README.md       the asset brief (harmless to ship; can be excluded)
  assets/*.js            hashed, code-split per route
  assets/*.css           one file, ~11 KB gzipped
```

The initial JS payload for a first visit is **~145 KB gzipped**. Route chunks
are fetched on navigation.

### Before the first deploy

Set the canonical domain in `src/data/site.ts`:

```ts
url: 'https://pokeboost.ch',
```

This feeds `sitemap.xml`, every canonical tag, the hreflang alternates and the
JSON-LD. Getting it wrong means submitting the wrong URLs to search engines.

---

## The one thing you must configure: SPA rewrites

This is a client-side routed app. The server has no file at `/shop/graded` —
every path must serve `index.html` and let React Router take over. Without
this, direct links and refreshes on any route except `/` return 404.

Asset paths must **not** be rewritten, or a missing JS chunk will be served as
HTML and the app will fail with a MIME type error.

### Vercel

`vercel.json` (already in the repo):

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/((?!assets/|fonts/|images/|favicon|robots|sitemap).*)", "destination": "/index.html" }]
}
```

Framework preset: **Vite**. Vercel serves `dist/assets/*` with immutable
caching automatically because the filenames are hashed.

### Netlify

`netlify.toml` and `public/_redirects` (both already in the repo):

```toml
[build]
  command = "pnpm build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Netlify checks for a real file first, so assets are served correctly without an
exclusion rule.

### Nginx

```nginx
server {
  listen 443 ssl http2;
  server_name pokeboost.ch;
  root /var/www/pokeboost/dist;
  index index.html;

  # Hashed assets — safe to cache forever.
  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    try_files $uri =404;
  }

  # Fonts are unhashed but stable; they only change on a deliberate swap.
  location /fonts/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    add_header Access-Control-Allow-Origin "*";
    try_files $uri =404;
  }

  location /images/ {
    add_header Cache-Control "public, max-age=604800";
    try_files $uri =404;
  }

  # index.html must never be cached, or a deploy will not reach users
  # who already have it.
  location = /index.html {
    add_header Cache-Control "no-cache, must-revalidate";
  }

  location = /sitemap.xml { try_files $uri =404; }
  location = /robots.txt  { try_files $uri =404; }

  # Everything else is a client route.
  location / {
    try_files $uri $uri/ /index.html;
  }

  gzip on;
  gzip_types text/css application/javascript application/json image/svg+xml;
  gzip_min_length 1024;
  # Serve the precompressed files if you generate them.
  # brotli on; brotli_types text/css application/javascript;
}
```

### Apache

`public/.htaccess` (already in the repo) covers the same ground with
`RewriteCond` guards so real files are served directly.

---

## Caching, in short

| Path | Cache-Control | Why |
|---|---|---|
| `/assets/*` | `max-age=31536000, immutable` | Content-hashed filenames |
| `/fonts/*` | `max-age=31536000, immutable` | Stable filenames, changed only deliberately |
| `/images/*` | `max-age=604800` | Client may replace these without a rebuild |
| `/index.html` | `no-cache, must-revalidate` | Points at the hashed assets |
| `/sitemap.xml`, `/robots.txt` | `max-age=3600` | Regenerated each build |

Getting `index.html` wrong is the classic static-deploy bug: users keep the old
HTML, which references deleted asset hashes, and the site white-screens for
them until the cache expires.

---

## Environment variables

All optional. Set them in the host's dashboard, not in a committed `.env`.

| Variable | Effect if unset |
|---|---|
| `VITE_CONTACT_ENDPOINT` | Contact form validates and shows success, but sends nowhere |
| `VITE_NEWSLETTER_ENDPOINT` | Same for the newsletter |
| `VITE_INSTAGRAM_ENDPOINT` | Instagram grid shows nine fixed image slots |

`VITE_`-prefixed variables are **inlined into the client bundle at build time**
and are therefore public. Never put an API secret in one. Use a provider that
accepts a public form endpoint (Formspree, Web3Forms, Basin) or add a
serverless function in front of one that does not.

Changing any of these requires a rebuild — they are not read at runtime.

---

## Recommended headers

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

A Content-Security-Policy is worth adding once the form provider is chosen,
since its domain has to be in `connect-src`. A starting point:

```
Content-Security-Policy:
  default-src 'self';
  img-src 'self' data:;
  font-src 'self';
  style-src 'self' 'unsafe-inline';
  script-src 'self';
  connect-src 'self' https://<your-form-provider>;
  frame-ancestors 'none';
  base-uri 'self';
```

`'unsafe-inline'` in `style-src` is needed: a handful of components set
computed styles inline (aspect ratios, reveal transitions, grid backgrounds).

---

## Prerendering — worth doing, not required

The site works fully as a client-rendered SPA. Two things would improve with
prerendering, and both are real:

**1. Social previews.** Slack, WhatsApp, LinkedIn and iMessage do not execute
JavaScript. They read `index.html` and find the placeholder `<title>PokéBoost</title>`,
not the per-route Open Graph tags that `react-helmet-async` injects on mount.
Links shared into chat will therefore show a generic preview. Search engines
render JavaScript and are unaffected — the SEO work is fine as it stands.

**2. Homepage Lighthouse score.** Performance is 91–93 on every route except
the homepage at 89. Its largest contentful paint is the hero image, whose
trace reads `Load Time 0ms, Render Delay ~3s` — the image is ready immediately
and is waiting for React to mount. Prerendering removes that wait entirely and
is the only thing that will.

The lightest option is `vite-plugin-prerender` or `react-snap`, run over the
route list already exported from `src/routes/paths.ts`:

```bash
pnpm add -D vite-plugin-prerender
```

Point it at `STATIC_ROUTES` plus the category and product URLs, exactly as
`scripts/generate-sitemap.mjs` builds them — that file is the working example.

This is a genuine improvement, not a required one. Ship without it if you need
to; add it when there is time.

---

## Post-deploy checklist

```bash
pnpm build
pnpm preview --port 4319 &
pnpm qa       # routes, 360px+ overflow, reduced motion, console cleanliness
pnpm audit    # headings, alt text, ARIA names, SEO tags, JSON-LD, keyboard
```

Both should end with "All checks passed" / "Audit clean". Then, against the
live URL:

- [ ] Every route resolves on a **hard refresh**, not just via in-app links —
      this is what proves the rewrite rule works
- [ ] `/sitemap.xml` and `/robots.txt` return 200 and show the real domain
- [ ] Fonts load from your domain, not from Google (check the Network tab —
      there should be no request to `fonts.googleapis.com`)
- [ ] Both outbound CTAs open the correct storefronts in a new tab
- [ ] `/legal/impressum` shows real details, not placeholders
- [ ] Submit `sitemap.xml` to Google Search Console

---

## Rollback

Every deploy is a static directory. Vercel and Netlify both keep previous
deploys and can promote one instantly from their dashboard. For Nginx, deploy
into timestamped directories and move a symlink:

```bash
ln -sfn /var/www/pokeboost/releases/2026-08-21 /var/www/pokeboost/current
nginx -s reload
```

Rolling back is then moving the symlink back. Because `index.html` is served
`no-cache`, users pick up the change on their next request.
