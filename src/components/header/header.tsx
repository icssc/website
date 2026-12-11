"use client";

import { cn } from "@/lib/utils";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeaderContent } from "./header-content";

function ScrollHeader({ children }: { children: React.ReactNode }) {
	const [visible, setVisible] = useState(false);
	const { scrollY, scrollYProgress } = useScroll();
	useMotionValueEvent(scrollYProgress, "change", (current) => {
		const previous = scrollYProgress.getPrevious();
		setVisible(scrollY.get() > 96 && (!previous || current < previous));
	});

	return (
		<motion.div
			initial={{ opacity: 1, y: -100 }}
			animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
			transition={{ duration: 0.2 }}
			className="fixed inset-x-0 z-50 mx-auto bg-ic-black py-4 text-ic-white shadow-xl"
		>
			{children}
		</motion.div>
	);
}

export function Header() {
	const pathname = usePathname();
	const largeHero = pathname === "/" || pathname === "/about";
	const [showNotice, setShowNotice] = useState(false);

	useEffect(() => {
		const key = "nav-notify-dismissed:/board";
		if (pathname === "/board") localStorage.setItem(key, "1");
		setShowNotice(localStorage.getItem(key) !== "1");
	}, [pathname]);

	const content = <HeaderContent pathname={pathname} showNotice={showNotice} />;
	return (
		<header className="mx-auto w-full max-w-screen-3xl">
			<ScrollHeader>{content}</ScrollHeader>
			<div
				className={cn(
					"z-50 w-full max-w-full bg-transparent pt-10",
					largeHero
						? "absolute left-0 top-0 text-ic-white"
						: "max-w-screen-3xl text-ic-black",
				)}
			>
				{content}
			</div>
		</header>
	);
}
