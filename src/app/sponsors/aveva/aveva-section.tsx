import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";

export function AvevaSection({
	title,
	children,
}: { title: string; children: React.ReactNode }) {
	return (
		<SectionContainer className="space-y-12 px-0 lg:px-0">
			<SectionHeading title={title} />
			{children}
		</SectionContainer>
	);
}
