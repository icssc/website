import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { EVENTS_DATA } from "../src/data/events";

async function checkAccessibility(page: Page) {
	const { violations } = await new AxeBuilder({ page })
		.withTags([
			"wcag2a",
			"wcag2aa",
			"wcag21a",
			"wcag21aa",
			"wcag22aa",
			"best-practice",
		])
		.analyze();
	expect(violations).toEqual([]);
}

for (const [path, width] of [
	["/", 390],
	["/board", 768],
	["/about", 1440],
] as const) {
	test(`header slides without snapping on ${path} at ${width}px`, async ({
		page,
	}) => {
		await page.setViewportSize({ width, height: 844 });
		await page.goto(path);
		const bar = page.locator("header > div");
		const scrollTo = (y: number) =>
			bar.evaluate(async (element, y) => {
				const [logo] = element.querySelectorAll("img");
				const position = () => logo.getBoundingClientRect().top;
				const before = position();
				window.scrollTo(0, y);
				await new Promise(requestAnimationFrame);
				const first = position();
				await Promise.all(
					element.getAnimations({ subtree: true }).map((a) => a.finished),
				);
				return {
					before,
					first,
					end: position(),
					backdrop: getComputedStyle(element, "::before").opacity,
				};
			}, y);

		const hidden = await scrollTo(300);
		expect(hidden.backdrop).toBe("0");
		await expect(bar).not.toBeInViewport();
		const pinned = await scrollTo(200);
		expect(pinned.first).toBe(hidden.end);
		expect(pinned.backdrop).toBe("1");
		await expect(bar.getByRole("link", { name: "ICSSC Home" })).toBeInViewport({
			ratio: 1,
		});
		expect(pinned.end).toBeLessThan(hidden.before);
		expect((await scrollTo(203)).end).toBe(pinned.end);
		const top = await scrollTo(96);
		expect(top.first).toBe(pinned.end);
		expect(top.end).toBe(hidden.before);
		expect(top.backdrop).toBe("0");

		await page.emulateMedia({ reducedMotion: "reduce" });
		await scrollTo(300);
		const reduced = await scrollTo(200);
		expect(reduced.first).toBe(pinned.end);
		expect((await scrollTo(400)).backdrop).toBe("1");
	});
}

test("the mobile menu traps focus, closes on Escape and navigates on tap", async ({
	page,
}) => {
	await page.goto("/contact");
	const menu = page.getByRole("button", { name: "Open menu" });
	const dialog = page.getByRole("dialog");
	await menu.press("Enter");
	await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(dialog.getByRole("link", { name: "About" })).toBeFocused();
	await checkAccessibility(page);
	await page.keyboard.press("Escape");
	await expect(menu).toBeFocused();
	await menu.tap();
	await dialog.getByRole("link", { name: "Projects" }).tap();
	await expect(page).toHaveURL("/projects");
});

test("committee names and past board years are keyboard accessible", async ({
	page,
}) => {
	await page.goto("/about");
	const expand = page
		.getByRole("button", { name: /Show more .* committee members/i })
		.first();
	await expand.press("Space");
	await expect(
		page.getByRole("button", { name: /Show less .* committee members/i }),
	).toHaveAttribute("aria-expanded", "true");
	await checkAccessibility(page);

	await page.goto("/board");
	const years = page.getByRole("button", { name: /^\d{4}-\d{4}$/ });
	await years.first().press("End");
	await expect(years.last()).toBeFocused();
	await page.keyboard.press("ArrowDown");
	await expect(years.first()).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(years.first()).toHaveAttribute("aria-expanded", "true");
	await years.nth(1).press("Enter");
	await expect(years.first()).toHaveAttribute("aria-expanded", "false");
	await expect(years.nth(1)).toHaveAttribute("aria-expanded", "true");
});

test("filtering and reopening the same event preserve Back and Forward", async ({
	page,
}) => {
	await page.goto("/events");
	await page.getByRole("button", { name: /more quarters/ }).click();
	await page.getByRole("button", { name: "Fall 2022" }).click();
	await page.getByRole("button", { name: "Fewer" }).click();
	await expect(page.getByRole("button", { name: "Fall 2022" })).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	const card = page.locator(
		'[data-event-card="gingerbread-house-making-fall-2022"]',
	);
	const dialog = page.getByRole("dialog");
	await card.tap();
	await expect(dialog).toHaveAccessibleName("Gingerbread House Making");
	await page.keyboard.press("Escape");
	await expect(card).toBeFocused();
	await expect(page).toHaveURL("/events?q=fall-2022");
	await card.press("Enter");
	await expect(page).toHaveURL(
		"/events?q=fall-2022&event=gingerbread-house-making-fall-2022",
	);
	await page.goBack();
	await expect(dialog).toBeHidden();
	await page.goForward();
	await expect(dialog).toBeVisible();
	await dialog.getByRole("button", { name: "Close" }).click();
	await expect(page).toHaveURL("/events?q=fall-2022");
});

