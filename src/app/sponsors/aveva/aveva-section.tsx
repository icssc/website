"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "motion/react";

export function FadeUp({
	children,
	className,
	delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 10 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-100px" }}
			transition={{ duration: 0.4, ease: "easeOut", delay }}
		>
			{children}
		</motion.div>
	);
}

export function AvevaSection({
	title,
	children,
}: { title: string; children: React.ReactNode }) {
	return (
		<SectionContainer className="space-y-12 px-0 lg:px-0">
			<FadeUp>
				<SectionHeading title={title} />
			</FadeUp>
			{children}
		</SectionContainer>
	);
}
