import { SiGithub } from "@icons-pack/react-simple-icons";
import Image from "next/image";
import type { Project } from "./projects-data";

export const projectGridClass =
	"grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3";

export function ProjectCard({
	project,
	featured = false,
}: { project: Project; featured?: boolean }) {
	const image = {
		src: `/assets${project.image}`,
		alt: project.name,
		width: 800,
		height: 800,
		className: "h-full w-full object-cover object-top",
	};

	return (
		<>
			<div
				className={`group aspect-video overflow-hidden bg-neutral-800 ${featured ? "rounded-t-sm" : "rounded-t-md"}`}
			>
				{featured ? (
					<a href="/projects" className="flex h-full">
						<Image {...image} />
					</a>
				) : (
					<a
						href={project.projectLink ?? ""}
						className={`flex h-full ${project.projectLink ? "peer cursor-pointer" : "pointer-events-none"}`}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Image {...image} loading="eager" />
					</a>
				)}
			</div>
			<div>
				<div className="flex items-center justify-between text-lg transition-colors duration-300 ease-in-out">
					<p>{project.name}</p>
					{!featured && (
						<a
							href={project.githubLink}
							target="_blank"
							rel="noopener noreferrer"
							referrerPolicy="no-referrer"
						>
							<SiGithub className="size-5" />
						</a>
					)}
				</div>
				<div className="text-pretty text-base text-ic-muted">
					{project.description}
				</div>
			</div>
		</>
	);
}
