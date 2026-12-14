#!/usr/bin/env node
import { getEventsWithPhotos } from "../src/data/events.ts";
import { importPhotos, photosDir } from "./event-photos.mjs";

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
const events = getEventsWithPhotos(photosDir);
for (const slug of args) {
	const event = events.find((item) => item.slug === slug);
	if (!event) console.warn(`⚠️  No event with slug "${slug}"`);
	else if (!event.albumUrl) console.warn(`⚠️  "${slug}" has no albumUrl`);
}

for (const event of events) {
	if (
		!event.albumUrl ||
		(args.length ? !args.includes(event.slug) : event.photos?.length)
	)
		continue;
	console.log(`\n${event.title} (${event.slug})`);
	try {
		const photos = await fetchEventPhotos(event);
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
	const urls = new Set();
	for (const m of html.matchAll(
		/\["(https:\/\/lh3\.googleusercontent\.com\/pw\/[\w-]+)",(\d+),(\d+)/g,
	)) {
		urls.add(m[1]);
	}
	const all = [...urls];
	if (all.length === 0) throw new Error("no photos found on the album page");

	// Spread picks evenly so the gallery covers the whole event.
	const n = Math.min(count, all.length);
	const picks = Array.from(
		{ length: n },
		(_, i) => all[Math.floor((i * all.length) / n)],
	);
	console.log(`  album has ${all.length} photos, taking ${n}`);

	return importPhotos(event.slug, picks, async (url) => {
		// Request Google's full-size image. The build handles resizing.
		const img = await fetch(`${url}=s0`, {
			headers: { "User-Agent": USER_AGENT },
		});
		if (!img.ok) throw new Error(`photo download returned ${img.status}`);
		return Buffer.from(await img.arrayBuffer());
	});
}
