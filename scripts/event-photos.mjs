import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const root = path.resolve(import.meta.dirname, "..");
export const dataFile = path.join(root, "src/components/events/events-data.ts");
export const fullSize = 1600;

export async function preparePhotoDirectory(slug) {
	const directory = path.join(root, "public/assets/events", slug);
	await fs.mkdir(directory, { recursive: true });
	for (const file of await fs.readdir(directory)) {
		if (/^\d+(-thumb)?\.jpg$/.test(file))
			await fs.rm(path.join(directory, file));
	}
	return directory;
}

export async function writePhoto(input, directory, number, title) {
	const image = sharp(input).rotate();
	const basename = String(number).padStart(2, "0");
	const src = `${basename}.jpg`;
	const thumb = `${basename}-thumb.jpg`;
	const write = (file, size) =>
		image
			.clone()
			.resize({
				width: size,
				height: size,
				fit: "inside",
				withoutEnlargement: true,
			})
			.jpeg({ quality: 80, mozjpeg: true })
			.toFile(path.join(directory, file));

	const { width, height } = await write(src, fullSize);
	await write(thumb, 480);
	const publicPath = `/assets/events/${path.basename(directory)}`;
	return {
		src: `${publicPath}/${src}`,
		thumb: `${publicPath}/${thumb}`,
		alt: `Photo from ${title}`,
		width,
		height,
	};
}
