import { EventsPage } from "@/components/events/events-page";
import { EventsStayConnected } from "@/components/events/events-stay-connected";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Events · ICS Student Council",
	description:
		"Upcoming and past ICS Student Council events: socials, workshops, panels, and more.",
};

export default function Page() {
	return (
		<>
			<EventsPage buildTime={Date.now()} />
			<div className="pt-24">
				<EventsStayConnected />
			</div>
		</>
	);
}
