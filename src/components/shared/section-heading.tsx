import { cn } from "@/lib/utils";
import type React from "react";

interface SectionHeadingProps {
	title: React.ReactNode;
	subtitle?: React.ReactNode;
	subtitleClassName?: string;
}

export function SectionHeading({
	title,
	subtitle,
	subtitleClassName,
}: SectionHeadingProps) {
	return (
		<div className="space-y-2">
			<h2 className="text-4xl font-semibold leading-none lg:text-5xl">
				{title}
			</h2>

			{subtitle ? (
				<p
					className={cn(
						"text-pretty text-lg text-ic-muted lg:text-xl",
						subtitleClassName,
					)}
				>
					{subtitle}
				</p>
			) : null}
		</div>
	);
}
