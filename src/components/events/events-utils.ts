import { EVENTS_DATA } from "@/components/events/events-data";
import type { ClubEvent } from "@/components/events/events-types";

/** All dates are shown in campus time, regardless of the viewer's timezone. */
const TZ = "America/Los_Angeles";

const laDateFormat = new Intl.DateTimeFormat("en-CA", {
	timeZone: TZ,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

/**
 * Events with no explicit `end` stay "upcoming" until the end of the day
 * they happen on (campus time), matching the previous site behaviour.
 */
export function eventEndMs(event: ClubEvent) {
	if (event.end) return Date.parse(event.end);
	const day = laDateFormat.format(new Date(event.start)); // YYYY-MM-DD
	const offset = event.start.slice(-6); // e.g. -08:00
	return Date.parse(`${day}T23:59:59.999${offset}`);
}

const byStart = (a: ClubEvent, b: ClubEvent) =>
	Date.parse(a.start) - Date.parse(b.start);

export function getEventsByStatus(now: number) {
	const upcoming: ClubEvent[] = [];
	const past: ClubEvent[] = [];
	for (const event of EVENTS_DATA) {
		if (now < eventEndMs(event)) upcoming.push(event);
		else past.push(event);
	}
	return {
		upcoming: upcoming.sort(byStart),
		past: past.sort((a, b) => byStart(b, a)),
	};
}

export function getEventBySlug(slug: string) {
	return EVENTS_DATA.find((event) => event.slug === slug);
}

export function getAdjacentEvents(event: ClubEvent) {
	const sorted = [...EVENTS_DATA].sort(byStart);
	const index = sorted.indexOf(event);
	return { prev: sorted[index - 1], next: sorted[index + 1] };
}

/** "Fall 2026" -> "fall-2026" (used for ?q=) */
export function quarterToParam(quarter: string) {
	return quarter.toLowerCase().replace(/\s+/g, "-");
}

/**
 * Events with an album (or curated photos) have a recap worth visiting:
 * their cards link straight to /events/<slug> instead of opening the modal.
 */
export function hasRecap(event: ClubEvent) {
	return Boolean(event.albumUrl || event.photos?.length);
}

export function getSummary(event: ClubEvent, max = 160) {
	if (event.summary) return event.summary;
	const text = event.description.replace(/\s+/g, " ").trim();
	if (text.length <= max) return text;
	const cut = text.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const badgeMonth = new Intl.DateTimeFormat("en-US", {
	timeZone: TZ,
	month: "short",
});
const badgeDay = new Intl.DateTimeFormat("en-US", {
	timeZone: TZ,
	day: "numeric",
});

export function getDateBadge(event: ClubEvent) {
	const d = new Date(event.start);
	return { month: badgeMonth.format(d), day: badgeDay.format(d) };
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
	timeZone: TZ,
	weekday: "short",
	month: "short",
	day: "numeric",
	year: "numeric",
});
const timeParts = new Intl.DateTimeFormat("en-US", {
	timeZone: TZ,
	hour: "numeric",
	minute: "2-digit",
	hour12: true,
});

/** { label: "4:30", period: "PM" }, or null for midnight (legacy "time unknown"). */
function formatTime(iso: string) {
	const parts = timeParts.formatToParts(new Date(iso));
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
	const hour = get("hour");
	const minute = get("minute");
	const period = get("dayPeriod").toUpperCase();
	if (hour === "12" && minute === "00" && period === "AM") return null;
	return { label: minute === "00" ? hour : `${hour}:${minute}`, period };
}

/** "Sat, Nov 14, 2026 · 11 AM–4:30 PM" (campus time) */
export function formatEventWhen(event: ClubEvent) {
	const date = dateFormat.format(new Date(event.start));
	const start = formatTime(event.start);
	if (!start) return date;
	const end = event.end ? formatTime(event.end) : null;
	if (!end) return `${date} · ${start.label} ${start.period}`;
	const startText =
		start.period === end.period
			? start.label
			: `${start.label} ${start.period}`;
	return `${date} · ${startText}–${end.label} ${end.period}`;
}
