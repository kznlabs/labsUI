import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, open, selected, test } from "./fixtures";

function only(...ids: string[]) {
	test.skip(!ids.some(selected), "page not in this run");
	test.skip(({ viewport }) => (viewport?.width ?? 0) < 1024);
}

test.describe("server HTML", () => {
	only(
		"accordion",
		"collapsible",
		"tabs",
		"code",
		"navigation-menu",
		"typewriter",
		"count-to",
		"terminal",
	);
	test("closed and animated content is in the HTML before any script runs", async ({ request }) => {
		const html = await (await request.get("e2e/display")).text();

		for (const text of [
			"Accordion closed answer",
			"Collapsible closed content",
			"Inactive tab panel",
			"hiddenSecondFile",
			"Closed panel link",
			"Typewriter full sentence",
			"bun add typed-later",
		])
			expect(html, text).toContain(text);

		expect(html).toMatch(/48,?290/);
	});
});

test.describe("button", () => {
	only("button");
	test("has its label once, and a swap never narrows it", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "no-preference" });
		await open(page, "e2e/display");

		const label = "Save the async way";
		const button = page.getByRole("button", { name: label });

		await expect(page.getByText(label)).toHaveCount(1);

		const { before, narrowest } = await button.evaluate(async (element: HTMLElement) => {
			const before = element.offsetWidth;
			let narrowest = before;
			const end = performance.now() + 1500;

			element.click();

			while (performance.now() < end) {
				await new Promise(requestAnimationFrame);
				narrowest = Math.min(narrowest, element.offsetWidth);
			}

			return { before, narrowest };
		});

		expect(narrowest).toBeGreaterThanOrEqual(before);
		await expect(button).not.toHaveAttribute("aria-busy");
	});
});

