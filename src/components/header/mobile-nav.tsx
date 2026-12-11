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
	const [open, setOpen] = useState(false);
	const Icon = open ? XIcon : MenuIcon;

	useEffect(() => {
		function handleResize() {
			if (window.innerWidth >= 1024) {
				setOpen(false);
			}
		}

		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger
				className="site-control flex size-10 items-center justify-center rounded-md p-0 transition-colors hover:bg-ic-muted/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
				aria-label={open ? "Close menu" : "Open menu"}
			>
				<Icon className="size-8 stroke-ic-pink" />
			</DialogTrigger>

			<DialogBackdrop className="fixed inset-0 z-50 bg-black/80 transition-opacity duration-[160ms] data-starting-style:opacity-0 data-ending-style:opacity-0" />
			<DialogContent
				initialFocus="[data-slot=dialog-close]"
				className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none flex-row items-center gap-4 overflow-y-auto rounded-none border-0 bg-ic-black p-6 shadow-lg transition duration-200 data-starting-style:-translate-y-[2%] data-ending-style:-translate-y-[2%] data-starting-style:scale-95 data-ending-style:scale-95 data-starting-style:opacity-0 data-ending-style:opacity-0"
			>
				<div className="hidden">
					<DialogTitle>Mobile Nav</DialogTitle>
					<DialogDescription>Navigate</DialogDescription>
				</div>
				<nav
					aria-label="Mobile navigation"
					className="flex w-full flex-col items-center gap-y-4"
				>
					<NavLinks {...props} onNavigate={() => setOpen(false)} />
				</nav>
				<DialogClose className="site-control absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-open:bg-accent data-open:text-muted-foreground">
					<XIcon className="size-8 stroke-ic-pink" />
					<span className="sr-only">Close</span>
				</DialogClose>
			</DialogContent>
		</Dialog>
	);
}
