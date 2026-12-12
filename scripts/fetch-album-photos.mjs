#!/usr/bin/env node
import fs from "node:fs/promises";
import { EVENTS_DATA } from "../src/data/events.ts";
import { dataFile, importPhotos } from "./event-photos.mjs";
// A plain UA gets the server-rendered album page; full browser UAs get a
// JavaScript redirect with no photo data in it.
const USER_AGENT = "Mozilla/5.0";

const args = process.argv.slice(2);
let count = 12;
const countAt = args.indexOf("--count");
if (countAt !== -1) {
	count = Number(args[countAt + 1]);
	args.splice(countAt, 2);
}
let data = await fs.readFile(dataFile, "utf8");
for (const slug of args) {
	const event = EVENTS_DATA.find((item) => item.slug === slug);
	if (!event) console.warn(`⚠️  No event with slug "${slug}"`);
	else if (!event.albumUrl) console.warn(`⚠️  "${slug}" has no albumUrl`);
}

for (const event of EVENTS_DATA) {
	if (
		!event.albumUrl ||
		(args.length ? !args.includes(event.slug) : event.photos?.length)
	)
		continue;
	console.log(`\n${event.title} (${event.slug})`);
	try {
		const photos = await fetchEventPhotos(event);
		data = writePhotos(data, event.slug, photos);
		await fs.writeFile(dataFile, data);
		console.log(`  ✓ saved ${photos.length} photos`);
	} catch (err) {
		console.error(`  ✗ ${err.message}`);
		process.exitCode = 1;
	}
}

async function fetchEventPhotos(event) {
	const res = await fetch(event.albumUrl, {
		headers: { "User-Agent": USER_AGENT },
	});
	if (!res.ok) throw new Error(`album page returned ${res.status}`);
	const html = await res.text();

	// Each photo appears as ["https://lh3.googleusercontent.com/pw/…",width,height
	const seen = new Set();
	const all = [];
	for (const m of html.matchAll(
		/\["(https:\/\/lh3\.googleusercontent\.com\/pw\/[\w-]+)",(\d+),(\d+)/g,
	)) {
		if (seen.has(m[1])) continue;
		seen.add(m[1]);
		all.push(m[1]);
	}
	if (all.length === 0) throw new Error("no photos found on the album page");

	// Spread picks evenly so the gallery covers the whole event.
	const n = Math.min(count, all.length);
	const picks = Array.from(
		{ length: n },
		(_, i) => all[Math.floor((i * all.length) / n)],
	);
	console.log(`  album has ${all.length} photos, taking ${n}`);

	return importPhotos(event, picks, async (url) => {
		// Request Google's full-size image. The build handles resizing.
		const img = await fetch(`${url}=s0`, {
			headers: { "User-Agent": USER_AGENT },
		});
		if (!img.ok) throw new Error(`photo download returned ${img.status}`);
		return Buffer.from(await img.arrayBuffer());
	});
}

function writePhotos(source, slug, photos) {
	const start = source.indexOf(`\t\tslug: "${slug}",`);
	const end = source.indexOf("\n\t},", start);
	if (start < 0 || end < 0)
		throw new Error(`Cannot locate "${slug}" in ${dataFile}`);
	let body = source.slice(start, end);

	body = body.replace(/\n\t\tphotos: \[[\s\S]*?\n\t\t\],/, "");
	const list = photos
		.map(
			(p) =>
				`\t\t\t{\n${Object.entries(p)
					.map(([k, v]) => `\t\t\t\t${k}: ${JSON.stringify(v)},`)
					.join("\n")}\n\t\t\t},`,
		)
		.join("\n");
	body = body.replace(/\t\talbumUrl: .*/, `$&\n\t\tphotos: [\n${list}\n\t\t],`);
	return source.slice(0, start) + body + source.slice(end);
}
