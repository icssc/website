import type { Metadata } from "next";

import "./globals.css";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header/header";
import { cn } from "@/lib/utils";
import { GeistSans } from "geist/font/sans";
import { Inter } from "next/font/google";

export const metadata: Metadata = {
	// Resolves relative Open Graph image URLs (e.g. event posters) to absolute ones
	metadataBase: new URL("https://www.icssc.club"),
	title: "ICS Student Council",
	description: "",
	openGraph: {
		title: "ICS Student Council",
		description: "",
		url: "https://www.icssc.club",
		locale: "en_US",
		type: "website",
	},
};

const font = Inter({ subsets: ["latin"], variable: "--site-font-inter" });

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={cn(
					GeistSans.variable,
					font.variable,
					"bg-ic-white font-inter antialiased",
				)}
			>
				<div className="flex min-h-[100svh] flex-col">
					<a href="#main-content" className="sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:not-sr-only focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-black">
						Skip to main content
					</a>
					<Header />
					<main id="main-content" tabIndex={-1} className="mb-16">{children}</main>
					<Footer />
				</div>
			</body>
		</html>
	);
}
