import Image from "next/image";

export function Landing() {
	return (
		<div className="h-svh p-3">
			<div className="relative h-full overflow-hidden rounded-md bg-black">
				<Image
					src="/assets/landing/bonfire.jpg"
					alt="Students gathered around a bonfire at an ICSSC event"
					fill
					className="object-cover"
					priority
				/>
				<div className="absolute inset-0 bg-neutral-800/50" />
				<h1
					aria-label="ICS Student Council"
					className="absolute inset-x-0 bottom-8 mx-auto w-fit font-bold leading-[0.85] tracking-tight text-ic-pink text-[min(260px,calc((100vw-3rem)/2.95))] md:text-[min(260px,calc((100vw-3rem)/7.46))] lg:text-[min(260px,calc((100vw-7rem)/7.46))]"
				>
					<span className="md:hidden">
						ICSSC
					</span>
					<span className="hidden md:block">
						ICS<br />Student Council
					</span>
				</h1>
			</div>
		</div>
	);
}
