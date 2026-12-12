import type { ClubEvent } from "@/data/events";

const TZ = "America/Los_Angeles";

const laDateFormat = new Intl.DateTimeFormat("en-CA", {
	timeZone: TZ,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

// Without an explicit end time the event stays upcoming through the campus day.
export function eventEndMs(event: ClubEvent) {
	if (event.end) return Date.parse(event.end);
	const day = laDateFormat.format(new Date(event.start));
	const offset = event.start.slice(-6);
	return Date.parse(`${day}T23:59:59.999${offset}`);
}

export function quarterToParam(quarter: string) {
	return quarter.toLowerCase().replace(/\s+/g, "-");
}

export function hasRecap(event: ClubEvent) {
	return Boolean(event.albumUrl || event.photos?.length);
}

export function getSummary({ quarter, summary, description }: ClubEvent) {
	const max = 160;
	const text = `${quarter} · ${summary ?? description}`
		.replace(/\s+/g, " ")
		.trim();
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

export const eventDate = new Intl.DateTimeFormat("en-US", {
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

// Midnight represents an unknown start time in older event records.
function formatTime(iso: string) {
	const parts = timeParts.formatToParts(new Date(iso));
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
	const hour = get("hour");
	const minute = get("minute");
	const period = get("dayPeriod").toUpperCase();
	if (hour === "12" && minute === "00" && period === "AM") return null;
	return { label: minute === "00" ? hour : `${hour}:${minute}`, period };
}

export function formatEventWhen(event: ClubEvent) {
	const date = eventDate.format(new Date(event.start));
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
