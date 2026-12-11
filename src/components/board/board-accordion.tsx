"use client";

import { Accordion } from "@ui-sdk/react/accordion";
import type { KeyboardEvent, ReactNode } from "react";

function navigateYears(event: KeyboardEvent<HTMLDivElement>) {
	const triggers = Array.from(
		event.currentTarget.querySelectorAll<HTMLButtonElement>(
			"[data-slot='accordion-trigger']",
		),
	);
	const index = triggers.indexOf(event.target as HTMLButtonElement);
	if (index === -1) return;

	const last = triggers.length - 1;
	const next = {
		Home: 0,
		End: last,
		ArrowDown: index === last ? 0 : index + 1,
		ArrowUp: index === 0 ? last : index - 1,
	}[event.key];
	if (typeof next !== "number") return;
	event.preventDefault();
	triggers[next].focus();
}

export function BoardAccordion({ children }: { children: ReactNode }) {
	return (
		<Accordion
			aria-label="Past Board"
			onKeyDown={navigateYears}
			className="max-w-none border-0"
		>
			{children}
		</Accordion>
	);
}
