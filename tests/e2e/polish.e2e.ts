import type { Page } from "@playwright/test";
import { expect, open, selected, test } from "./fixtures";

// One probe page, so these run only where its components are part of the run.
const ids = ["dialog", "date-picker", "select", "combobox", "number-input", "tooltip"];

test.skip(!ids.some(selected), "page not in this run");
test.skip(({ viewport }) => (viewport?.width ?? 0) < 1024);

async function probe(page: Page) {
	await open(page, "e2e/polish");

	const dialog = page.getByRole("dialog", { name: "Open from the start" });

	await expect(dialog.getByRole("textbox", { name: "First field" })).toBeFocused();
	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
}

test("a dialog open from the start takes focus and closes on Esc", async ({ page }) => {
	await probe(page);
});

test("a date range reports only once both ends are set", async ({ page }) => {
	await probe(page);
	await page.getByRole("button", { name: /^Stay/ }).click();
	await page.keyboard.press("Enter");
	await page.keyboard.press("ArrowRight");
	await page.keyboard.press("Enter");
	await expect(page.locator("[data-probe=ranges]")).toHaveText("full");
});

test("Tab leaves an open select for the next control", async ({ page }) => {
	await probe(page);
	await page.getByRole("combobox", { name: "Letter" }).click();
	await expect(page.getByRole("listbox")).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(page.getByRole("listbox")).toBeHidden();
	await expect(page.getByRole("button", { name: "After the select" })).toBeFocused();
});

test("typing after a combobox pick starts a new search", async ({ page }) => {
	await probe(page);

	const field = page.getByRole("combobox", { name: "Search" });

	await field.click();
	await page.keyboard.press("Enter");
	await expect(field).toHaveValue("Alpha");
	await page.keyboard.press("b");
	await expect(field).toHaveValue("b");
});

test("a disabled field stops the number steps", async ({ page }) => {
	await probe(page);
	await expect(page.getByRole("button", { name: "Increase" })).toBeDisabled();
});

test("Esc dismisses a tooltip and leaves its dialog open", async ({ page }) => {
	await probe(page);
	await page.getByRole("button", { name: "Open hints" }).click();

	const dialog = page.getByRole("dialog", { name: "Hints" });

	// aria-hidden: the trigger carries the description.
	const tip = page.locator("[role=tooltip]");

	await dialog.getByRole("button", { name: "Save" }).hover();
	await expect(tip).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(tip).toBeHidden();
	await expect(dialog).toBeVisible();
});
