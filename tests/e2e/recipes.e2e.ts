import type { Page } from "@playwright/test";
import { demoPath, recipePath } from "../../src/site/config";
import { recipes } from "../../src/site/recipes";
import { axe, clickable, hairlineScroll, hiddenTabStops } from "./checks";
import { expect, open, selected, test } from "./fixtures";

// Recipes and their demos are site pages, not registry entries: E2E_PAGES takes them as "recipes".
test.skip(!selected("recipes"), "recipes not selected");

async function sweep(page: Page, path: string) {
	await open(page, path);

	const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

	expect(extra, "page scrolls sideways by this many px").toBeLessThanOrEqual(0);
	await hairlineScroll(page);
	await clickable(page);
	await hiddenTabStops(page);
	await axe(page, "light", "page");
	await axe(page, "dark", "page");
	await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
}

test("recipes", async ({ page }) => {
	await sweep(page, "recipes");
});

for (const recipe of recipes) {
	test(`recipe ${recipe.id}`, async ({ page }) => {
		await sweep(page, recipePath(recipe.id).slice(1));
	});

	if (recipe.demo)
		test(`demo ${recipe.id}`, async ({ page }) => {
			await sweep(page, demoPath(recipe.id).slice(1));
		});
}

// A demo's pages past its first, swept like it.
const demoPages = [
	"blog/demo/posts/what-a-lockfile-promises",
	"blog/demo/about",
	"docs-site/demo/guide/quick-start",
	"docs-site/demo/api/tern",
	"docs-site/demo/plugins/cors",
	"shop/demo/products/oat-cable-knit",
	"shop/demo/products/oxford-shoes",
	"shop/demo/checkout",
	"electronics/demo/c/laptops",
	"electronics/demo/p/aero-14",
	"electronics/demo/configure/aero-14",
	"electronics/demo/cart",
	"electronics/demo/prices",
	"portfolio/demo/work/fjordline-checkout",
	"portfolio/demo/work/stairwell-booking",
	"admin-panel/demo#orders",
	"admin-panel/demo#products",
	"admin-panel/demo#customers",
	"admin-panel/demo#settings",
];

for (const path of demoPages)
	test(`demo page ${path}`, async ({ page }) => {
		await sweep(page, `recipes/${path}`);
	});

test("the shop demo takes an order from size to confirmation", async ({ page }) => {
	await open(page, "recipes/shop/demo/products/oat-cable-knit");

	const add = page.getByRole("button", { name: /^Add to bag/ }).and(page.locator(":visible"));

	await add.click();
	await expect(page.getByText("Choose a size first.")).toBeVisible();

	const medium = page.getByRole("button", { name: "M", exact: true });

	// The panel reveals on scroll and settles upward: a click before that lands below its button.
	await medium.scrollIntoViewIfNeeded();
	await expect(page.locator("[data-reveal]").filter({ has: medium })).toHaveCSS("opacity", "1");
	await medium.click();
	await expect(medium).toHaveAttribute("aria-pressed", "true");
	await add.click();

	const bag = page.getByRole("dialog", { name: /Your bag/ });

	await expect(bag).toBeVisible();
	await expect(bag.getByText("Oat cable knit")).toBeVisible();
	await bag.getByRole("link", { name: "Checkout" }).click();
	await expect(page).toHaveURL(/\/checkout\/?$/);

	await page.getByLabel("Email").fill("ada@example.com");
	await page.getByLabel("Full name").fill("Ada Byrne");
	await page.getByLabel("Address").fill("12 Harbour Road");
	await page.getByLabel("Postcode").fill("D02 X285");
	await page.getByLabel("City").fill("Dublin");
	await page.getByRole("button", { name: /^Place order/ }).click();
	await expect(page.getByText("Thank you.")).toBeVisible();
	await expect(page.getByText(/^Demo mode:/)).toBeVisible();
});

test("the game shop demo scopes by mode, takes a nickname and moves the goal", async ({ page }) => {
	await open(page, "recipes/game-shop/demo");

	const goal = page.getByRole("progressbar", { name: "Community goal" });
	const before = Number(await goal.getAttribute("aria-valuenow"));

	await page.getByRole("button", { name: "BoxPvP" }).click();
	await expect(page.getByRole("heading", { name: "Starter Chest" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "Builder's Crate" })).toHaveCount(0);

	await page.getByRole("button", { name: "Add Starter Chest to order" }).click();

	const order = page.locator("#order");

	await order.getByRole("button", { name: /^Pay/ }).click();
	await expect(order.getByText("Type the nickname that should get the items.")).toBeVisible();

	await order.getByLabel(/Your in-game nickname/).fill("Mira_77");
	await order.getByRole("button", { name: /^Pay/ }).click();
	await expect(page.getByText(/Delivered to Mira_77/)).toBeVisible();
	await expect(goal).not.toHaveAttribute("aria-valuenow", String(before));
});

