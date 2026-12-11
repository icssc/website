import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV_DATA = [
	{
		link: "/about",
		name: "About",
	},
	{
		link: "/bits-and-bytes",
		name: "Bits & Bytes",
		notify: "Join Bits & Bytes!",
	},
	{
		link: "/board",
		name: "Board",
	},
	{
		link: "/events",
		name: "Events",
	},
	{
		link: "/projects",
		name: "Projects",
	},
	{
		link: "https://icssc.link/newsletter",
		name: "Newsletter",
	},
	{
		link: "/contact",
		name: "Contact",
	},
];

export type NavProps = { pathname: string; showNotice: boolean };

export function NavLinks({
	pathname,
	showNotice,
	onNavigate,
}: NavProps & {
	onNavigate?: () => void;
}) {
	const mobile = Boolean(onNavigate);
	return NAV_DATA.map(({ name, link, notify }) => {
		const external = link.startsWith("https://");
		const notice = showNotice && notify;
		const dot = notice && (
			<span
				className={
					mobile
						? "absolute -right-3 -top-0.5 flex size-2.5"
						: "absolute -right-2.5 -top-0.5 flex size-2"
				}
			>
				<span className="absolute size-full motion-safe:animate-ping [animation-iteration-count:3] rounded-full bg-red-400 opacity-75" />
				<span
					className={cn(
						"relative rounded-full bg-red-500",
						mobile ? "size-2.5" : "size-2",
					)}
				/>
			</span>
		);

		return (
			<Link
				key={link}
				href={link}
				prefetch={false}
				aria-current={pathname === link ? "page" : undefined}
				target={external ? "_blank" : undefined}
				rel={external ? "noopener noreferrer" : undefined}
				onClick={onNavigate}
				className={cn(
					"relative flex items-center no-underline transition-colors hover:text-(--nav-accent)",
					mobile ? "min-h-11 flex-col justify-center text-ic-white" : "group",
					pathname === link && "font-semibold text-(--nav-accent) underline",
				)}
			>
				<span className={mobile ? "relative text-center text-2xl" : "text-lg"}>
					{name}
					{mobile && dot}
				</span>
				{!mobile && dot}
				{notice && (
					<span
						className={
							mobile
								? "mt-1 text-xs font-medium text-red-400"
								: "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ic-black px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
						}
					>
						{notice}
					</span>
				)}
			</Link>
		);
	});
}
