import { NavLinks, type NavProps } from "./nav-links";
import { Button } from "@/components/ui/button";
import * as Dialog from "@radix-ui/react-dialog";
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
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger className="flex md:hidden" asChild>
				<Button
					className="size-10 p-0 hover:bg-ic-muted/10"
					variant="ghost"
					aria-label={open ? "Close menu" : "Open menu"}
				>
					<Icon className="aspect-square min-h-8 min-w-8 stroke-ic-pink" />
				</Button>
			</Dialog.Trigger>

			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
				<Dialog.Content className="left-[50%] top-[50%] z-50 max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] fixed flex h-full w-full min-w-full items-center overflow-y-auto rounded-none border-none bg-ic-black sm:rounded-none">
					<div className="hidden">
						<Dialog.Title>Mobile Nav</Dialog.Title>
						<Dialog.Description>Navigate</Dialog.Description>
					</div>
					<nav
						aria-label="Mobile navigation"
						className="flex w-full flex-col items-center gap-y-4"
					>
						<NavLinks {...props} onNavigate={() => setOpen(false)} />
					</nav>
					<Dialog.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
						<XIcon className="size-8 stroke-ic-pink" />
						<span className="sr-only">Close</span>
					</Dialog.Close>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
