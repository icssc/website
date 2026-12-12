export type LandingEvent = {
	src: string;
	title: string;
	year: number;
};

export const LANDING_EVENTS_DATA: LandingEvent[] = [
	{
		src: "internship-panel.jpg",
		title: "Internship Panel",
		year: 2026,
	},
	{
		src: "brain-games.jpg",
		title: "Brain Games",
		year: 2026,
	},
	{
		src: "dasuci-workshop.jpg",
		title: "DASUCI x ICSSC Workshop",
		year: 2026,
	},
	{
		src: "banquet.jpg",
		title: "ICSSC Banquet",
		year: 2026,
	},
	{
		src: "ics-prom.jpg",
		title: "ICS Prom",
		year: 2026,
	},
	{
		src: "general-meeting.jpg",
		title: "General Meeting",
		year: 2025,
	},
	{
		src: "bits-and-bytes-mixer.jpg",
		title: "Bits & Bytes Mixer",
		year: 2025,
	},
	{
		src: "la-daytrip.jpg",
		title: "LA Day Trip",
		year: 2025,
	},
	{
		src: "rollerskating.jpg",
		title: "Roller Skating Fundraiser",
		year: 2025,
	},
];
export const SPONSORS = [
	{
		title: "AVEVA",
		image: "/sponsors/aveva.png",
	},
	{
		title: "UCI Student Programming Funding Board",
		image: "/sponsors/spfb-logo.png",
	},
];
type Company = {
	name: string;
	logo: string;
};

export const COMPANIES_DATA: Company[] = [
	{
		name: "Amazon",
		logo: "amazon.png",
	},
	{
		name: "Asana",
		logo: "asana.svg",
	},
	{
		name: "Bloomberg",
		logo: "bloomberg.svg",
	},
	{
		name: "Databricks",
		logo: "databricks.svg",
	},
	{
		name: "Google",
		logo: "google.svg",
	},
	{
		name: "Meta",
		logo: "meta.svg",
	},
	{
		name: "Microsoft",
		logo: "microsoft.svg",
	},
	{
		name: "Netflix",
		logo: "netflix.svg",
	},
	{
		name: "Scale AI",
		logo: "scale-ai.png",
	},
	{
		name: "SpaceX",
		logo: "spacex.svg",
	},
	{
		name: "Stripe",
		logo: "stripe.svg",
	},
	{
		name: "Tesla",
		logo: "tesla.svg",
	},
];
