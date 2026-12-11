"use client";

import { PROJECTS_DATA } from "./projects-data";
import { ProjectCard, projectGridClass } from "./project-card";
import { motion } from "motion/react";

export function ProjectsGrid() {
	return (
		<motion.div
			className={projectGridClass}
			initial="hidden"
			animate="show"
			variants={{
				hidden: { opacity: 0 },
				show: {
					opacity: 1,
					transition: {
						staggerChildren: 0.1,
						staggerDirection: 1,
					},
				},
			}}
		>
			{PROJECTS_DATA.map((project) => (
				<motion.div
					key={project.name}
					className="space-y-4"
					variants={{
						hidden: { opacity: 0, y: 20 },
						show: { opacity: 1, y: 0 },
					}}
					transition={{
						duration: 0.6,
						ease: "easeOut",
					}}
				>
					<ProjectCard project={project} />
				</motion.div>
			))}
		</motion.div>
	);
}
