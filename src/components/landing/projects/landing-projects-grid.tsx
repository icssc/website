import { PROJECTS_DATA } from "@/components/projects/projects-data";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
	ProjectCard,
	projectGridClass,
} from "@/components/projects/project-card";

export function LandingProjectsGrid() {
	return (
		<SectionContainer>
			<SectionHeading
				title="Open Source Projects"
				subtitle="Proudly open source. Used by tens of thousands. Designed and
                    developed by students."
			/>

			<div className={projectGridClass}>
				{PROJECTS_DATA.slice(0, 3).map((project) => (
					<div key={project.name} className="space-y-4">
						<ProjectCard project={project} featured />
					</div>
				))}
			</div>

			<div className="text-center">
				<a href="/projects">
					<p className="text-xl font-medium">See all of our projects &rarr;</p>
				</a>
			</div>
		</SectionContainer>
	);
}
