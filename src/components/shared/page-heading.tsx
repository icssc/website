import type React from "react";

interface PageHeadingProps {
	title: React.ReactNode;
	subtitle: React.ReactNode;
}

export function PageHeading({ title, subtitle }: PageHeadingProps) {
	return (
		<div className="space-y-2">
			<h1 className="text-5xl font-semibold leading-none lg:text-6xl">
				{title}
			</h1>

			<p className="text-pretty text-lg text-ic-muted lg:text-xl">{subtitle}</p>
		</div>
	);
}
