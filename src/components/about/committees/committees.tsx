import { Committee } from "./committee";
import { COMMITTEE_DATA } from "./committee-data";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";

export function Committees() {
	return (
		<SectionContainer className="space-y-8">
			<SectionHeading
				title="Committees"
				subtitle="ICS Student Council has six committees to provide different ways for students to build experience and contribute to the community."
			/>

			<div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-12 gap-y-8 md:gap-y-16">
				{COMMITTEE_DATA.map((committee) => (
					<Committee key={committee.name} {...committee} />
				))}
			</div>
		</SectionContainer>
	);
}
