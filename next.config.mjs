import {
	PHASE_DEVELOPMENT_SERVER,
	PHASE_PRODUCTION_BUILD,
} from "next/constants.js";

export default async function nextConfig(phase, { defaultConfig }) {
	const dev = phase === PHASE_DEVELOPMENT_SERVER;
	if (dev || phase === PHASE_PRODUCTION_BUILD) {
		const { prepareImages } = await import("./scripts/images.mjs");
		await prepareImages(dev);
	}

	// OpenNext requests standalone output for Cloudflare. Normal builds export static files.
	return {
		output: defaultConfig.output ?? "export",
		images: { unoptimized: true },
	};
}
