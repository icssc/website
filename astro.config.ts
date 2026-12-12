import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, sharpImageService } from "astro/config";

export default defineConfig({
	site: "https://studentcouncil.ics.uci.edu",
	outDir: "./out",
	build: { format: "file" },
	trailingSlash: "never",
	server: { port: 3000 },
	devToolbar: { enabled: false },
	integrations: [sitemap()],
	vite: { plugins: [tailwindcss()] },
	image: {
		service: sharpImageService({
			avif: { quality: 55, effort: 2 },
			webp: { quality: 82 },
			jpeg: { quality: 84 },
		}),
	},
});
