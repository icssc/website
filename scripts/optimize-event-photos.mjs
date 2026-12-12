#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { EVENTS_DATA } from "../src/data/events.ts";
import { importPhotos } from "./event-photos.mjs";

const IMAGE_EXT = /\.(jpe?g|png|webp|tiff?|avif)$/i;

const [inputDir, slug] = process.argv.slice(2);
if (!inputDir || !slug) {
	console.error(
		"Usage: pnpm photos:optimize <input-folder> <event-slug>\n" +
			'  e.g. pnpm photos:optimize ~/Downloads/brain-games "brain-games-fall-2026"',
	);
	process.exit(1);
}

const event = EVENTS_DATA.find((item) => item.slug === slug);
if (!event) {
	console.warn(
		`⚠️  No event with slug "${slug}" in src/data/events.ts — check the spelling.`,
	);
}
const title = event?.title ?? "the event";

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
console.log("Paste this into the event in src/data/events.ts");
console.log("(and replace the alt text with real descriptions if you can):\n");
console.log(`photos: ${JSON.stringify(photos, null, "\t")},`);
