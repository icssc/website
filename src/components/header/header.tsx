"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeaderContent } from "./header-content";

export function Header() {
	const pathname = usePathname();
	const largeHero = pathname === "/" || pathname === "/about";
	const [position, setPosition] = useState<"top" | "visible" | "hidden">("top");
	const [showNotice, setShowNotice] = useState(false);

	useEffect(() => {
		let previous = window.scrollY;
		function update() {
			const y = window.scrollY;
			setPosition(y <= 96 ? "top" : y < previous ? "visible" : "hidden");
			previous = y;
		}
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, []);

	useEffect(() => {
		const key = "nav-notify-dismissed:/board";
		if (pathname === "/board") localStorage.setItem(key, "1");
		setShowNotice(localStorage.getItem(key) !== "1");
	}, [pathname]);

	const atTop = position === "top";
	return (
		<header className={cn("pointer-events-none sticky top-0 z-50 w-full", largeHero && "h-0")}>
			<div
				className={cn(
					"pointer-events-auto motion-safe:transition-transform motion-safe:duration-200",
					!largeHero && "h-[85px]",
					atTop ? "pt-10" : "bg-ic-black py-4 shadow-xl",
					atTop && !largeHero
						? "bg-ic-white text-ic-black [--nav-accent:var(--color-ic-pink-strong)]"
						: "text-ic-white [--nav-accent:var(--color-ic-pink)]",
					position === "hidden" &&
						"-translate-y-full focus-within:translate-y-0",
				)}
			>
				<HeaderContent pathname={pathname} showNotice={showNotice} />
			</div>
		</header>
	);
}
