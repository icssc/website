interface ImageVariants {
	id: string;
	widths: number[];
	fallbackWidths: number[];
	portrait?: number[];
	fallback: "jpg" | "png";
}

declare const images: Record<string, ImageVariants | undefined>;
export default images;
