"use client";

import { useEffect, useState } from "react";

/** "Past event · Fall 2026" / "Upcoming · Fall 2026", decided on the viewer's clock. */
export function EventStatusPill({
	end,
	quarter,
}: { end: number; quarter: string }) {
	const [status, setStatus] = useState<string | null>(null);

	useEffect(() => {
		setStatus(Date.now() < end ? "Upcoming" : "Past event");
	}, [end]);

	return (
		<span className="inline-flex min-h-8 items-center rounded-pill bg-ev-surface-dark-2 px-3.5 text-sm font-semibold text-ev-text-on-dark">
			{status ? `${status} · ${quarter}` : quarter}
		</span>
	);
}
