import { LANDING_EVENTS_DATA } from "./landing-events-data";
import { Picture } from "@/components/shared/picture";

export function LandingEventsCards() {
	return (
		<section
			aria-label="Event photos"
			// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users scroll the photo strip with the arrow keys.
			tabIndex={0}
			className="snap-x snap-proximity overflow-x-auto rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
		>
			<ul className="flex gap-4 pb-3">
				{LANDING_EVENTS_DATA.map(({ src, title, year }) => (
					<li
						key={title}
						className="relative w-[85%] max-w-[450px] shrink-0 snap-start overflow-hidden rounded-md sm:w-[350px] lg:w-[450px]"
					>
						<Picture
							sizes="(min-width: 1024px) 450px, (min-width: 640px) 350px, min(450px, 85vw - 34px)"
							src={`/assets/landing/${src}`}
							alt=""
							width={450}
							height={253}
							className="aspect-video w-full object-cover"
						/>
						<p className="absolute inset-x-0 bottom-0 bg-black/75 px-3 py-2 text-sm">
							{title} · {year}
						</p>
					</li>
				))}
			</ul>
		</section>
	);
}
