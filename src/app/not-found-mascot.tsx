"use client";

import { cn } from "@/lib/utils";
import { type ReactNode, useEffect, useState } from "react";

export function NotFoundMascot({ children }: { children: ReactNode }) {
	const [flipped, setFlipped] = useState(false);

	useEffect(() => {
		function handleMouseMove(event: MouseEvent) {
			setFlipped(event.clientX < window.innerWidth / 2);
		}
		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	return (
		<div
			className={cn(
				"motion-safe:transition-transform motion-safe:delay-75 motion-safe:duration-300",
				flipped && "motion-safe:-scale-x-100",
			)}
		>
			{children}
		</div>
	);
}
