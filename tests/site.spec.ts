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

for (const route of [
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
]) {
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
