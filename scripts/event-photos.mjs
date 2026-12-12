import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
export const dataFile = path.join(root, "src/components/events/events-data.ts");

const extensions = {
	jpeg: "jpg",
	png: "png",
	webp: "webp",
	tiff: "tiff",
	heif: "avif",
};

// Stage the complete set so a bad image or failed download keeps the old album intact.
export async function importPhotos({ slug, title }, sources, read) {
	if (!/^[a-z0-9-]+$/.test(slug) || !sources.length) {
		throw new Error("Expected an event slug and at least one photo");
	}
	const destination = path.join(root, "public/assets/events", slug);
	await fs.mkdir(destination, { recursive: true });
	const staging = await fs.mkdtemp(path.join(destination, ".photos-"));
	const photos = [];
	try {
		for (const [index, source] of sources.entries()) {
			const bytes = await read(source);
			const { format, width, height, orientation } =
				await sharp(bytes).metadata();
			const ext = extensions[format];
			if (!ext) throw new Error(`Unsupported photo format: ${format}`);
			const file = `${String(index + 1).padStart(2, "0")}.${ext}`;
			await fs.writeFile(path.join(staging, file), bytes);
			const rotated = orientation >= 5 && orientation <= 8;
			photos.push({
				src: `/assets/events/${slug}/${file}`,
				alt: `Photo from ${title}`,
				width: rotated ? height : width,
				height: rotated ? width : height,
			});
		}

		const files = await fs.readdir(staging);
		for (const file of files) {
			await fs.rename(path.join(staging, file), path.join(destination, file));
		}
		for (const file of await fs.readdir(destination)) {
			if (
				/^\d+(-thumb)?\.(jpe?g|png|webp|tiff?|avif)$/i.test(file) &&
				!files.includes(file)
			) {
				await fs.rm(path.join(destination, file));
			}
		}
		return photos;
	} finally {
		await fs.rm(staging, { recursive: true, force: true });
	}
}
