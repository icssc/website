import { AffiliatedClubs } from "@/components/about/affiliated-clubs/affiliated-clubs";
import { Awards } from "@/components/about/awards/awards";
import { BitsAndBytes } from "@/components/about/bit-and-bytes/bits-and-bytes";
import { AboutBoard } from "@/components/about/board/about-board";
import { Committees } from "@/components/about/committees/committees";
import { MissionStatement } from "@/components/about/mission/mission-statement";
import { HeroPhoto } from "@/components/shared/hero-photo";
import { PageContainer } from "@/components/shared/page-container";

export const metadata = { title: "About · ICS Student Council" };

export default function Page() {
	return (
		<PageContainer className="max-w-none px-0 py-0 lg:px-0">
			<div className="mx-auto flex h-[100svh] w-full flex-col items-end overflow-hidden rounded-md p-3">
				<div className="relative h-full min-h-full w-full min-w-full">
					<HeroPhoto src="/assets/about/general.jpg" alt="" />

					<div className="absolute inset-0 rounded-md border-black bg-neutral-800/50 p-3" />

					<div className="absolute bottom-0 left-1/2 flex h-fit w-full max-w-screen-3xl -translate-x-1/2 px-4 pb-8 lg:px-8">
						<h1 className="text-pretty text-[clamp(3rem,8vw,8rem)] font-semibold leading-none tracking-tighter text-ic-white md:text-balance">
							UCI&apos;s largest{" "}
							<span className="text-ic-pink">Computer Science</span> community
						</h1>
					</div>
				</div>
			</div>

			<div className="mx-auto space-y-24">
				<MissionStatement />
				<Committees />
				<BitsAndBytes />
				<AboutBoard />
				<AffiliatedClubs />
				<Awards />
			</div>
		</PageContainer>
	);
}
