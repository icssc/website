import { SPONSORS } from "./sponsors-data";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Picture } from "@/components/shared/picture";

export function LandingSponsors() {
	return (
		<SectionContainer>
			<SectionHeading
				title="Our Sponsors"
				subtitle="    Our sponsors enable ICSSC to support students and create
                    exceptional opportunities at the
                    University&nbsp;of&nbsp;California,&nbsp;Irvine."
			/>

			<div className="flex w-full flex-wrap justify-center gap-16">
				{SPONSORS.map((sponsor) => (
					<div
						className="flex w-3/4 max-w-80 items-center justify-center lg:w-1/3"
						key={sponsor.title}
					>
						<Picture
							sizes="min(300px, 75vw - 30px)"
							src={`/assets${sponsor.image}`}
							alt={sponsor.title}
							width={300}
							height={300}
						/>
					</div>
				))}
			</div>
		</SectionContainer>
	);
}
