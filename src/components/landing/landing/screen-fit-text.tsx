"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface ScreenFitTextProps {
	className?: string;
	children: React.ReactNode;
}

export const ScreenFitText = ({ className, children }: ScreenFitTextProps) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const textRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		function resizeText() {
			const container = containerRef.current;
			const text = textRef.current;

			if (!container || !text) {
				return;
			}

			const containerWidth = container.offsetWidth - 24; // padding adjustment
			let min = 1;
			let max = 260;

			while (min <= max) {
				const mid = Math.floor((min + max) / 2);
				text.style.fontSize = `${mid}px`;

				if (text.offsetWidth <= containerWidth) {
					min = mid + 1;
				} else {
					max = mid - 1;
				}
			}

			text.style.fontSize = `${max}px`;
		}
		resizeText();

		window.addEventListener("resize", resizeText);
		return () => {
			window.removeEventListener("resize", resizeText);
		};
	}, []);

	return (
		<div
			className={cn("h-full w-full overflow-hidden", className)}
			ref={containerRef}
		>
			<span
				className="absolute mx-auto mb-4 whitespace-nowrap text-center tracking-tight"
				ref={textRef}
			>
				{children}
			</span>
		</div>
	);
};
