#!/usr/bin/env node
/**
 * Resize a folder of event photos for the website.
 *
 *   pnpm photos:optimize <input-folder> <event-slug>
 *
 * For every image in <input-folder> (sorted by filename) this writes, into
 * public/assets/events/<event-slug>/:
 *   01.jpg        max 1600px on the long edge, ~80% quality
 *   01-thumb.jpg  max 480px on the long edge
 * and prints a `photos: [...]` snippet to paste into events-data.ts.
 */
import fs from "node:fs/promises";
import path from "node:path";
import {
	dataFile,
	root,
	preparePhotoDirectory,
	writePhoto,
} from "./event-photos.mjs";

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

const outDir = await preparePhotoDirectory(slug);
const photos = [];
for (const [i, file] of files.entries()) {
	const photo = await writePhoto(
		path.join(inputDir, file),
		outDir,
		i + 1,
		title,
	);
	photos.push(photo);
	console.log(
		`✓ ${file} → ${path.basename(photo.src)} (${photo.width}×${photo.height})`,
	);
}

console.log(
	`\nWrote ${photos.length} photos to ${path.relative(root, outDir)}/`,
);
console.log(
	"Paste this into the event in src/components/events/events-data.ts",
);
console.log("(and replace the alt text with real descriptions if you can):\n");
console.log(`photos: ${JSON.stringify(photos, null, "\t")},`);
