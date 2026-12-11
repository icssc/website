import Image from "next/image";
import { MobileNav } from "./mobile-nav";
import { NavLinks, type NavProps } from "./nav-links";

export function HeaderContent(props: NavProps) {
	return (
		<div className="mx-auto flex max-w-screen-3xl items-center justify-between px-8 lg:px-16">
			<a href="/" aria-label="ICSSC Home">
				<Image
					src="/assets/brand/logo.svg"
					alt="ICSSC logo"
					width={45}
					height={45}
					className="aspect-square object-cover"
				/>
			</a>
			<nav
				aria-label="Main navigation"
				className="hidden flex-row space-x-8 md:flex"
			>
				<NavLinks {...props} />
			</nav>
			<MobileNav {...props} />
		</div>
	);
}
