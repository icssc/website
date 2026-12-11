"use client";

import { EventCard } from "./event-card";
import { EventQuickView } from "./event-quick-view";
import type { ClubEvent } from "./events-types";
import { EventsUpcoming } from "./events-upcoming";
import {
	getEventBySlug,
	getEventsByStatus,
	quarterToParam,
} from "./events-utils";
import { ALL_QUARTERS, QuarterChips } from "./quarter-chips";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Native history updates keep Next's useSearchParams in sync.
function setSearchParam(
	key: string,
	value: string | null,
	mode: "pushState" | "replaceState",
) {
	const params = new URLSearchParams(window.location.search);
	if (value === null) params.delete(key);
	else params.set(key, value);
	const query = params.toString();
	window.history[mode](
		null,
		"",
		window.location.pathname + (query ? `?${query}` : ""),
	);
}

export function EventsPage() {
	const searchParams = useSearchParams();
	const qParam = searchParams.get("q");
	const eventParam = searchParams.get("event");

	// Upcoming/past depends on the viewer's clock, not build time.
	const [events, setEvents] = useState<ReturnType<typeof getEventsByStatus>>();
	useEffect(() => setEvents(getEventsByStatus(Date.now())), []);

	// Whether the open modal was pushed onto history by a click here (vs. a
	// deep link), so closing can pop that entry instead of adding another.
	const openedHere = useRef(false);

	if (!events) {
		return <div className="min-h-[100svh]" aria-busy="true" />;
	}

	const { upcoming, past } = events;
	const quarters = Array.from(new Set(past.map((event) => event.quarter)));

	const selected =
		qParam === quarterToParam(ALL_QUARTERS)
			? ALL_QUARTERS
			: (quarters.find((q) => quarterToParam(q) === qParam) ??
				quarters[0] ??
				ALL_QUARTERS);
	const filtered =
		selected === ALL_QUARTERS
			? past
			: past.filter((e) => e.quarter === selected);

	const openEvent = eventParam ? getEventBySlug(eventParam) : undefined;

	const handleOpen = (event: ClubEvent) => {
		openedHere.current = true;
		setSearchParam("event", event.slug, "pushState");
	};

	const handleClose = () => {
		if (openedHere.current) {
			openedHere.current = false;
			window.history.back();
		} else {
			setSearchParam("event", null, "replaceState");
		}
	};

	const recapHref = (event: ClubEvent) =>
		`/events/${event.slug}${qParam ? `?q=${encodeURIComponent(qParam)}` : ""}`;

	return (
		<>
			<EventsUpcoming
				events={upcoming}
				onOpen={handleOpen}
				recapHref={recapHref}
			/>

			<section
				aria-labelledby="past-events-heading"
				className="bg-ev-bg-dark pb-20 pt-14 text-ev-text-on-dark"
			>
				<div className="ev-container">
					<div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
						<h2
							id="past-events-heading"
							className="text-[36px] font-bold leading-none sm:text-[44px]"
						>
							Past events
						</h2>
						<QuarterChips
							quarters={quarters}
							selected={selected}
							onSelect={(quarter) =>
								setSearchParam("q", quarterToParam(quarter), "replaceState")
							}
						/>
					</div>

					{filtered.length > 0 ? (
						<ul className="grid gap-[var(--space-grid-gap)] [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
							{filtered.map((event, i) => (
								<li key={event.slug}>
									<EventCard
										event={event}
										onOpen={handleOpen}
										recapHref={recapHref}
										priority={i < 4}
									/>
								</li>
							))}
						</ul>
					) : (
						<p className="py-16 text-center text-ev-muted-on-dark">
							No events this quarter.
						</p>
					)}
				</div>
			</section>

			<EventQuickView
				event={openEvent}
				onClose={handleClose}
				recapHref={recapHref}
			/>
		</>
	);
}
