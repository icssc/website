"use client";

import { PageContainer } from "@/components/shared/page-container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Page() {
	const [flipped, setFlipped] = useState(false);

	useEffect(() => {
		function handleMouseMove(e: MouseEvent) {
			const isLeftSide = e.clientX < window.innerWidth / 2;
			setFlipped(isLeftSide);
		}
		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	return (
		<PageContainer className="mt-32 flex h-full flex-col items-center justify-center space-y-8">
			<Image
				src="/assets/anteater-laptop.webp"
				alt="UCI Anteater mascot with laptop"
				width={300}
				height={300}
				className={cn(
					flipped ? "scale-x-[-1]" : "scale-x-[1]",
					"motion-safe:transition-transform motion-safe:delay-75 motion-safe:duration-300 motion-reduce:scale-100",
				)}
			/>

			<div className="flex flex-col items-center">
				<h1 className="text-balance text-center text-5xl font-semibold tracking-tight">
					Page Not Found
				</h1>
				<Button
					variant="link"
					className="no-underline"
					render={<a href="/">Return Home</a>}
				/>
			</div>
		</PageContainer>
	);
}
