This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Use Node.js 24 and pnpm 10 to match the tested setup. The Cloudflare tools require Node.js 22.19.0 or newer.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Run `pnpm build` to generate the static site in `out/`. Use `pnpm preview` to build and test the Cloudflare Worker locally. OpenNext prepares its cache from the prerendered pages before starting Wrangler.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Inter.

## Adding images

Commit the original file under `public/assets/`. Use `Picture` with the original URL and a `sizes` value that describes the image's displayed width at each breakpoint.

```tsx
import { Picture } from "@/components/shared/picture";

<Picture
	src="/assets/landing/week.jpg"
	alt="Students attending an ICSSC general meeting"
	width={1600}
	height={1067}
	sizes="(min-width: 640px) 600px, calc(100vw - 40px)"
	className="w-full max-w-[600px]"
/>
```

`pnpm dev` watches the asset directory and `pnpm build` prepares images before static export. [The generator](scripts/images.mjs) uses Sharp to make AVIF, WebP, and JPEG or PNG variants up to the original resolution. The browser picks a format and width based on `sizes` and the device pixel ratio. SVGs and animated images use their original files.

The first run encodes the full collection. Later runs reuse unchanged files in `public/_images/`. Git ignores the generated files and image lookup. Deploy the whole `out/` directory, including `_images/`. No image server is required. Original files in `public/` are also publicly accessible.

## Webmaster notes: events

All events live in `src/components/events/events-data.ts`, one `ClubEvent` per event (see `events-types.ts`). Each event gets a page at `/events/<slug>` automatically.

### Adding an event

Add an entry to `EVENTS_DATA`:

```ts
{
	slug: "brain-games-fall-2026",          // unique, lowercase, dashes only
	title: "Brain Games",
	start: "2026-11-14T11:00:00-08:00",     // -07:00 during daylight time (Mar–Nov), -08:00 otherwise
	end: "2026-11-14T16:30:00-08:00",       // optional
	location: "Student Center Moss Cove AB",
	quarter: "Fall 2026",                   // drives the filter chips on /events
	description: "…",
	poster: { src: "/assets/events/event_brain-games-2026.jpg", alt: "Brain Games poster" },
},
```

Use the original poster in `poster.src`. The build generates responsive image formats and sizes.

Events move from "Upcoming" to "Past events" on their own once they're over.

### Adding photos after an event

Photos are a small set (up to 12) committed to the repo, so pages never depend on Google at runtime.

**Easiest: pull them from the album.** Add the event's public share link as `albumUrl` in `events-data.ts`, then run:

```bash
pnpm photos:fetch
```

For each event with an `albumUrl` and no photos, the script samples 12 photos across the album. It saves the full-size downloads in `public/assets/events/<slug>/` and writes the `photos` list to `events-data.ts`. Run `pnpm photos:fetch brain-games-fall-2026 --count 9` to replace one event's photos with a new selection.

This reads the album's public page, not an official API, so it can break if Google changes that page. If it does, use the manual route:

**Manual:**

1. Pick **4–12** good photos from the event's Google Photos album and download them into any folder.
2. Import that folder with the event's slug:

   ```bash
   pnpm photos:optimize ~/Downloads/brain-games brain-games-fall-2026
   ```

   This copies the original files to `public/assets/events/<slug>/` and prints a `photos: [...]` snippet.
3. Paste the snippet into the event in `events-data.ts`, improve the `alt` text if you can, and add the album's share link:

   ```ts
   albumUrl: "https://photos.app.goo.gl/…",
   ```

The event detail gallery is currently hidden. The build still prepares the photos for display.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