test("the admin demo ships an order, undoes a delete and flags stock by the threshold", async ({
	page,
}) => {
	// The hash picks the view, so this runs the same where the sidebar is a drawer.
	const view = (name: string) => page.evaluate((hash) => (location.hash = hash), name);

	await open(page, "recipes/admin-panel/demo#orders");
	await page.getByRole("button", { name: "To fulfil 5" }).click();
	await page.getByRole("button", { name: "#1312", exact: true }).click();

	const drawer = page.getByRole("dialog", { name: "Order #1312" });

	await drawer.getByRole("combobox", { name: "Status" }).click();
	await page.getByRole("option", { name: "Shipped" }).click();
	await drawer.getByRole("button", { name: "Save changes" }).click();
	await expect(drawer.getByText("Use the carrier's format, like FH123456789IE.")).toBeVisible();

	await drawer.getByLabel("Tracking number").fill("fh204118731ie");
	await drawer.getByRole("button", { name: "Save changes" }).click();
	await expect(page.getByText("Order #1312 saved")).toBeVisible();
	await expect(page.getByRole("button", { name: "To fulfil 4" })).toBeVisible();

	await page.getByRole("button", { name: "All 120" }).click();
	await page.getByRole("button", { name: "#1311", exact: true }).click();
	await page
		.getByRole("dialog", { name: "Order #1311" })
		.getByRole("button", { name: "Delete" })
		.click();
	await page.getByRole("alertdialog").getByRole("button", { name: "Delete" }).click();
	await expect(page.getByRole("button", { name: "All 119" })).toBeVisible();
	await page.getByRole("button", { name: "Undo" }).click();
	await expect(page.getByRole("button", { name: "#1311", exact: true })).toBeVisible();

	await view("settings");
	await page.getByLabel("Low stock at").fill("20");
	await page.getByRole("button", { name: "Save settings" }).click();
	await view("products");
	await expect(page.getByText("Low", { exact: true })).toHaveCount(7);
});

test("the analytics demo regroups by month for a year, exports it and filters products", async ({
	page,
}) => {
	const grain = (name: string) =>
		page.getByRole("group", { name: "Group by" }).getByRole("button", { name });

	await open(page, "recipes/analytics/demo");
	await expect(grain("Month")).toBeDisabled();

	await page.getByRole("button", { name: "Date range" }).click();
	await page.getByRole("button", { name: "Last 12 months" }).click();
	await expect(grain("Month")).toHaveAttribute("aria-pressed", "true");
	await expect(grain("Day")).toBeDisabled();
	await expect(page.getByText(/by month, the period before/)).toBeVisible();

	const download = page.waitForEvent("download");

	await page.getByRole("button", { name: "Export" }).click();
	expect((await download).suggestedFilename()).toMatch(/^halden-month-.+\.csv$/);
	await expect(page.getByText("Report exported")).toBeVisible();

	await page.getByRole("button", { name: "Pause" }).click();
	await expect(page.getByRole("button", { name: "Resume" })).toHaveAttribute(
		"aria-pressed",
		"true",
	);

	await page.getByRole("combobox", { name: "Category" }).click();
	await page.getByRole("option", { name: "Gear" }).click();
	await expect(page.getByText("Hand grinder")).toBeVisible();
	await expect(page.getByText("Guji Natural")).toHaveCount(0);
});

test("the saas demo simulates an outage, writes the incident and prices the monitors", async ({
	page,
}) => {
	await open(page, "recipes/saas-landing/demo");
	await page.getByRole("button", { name: "Pause" }).click();
	await expect(page.getByRole("button", { name: "Resume" })).toHaveAttribute(
		"aria-pressed",
		"true",
	);

	await page.getByRole("button", { name: "Simulate an outage" }).click();
	await expect(page.getByRole("status")).toContainText("Major outage");
	await expect(page.getByText("Investigating.").first()).toBeVisible();
	await expect(page.getByText(/3 of 3 checks timed out/)).toBeVisible();

	await page.getByRole("button", { name: "Bring it back" }).click();
	await expect(page.getByRole("status")).toContainText("All client sites are running");

	await page.getByRole("slider", { name: "Number of monitors" }).fill("80");
	await expect(page.getByText("€192.00").first()).toBeVisible();

	await page.getByRole("button", { name: "Yearly", exact: true }).click();
	await expect(page.getByText("€1,920.00").first()).toBeVisible();

	await page.getByRole("button", { name: "Try it free for 14 days" }).click();
	await expect(page.getByText("Demo mode: no trial was started")).toBeVisible();
});

