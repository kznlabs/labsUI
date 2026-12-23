import AxeBuilder from "@axe-core/playwright";
import { expect, open, selected, test } from "./fixtures";

test.describe("sidebar control", () => {
	test.skip(!selected("sidebar"), "page not in this run");

	test("groups follow the app's state and report clicks", async ({ page, viewport }) => {
		test.skip((viewport?.width ?? 0) < 768, "a drawer below md");
		await open(page, "e2e/sidebar");

		const heading = (name: string) => page.getByRole("button", { name, exact: true });
		const state = page.locator("[data-probe=open]");

		await expect(heading("Runs")).toHaveAttribute("aria-expanded", "true");
		await expect(heading("Checks")).toHaveAttribute("aria-expanded", "false");

		await heading("Checks").click();
		await expect(state).toHaveText("Runs,Checks");
		await expect(heading("Checks")).toHaveAttribute("aria-expanded", "true");

		await heading("Collapse all").click();
		await expect(heading("Runs")).toHaveAttribute("aria-expanded", "false");
		await expect(heading("Checks")).toHaveAttribute("aria-expanded", "false");
	});

	test("a trigger with text toggles the rail", async ({ page, viewport }) => {
		test.skip((viewport?.width ?? 0) < 768, "a drawer below md");
		await open(page, "e2e/sidebar");

		const trigger = page.getByRole("button", { name: "Chats", exact: true });
		const sidebar = page.locator("aside[data-state]");

		await expect(trigger).toHaveAttribute("aria-expanded", "true");
		await trigger.click();
		await expect(sidebar).toHaveAttribute("data-state", "collapsed");
		await expect(trigger).toHaveAttribute("aria-expanded", "false");
		await trigger.click();
		await expect(sidebar).toHaveAttribute("data-state", "expanded");
	});

	test("on a phone it opens the drawer, a header button closes it", async ({ page, viewport }) => {
		test.skip((viewport?.width ?? 0) >= 768, "no drawer from md");
		await open(page, "e2e/sidebar");

		const drawer = page.getByRole("dialog", { name: "Controlled" });

		await page.getByRole("button", { name: "Chats", exact: true }).click();
		await expect(drawer).toBeVisible();
		await drawer.getByRole("button", { name: "New chat" }).click();
		await expect(drawer).toHaveCount(0);
		await expect(page.locator("[data-probe=chats]")).toHaveText("1");
	});

	test("has no axe violations", async ({ page }) => {
		await open(page, "e2e/sidebar");
		expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);
	});
});
