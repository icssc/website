import { PROGRAM_FEATURES } from "@/components/bits-and-bytes/program-features";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Picture } from "@/components/shared/picture";
import Link from "next/link";

export function BitsAndBytes() {
	return (
		<SectionContainer
			className="py-16 text-ic-white"
			containerClassName="bg-ic-black"
		>
			<SectionHeading
				title="Bits and Bytes Program"
				subtitle={
					<>
						Bits & Bytes is a year long mentorship program helping new ICS
						students transition to life at UCI through organized socials! Group
						leaders, aka Bytes, will guide and provide a tight-knit community at
						UCI for incoming freshmen and transfers, aka Bits.{" "}
						<Link href="/bits-and-bytes" aria-label="Learn more about the Bits and Bytes program">
							Learn more!
						</Link>
					</>
				}
				subtitleClassName="text-ic-muted-dark"
			/>

			<div className="flex flex-col items-start gap-x-16 gap-y-8 lg:flex-row">
				{PROGRAM_FEATURES.map(({ title, description, src, href }) => (
					<div
						key={title}
						className="flex flex-col items-center justify-center space-y-8 lg:w-1/2"
					>
						<div className="flex max-h-48 items-center justify-center overflow-hidden">
							<Picture
								sizes="min(500px, 100vw - 40px)"
								src={src}
								alt=""
								width={500}
								height={200}
								className="object-contain"
							/>
						</div>

						<div className="space-y-2 text-center">
							<h3 className="text-3xl font-semibold">
								<Link href={href}>{title}</Link>
							</h3>
							<p className="text-pretty">{description}</p>
						</div>
					</div>
				))}
			</div>
		</SectionContainer>
	);
}