test("the portfolio demo opens a project, follows the scroll and answers a message in demo mode", async ({
	page,
}) => {
	await open(page, "recipes/portfolio/demo");

	await page.getByRole("link", { name: /A checkout that stops asking twice/ }).click();
	await expect(page).toHaveURL(/\/portfolio\/demo\/work\/fjordline-checkout\/?$/);
	await expect(page.getByRole("heading", { level: 1 })).toContainText("A checkout", {
		timeout: 15_000,
	});

	await page
		.getByRole("navigation", { name: "Breadcrumb" })
		.getByRole("link", { name: "Projects" })
		.click();
	await expect(page).toHaveURL(/\/portfolio\/demo\/?#projects$/);

	await page.getByLabel("Your name").fill("Jane Doe");
	await page.getByLabel("Email").fill("jane@example.com");
	await page.getByLabel("Topic").selectOption({ label: "Design system" });
	await page.getByRole("radio", { name: /€5,000 – €20,000/ }).check();
	await page.getByLabel("Message").fill("We need a design system for three ferry apps by spring.");
	await page.getByRole("button", { name: "Send message" }).click();
	await expect(page.getByText("Demo mode: nothing was sent")).toBeVisible();
});

test("the docs demo switches the sample language, searches with the keyboard and pages with [ and ]", async ({
	page,
}) => {
	await open(page, "recipes/docs-site/demo/guide/quick-start");

	const sample = page.getByText("type Station = {").first();

	await expect(sample).toBeVisible();

	await page.getByRole("button", { name: "JS", exact: true }).click();
	await expect(page.getByText("type Station = {")).toHaveCount(0);

	await page.getByRole("button", { name: "Search docs" }).click();
	await page.getByRole("combobox").fill("preflight");
	await page.getByRole("option", { name: "cors", exact: true }).click();
	await expect(page).toHaveURL(/\/plugins\/cors\/?(#.*)?$/);
	await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

	await page.keyboard.press("]");
	await expect(page).not.toHaveURL(/\/plugins\/cors\/?$/);
});

test("a demo with a built run switches between the polished build and the single prompt", async ({
	page,
}) => {
	await open(page, "recipes/saas-landing/demo");

	const single = page.getByRole("button", { name: "Single prompt" });

	test.skip((await single.count()) === 0, "no run is built (bun run raw-runs)");

	await single.click();

	const frame = page.frameLocator("iframe[title$='as one prompt built it']");

	await expect(frame.getByRole("heading", { level: 1 })).toBeVisible();
	await expect(page.getByText(/one prompt, unedited/)).toBeAttached();

	await page.getByRole("button", { name: "Polished" }).click();
	await expect(page.locator("iframe")).toHaveCount(0);
	await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("a card's Open demo opens the demo", async ({ page }) => {
	const recipe = recipes.find((recipe) => recipe.demo);

	test.skip(!recipe, "no recipe has a demo");
	if (!recipe) return;

	await open(page, "recipes");
	await page
		.getByRole("listitem")
		.filter({ hasText: recipe.title })
		.getByRole("link", { name: "Open demo" })
		.click();
	await expect(page).toHaveURL(new RegExp(`${demoPath(recipe.id)}/?$`));
	await expect(page.getByRole("link", { name: "Back to recipes" })).toBeVisible();
});

test("a demo's buttons answer in demo mode", async ({ page }) => {
	await open(page, `${demoPath("electronics").slice(1)}/p/aero-14`);
	await page.getByRole("button", { name: "Add to cart" }).first().click();
	await page.getByRole("link", { name: /^Cart/ }).click();
	await page.getByRole("button", { name: "Place sample order" }).click();
	await expect(page.getByText(/^Demo mode:/)).toBeVisible();
});

test("a demo's block links route on the client, without a page load", async ({ page }) => {
	await open(page, "recipes/blog/demo");
	await page.evaluate(() => Object.assign(window, { stayed: true }));

	await page.getByRole("region", { name: "Long reads" }).getByRole("link").first().click();
	await expect(page).toHaveURL(/\/blog\/demo\/posts\/[^/]+\/?$/);

	await page.getByRole("navigation", { name: /^More/ }).getByRole("link").first().click();
	await expect(page).toHaveURL(/\/blog\/demo\/posts\/[^/]+\/?$/);

	await page.getByRole("contentinfo").getByRole("link", { name: "The authors" }).click();
	await expect(page).toHaveURL(/\/blog\/demo\/about\/?$/);
	expect(await page.evaluate(() => "stayed" in window)).toBe(true);
});
