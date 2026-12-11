import { SiGithub } from "@icons-pack/react-simple-icons";
import { GraduationCapIcon, HeartIcon } from "lucide-react";

const PROJECT_INFO = [
	{
		title: "Open Source",
		description:
			"All of our projects are proudly open source and on our Github",
		icon: SiGithub,
	},
	{
		title: "Loved by Anteaters",
		description:
			"Our projects are trusted and used by tens of thousands of UCI students",
		icon: HeartIcon,
	},
	{
		title: "Built by Students",
		description:
			"ICSSC Projects is student-led; we recruit new designers and developers every year",
		icon: GraduationCapIcon,
	},
];
export function ProjectsInfo() {
	return (
		<div className="grid grid-cols-1 items-start gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
			{PROJECT_INFO.map(({ title, description, icon: Icon }) => (
				<div
					className="flex flex-col items-center justify-center space-y-1 last:col-span-1 last:mx-auto sm:last:col-span-2 sm:last:max-w-[75%] xl:last:col-span-1 xl:last:max-w-full"
					key={title}
				>
					<div className="flex flex-col items-center space-y-1">
						<Icon className="size-8" fill="black" />
						<p className="text-2xl font-semibold">{title}</p>
					</div>

					<p className="w-3/4 text-pretty text-center text-ic-muted">
						{description}
					</p>
				</div>
			))}
		</div>
	);
}
