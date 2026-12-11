"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function BackLink({ href = "/events" }: { href?: string }) {
	return (
		<Link
			href={href}
			className="inline-flex min-h-11 items-center font-semibold text-ev-accent no-underline hover:underline"
		>
			← All events
		</Link>
	);
}

function FilteredBackLink() {
	const quarter = useSearchParams().get("q");
	return (
		<BackLink
			href={quarter ? `/events?q=${encodeURIComponent(quarter)}` : "/events"}
		/>
	);
}

export function EventBackLink() {
	return (
		<Suspense fallback={<BackLink />}>
			<FilteredBackLink />
		</Suspense>
	);
}
