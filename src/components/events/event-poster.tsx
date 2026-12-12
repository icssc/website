import { Picture } from "@/components/shared/picture";
import type { ClubEvent } from "./events-types";

interface EventPosterProps {
	event: ClubEvent;
	sizes: string;
	/** Eager-load posters that are above the fold. */
	priority?: boolean;
}

/**
 * Fills its (relatively positioned, sized) parent with the event poster,
 * or with the event title when there is no poster.
 */
export function EventPoster({ event, sizes, priority }: EventPosterProps) {
	if (!event.poster) {
		return (
			<div className="absolute inset-0 flex items-center justify-center bg-ev-surface-dark-2 p-6 text-center text-2xl font-bold text-ev-text-on-dark">
				{event.title}
			</div>
		);
	}

	return (
		<Picture
			src={event.poster.src}
			sizes={sizes}
			alt={event.poster.alt}
			loading={priority ? "eager" : "lazy"}
			className="absolute inset-0 h-full w-full bg-ev-surface-dark-2 object-cover object-top"
		/>
	);
}
