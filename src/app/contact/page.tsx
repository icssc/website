import { CONTACT_EMAIL } from "@/components/contact/contact-data";
import { ContactIcons } from "@/components/contact/contact-icons";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

export const metadata = { title: "Contact Us · ICS Student Council" };

export default function Page() {
	return (
		<PageContainer>
			<PageHeading
				title="Contact Us"
				subtitle="Interested in collaborating? Have a question or feedback? Don't hesitate to reach out!"
			/>

			<div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-8">
				<a
					href={`mailto:${CONTACT_EMAIL}`}
					className="inline-flex min-h-12 max-w-full items-center justify-center rounded-full bg-ic-pink px-6 text-xl font-medium text-ic-black no-underline shadow-md transition hover:bg-ic-pink-hover sm:px-8 sm:text-2xl"
				>
					{CONTACT_EMAIL}
				</a>

				<ContactIcons />
			</div>
		</PageContainer>
	);
}
