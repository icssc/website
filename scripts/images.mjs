import { createHash, randomUUID } from "node:crypto";
import { watch } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const assets = path.resolve("public/assets");
const output = path.resolve("public/_images");
const manifest = path.resolve("src/components/shared/images.generated.js");
const heroes = new Set(["landing/bonfire.jpg", "about/general.jpg"]);
const formats = {
	avif: { quality: 55, effort: 2 },
	webp: { quality: 82 },
	jpg: { quality: 84 },
	png: {},
};

function widthsFor(file) {
	if (heroes.has(file)) return [640, 960, 1280, 1600, 1920, 2560, 2880, 3840];
	if (file.startsWith("board/"))
		return [112, 192, 240, 320, 384, 480, 640, 768];
	if (/^(clubs|logos)\//.test(file)) return [96, 160, 256, 320, 480, 640];
	if (file.startsWith("events/"))
		return [160, 320, 384, 480, 640, 800, 1080, 1440, 1920];
	return [320, 480, 640, 800, 960, 1280, 1600, 2048, 2560];
}

// Keep the intrinsic width as the last candidate when it falls between sizes.
function fitWidths(widths, limit) {
	return [...new Set(widths.map((width) => Math.min(width, limit)))];
}

async function writeAtomic(file, data) {
	const temp = `${file}.${randomUUID()}.tmp`;
	await fs.writeFile(temp, data);
	await fs.rename(temp, file);
}

async function generate(file) {
	const bytes = await fs.readFile(path.join(assets, file));
	const image = sharp(bytes);
	const meta = await image.metadata();
	if (meta.pages > 1) return;
	const rotated = meta.orientation >= 5 && meta.orientation <= 8;
	const width = rotated ? meta.height : meta.width;
	const height = rotated ? meta.width : meta.height;
	const widths = fitWidths(widthsFor(file), width);
	const fallbackWidths = [
		...new Set(
			[320, heroes.has(file) ? 1920 : 960].map(
				(target) => widths.find((size) => size >= target) ?? widths.at(-1),
			),
		),
	];
	const portrait = heroes.has(file)
		? fitWidths(
				[384, 480, 640, 768, 960, 1200, 1440],
				Math.min(width, Math.floor(height * 0.75)),
			)
		: undefined;
	const fallback = meta.hasAlpha ? "png" : "jpg";
	const id = createHash("sha256")
		.update(bytes)
		.update(
			JSON.stringify({
				formats,
				widths,
				fallbackWidths,
				portrait,
				version: sharp.versions.sharp,
			}),
		)
		.digest("hex")
		.slice(0, 16);
	const directory = path.join(output, id);
	const existing = new Set(await fs.readdir(directory).catch(() => []));

	async function resize(size, crop) {
		const extensions = ["avif", "webp"];
		if (crop || fallbackWidths.includes(size)) extensions.push(fallback);
		const basename = crop ? `portrait-${size}` : String(size);
		const files = extensions.map((ext) => `${basename}.${ext}`);
		if (files.every((file) => existing.has(file))) return;
		await fs.mkdir(directory, { recursive: true });
		const { data, info } = await image
			.clone()
			.rotate()
			.resize(size, crop ? Math.round((size * 4) / 3) : undefined)
			.raw()
			.toBuffer({ resolveWithObject: true });
		await Promise.all(
			extensions.map(async (ext, i) => {
				const dest = path.join(directory, files[i]);
				const buffer = await sharp(data, { raw: info })
					.toFormat(ext, formats[ext])
					.toBuffer();
				await writeAtomic(dest, buffer);
			}),
		);
	}

	for (const width of widths) await resize(width, false);
	for (const width of portrait ?? []) await resize(width, true);
	return { id, widths, portrait, fallback, fallbackWidths };
}

async function buildImages() {
	const files = (await fs.readdir(assets, { recursive: true }))
		.map((file) => file.split(path.sep).join("/"))
		.filter(
			(file) =>
				!/(^|\/)\./.test(file) &&
				/\.(jpe?g|png|webp|avif|tiff?|gif)$/i.test(file),
		)
		.sort();
	const entries = [];
	const queue = files.entries();
	// Bound peak memory when several high-resolution photos arrive together.
	async function worker() {
		for (const [index, file] of queue) {
			entries[index] = [`/assets/${file}`, await generate(file)];
		}
	}
	await Promise.all(Array.from({ length: 4 }, worker));
	const images = Object.fromEntries(entries);
	const module = `export default ${JSON.stringify(images)};\n`;
	if (module !== (await fs.readFile(manifest, "utf8").catch(() => ""))) {
		await writeAtomic(manifest, module);
	}
	return images;
}

async function pruneImages(images) {
	const used = new Set(Object.values(images).map((image) => image?.id));
	for (const id of await fs.readdir(output)) {
		if (/^[a-f0-9]{16}$/.test(id) && !used.has(id)) {
			await fs.rm(path.join(output, id), { recursive: true, force: true });
		}
	}
}

export async function prepareImages(dev) {
	await fs.mkdir(output, { recursive: true });
	const images = await buildImages();
	// Keep old URLs available to open tabs during development.
	if (!dev) return pruneImages(images);

	// Next also loads the config in forked workers. Only the CLI needs a watcher.
	if (process.send) return;
	let pending = Promise.resolve();
	let timer;
	watch(assets, { recursive: true, persistent: false }, () => {
		clearTimeout(timer);
		timer = setTimeout(() => {
			pending = pending.then(buildImages).catch((error) => {
				// A file removed mid-scan already triggered another pass.
				if (error.code !== "ENOENT") console.error(error);
			});
		}, 150);
	});
}
