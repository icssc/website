import { NavLinks, type NavProps } from "./nav-links";
import {
	Dialog,
	DialogBackdrop,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "@ui-sdk/react/dialog";
import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";

export function MobileNav(props: NavProps) {
	const [state, setState] = useState<"open" | "closed" | "link-selected">(
		"closed",
	);
	const open = state === "open";
	const duration = state === "link-selected" ? "duration-0" : "duration-150";

	useEffect(() => {
		if (!open) return;
		const desktop = window.matchMedia("(min-width: 48rem)");
		const closeOnDesktop = () => {
			if (desktop.matches) setState("closed");
		};
		desktop.addEventListener("change", closeOnDesktop);
		return () => desktop.removeEventListener("change", closeOnDesktop);
	}, [open]);

	return (
		<Dialog
			open={open}
			onOpenChange={(open) => setState(open ? "open" : "closed")}
		>
			<DialogTrigger
				className="site-control flex size-11 items-center justify-center rounded-md p-0 transition-colors hover:bg-ic-muted/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-(--nav-accent) focus-visible:ring-offset-2 md:hidden"
				aria-label="Open menu"
			>
				<MenuIcon className="size-8 stroke-(--nav-accent)" />
			</DialogTrigger>

			<DialogBackdrop
				className={`fixed inset-0 z-50 bg-black/80 transition-opacity starting:opacity-0 data-ending-style:opacity-0 ${duration}`}
			/>
			<DialogContent
				initialFocus="[data-slot=dialog-close]"
				className={`fixed inset-0 z-50 m-0 flex h-dvh max-h-none w-full max-w-none flex-col gap-4 overflow-y-auto rounded-none border-0 bg-ic-black px-6 py-16 [--nav-accent:var(--color-ic-pink)] shadow-lg transition starting:-translate-y-[2%] data-ending-style:-translate-y-[2%] starting:scale-95 data-ending-style:scale-95 starting:opacity-0 data-ending-style:opacity-0 ${duration}`}
			>
				<div className="sr-only">
					<DialogTitle>Site navigation</DialogTitle>
					<DialogDescription>Choose a page</DialogDescription>
				</div>
				<nav
					aria-label="Mobile navigation"
					className="my-auto flex w-full shrink-0 flex-col items-center gap-y-1 sm:gap-y-2"
				>
					<NavLinks {...props} onNavigate={() => setState("link-selected")} />
				</nav>
				<DialogClose className="site-control absolute right-3 top-3 flex size-11 items-center justify-center rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ic-pink focus:ring-offset-2 disabled:pointer-events-none data-open:bg-accent data-open:text-muted-foreground">
					<XIcon className="size-8 stroke-ic-pink" />
					<span className="sr-only">Close</span>
				</DialogClose>
			</DialogContent>
		</Dialog>
	);
}
