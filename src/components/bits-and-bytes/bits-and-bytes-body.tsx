"use client";

import { motion } from "framer-motion";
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
		<motion.div
			className="relative flex flex-col items-center justify-center space-y-8 lg:w-1/2"
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.5, ease: "easeOut" }}
		>
			<div className="relative flex h-52 items-center justify-center overflow-hidden">
				<div className="absolute inset-0 -z-10 [background-size:20px_20px] [background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]" />
				<div className="pointer-events-none absolute inset-0 -z-10 bg-ic-white [mask-image:radial-gradient(circle_at_center,transparent_30%,black_70%)]" />

				<motion.img
					src={src}
					alt={title}
					width={500}
					height={200}
					className={`object-contain ${imageClassName}`}
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
				/>
			</div>

			<div className="space-y-2 text-center">
				<Link
					href={href}
					target="_blank"
					aria-label={`${title} - learn more`}
					className="text-3xl font-semibold transition-colors hover:text-ic-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ic-pink/60 focus-visible:ring-offset-2"
				>
					<motion.span
						whileHover={{ scale: 1.025 }}
						transition={{ duration: 0.2, ease: "easeOut" }}
						className="inline-block underline underline-offset-4"
					>
						{title}
					</motion.span>
					<LinkIcon
						aria-hidden
						className="ml-2 inline-block align-middle size-5 md:hidden"
					/>
				</Link>

				<p className="text-pretty">{description}</p>
			</div>
		</motion.div>
	);
}

export function BitsAndBytesBody() {
	return (
		<div className="flex flex-col items-start gap-x-16 lg:flex-row">
			{PROGRAM_FEATURES.map((feature) => (
				<FeatureCard key={feature.title} {...feature} />
			))}
		</div>
	);
}
