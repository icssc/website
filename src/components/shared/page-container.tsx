import { cn } from "@/lib/utils";

interface PageContainerProps {
	className?: string;
	children: React.ReactNode;
}

export function PageContainer({ className, children }: PageContainerProps) {
	return (
		<div
			className={cn(
				"mx-auto max-w-screen-3xl space-y-24 px-[clamp(1.25rem,5vw,2rem)] py-8 lg:px-16",
				className,
			)}
		>
			{children}
		</div>
	);
}
