import { Button } from "@/components/ui/button";
import { ExternalLinkIcon } from "lucide-react";
import { AvevaSection, FadeUp } from "./aveva-section";

export function AvevaCareers() {
	return (
		<AvevaSection title="Early-Career Opportunities">
			<FadeUp className="grid gap-12 lg:grid-cols-3 lg:gap-8" delay={0.1}>
				<div className="space-y-3">
					<p className="text-2xl font-semibold">Entry-Level Positions</p>
					<p className="text-pretty leading-relaxed text-ic-muted">
						AVEVA has joined the 5% club, a group that commits to having 5% of
						its workforce in early career positions. This means many
						early-career opportunities are coming in the next few months and
						years across R&D, Services, Customer Success, Marketing, HR, and
						more.
					</p>
				</div>

				<div className="space-y-3">
					<p className="text-2xl font-semibold">Graduate Programs</p>
					<p className="text-pretty leading-relaxed text-ic-muted">
						Rotational programs lasting 12-24 months where high-potential
						university graduates rotate through different teams within one
						function. Functions include Customer Success (Tech Support), IT,
						People/HR, Services, Marketing, and R&D. Candidates must be based in
						UK, US, or India.
					</p>
				</div>

				<div className="space-y-3">
					<p className="text-2xl font-semibold">Internships</p>
					<p className="text-pretty leading-relaxed text-ic-muted">
						Paid, 12-week internships between academic years. 85% of internships
						are for software developers; others are in Tech Support, Services,
						and IT. Interns join real teams and work on real projects. It is
						common for interns to be offered a full-time position.
					</p>
				</div>
			</FadeUp>

			<FadeUp className="flex justify-center" delay={0.2}>
				<Button
					render={
						<a
							href="https://www.aveva.com/en/about/careers/early-careers/"
							target="_blank"
							rel="noopener noreferrer"
						>
							Early Career Opportunities
							<ExternalLinkIcon className="size-5" />
						</a>
					}
					className="h-12 gap-2 bg-ic-pink px-8 text-lg no-underline hover:bg-ic-pink-hover"
				/>
			</FadeUp>
		</AvevaSection>
	);
}
