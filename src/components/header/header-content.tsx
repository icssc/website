import Link from "next/link";
import Image from "next/image";
import { MobileNav } from "./mobile-nav";
import { NavLinks, type NavProps } from "./nav-links";

export function HeaderContent(props: NavProps) {
	return (
		<div className="mx-auto flex max-w-screen-3xl items-center justify-between px-5 sm:px-8 lg:px-16">
			<Link prefetch={false} href="/" aria-label="ICSSC Home">
				<Image
					src="/assets/brand/logo.svg"
					alt="ICSSC logo"
					width={45}
					height={45}
					className="aspect-square object-cover"
				/>
			</Link>
			<nav
				aria-label="Main navigation"
				className="hidden flex-row gap-5 md:flex lg:gap-8"
			>
				<NavLinks {...props} />
			</nav>
			<MobileNav {...props} />
		</div>
	);
}
