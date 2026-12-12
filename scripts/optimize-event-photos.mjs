#!/usr/bin/env node
/** Copy original event photos and print their metadata for events-data.ts. */
import fs from "node:fs/promises";
import path from "node:path";
import { dataFile, importPhotos } from "./event-photos.mjs";

const IMAGE_EXT = /\.(jpe?g|png|webp|tiff?|avif)$/i;

const [inputDir, slug] = process.argv.slice(2);
if (!inputDir || !slug) {
	console.error(
		"Usage: pnpm photos:optimize <input-folder> <event-slug>\n" +
			'  e.g. pnpm photos:optimize ~/Downloads/brain-games "brain-games-fall-2026"',
	);
	process.exit(1);
}

// Look up the event title for default alt text.
const data = await fs.readFile(dataFile, "utf8");
const match = data.match(
	new RegExp(`slug: "${slug.replace(/[-]/g, "\\-")}",\\s*title: "([^"]*)"`),
);
if (!match) {
	console.warn(
		`⚠️  No event with slug "${slug}" in events-data.ts — check the spelling.`,
	);
}
const title = match?.[1] ?? "the event";

const files = (await fs.readdir(inputDir))
	.filter((f) => IMAGE_EXT.test(f))
	.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

if (files.length === 0) {
	console.error(`No images found in ${inputDir}`);
	process.exit(1);
}

const photos = await importPhotos({ slug, title }, files, (file) =>
	fs.readFile(path.join(inputDir, file)),
);

for (const [index, photo] of photos.entries()) {
	console.log(
		`✓ ${files[index]} → ${path.basename(photo.src)} (${photo.width}×${photo.height})`,
	);
}
console.log(`\nWrote ${photos.length} photos to public/assets/events/${slug}/`);
console.log(
	"Paste this into the event in src/components/events/events-data.ts",
);
console.log("(and replace the alt text with real descriptions if you can):\n");
console.log(`photos: ${JSON.stringify(photos, null, "\t")},`);
