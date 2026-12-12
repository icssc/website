import { Picture } from "@/components/shared/picture";
import { BOARD_INFO } from "@/components/board/board-info";
import { PastBoard } from "@/components/board/past-board";
import { SiLinkedin } from "@icons-pack/react-simple-icons";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata = { title: "Our Board · ICS Student Council" };

export default function Page() {
	return (
		<PageContainer className="space-y-12">
			<PageHeading
				title="Our Board"
				subtitle="ICSSC board members help make our events and initiatives possible. This page recognizes board members past and present."
			/>

			<SectionContainer className="space-y-8 px-0 lg:px-0">
				<SectionHeading title="2026-2027" />
				<div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-12">
					{BOARD_INFO.map(({ name, position, image, linkedin }) =>
						image ? (
							<div
								className="flex flex-col items-center gap-4 sm:w-50 lg:w-60"
								key={name + position}
							>
								<Picture
									sizes="(min-width: 1024px) 240px, (min-width: 640px) 200px, calc((100vw - clamp(40px, 10vw, 64px) - 16px) / 2)"
									src={image}
									alt={name}
									width={500}
									height={500}
									className="aspect-square rounded-md object-cover shadow-xl"
								/>

								<div className="space-y-1 text-center">
									<p className="text-pretty font-medium leading-none text-ic-pink-strong">
										{position}
									</p>

									<p className="text-lg font-semibold leading-none text-ic-black">
										{name}
									</p>

									{linkedin && (
										<a
											href={linkedin}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`${name} on LinkedIn`}
											className="inline-flex size-11 items-center justify-center text-ic-muted transition-colors hover:text-[#0A66C2]"
										>
											<SiLinkedin size={20} />
										</a>
									)}
								</div>
							</div>
						) : null,
					)}
				</div>
				<div className="flex flex-wrap justify-center gap-8">
					{BOARD_INFO.filter((item) => !item.image).map((item) => (
						<div
							key={item.name + item.position}
							className="flex w-40 flex-col items-center space-y-1 text-center"
						>
							<p className="font-medium leading-none text-ic-pink-strong">
								{item.position}
							</p>
							<p className="text-lg font-semibold leading-none">{item.name}</p>
						</div>
					))}
				</div>
			</SectionContainer>

			<PastBoard />
		</PageContainer>
	);
}
