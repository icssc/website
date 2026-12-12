import { SiGithub } from "@icons-pack/react-simple-icons";
import { Picture } from "@/components/shared/picture";
import type { Project } from "./projects-data";

export const projectGridClass =
	"grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3";

export function ProjectCard({
	project,
	featured = false,
}: { project: Project; featured?: boolean }) {
	const href = featured ? "/projects" : project.projectLink;
	const image = (
		<Picture
			sizes="(min-width: 1280px) min(33.33vw - 59px, 518px), (min-width: 1024px) calc(50vw - 76px), (min-width: 640px) calc(50vw - 44px), calc(100vw - clamp(40px, 10vw, 64px))"
			src={`/assets${project.image}`}
			alt={href ? project.name : ""}
			width={800}
			height={800}
			className="h-full w-full object-cover object-top"
		/>
	);

	return (
		<>
			<div
				className={`group aspect-video overflow-hidden bg-neutral-800 ${featured ? "rounded-t-sm" : "rounded-t-md"}`}
			>
				{href ? (
					<a
						href={href}
						className="block h-full"
						target={featured ? undefined : "_blank"}
						rel={featured ? undefined : "noopener noreferrer"}
					>
						{image}
					</a>
				) : (
					image
				)}
			</div>
			<div>
				<div className="flex items-center justify-between text-lg transition-colors duration-300 ease-in-out">
					<p>{project.name}</p>
					{!featured && (
						<a
							href={project.githubLink}
							aria-label={`${project.name} on GitHub`}
							className="inline-flex size-11 items-center justify-center"
							target="_blank"
							rel="noopener noreferrer"
							referrerPolicy="no-referrer"
						>
							<SiGithub aria-hidden className="size-5" />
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