test("recap deep links carry the selected quarter back to the archive", async ({
	page,
}) => {
	const slug = "internship-panel-fall-2026";
	await page.goto(`/events?q=all&event=${slug}`);
	const dialog = page.getByRole("dialog");
	await expect(dialog).toHaveAccessibleName("Internship Panel");
	await expect(dialog.getByRole("img")).toHaveCount(4);
	await dialog
		.getByRole("img", { name: "Internship Panel poster" })
		.evaluate((image: HTMLImageElement) => image.decode());
	await expect(
		dialog.getByRole("link", { name: /more photos/ }),
	).toHaveAttribute("href", /^https:\/\/photos\.app\.goo\.gl\//);
	await checkAccessibility(page);
	await dialog.getByRole("link", { name: "Full recap" }).click();
	await expect(page).toHaveURL(`/events/${slug}?q=all`);
	await page.getByRole("link", { name: "All events" }).click();
	await expect(page).toHaveURL("/events?q=all");
	await expect(page.locator("[data-event-card]:visible")).toHaveCount(
		EVENTS_DATA.length,
	);
});

test("the site works without scripting at a narrow phone width", async ({
	browser,
	baseURL,
}) => {
	const page = await browser.newPage({
		baseURL,
		javaScriptEnabled: false,
		viewport: { width: 320, height: 600 },
	});
	await page.goto("/events");
	await expect(page.getByRole("link", { name: "About" })).toBeVisible();
	await expect(page.locator("[data-event-card]:visible")).toHaveCount(
		EVENTS_DATA.length,
	);
	await page.locator("[data-event-card]").last().click();
	await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
	await expect(
		page.locator("picture source[type='image/avif']").first(),
	).toHaveAttribute("srcset", /\.avif \d+w/);
	await page.goto("/board");
	await expect(page.locator("ui-accordion-panel").last()).toBeVisible();
	await page.close();
});

const pages = [
	"/",
	"/about",
	"/bits-and-bytes",
	"/board",
	"/events",
	"/projects",
	"/contact",
	"/sponsors/aveva",
	"/privacy-policy",
	"/terms-of-service",
];

test("the sitemap lists the canonical, statically rendered routes", async ({
	request,
}) => {
	const origin = "https://studentcouncil.ics.uci.edu";
	const routes = [
		...pages,
		...EVENTS_DATA.map(({ slug }) => `/events/${slug}`),
	];
	const robots = await request.get("/robots.txt");
	expect(await robots.text()).toContain(`${origin}/sitemap-index.xml`);
	const index = await request.get("/sitemap-index.xml");
	expect(await index.text()).toContain(`${origin}/sitemap-0.xml`);
	const sitemap = await request.get("/sitemap-0.xml");
	const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
		(match) => match[1],
	);
	expect(urls.sort()).toEqual(routes.map((route) => origin + route).sort());

	const titles = new Set<string>();
	for (const route of routes) {
		const response = await request.get(route, { maxRedirects: 0 });
		expect(response.status(), route).toBe(200);
		const html = await response.text();
		expect(html, route).toContain(`rel="canonical" href="${origin}${route}"`);
		expect(html, route).toMatch(/<meta name="description" content="[^"]+"/);
		expect(html, route).toMatch(/<h1[ >]/);
		const title = html.match(/<title>(.+?)<\/title>/)?.[1];
		expect(title, route).toBeTruthy();
		if (title) titles.add(title);
	}
	expect(titles.size).toEqual(routes.length);
	const missing = await request.get("/events/not-an-event");
	expect(missing.status()).toBe(404);
	expect(await missing.text()).toContain('name="robots" content="noindex"');
});

for (const route of pages) {
	test(`${route} fits a narrow phone and passes the accessibility scan`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 320, height: 640 });
		await page.goto(route);
		await page.evaluate(() => document.fonts.ready);
		await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth),
		).toBe(320);
		await checkAccessibility(page);
	});
}
