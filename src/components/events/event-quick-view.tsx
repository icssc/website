"use client";

import { Picture } from "@/components/shared/picture";
import { EventPoster } from "./event-poster";
import { buttonStyles } from "./events-styles";
import type { ClubEvent } from "./events-types";
import { formatEventWhen, hasRecap } from "./events-utils";
import {
	Dialog,
	DialogBackdrop,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogViewport,
} from "@ui-sdk/react/dialog";
import { ExternalLinkIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

interface EventQuickViewProps {
	/** The open event, or undefined when closed. */
	event: ClubEvent | undefined;
	onClose: () => void;
	/** Builds the detail-page link (so it can carry the current ?q=). */
	recapHref: (event: ClubEvent) => string;
}

export function EventQuickView({
	event,
	onClose,
	recapHref,
}: EventQuickViewProps) {
	// Keep rendering the last event while the close animation plays.
	const lastEvent = useRef(event);
	if (event) lastEvent.current = event;
	const shown = event ?? lastEvent.current;

	return (
		<Dialog open={Boolean(event)} onOpenChange={onClose}>
			<DialogBackdrop className="fixed inset-0 bg-black/[.72] transition-opacity duration-[160ms] starting:opacity-0 data-ending-style:opacity-0" />
			<DialogViewport className="grid place-items-center overflow-y-auto p-3 sm:p-6">
				{shown && (
					<DialogContent
						initialFocus="[data-slot=dialog-close]"
						finalFocus={() =>
							document.querySelector<HTMLElement>(
								`[data-event-card="${CSS.escape(shown.slug)}"]`,
							) ?? document.getElementById("past-events-heading")
						}
						className="ev-motion relative m-0 block w-full max-w-[920px] overflow-hidden rounded-2xl border-0 bg-ev-bg-light p-0 text-base text-ev-text shadow-2xl transition duration-[160ms] ease-out starting:scale-[.96] data-ending-style:scale-[.96] starting:opacity-0 data-ending-style:opacity-0"
					>
						<div className="flex max-h-[calc(100dvh-1.5rem)] flex-wrap overflow-y-auto overscroll-contain sm:max-h-[90dvh]">
							<QuickViewBody event={shown} recapHref={recapHref(shown)} />
						</div>

						<DialogClose
							aria-label="Close"
							className="site-control absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/90 text-ev-text shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ev-accent-strong"
						>
							<XIcon className="size-5" aria-hidden />
						</DialogClose>
					</DialogContent>
				)}
			</DialogViewport>
		</Dialog>
	);
}

function QuickViewBody({
	event,
	recapHref,
}: {
	event: ClubEvent;
	recapHref: string;
}) {
	const thumbs = event.photos?.slice(0, 3) ?? [];
	const moreHref = event.albumUrl ?? `${recapHref}#gallery`;

	return (
		<>
			<div className="relative max-h-[50vh] min-h-[min(320px,50vh)] flex-[1_1_280px] overflow-hidden bg-ev-surface-dark-2 sm:max-h-none">
				<EventPoster
					event={event}
					priority
					sizes="(min-width: 688px) min(420px, 50vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 24px)"
				/>
			</div>

			<div className="flex flex-[1_1_360px] flex-col p-6 sm:p-8">
				<p className="pr-12 text-sm font-semibold text-ev-accent-strong">
					{formatEventWhen(event)}
				</p>
				<DialogTitle className="mt-2 pr-12 text-inherit text-[30px] font-bold leading-tight">
					{event.title}
				</DialogTitle>
				<p className="mt-1 text-[15px] text-ev-muted">{event.location}</p>

				<DialogDescription className="mt-4 text-inherit wrap-anywhere whitespace-pre-line text-base leading-[1.55]">
					{event.description}
				</DialogDescription>

				{hasRecap(event) && (
					<>
						<div className="mt-6">
							<p className="text-xs font-bold uppercase tracking-[0.08em] text-ev-muted">
								From the album
							</p>
							<ul className="mt-2 grid grid-cols-4 gap-2">
								{thumbs.map((photo) => (
									<li key={photo.src}>
										<Picture
											src={photo.src}
											sizes="min(160px, 25vw - 24px)"
											alt={photo.alt}
											width={photo.width}
											height={photo.height}
											className="aspect-square w-full rounded-lg bg-ev-placeholder-light object-cover"
										/>
									</li>
								))}

								<li>
									<a
										href={moreHref}
										{...(event.albumUrl
											? { target: "_blank", rel: "noopener noreferrer" }
											: {})}
										className="flex aspect-square items-center justify-center rounded-lg bg-ev-text text-sm font-semibold text-ev-bg-light no-underline transition-colors hover:bg-black focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ev-accent-strong"
									>
										+ more
										<span className="sr-only">
											{event.albumUrl
												? " photos (opens Google Photos)"
												: " photos"}
										</span>
									</a>
								</li>
							</ul>
						</div>

						<div className="mt-auto flex flex-wrap gap-3 pt-6">
							<Link href={recapHref} className={buttonStyles.darkFilled}>
								Full recap
							</Link>
							{event.albumUrl && (
								<a
									href={event.albumUrl}
									target="_blank"
									rel="noopener noreferrer"
									className={buttonStyles.outlineLight}
								>
									<ExternalLinkIcon className="size-4" aria-hidden />
									Open Google Photos album
								</a>
							)}
						</div>
					</>
				)}
			</div>
		</>
	);
}
