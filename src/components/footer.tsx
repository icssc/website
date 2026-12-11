import { CONTACT_DATA } from "@/components/contact/contact-data";

export function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-auto flex min-h-24 justify-center p-3 text-ic-white">
			<div className="flex w-full max-w-screen-3xl flex-col items-center justify-center gap-y-2 rounded-md bg-ic-black px-3 py-3 text-sm sm:px-8 lg:flex-row lg:justify-between lg:px-16">
				<div className="text-center">
					&#169; {year} ICSSC. All Rights Reserved.
				</div>
				<div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4">
					<a className="inline-flex min-h-11 items-center" href="/privacy-policy">
						<p className="text-sm hidden md:flex">Privacy Policy</p>
						<p className="text-sm md:hidden">Privacy</p>
					</a>
					<a className="inline-flex min-h-11 items-center" href="/terms-of-service">
						<p className="text-sm hidden md:flex">Terms of Service</p>
						<p className="text-sm flex md:hidden">Terms</p>
					</a>
					{CONTACT_DATA.map(({ label, href, icon: Icon }) => (
						<a
							href={href}
							key={label}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
							className="inline-flex size-11 items-center justify-center"
						>
							<Icon className="size-5" aria-hidden="true" />
						</a>
					))}
				</div>
			</div>
		</footer>
	);
}
