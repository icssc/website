import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8788";

export default defineConfig({
	testDir: "tests",
	webServer: {
		command: "wrangler dev --local --ip 127.0.0.1 --port 8788",
		url: baseURL,
	},
	use: { baseURL, viewport: { width: 390, height: 844 }, hasTouch: true },
});