test.describe("prose", () => {
	only("prose");
	test("wide blocks scroll by keyboard, short ones stay out of the tab order", async ({ page }) => {
		await open(page, "e2e/display");

		const wide = page.locator("[data-probe=pre-wide]");

		await expect(wide).toHaveAttribute("tabindex", "0");
		await expect(page.locator("[data-probe=table-wide]")).toHaveAttribute("tabindex", "0");
		await expect(page.locator("[data-probe=pre-short]")).not.toHaveAttribute("tabindex");
		await expect(page.locator("[data-probe=pre-html]")).toHaveAttribute("tabindex", "0");

		await wide.focus();
		await page.keyboard.press("ArrowRight");
		await expect.poll(() => wide.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
	});

	test("a scrolling table keeps its roles", async ({ page }) => {
		await open(page, "e2e/display");

		const table = page.locator("[data-probe=table-wide]");

		await expect(table).toHaveAttribute("role", "table");
		await expect(table.locator("tr").first()).toHaveAttribute("role", "row");
		await expect(table.locator("th").first()).toHaveAttribute("role", "columnheader");
		await expect(table.locator("td").first()).toHaveAttribute("role", "cell");
	});

	test("embedded components keep their look, a child's utility wins", async ({ page }) => {
		await open(page, "e2e/display");

		const prose = page.locator("[data-probe=prose]");
		const size = (name: string) =>
			prose
				.getByRole("heading", { name })
				.evaluate((element) => getComputedStyle(element).fontSize);

		expect(await size("Prose heading")).not.toBe(await size("Embedded heading"));
		await expect(prose.getByRole("heading", { name: "Embedded heading" })).toHaveCSS(
			"margin-top",
			"4px",
		);
		await expect(prose.getByRole("link", { name: "prose link" })).toHaveCSS(
			"text-decoration-line",
			"underline",
		);
	});
});

test.describe("prose sections", () => {
	only("prose");
	test("a direct section is styled like the body, its wide code scrolls by keyboard", async ({
		page,
	}) => {
		await open(page, "e2e/display");

		const plain = page
			.locator("[data-probe=prose]")
			.getByRole("heading", { name: "Prose heading" });
		const prose = page.locator("[data-probe=prose-section]");
		const nested = prose.getByRole("heading", { name: "Section heading", exact: true });
		const fontSize = await plain.evaluate((element) => getComputedStyle(element).fontSize);

		await expect(nested).toHaveCSS("font-size", fontSize);
		await expect(nested).toHaveCSS("scroll-margin-top", "80px");
		await expect(prose.getByText("Section text")).toHaveCSS("margin-top", "12px");
		await expect(prose.locator("section").nth(1)).toHaveCSS("margin-top", "48px");
		await expect(prose.locator("[data-probe=pre-section]")).toHaveAttribute("tabindex", "0");
	});
});

test.describe("tinted badges", () => {
	only("badge", "pricing");

	for (const theme of ["light", "dark"] as const) {
		test(`clear AA on the page and the period switcher, ${theme}`, async ({ page }) => {
			await page.emulateMedia({ colorScheme: theme });

			for (const route of ["e2e/display", "e2e/shop"]) {
				await open(page, route);

				const { violations } = await new AxeBuilder({ page })
					.withRules(["color-contrast"])
					.analyze();
				const tinted = violations
					.flatMap((violation) => violation.nodes)
					.map((node) => node.html)
					.filter((html) => html.includes("bg-success/") || html.includes("bg-destructive/"));

				expect(tinted).toEqual([]);
			}
		});
	}
});

test.describe("sidebar routing", () => {
	only("sidebar");
	test("names its landmark, onSelect can stop a link's own navigation", async ({ page }) => {
		await open(page, "e2e/display");
		await expect(page.getByRole("complementary", { name: "Probe" })).toBeVisible();

		const url = page.url();

		await page.getByRole("link", { name: "Settings" }).click();
		await expect(page.locator("[data-probe=sidebar-picked]")).toHaveText("#settings");
		expect(page.url()).toBe(url);
	});
});

test.describe("site footer", () => {
	only("site-footer");
	test("names its navigation, targets are at least 24px, onNavigate gets the href", async ({
		page,
	}) => {
		await open(page, "e2e/display");

		const link = page
			.getByRole("navigation", { name: "Probe footer" })
			.getByRole("link", { name: "Footer link" });

		expect((await link.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(24);

		await link.click();
		await expect(page.locator("footer output")).toHaveText("/footer");
	});
});

test.describe("hero", () => {
	only("hero");
	test("is a region named by its title at the level asked for", async ({ page }) => {
		await open(page, "e2e/display");

		const hero = page.getByRole("region", { name: "Hero probe title" });

		await expect(hero.getByRole("heading", { level: 2, name: "Hero probe title" })).toBeVisible();
	});
});

test.describe("collapsible", () => {
	only("collapsible");
	test("lazy content mounts on first open and stays", async ({ page }) => {
		await open(page, "e2e/display");

		const trigger = page.getByRole("button", { name: "Heavy" });
		const content = page.locator("[data-probe=lazy]");

		await expect(content).toHaveCount(0);
		await trigger.click();
		await expect(content).toBeVisible();
		await trigger.click();
		await expect(trigger).toHaveAttribute("aria-expanded", "false");
		await expect(content).toHaveCount(1);
	});
});

test.describe("sidebar shortcut", () => {
	only("sidebar");
	test("mod+B toggles the rail, but not while typing in a field", async ({ page }) => {
		await open(page, "e2e/display");

		const collapsed = page.locator("[data-state=collapsed]");

		await page.getByRole("textbox", { name: "Notes field" }).focus();
		await page.keyboard.press("ControlOrMeta+b");
		await expect(collapsed).toHaveCount(0);

		await page.getByRole("heading", { name: "Display probes" }).click();
		await page.keyboard.press("ControlOrMeta+b");
		await expect(collapsed).not.toHaveCount(0);
	});
});

test.describe("sidebar trigger", () => {
	only("sidebar");
	test("names its shortcut and shows it on focus", async ({ page }) => {
		await open(page, "e2e/display");

		const trigger = page.getByRole("button", { name: "Collapse sidebar" });

		await expect(trigger).toHaveAttribute("aria-keyshortcuts", /^(Meta|Control)\+B$/);
		await page.getByRole("link", { name: "Settings" }).focus();
		await page.keyboard.press("Tab");
		await expect(trigger).toBeFocused();
		await expect(page.locator("[role=tooltip]")).toContainText("B");
	});
});

test.describe("sidebar labels", () => {
	only("sidebar");
	test("group arrows line up, a cut label shows its text on hover", async ({ page }) => {
		test.skip((page.viewportSize()?.width ?? 0) < 768, "a drawer below md");
		await open(page, "e2e/display");

		const sidebar = page.locator("aside[data-state]");
		const arrow = async (name: string) =>
			(await sidebar.getByRole("button", { name }).locator("svg").boundingBox())?.x;

		expect(await arrow("Short")).toBe(await arrow("A group heading"));

		const cut = sidebar.getByText("An item label too long");
		const fits = sidebar.getByText("Fits");

		await cut.hover();
		await expect(cut).toHaveAttribute("title", "An item label too long for the sidebar");
		await fits.hover();
		await expect(fits).not.toHaveAttribute("title", /./);
	});
});

test.describe("sidebar rail", () => {
	only("sidebar");
	test("Tab skips a hidden group heading", async ({ page }) => {
		test.skip((page.viewportSize()?.width ?? 0) < 768, "a drawer below md, no rail");
		await open(page, "components/sidebar");

		const rail = page.locator("aside[data-state]");
		const before = rail.getByRole("button", { name: "Mod log" });

		await before.focus();
		await page.keyboard.press("Tab");
		await expect(rail.getByRole("button", { name: "Channels" })).toBeFocused();

		await page.getByRole("button", { name: "Collapse sidebar" }).click();
		await before.focus();
		await page.keyboard.press("Tab");
		await expect(rail.getByRole("button", { name: "general" })).toBeFocused();
	});
});

test.describe("moving text", () => {
	only("text-swap", "typewriter", "terminal", "quote");
	test("text swap holds still under reduced motion", async ({ page }) => {
		await page.clock.install();
		await open(page, "e2e/display");

		const seen = new Set<string | null>();

		for (let i = 0; i < 12; i++) {
			await page.clock.runFor(130);
			seen.add(await page.locator("[data-probe=swap] .sr-only").textContent());
		}

		expect([...seen]).toEqual(["Swap first"]);
	});

	test("nothing blinks under reduced motion", async ({ page }) => {
		await open(page, "e2e/display");

		const running = await page.evaluate(() =>
			document
				.querySelector("main")
				?.getAnimations({ subtree: true })
				.filter((animation) => animation instanceof CSSAnimation)
				.map((animation) => (animation.effect as KeyframeEffect).target?.className),
		);

		expect(running).toEqual([]);
	});

	test.describe("with motion", () => {
		test.use({ reducedMotion: "no-preference" });
		test("the typewriter pauses while hovered", async ({ page }) => {
			await page.clock.install();
			await open(page, "e2e/display");

			const typed = page.locator("[data-probe=type] [data-typewriter-animated]");

			await page.clock.runFor(1000);
			await page.locator("[data-probe=type] > span").hover({ force: true });
			await page.clock.runFor(50);

			const seen = new Set<string | null>();

			for (let i = 0; i < 12; i++) {
				await page.clock.runFor(37);
				seen.add(await typed.textContent());
			}

			expect(seen.size).toBe(1);
		});

		for (const [probe, read] of [
			["type", "[data-typewriter-animated]"],
			["swap", ".sr-only"],
			["quote-type", "[data-typewriter-animated]"],
			["quote-swap", ".sr-only"],
		] as const)
			test(`the ${probe} pause button stops it until pressed again`, async ({ page }) => {
				await page.clock.install();
				await open(page, "e2e/display");

				const pause = page.locator(`[data-probe=${probe}]`).getByRole("button", {
					name: "Pause animation",
				});
				const text = page.locator(`[data-probe=${probe}] ${read}`);

				const sample = async () => {
					const seen = new Set<string | null>();

					for (let i = 0; i < 12; i++) {
						await page.clock.runFor(130);
						seen.add(await text.textContent());
					}

					return seen.size;
				};

				await page.clock.runFor(300);
				await pause.focus();
				await page.keyboard.press("Enter");
				await expect(pause).toHaveAttribute("aria-pressed", "true");
				expect(await sample()).toBe(1);

				await page.keyboard.press("Enter");
				await expect(pause).toHaveAttribute("aria-pressed", "false");
				expect(await sample()).toBeGreaterThan(1);
			});
	});

	test.describe("with a mouse", () => {
		test.use({ reducedMotion: "no-preference" });
		test("the pause overlay shows on hover or keyboard focus, then leaves paused text clear", async ({
			page,
		}) => {
			await open(page, "e2e/display");

			const probe = page.locator("[data-probe=swap]");
			const pause = probe.getByRole("button", { name: "Pause animation" });
			const opacity = () => pause.evaluate((element) => getComputedStyle(element).opacity);

			await expect.poll(opacity).toBe("0");
			await probe.locator("> span").hover();
			await expect.poll(opacity).toBe("1");
			await page.getByRole("heading", { name: "Display probes" }).hover();
			await expect.poll(opacity).toBe("0");

			await pause.focus();
			await page.keyboard.press("Shift+Tab");
			await page.keyboard.press("Tab");
			await expect.poll(opacity).toBe("1");
			await page.keyboard.press("Enter");
			await page.keyboard.press("Shift+Tab");
			await expect.poll(opacity).toBe("0");
			await probe.locator("> span").hover();
			await expect.poll(opacity).toBe("1");
		});

		test("a click anywhere on the text toggles the pause", async ({ page }) => {
			await open(page, "e2e/display");

			const probe = page.locator("[data-probe=swap]");
			const pause = probe.getByRole("button", { name: "Pause animation" });

			await expect(pause).toHaveAttribute("aria-pressed", "false");
			await probe.locator("> span").click();
			await expect(pause).toHaveAttribute("aria-pressed", "true");
			await probe.locator("> span").click();
			await expect(pause).toHaveAttribute("aria-pressed", "false");
		});

		test("the pause button takes no room from the text", async ({ page }) => {
			await open(page, "e2e/display");

			const pause = page
				.locator("[data-probe=swap]")
				.getByRole("button", { name: "Pause animation" });

			const { outer, text } = await pause.evaluate((element) => ({
				outer: element.parentElement?.getBoundingClientRect().width,
				text: element.previousElementSibling?.getBoundingClientRect().width,
			}));

			expect(outer).toBe(text);
		});

		test("the pause button is a large enough target on one line of small text", async ({
			page,
		}) => {
			await open(page, "e2e/display");

			const box = await page
				.locator("[data-probe=swap]")
				.getByRole("button", { name: "Pause animation" })
				.boundingBox();

			expect(box?.height).toBeGreaterThanOrEqual(24);
			expect(box?.width).toBeGreaterThanOrEqual(24);
		});
	});

	test("no pause button when nothing moves", async ({ page }) => {
		await open(page, "e2e/display");
		await expect(page.getByRole("button", { name: "Pause animation" })).toHaveCount(0);
	});
});

test.describe("search-input", () => {
	only("search-input");
	test("the shortcut focuses it, steps aside once focused, Esc clears", async ({ page }) => {
		await open(page, "e2e/display");

		const search = page.getByRole("searchbox", { name: "Quick find" });

		await page.getByRole("heading", { name: "Display probes" }).click();
		await page.keyboard.press("/");
		await expect(search).toBeFocused();
		await page.keyboard.type("a/b");
		await expect(search).toHaveValue("a/b");
		await page.keyboard.press("Escape");
		await expect(search).toHaveValue("");
	});
});

test.describe("input-group", () => {
	only("input-group");
	test("clicking addon text focuses the input", async ({ page }) => {
		await open(page, "e2e/display");
		await page.getByText("https://", { exact: true }).click();
		await expect(page.getByRole("textbox", { name: "Site" })).toBeFocused();
	});
});

test.describe("data-table selection", () => {
	only("data-table");
	test("survives paging and search", async ({ page }) => {
		await open(page, "e2e/display");
		await page.getByRole("checkbox", { name: "Select Ada" }).check();
		await expect(page.getByText("1 selected", { exact: true })).toBeVisible();

		await page.getByRole("button", { name: /next/i }).click();
		await page.getByRole("checkbox", { name: "Select Bob" }).check();
		await expect(page.getByText("2 selected", { exact: true })).toBeVisible();

		await page.getByRole("searchbox", { name: "Search people" }).fill("Bob");
		await expect(page.getByText("2 selected", { exact: true })).toBeVisible();
		await page.getByRole("searchbox", { name: "Search people" }).fill("");
		await expect(page.getByRole("checkbox", { name: "Select Ada" })).toBeChecked();
	});
});

test.describe("terminal log", () => {
	only("terminal");
	test("follows the bottom as lines arrive", async ({ page }) => {
		await open(page, "e2e/display");

		const log = page.getByRole("log");
		const atBottom = () =>
			log.evaluate((element) => {
				const body =
					element.scrollHeight > element.clientHeight ? element : element.querySelector("*");

				return !!body && Math.abs(body.scrollHeight - body.clientHeight - body.scrollTop) < 4;
			});

		await page.getByRole("button", { name: "Append line" }).click();
		await expect(log.getByText("newest line")).toBeVisible();
		await expect.poll(atBottom).toBe(true);
	});
});

test.describe("newsletter", () => {
	only("newsletter");
	test("a rejected subscribe shows its message", async ({ page }) => {
		await open(page, "e2e/display");
		await page.getByRole("textbox", { name: /email/i }).fill("ada@example.com");
		await page.getByRole("button", { name: "Subscribe" }).click();
		await expect(page.getByText("That address is already subscribed")).toBeVisible();
	});
});

test.describe("navigation-menu link", () => {
	only("navigation-menu");
	test("following a panel link closes the menu", async ({ page }) => {
		await open(page, "e2e/display");

		const trigger = page.getByRole("button", { name: "Products" });

		await trigger.click();
		await expect(trigger).toHaveAttribute("aria-expanded", "true");
		await page.getByRole("link", { name: /Closed panel link/ }).click();
		await expect(trigger).toHaveAttribute("aria-expanded", "false");
	});

	// Both clicks land a frame apart, so the first panel is still on its way out when it comes back.
	const clickTwice = (page: Page, first: string, second: string) =>
		page.evaluate(
			async ([firstName, secondName]) => {
				const trigger = (name: string) =>
					[...document.querySelectorAll("button")].find((button) => button.textContent === name);

				trigger(firstName)?.click();
				await new Promise(requestAnimationFrame);
				trigger(secondName)?.click();
			},
			[first, second],
		);

	test("a panel called back mid-exit sizes the viewport again", async ({ page }) => {
		await open(page, "e2e/display");

		const nav = page.getByRole("navigation", { name: "Main" });
		const guides = page.getByRole("button", { name: "Guides" });
		const panel = nav.getByRole("region", { name: "Guides" });
		const viewport = nav.locator("[data-floating]");

		await guides.click();
		await expect(panel).toBeVisible();

		const height = await panel.evaluate((element: HTMLElement) => element.offsetHeight);

		await expect
			.poll(() => viewport.evaluate((element: HTMLElement) => element.offsetHeight))
			.toBe(height);
		await clickTwice(page, "Products", "Guides");
		await expect(guides).toHaveAttribute("aria-expanded", "true");
		await expect
			.poll(() => viewport.evaluate((element: HTMLElement) => element.offsetHeight))
			.toBe(height);
	});

	test("reopening a panel mid-exit shows it", async ({ page }) => {
		await open(page, "e2e/display");

		const nav = page.getByRole("navigation", { name: "Main" });
		const guides = page.getByRole("button", { name: "Guides" });
		const viewport = nav.locator("[data-floating]");

		await guides.click();
		await expect(viewport).toHaveCSS("opacity", "1");
		await clickTwice(page, "Guides", "Guides");
		await expect(guides).toHaveAttribute("aria-expanded", "true");
		await expect(viewport).toHaveCSS("opacity", "1");
	});
});

test.describe("context-menu keyboard", () => {
	only("context-menu");
	test("Shift+F10 opens it on the first item", async ({ page }) => {
		await open(page, "e2e/display");
		await page.getByLabel("Clip").focus();
		await page.keyboard.press("Shift+F10");
		await expect(page.getByRole("menuitem", { name: "Play" })).toBeFocused();
	});
});

test.describe("hover-card touch", () => {
	only("hover-card");
	test.use({ hasTouch: true });
	test("the first tap opens it, the second follows the link", async ({ page }) => {
		await open(page, "e2e/display");

		const link = page.getByRole("link", { name: "@jane" });

		await link.tap();
		await expect(page.getByText("Card preview")).toBeVisible();
		await expect(page).not.toHaveURL(/#jane$/);
		await link.tap();
		await expect(page).toHaveURL(/#jane$/);
	});
});
