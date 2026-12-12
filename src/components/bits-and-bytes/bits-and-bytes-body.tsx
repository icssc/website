import { Picture } from "@/components/shared/picture";
import { Link as LinkIcon } from "lucide-react";
import Link from "next/link";

import { PROGRAM_FEATURES } from "./program-features";

function FeatureCard({
	src,
	title,
	description,
	imageClassName,
	href,
}: (typeof PROGRAM_FEATURES)[number]) {
	return (
		<div className="relative flex flex-col items-center justify-center space-y-8 lg:w-1/2">
			<div className="relative flex h-52 items-center justify-center overflow-hidden">
				<div className="absolute inset-0 -z-10 [background-size:20px_20px] [background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]" />
				<div className="pointer-events-none absolute inset-0 -z-10 bg-ic-white [mask-image:radial-gradient(circle_at_center,transparent_30%,black_70%)]" />

				<Picture
					sizes="min(500px, 100vw - 40px)"
					src={src}
					alt=""
					width={500}
					height={200}
					className={`object-contain ${imageClassName}`}
				/>
			</div>

			<div className="text-center">
				<Link
					href={href}
					target="_blank"
					aria-label={`${title} - learn more`}
					className="text-3xl font-semibold transition-colors hover:text-ic-pink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ic-pink-strong focus-visible:ring-offset-2"
				>
					{title}
					<LinkIcon
						aria-hidden
						className="ml-2 inline-block align-middle size-5 md:hidden"
					/>
				</Link>

				<p className="mt-2 text-pretty">{description}</p>
			</div>
		</div>
	);
}

export function BitsAndBytesBody() {
	return (
		<div className="flex flex-col items-start gap-x-16 gap-y-8 lg:flex-row">
			{PROGRAM_FEATURES.map((feature) => (
				<FeatureCard key={feature.title} {...feature} />
			))}
		</div>
	);
}
