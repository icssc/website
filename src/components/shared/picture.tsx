import type { ComponentProps } from "react";
import images from "./images.generated.js";

type PictureProps = Omit<
	ComponentProps<"img">,
	"src" | "srcSet" | "alt" | "sizes"
> & {
	src: string;
	alt: string;
	sizes: string;
};

export function Picture({
	src,
	alt,
	sizes,
	loading = "lazy",
	decoding = "async",
	...props
}: PictureProps) {
	const image = images[src];
	if (!image) {
		return (
			// biome-ignore lint/performance/noImgElement: SVGs and animated images use their original files.
			<img
				{...props}
				src={src}
				alt={alt}
				loading={loading}
				decoding={decoding}
			/>
		);
	}

	const { id, widths, portrait, fallback, fallbackWidths } = image;
	const base = `/_images/${id}/`;
	const srcSet = (format: string, candidates = widths, prefix = "") =>
		candidates
			.map((width) => `${base}${prefix}${width}.${format} ${width}w`)
			.join(", ");

	return (
		<picture className="contents [&>source]:hidden">
			{portrait &&
				["avif", "webp", fallback].map((format) => (
					<source
						key={format}
						media="(max-width: 900px) and (orientation: portrait)"
						type={format === "jpg" ? "image/jpeg" : `image/${format}`}
						srcSet={srcSet(format, portrait, "portrait-")}
						sizes={sizes}
					/>
				))}
			<source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
			<source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
			<img
				{...props}
				src={`${base}${fallbackWidths.at(-1)}.${fallback}`}
				srcSet={srcSet(fallback, fallbackWidths)}
				sizes={sizes}
				alt={alt}
				loading={loading}
				decoding={decoding}
			/>
		</picture>
	);
}
