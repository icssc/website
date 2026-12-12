import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { HandshakeIcon, LibraryBigIcon, SunIcon } from "lucide-react";
import { Picture } from "@/components/shared/picture";

export function LandingAbout() {
	return (
		<SectionContainer className="flex flex-col justify-between gap-x-16 gap-y-8 space-y-0 lg:flex-row">
			<div className="flex flex-col gap-y-4">
				<div className="space-y-4">
					<SectionHeading
						title="Your ICS Community"
						subtitle="ICS Student Council, founded in 2010 at the University of California, Irvine, is a student-run
                        organization that serves ICS students. Our mission is to
                        deepen students' connections with the Donald Bren
                        School of Information and Computer Sciences."
					/>

					<div className="grid grid-cols-1 grid-rows-3 space-y-0 text-pretty text-lg">
						{[
							{ label: "Academic Support", Icon: LibraryBigIcon },
							{ label: "Social Events", Icon: SunIcon },
							{ label: "Professional Development", Icon: HandshakeIcon },
						].map(({ label, Icon }) => (
							<div key={label}>
								<Separator />
								<div className="my-2 flex space-x-4">
									<Icon className="stroke-[1.5]" />
									<p className="text-semibold">{label}</p>
								</div>
							</div>
						))}
					</div>
				</div>

				<Button
					render={
						<a href="/about" aria-label="Learn more about ICSSC">
							Learn More
						</a>
					}
					className="w-fit bg-ic-pink text-ic-black px-6 py-2 text-base no-underline hover:bg-ic-pink-hover"
				/>
			</div>

			<div className="flex max-h-60 w-full shrink-0 rounded-md shadow-md lg:max-h-[500px] lg:max-w-[50%]">
				<Picture
					sizes="(min-width: 1024px) min(50vw - 64px, 800px), calc(100vw - clamp(40px, 10vw, 64px))"
					src="/assets/landing/week.jpg"
					alt="Students attending an ICSSC general meeting"
					width={1600}
					height={1067}
					className="w-full rounded-md object-cover"
				/>
			</div>
		</SectionContainer>
	);
}
