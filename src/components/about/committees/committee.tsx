"use client";

import { Picture } from "@/components/shared/picture";
import type { Committee as CommitteeInfo } from "./committee-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useId, useRef, useState } from "react";

export function Committee({
	name,
	description,
	image = "/about/general.jpg",
	imagePosition = "object-center",
	imageFit = "cover",
	members,
	chairs,
	leads = [],
}: CommitteeInfo) {
	const membersId = useId();
	const [showMore, setShowMore] = useState(false);
	const [isOverflowing, setIsOverflowing] = useState(false);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const checkOverflow = () => {
			const el = contentRef.current;
			if (el) {
				setIsOverflowing(el.scrollHeight > el.offsetHeight);
			}
		};

		checkOverflow();
		window.addEventListener("resize", checkOverflow);
		return () => window.removeEventListener("resize", checkOverflow);
	}, []);

	return (
		<div className="flex h-full flex-col justify-between space-y-4">
			<div className="space-y-4">
				<div className="space-y-1">
					<h3 className="text-2xl font-semibold lg:text-3xl">{name}</h3>
					<p className="text-pretty text-ic-muted">{description}</p>
				</div>
			</div>

			<div className="flex flex-col space-y-4">
				<div>
					<Picture
						sizes="(min-width: 1024px) min(1152px, 100vw - 128px), calc(100vw - clamp(40px, 10vw, 64px))"
						className={cn(
							"aspect-video max-h-96 w-full rounded-md shadow-md",
							// "contain" leaves empty space beside the photo, so give it a soft matte instead of black
							imageFit === "contain"
								? "bg-neutral-200 object-contain"
								: "bg-ic-black object-cover",
							imagePosition,
						)}
						src={`/assets${image}`}
						width={800}
						height={450}
						alt={`${name} committee`}
					/>
				</div>

				<div>
					<div>
						<span className="font-semibold">
							{chairs.length > 1 ? "Chairs" : "Chair"}:{" "}
						</span>
						{chairs.join(", ")}
					</div>
					{leads.length > 0 && (
						<div>
							<span className="font-semibold">
								{leads.length > 1 ? "Leads" : "Lead"}:{" "}
							</span>
							{leads.join(", ")}
						</div>
					)}
					<div
						id={membersId}
						ref={contentRef}
						className={cn("transition-all", !showMore && "line-clamp-2")}
					>
						<span className="font-semibold">Members: </span>
						{members.join(", ")}
					</div>

					{(isOverflowing || showMore) && (
						<Button
							variant="link"
							aria-controls={membersId}
							aria-expanded={showMore}
							aria-label={`${showMore ? "Show fewer" : "Show more"} ${name} committee members`}
							className="m-0 p-0 py-0 leading-none underline underline-offset-2"
							onClick={() => setShowMore((prev) => !prev)}
						>
							{showMore ? "Show Less" : "Show More"}
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}
