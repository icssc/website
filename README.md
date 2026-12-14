# ICS Student Council website

[Astro](https://astro.build/) generates the site as static HTML. Tailwind CSS provides the layout. The interactive controls use ui-sdk web components and small page scripts. Node.js is only needed for development and builds.

## Local development

Use Node.js 24 and pnpm 10 to match the tested setup.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Routes live in `src/pages/`, the shared layout in `src/layouts/Site.astro`, and the council's content in `src/data/`. See [AGENTS.md](AGENTS.md) before changing ui-sdk controls.

| Command | Purpose |
| --- | --- |
| `pnpm check` | Check Astro templates, TypeScript and tests |
| `pnpm lint` | Lint the site and scripts with Biome |
| `pnpm format` | Format the project with Biome and the Astro Prettier plugin |
| `pnpm build` | Generate the static site in `out/` |
| `pnpm start` | Serve the existing build locally with Astro |
| `pnpm preview` | Rebuild and preview the Cloudflare configuration locally |
| `pnpm test` | Rebuild and run Playwright and axe against a local Cloudflare preview |

Before the first browser test, run `pnpm exec playwright install chromium --only-shell`.

## Publishing

Deploy the entire `out/` directory, including `_astro/`. The host must serve `/` from `index.html`, resolve extensionless paths such as `/events` to `events.html`, and return `404.html` with status 404 for unknown routes. The site needs no JavaScript server, image service or application worker.

[wrangler.json](wrangler.json) configures the static assets and the existing Cloudflare routes. `pnpm deploy` builds and publishes to those routes. Use `pnpm preview` for local testing.

The `site` value in [astro.config.ts](astro.config.ts) sets the public origin for canonical links, share previews, `robots.txt` and the sitemap. Query strings for event filters and dialogs do not create extra indexed pages.

## Adding images

Keep originals in `public/assets/`. Use [Picture](src/components/Picture.astro) with the original URL and a `sizes` value that describes the displayed width.

```astro
---
import Picture from "@/components/Picture.astro";
---

<Picture
	src="/assets/landing/week.jpg"
	alt="Students attending an ICSSC general meeting"
	sizes="(min-width: 640px) 600px, calc(100vw - 40px)"
	class="w-full max-w-[600px]"
/>
```

Astro processes the referenced photos during the build. Each `<picture>` offers AVIF, WebP and a JPEG or transparent PNG fallback at multiple widths. The browser chooses a file using the layout and device pixel density. The homepage and About page also use portrait crops on phones. SVGs and animated images keep their original files.

The first build encodes the images. Later builds reuse Astro's cache. Only commit the originals. Their public URLs continue to work for shared links and social previews.

## Events

Add a `ClubEvent` to `EVENTS_DATA` in [src/data/events.ts](src/data/events.ts). Each unique slug becomes a static page at `/events/<slug>`. Keep existing slugs stable so older links continue to work.

```ts
{
	slug: "brain-games-fall-2026",
	title: "Brain Games",
	start: "2026-11-14T11:00:00-08:00",
	end: "2026-11-14T16:30:00-08:00",
	location: "Student Center Moss Cove AB",
	quarter: "Fall 2026",
	description: "…",
	poster: { src: "/assets/events/event_brain-games-2026.jpg", alt: "Brain Games poster" },
},
```

Use campus time with the appropriate UTC offset, `-07:00` during daylight saving time and `-08:00` otherwise. If `end` is absent, the event remains upcoming through the end of that day. The build renders both sections. On page load the browser moves events that have ended since the last build into the archive. Without JavaScript, every event is available as a direct link.

### Adding photos

For Google Photos, add a public share link in `albumUrl`. Run `pnpm photos:fetch` to sample up to 12 originals from each linked album that has no local photos. To replace one selection, run `pnpm photos:fetch brain-games-fall-2026 --count 9`.

The importer reads the public album page and can break if Google changes its markup. To import local originals instead, pick the photos and run the following command.

```sh
pnpm photos:optimize ~/Downloads/brain-games brain-games-fall-2026
```

Both commands replace the numbered originals in `public/assets/events/<slug>/` after validating the new set. They leave the event catalog alone. Commit the originals and refresh the archive in development or rebuild the static site.

The archive previews the first three numbered files in numeric order, such as `01.jpg`, `02.jpg` and `03.png`. Renumber files to change their order. A nonnumeric filename excludes a photo from the preview, but every file in `public/` is still published.

Alt text defaults to `Photo from <event title>`. Add descriptions by filename to the event's `photoAlts` field, for example `photoAlts: { "01.jpg": "…" }`. Review these descriptions after replacing or reordering files. Local previews work without `albumUrl`. Only events with a share link offer a link to Google Photos.
