import { Separator as SdkSeparator } from "@ui-sdk/react/separator";

export function Separator() {
	return (
		<SdkSeparator
			decorative
			aria-hidden="true"
			className="h-px w-full shrink-0 bg-ic-muted/50"
		/>
	);
}
