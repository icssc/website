"use client";

import { Picture } from "@/components/shared/picture";
import { Button } from "@ui-sdk/react/button";
import { buttonStyles } from "@/components/events/events-styles";
import type { ClubEvent } from "@/components/events/events-types";
import {
	Dialog,
	DialogBackdrop,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@ui-sdk/react/dialog";
import {
	ChevronLeftIcon,
	ChevronRightIcon,
	ExternalLinkIcon,
	ImagesIcon,
	XIcon,
} from "lucide-react";
import { useRef, useState } from "react";

const SWIPE_THRESHOLD_PX = 50;

const iconButton =
	"site-control flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ev-accent";

export function EventGallery({ event }: { event: ClubEvent }) {
	const photos = event.photos ?? [];
	const [index, setIndex] = useState<number | null>(null);
	const lastIndex = useRef(0);
	const triggers = useRef<(HTMLButtonElement | null)[]>([]);
	const touchStartX = useRef<number | null>(null);

	if (photos.length === 0 && !event.albumUrl) return null;

	if (index !== null) lastIndex.current = index;
	const current = photos[lastIndex.current];

	const step = (delta: number) =>
		setIndex((i) =>
			i === null ? i : (i + delta + photos.length) % photos.length,
		);

	const albumButton = event.albumUrl && (
		<a
			href={event.albumUrl}
			target="_blank"
			rel="noopener noreferrer"
			className={buttonStyles.outlineLight}
		>
			Open full album
			<ExternalLinkIcon className="size-4" aria-hidden />
		</a>
	);

	return (
		<section
			id="gallery"
			aria-labelledby="gallery-heading"
			className="scroll-mt-6 bg-ev-bg-light pb-24 pt-14 text-ev-text"
		>
			<div className="ev-container">
				<div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
					<div>
						<h2
							id="gallery-heading"
							className="text-[36px] font-bold leading-none sm:text-[44px]"
						>
							Photos
						</h2>
					</div>
					{photos.length > 0 && albumButton}
				</div>

				{/* Album only (no curated photos yet): a prominent link out */}
				{photos.length === 0 && event.albumUrl && (
					<a
						href={event.albumUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="group flex flex-wrap items-center justify-between gap-6 rounded-card border border-ev-placeholder-light bg-white p-6 no-underline transition-colors hover:border-ev-text focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ev-accent-strong sm:p-8"
					>
						<span className="flex items-center gap-5">
							<span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ev-bg-dark text-ev-accent">
								<ImagesIcon className="size-7" aria-hidden />
							</span>
							<span>
								<span className="block text-xl font-bold text-ev-text">
									See every photo from {event.title}
								</span>
								<span className="mt-1 block text-ev-muted">
									The full album lives on Google Photos.
								</span>
							</span>
						</span>
						<span className={buttonStyles.darkFilled}>
							Open album
							<ExternalLinkIcon className="size-4" aria-hidden />
							<span className="sr-only">
								{" "}
								(opens Google Photos in a new tab)
							</span>
						</span>
					</a>
				)}

				{photos.length > 0 && (
					<ul className="[column-gap:14px] [columns:3_260px]">
						{photos.map((photo, i) => (
							<li key={photo.src} className="mb-3.5 break-inside-avoid">
								<Button
									type="button"
									ref={(el) => {
										triggers.current[i] = el;
									}}
									onClick={() => setIndex(i)}
									className="site-control block w-full overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ev-accent-strong"
								>
									<span className="sr-only">
										Open photo {i + 1} of {photos.length}
									</span>
									<Picture
										src={photo.src}
										sizes="(min-width: 848px) min(391px, (100vw - 68px) / 3), (min-width: 574px) calc(50vw - 27px), calc(100vw - 40px)"
										alt={photo.alt}
										width={photo.width}
										height={photo.height}
										loading={i < 3 ? "eager" : "lazy"}
										className="block h-auto w-full bg-ev-placeholder-light"
									/>
								</Button>
							</li>
						))}
					</ul>
				)}
			</div>

			{photos.length > 0 && current && (
				<Dialog
					open={index !== null}
					onOpenChange={(open) => {
						if (!open) setIndex(null);
					}}
				>
					<DialogBackdrop className="fixed inset-0 z-50 bg-black/90 transition-opacity duration-[160ms] data-starting-style:opacity-0 data-ending-style:opacity-0" />
					<DialogContent
						onKeyDown={(e) => {
							if (e.key === "ArrowLeft") step(-1);
							if (e.key === "ArrowRight") step(1);
						}}
						onTouchStart={(e) => {
							touchStartX.current = e.touches[0]?.clientX ?? null;
						}}
						onTouchEnd={(e) => {
							const start = touchStartX.current;
							const end = e.changedTouches[0]?.clientX;
							touchStartX.current = null;
							if (start == null || end == null) return;
							if (end - start > SWIPE_THRESHOLD_PX) step(-1);
							if (start - end > SWIPE_THRESHOLD_PX) step(1);
						}}
						onClick={(e) => {
							// The content fills the screen, so treat clicks on its
							// empty backdrop area like an overlay click.
							if (e.target === e.currentTarget) setIndex(null);
						}}
						finalFocus={() => triggers.current[lastIndex.current]}
						className="ev-motion fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none flex-col items-center justify-center gap-4 rounded-none border-0 bg-transparent p-4 shadow-none outline-none transition duration-[160ms] data-starting-style:scale-[.96] data-ending-style:scale-[.96] data-starting-style:opacity-0 data-ending-style:opacity-0 sm:px-20"
					>
						<DialogTitle className="sr-only">{event.title} photos</DialogTitle>
						<DialogDescription className="sr-only">
							Use the left and right arrow keys to move between photos.
						</DialogDescription>

						<Picture
							key={current.src}
							src={current.src}
							loading="eager"
							sizes="(min-width: 640px) calc(100vw - 160px), calc(100vw - 32px)"
							alt={current.alt}
							width={current.width}
							height={current.height}
							className="h-auto max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
						/>

						<p aria-live="polite" className="text-sm font-semibold text-white">
							{lastIndex.current + 1} / {photos.length}
						</p>

						{photos.length > 1 && (
							<>
								<Button
									type="button"
									aria-label="Previous photo"
									onClick={() => step(-1)}
									className={`${iconButton} absolute left-3 top-1/2 -translate-y-1/2 sm:left-6`}
								>
									<ChevronLeftIcon className="size-6" aria-hidden />
								</Button>
								<Button
									type="button"
									aria-label="Next photo"
									onClick={() => step(1)}
									className={`${iconButton} absolute right-3 top-1/2 -translate-y-1/2 sm:right-6`}
								>
									<ChevronRightIcon className="size-6" aria-hidden />
								</Button>
							</>
						)}

						<DialogClose
							aria-label="Close"
							className={`${iconButton} absolute right-3 top-3 sm:right-6 sm:top-6`}
						>
							<XIcon className="size-6" aria-hidden />
						</DialogClose>
					</DialogContent>
				</Dialog>
			)}
		</section>
	);
}
