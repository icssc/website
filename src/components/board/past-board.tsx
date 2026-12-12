import { PAST_BOARD_INFO } from "./past-board-info";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
	AccordionPanel,
	AccordionHeader,
	AccordionItem,
	AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { BoardAccordion } from "./board-accordion";
import { ChevronDown } from "lucide-react";
import { Picture } from "@/components/shared/picture";

export function PastBoard() {
	return (
		<SectionContainer className="space-y-8 px-0 lg:px-0">
			<SectionHeading title="Past Board" />

			<BoardAccordion>
				{PAST_BOARD_INFO.map(({ year, positions }) => (
					<AccordionItem
						className="border-b border-border"
						value={year}
						key={year}
					>
						<AccordionHeader className="flex">
							<AccordionTrigger className="flex flex-1 items-center justify-between py-4 text-2xl font-medium text-inherit transition-all hover:underline [&[data-open]>svg]:rotate-180">
								{year}
								<ChevronDown className="size-4 shrink-0 transition-transform duration-200" />
							</AccordionTrigger>
						</AccordionHeader>
						<AccordionPanel className="h-(--accordion-panel-height) overflow-hidden pb-0 text-sm text-inherit transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0">
							<div className="flex flex-wrap justify-center gap-8 pb-4">
								{positions.map((item) => (
									<div
										key={item.name + item.title}
										className="flex w-40 flex-col items-center gap-1 text-center"
									>
										{item.image && (
											<Picture
												sizes="112px"
												src={item.image}
												alt={item.name}
												width={128}
												height={128}
												className="h-28 w-28 rounded-lg object-cover"
											/>
										)}
										<p className="font-medium leading-none">{item.title}</p>
										<p className="text-lg font-semibold leading-none">
											{item.name}
										</p>
									</div>
								))}
							</div>
						</AccordionPanel>
					</AccordionItem>
				))}
			</BoardAccordion>
		</SectionContainer>
	);
}
