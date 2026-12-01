# Clash One Website

The official website for Clash One, built with React, TypeScript and Vite and deployed as static assets on Cloudflare Workers.

## Development

Requirements: Node.js 22.12+ and npm.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
npm run cf:dry-run
```

## Cloudflare Workers deployment

The site is built into `dist/` and uploaded as static assets with the `clash-one-website` Worker. Route-specific HTML files are generated during the build so canonical URLs, descriptions, Open Graph metadata, and page titles are present in the HTML returned to crawlers.

The Worker runs first only for legacy legal URL redirects. Normal pages and assets are served directly by Cloudflare's static asset layer.

### First deployment

1. Authenticate Wrangler with a Cloudflare API token that can edit Workers for the account.
2. Run `npm run cf:dry-run` to validate the bundle and static asset manifest.
3. Run `npm run cf:deploy` to publish the Worker to its `workers.dev` address.
4. Verify the preview host before attaching any production routes.

This configuration intentionally does not declare production routes or change DNS. The existing `clash-one-legal` Worker continues serving the production domain until the new deployment has been verified and the route cutover is explicitly performed.

### Production cutover checklist

- Verify homepage, all content pages, generated guide pages, legal pages, favicon, icons, robots.txt, and sitemap.xml on the workers.dev deployment.
- Verify old legal URLs redirect to the new canonical website paths.
- Confirm the production domain and existing route inventory.
- Move only the website routes from `clash-one-legal` to `clash-one-website`.
- Leave `admin.clashwidget.online`, `cdn.clashwidget.online`, and `support.clashwidget.online` untouched.
- Re-test the production domain after route reassignment.

## Project structure

- `src/App.tsx`: page composition and route dispatch
- `src/pages/`: homepage, product pages, guides, and legal pages
- `src/worker.ts`: compatibility redirects and static asset forwarding
- `wrangler.jsonc`: Cloudflare Workers and static asset configuration
- `scripts/generate-seo-pages.mjs`: route-specific HTML metadata generation
- `public/`: static assets, sitemap, robots, and 404 page

## Brand tokens

The light theme follows the Clash One app palette: background `#F4F6FA`, white surfaces, ink `#172033`, green `#22C55E`, deep green `#15803D`, and gold `#FBBF24`.

## Links

- Google Play: https://play.google.com/store/apps/details?id=com.strngelabs.clashone
- Support: support@clashwidget.online
- Clash of Clans API: https://developer.clashofclans.com/

Clash One is an independent companion app and is not affiliated with Supercell.
