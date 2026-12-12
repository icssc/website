import { PageContainer } from "@/components/shared/page-container";
import { Picture } from "@/components/shared/picture";
import { Button } from "@/components/ui/button";
import { NotFoundMascot } from "./not-found-mascot";

export default function Page() {
	return (
		<PageContainer className="mt-32 flex h-full flex-col items-center justify-center space-y-8">
			<NotFoundMascot>
				<Picture
					sizes="min(300px, 100vw - 40px)"
					src="/assets/anteater-laptop.png"
					alt="UCI Anteater mascot with laptop"
					width={300}
					height={300}
				/>
			</NotFoundMascot>

			<div className="flex flex-col items-center">
				<h1 className="text-balance text-center text-5xl font-semibold tracking-tight">
					Page Not Found
				</h1>
				<Button
					variant="link"
					className="no-underline"
					render={<a href="/">Return Home</a>}
				/>
			</div>
		</PageContainer>
	);
}
