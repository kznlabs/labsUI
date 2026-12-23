import type { Page } from "@playwright/test";
import { expect, open, selected, test } from "./fixtures";

const colored = (page: Page, probe: string) =>
	page.locator(`[data-probe=${probe}] code [style*=color]`);

test.describe("code", () => {
	test.skip(!selected("code"), "page not in this run");

	test("colors a block when it comes near the screen", async ({ page }) => {
		await open(page, "e2e/code");
		await expect(colored(page, "top")).not.toHaveCount(0);
		await expect(colored(page, "far")).toHaveCount(0);
		await expect(page.locator("[data-probe=far]")).toContainText("forty-two");

		await page.locator("[data-probe=far]").scrollIntoViewIfNeeded();
		await expect(colored(page, "far")).not.toHaveCount(0);
	});

	test("a panel colors its hidden files too", async ({ page }) => {
		await open(page, "e2e/code");
		await page.locator("[data-probe=panel]").scrollIntoViewIfNeeded();
		await expect(colored(page, "panel").filter({ hasText: "2" })).not.toHaveCount(0);
	});

	test("a failure keeps the text and warns once", async ({ page }) => {
		const warnings: string[] = [];

		page.on("console", (message) => {
			if (message.type() === "warning" && message.text().startsWith("labsUI"))
				warnings.push(message.text());
		});
		await open(page, "e2e/code");
		await expect(colored(page, "top")).not.toHaveCount(0);
		await expect.poll(() => warnings.length).toBe(1);
		expect(warnings[0]).toContain("no-such-language");
		await expect(page.locator("[data-probe=unknown]")).toContainText("more words");
	});
});
