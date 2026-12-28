import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, open, selected, test } from "./fixtures";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const region = (page: Page) => page.getByRole("region", { name: "Probe chat" });

const fromEnd = (page: Page) =>
	region(page).evaluate((box) => box.scrollHeight - box.clientHeight - box.scrollTop);

/** Where a message sits in the list's box. */
const place = (page: Page, id: number) =>
	region(page).evaluate((box, message) => {
		const element = box.querySelector(`[data-message="${message}"]`);

		return (element?.getBoundingClientRect().top ?? Number.NaN) - box.getBoundingClientRect().top;
	}, id);

const scrollTo = (page: Page, top: number) =>
	region(page).evaluate((box, value) => {
		box.scrollTop = value;
	}, top);

test.describe("message list", () => {
	test.skip(!selected("message-list"), "page not in this run");

	test("starts at the newest message and follows new and growing ones", async ({ page }) => {
		await open(page, "e2e/chat");
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);

		await button(page, "Receive").click();
		await expect(page.locator("[data-message='120']")).toBeInViewport();

		await button(page, "Grow").click();
		await expect(page.getByText("Streamed")).toBeVisible();
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);
	});

	test("leaves a reader who scrolled up alone, until they jump back", async ({ page }) => {
		await open(page, "e2e/chat");
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);
		await scrollTo(page, 400);
		await expect(button(page, "Jump to latest")).toBeVisible();

		const before = await place(page, 110);

		await button(page, "Receive").click();
		await expect(page.locator("[data-message='120']")).toBeAttached();
		expect(Math.abs((await place(page, 110)) - before)).toBeLessThan(2);

		await button(page, "Jump to latest").click();
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);
		await expect(button(page, "Jump to latest")).toHaveCount(0);
		await expect(region(page)).toBeFocused();
	});

	test("a sent message brings the list to the end", async ({ page }) => {
		await open(page, "e2e/chat");
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);
		await scrollTo(page, 400);
		await expect(button(page, "Jump to latest")).toBeVisible();
		await button(page, "Send mine").click();
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);
	});

	test("older messages load once near the top and keep the view", async ({ page }) => {
		await open(page, "e2e/chat");
		await expect.poll(() => fromEnd(page)).toBeLessThan(3);
		await scrollTo(page, 150);
		await expect(page.locator("[data-probe=loads]")).toHaveText("1");
		await scrollTo(page, 100);

		const before = await place(page, 104);

		await button(page, "Finish loading").click();
		await expect(page.locator("[data-message='80']")).toBeAttached();
		expect(Math.abs((await place(page, 104)) - before)).toBeLessThan(2);
		await expect(page.locator("[data-probe=loads]")).toHaveText("1");
	});
});

test.describe("message composer", () => {
	test.skip(!selected("message-composer"), "page not in this run");

	test("Enter sends, Shift+Enter adds a line, Send becomes Stop", async ({ page }) => {
		await open(page, "e2e/chat");

		const field = page.getByRole("textbox", { name: "Enter composer" });
		const form = page.locator("form").filter({ has: field });
		const sent = page.locator("[data-probe=sent]");

		await field.fill("   ");
		await field.press("Enter");
		await expect(sent).toHaveText("[]");

		await field.fill("one");
		await field.press("Shift+Enter");
		await field.pressSequentially("two");
		await field.press("Enter");
		await expect(sent).toHaveText('["one\\ntwo"]');
		await expect(field).toHaveValue("");

		await field.fill("early");
		await field.press("Enter");
		await expect(field).toHaveValue("early");
		await form.getByRole("button", { name: "Stop" }).click();
		await expect(form.getByRole("button", { name: "Send" })).toBeEnabled();
		await expect(field).toBeFocused();
		await expect(field).toHaveValue("early");
	});

	test("Enter that ends an input method's suggestion does not send", async ({ page }) => {
		await open(page, "e2e/chat");

		const field = page.getByRole("textbox", { name: "Enter composer" });

		await field.fill("にほん");
		await field.dispatchEvent("keydown", { key: "Enter", isComposing: true, bubbles: true });
		await expect(field).toHaveValue("にほん");
		await expect(page.locator("[data-probe=sent]")).toHaveText("[]");
	});

	test("mod+enter keeps Enter for lines and takes its name from the Field", async ({ page }) => {
		await open(page, "e2e/chat");

		const field = page.getByRole("textbox", { name: "Labelled message" });

		await field.fill("one");
		await field.press("Enter");
		await field.pressSequentially("two");
		await expect(field).toHaveValue("one\ntwo");
		await field.press("Control+Enter");
		await expect(page.locator("[data-probe=sent]")).toHaveText('["one\\ntwo"]');
	});

	test("a failed send gives the text back", async ({ page, errors }) => {
		await open(page, "e2e/chat");

		const field = page.getByRole("textbox", { name: "Failing composer" });

		await field.fill("keep me");
		await field.press("Enter");
		await expect(field).toHaveValue("keep me");

		// The rejection still reaches the app's error reporting.
		await expect.poll(() => errors.splice(0).join()).toContain("Offline");
	});

	test("takes picked and pasted files, but text wins over its picture", async ({ page }) => {
		await open(page, "e2e/chat");

		const field = page.getByRole("textbox", { name: "Enter composer" });
		const files = page.locator("[data-probe=files]");

		await page
			.locator("form")
			.filter({ has: field })
			.locator("input[type=file]")
			.setInputFiles({ name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("a") });
		await expect(files).toHaveText("a.txt");

		const paste = (withText: boolean) =>
			field.evaluate((element, text) => {
				const clipboardData = new DataTransfer();

				clipboardData.items.add(
					new File(["b"], text ? "copy.png" : "b.png", { type: "image/png" }),
				);
				if (text) clipboardData.setData("text/plain", "words");

				const event = new ClipboardEvent("paste", { bubbles: true, cancelable: true });

				// Firefox ignores clipboardData passed to the constructor.
				Object.defineProperty(event, "clipboardData", { value: clipboardData });
				element.dispatchEvent(event);
			}, withText);

		await paste(true);
		await paste(false);
		await expect(files).toHaveText("a.txt,b.png");
	});

	test("has no axe violations", async ({ page }) => {
		await open(page, "e2e/chat");
		expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);
	});
});
