export function HeroPhoto({ src, alt }: { src: string; alt: string }) {
	return (
		<picture>
			<source
				media="(max-width: 900px) and (orientation: portrait)"
				srcSet={`${src}-portrait.webp`}
			/>
			<img
				src={`${src}.webp`}
				alt={alt}
				fetchPriority="high"
				className="absolute inset-0 h-full w-full rounded-md object-cover"
			/>
		</picture>
	);
}
