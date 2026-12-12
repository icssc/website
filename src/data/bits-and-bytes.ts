export const PROGRAM_TITLE = "Bits and Bytes Program";
export const PROGRAM_DESCRIPTION =
	"Bits & Bytes is a year long mentorship program helping new ICS students transition to life at UCI through organized socials! Group leaders, aka Bytes, will guide and provide a tight-knit community at UCI for incoming freshmen and transfers, aka Bits.";

export const PROGRAM_FEATURES = [
	{
		src: "/assets/bits-and-bytes/become-a-byte.png",
		title: "Become a Byte",
		description:
			"Bytes have the opportunity to give back by being mentors, role models, and friends to their bits. Bytes are encouraged to share their professional experiences, academic advice, and social know-how!",
		imageClassName: "-mt-8",
		href: "https://icssc.link/bytes-apps",
	},
	{
		src: "/assets/bits-and-bytes/join-a-family.png",
		title: "Join a Family",
		description:
			"In a Bits & Byte Fam, there are 2-3 bytes with 2-6 bits each! Bytes focus on creating a great experience, Bits focus on having fun!",
		imageClassName: "-mt-14",
		href: "https://icssc.link/bits-app",
	},
];
export type BitsAndBytesEvent = {
	title: string;
	time: string;
	location: string;
	description?: string;
};

export const BIT_AND_BYTES_EVENTS: BitsAndBytesEvent[] = [
	{
		title: "Bytes Social",
		time: "2026-10-01T19:00",
		location: "University Town Center",
		description:
			"A bytes-only gathering for mentors to meet each other before the program kicks off. It’s the best time to connect with other upperclassmen and find a potential co-byte if you don’t already have one.",
	},
	{
		title: "Meet the Bytes",
		time: "2026-10-07T19:00",
		location: "ICS 428",
		description:
			"Come meet all the byte pairs in one place! This event is for new ICS students interested in joining the program to see who the mentors are, ask questions, and get a feel for the community before sign-ups close.",
	},
	{
		title: "Bits & Bytes Group Reveal",
		time: "2026-10-21T19:00",
		location: "ICS 428",
		description:
			"The wait is over—come find out your Bits & Bytes family for the year! Meet your bytes, celebrate with your co-bits, and team up to compete in fun activities against the other families.",
	},
	{
		title: "Zoo Day Trip",
		time: "2026-10-24T10:00",
		location: "OC Zoo & Old Towne Orange",
		description:
			"Bits and Bytes families and ICSSC internal members take a mini day trip to the OC Zoo! Afterwards, everyone explores the Old Towne Orange Historic District for shopping and lunch!",
	},
	{
		title: "Kahoot Night",
		time: "2026-11-05T18:00",
		location: "ICS 428",
		description:
			"Which fam knows the most childhood shows? The 2026-27 theme for Bits & Bytes is Childhood Shows! Families will create Kahoots about their shows, and the fam with the most points earns extra points!",
	},
];
