import { cn } from "@/lib/utils";
import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";

const variants = {
	default: "bg-primary text-primary-foreground hover:bg-primary/90",
	ghost: "hover:bg-accent hover:text-accent-foreground",
	link: "text-primary underline-offset-4 hover:underline",
};

type ButtonProps = Omit<ComponentProps<typeof SdkButton>, "className"> & {
	className?: string;
	variant?: keyof typeof variants;
};

export function Button({
	className,
	variant = "default",
	...props
}: ButtonProps) {
	return (
		<SdkButton
			className={cn(
				"site-control inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2",
				variants[variant],
				className,
			)}
			{...props}
		/>
	);
}
