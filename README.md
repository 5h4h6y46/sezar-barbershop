# Sezar Barbershop

Trilingual (fa / en / ar) Next.js site for Sezar Barbershop, exported as a fully
static site and deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static export (GitHub Pages)

The site is built with `output: "export"` (`next.config.ts`) and written to
`out/` as plain HTML/CSS/JS. Highlights:

- `trailingSlash: true` → every route is emitted as `route/index.html` so clean
  URLs work on static hosts.
- `NEXT_PUBLIC_BASE_PATH` (e.g. `/sezar-barbershop`) is used as `basePath`.
  Leave it empty for a root deployment (custom domain or `<user>.github.io`).
  `next/link` and `next/image` metadata pick it up automatically; raw
  `<img>`, CSS `url(...)` and `<Image>` sources go through `withBasePath()` in
  `lib/site-paths.ts`.
- `NEXT_PUBLIC_SITE_URL` (e.g. `https://5h4h6y46.github.io/sezar-barbershop`)
  drives canonical/Open Graph URLs, JSON-LD, `sitemap.xml` and `robots.txt`.
- Legacy `.html` URLs (`/mod.html`, `/Mag/magazine.html`, …) are generated as
  small meta-refresh/JS redirect pages by `scripts/generate-legacy-redirects.mjs`,
  which runs automatically in `postbuild` from the `oldPath` field in
  `app/content/pages.json`.
- `scripts/normalize-export-segments.mjs` (also in `postbuild`) fixes the
  filenames of prerender prefetch payloads (`__next.<route>.__PAGE__.txt`).
  Next.js derives them from an OS path, so a Windows build nests them in
  folders and client prefetches 404; on Linux CI it is a no-op.

### Build and preview locally

PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/sezar-barbershop"
$env:NEXT_PUBLIC_SITE_URL = "https://5h4h6y46.github.io/sezar-barbershop"
npm run build
npm run preview   # serves out/ at http://localhost:4000/sezar-barbershop/
```

Bash:

```bash
NEXT_PUBLIC_BASE_PATH=/sezar-barbershop \
NEXT_PUBLIC_SITE_URL=https://5h4h6y46.github.io/sezar-barbershop \
npm run build && npm run preview
```

With both variables unset the build targets the site root (`basePath: ""`).
`npm run preview` serves `out/` the way GitHub Pages does; `next start` is not
available with `output: "export"`.

### Deploying

`.github/workflows/deploy.yml` builds and publishes the site on every push to
`master` (and can be run manually from the Actions tab). One-time setup:

1. Push the repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**. The workflow's
   `actions/configure-pages` step fails until Pages is enabled.
3. Push to `master` or run the **Deploy to GitHub Pages** workflow manually.

The workflow reads the Pages configuration via `actions/configure-pages`
(`base_path` and `base_url`), so it automatically adapts to a project site
(`/sezar-barbershop/`) or a custom domain, which is served from the root.

### Custom domain

Add the domain in **Settings → Pages → Custom domain** (this creates the
`CNAME` file in the deployment). The next workflow run picks up the empty base
path automatically. If you want the domain committed in the repository, add
`public/CNAME` containing the domain — `output: "export"` copies it to `out/`.

### Static-export notes

- Server features are unavailable: no `redirects()`/`rewrites()`/`headers()`,
  Route Handlers, Server Actions, cookies or ISR. Legacy redirects are static
  files instead (see above), and `robots.ts` / `sitemap.ts` use
  `export const dynamic = "force-static"`.
- `cacheComponents` and `partialPrefetching` are incompatible with
  `output: "export"` and are disabled.
- `images.unoptimized` is enabled because GitHub Pages has no Next.js image
  optimizer; `<Image>` still applies sizing, `priority`, and lazy loading.
