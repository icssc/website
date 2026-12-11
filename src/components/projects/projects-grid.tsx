import { PROJECTS_DATA } from "./projects-data";
import { ProjectCard, projectGridClass } from "./project-card";

export function ProjectsGrid() {
	return (
		<div className={projectGridClass}>
			{PROJECTS_DATA.map((project) => (
				<div key={project.name} className="space-y-4">
					<ProjectCard project={project} />
				</div>
			))}
		</div>
	);
}
