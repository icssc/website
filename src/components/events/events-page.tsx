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
import { Suspense, useEffect, useRef, useState } from "react";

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

// Only the URL reader needs to wait for the client during static export.
function EventQuery({ onChange }: { onChange: (search: string) => void }) {
	const params = useSearchParams();
	useEffect(() => onChange(params.toString()), [params, onChange]);
	return null;
}

export function EventsPage({ buildTime }: { buildTime: number }) {
	const [search, setSearch] = useState("");
	const params = new URLSearchParams(search);
	const qParam = params.get("q");
	const eventParam = params.get("event");

	const [events, setEvents] = useState(() => getEventsByStatus(buildTime));
	useEffect(() => setEvents(getEventsByStatus(Date.now())), []);

	// Whether the open modal was pushed onto history by a click here (vs. a
	// deep link), so closing can pop that entry instead of adding another.
	const openedHere = useRef(false);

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
			<Suspense fallback={null}>
				<EventQuery onChange={setSearch} />
			</Suspense>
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
							tabIndex={-1}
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
										sizes="(min-width: 1164px) min(279px, 25vw - 31px), (min-width: 876px) calc((100vw - 96px) / 3), (min-width: 588px) calc(50vw - 34px), calc(100vw - 40px)"
										event={event}
										onOpen={handleOpen}
										recapHref={recapHref}
										priority={upcoming.length === 0 && i === 0}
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
