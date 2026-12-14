import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { EVENTS_DATA, getEventsWithPhotos } from "../src/data/events";

test("the archive discovers numbered photos in order on each render", () => {
	const root = test.info().outputPath("events");
	const { slug } = EVENTS_DATA[0];
	const album = join(root, slug);
	mkdirSync(album, { recursive: true });
	const names = ["10.jpg", "1-thumb.jpg", "2.png", "poster.jpg", "3.txt"];
	for (const name of names) writeFileSync(join(album, name), "");

	const sources = () =>
		getEventsWithPhotos(root)[0].photos?.map(({ src }) => src);
	const base = `/assets/events/${slug}`;
	expect(sources()).toEqual([`${base}/2.png`, `${base}/10.jpg`]);
	writeFileSync(join(album, "01.avif"), "");
	expect(sources()).toEqual([
		`${base}/01.avif`,
		`${base}/2.png`,
		`${base}/10.jpg`,
	]);
});
