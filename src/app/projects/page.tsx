import { ProjectsGrid } from "@/components/projects/projects-grid";
import { ProjectsInfo } from "@/components/projects/projects-info";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

export const metadata = { title: "Projects · ICS Student Council" };

export default function Page() {
	return (
		<PageContainer>
			<PageHeading
				title="Projects"
				subtitle={
					<>
						ICSSC actively develops and maintains software projects that benefit
						the UCI community. We encourage contributions to our projects via
						our{" "}
						<a
							href="https://www.github.com/icssc"
							target="_blank"
							rel="noopener noreferrer"
						>
							Github
						</a>
						.
					</>
				}
			/>

			<ProjectsInfo />

			<ProjectsGrid />
		</PageContainer>
	);
}
