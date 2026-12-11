"use client";

import { LANDING_EVENTS_DATA } from "./landing-events-data";
import Image from "next/image";
import { useEffect, useState } from "react";

export function LandingEventsCards() {
	const [scrolling, setScrolling] = useState(false);
	useEffect(() => setScrolling(true), []);

	const cards = LANDING_EVENTS_DATA.map((item) => (
		<li key={item.title} className="relative list-none">
			<Image
				src={`/assets/landing/${item.src}`}
				alt={item.title}
				width={450}
				height={300}
				className="aspect-video w-[350px] rounded-md object-cover lg:w-[450px]"
			/>

			<div className="absolute inset-0 flex flex-col items-center justify-center bg-ic-black/50 opacity-0 transition-opacity hover:opacity-100">
				<p className="text-xl font-medium">{item.title}</p>
				<p className="text-sm">{item.year}</p>
			</div>
		</li>
	));

	return (
		<div className="scroller relative z-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
			<ul
				className={`flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 hover:[animation-play-state:paused] ${scrolling ? "animate-scroll" : ""}`}
			>
				{cards}
				{scrolling && cards}
			</ul>
		</div>
	);
}
