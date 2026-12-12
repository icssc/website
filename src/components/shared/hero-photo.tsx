import { Picture } from "./picture";

export function HeroPhoto({ src, alt }: { src: string; alt: string }) {
	return (
		<Picture
			src={src}
			alt={alt}
			sizes="calc(100vw - 24px)"
			loading="eager"
			fetchPriority="high"
			className="absolute inset-0 h-full w-full rounded-md object-cover"
		/>
	);
}
