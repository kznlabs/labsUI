import { demoPath, withBase } from "@/site/config";
import { guide } from "./guide";
import { reference } from "./reference";
import type { Block, Group, Page, Sample } from "./types";

export * from "./types";

/** Root-relative path of a page inside the demo, for the router (it adds the base path). */
export const docsPath = (path = "") => `${demoPath("docs-site")}${path}`;

/** Href of a page inside the demo, for a plain `<a>`. */
export const docsHref = (path = "") => withBase(docsPath(path));

export const pages: Page[] = [...guide, ...reference];

export const groups: Group[] = [
	{
		id: "start",
		tab: "guide",
		label: "Getting started",
		icon: "rocket",
		tone: "text-sky-500! dark:text-sky-400!",
	},
	{
		id: "core",
		tab: "guide",
		label: "Core concepts",
		icon: "layers",
		tone: "text-amber-600! dark:text-amber-400!",
	},
	{
		id: "ship",
		tab: "guide",
		label: "Shipping",
		icon: "server",
		tone: "text-violet-600! dark:text-violet-400!",
	},
	{
		id: "application",
		tab: "api",
		label: "Application",
		icon: "box",
		tone: "text-sky-500! dark:text-sky-400!",
	},
	{
		id: "routing",
		tab: "api",
		label: "Routing",
		icon: "route",
		tone: "text-rose-600! dark:text-rose-400!",
	},
	{
		id: "context",
		tab: "api",
		label: "Context",
		icon: "braces",
		tone: "text-amber-600! dark:text-amber-400!",
	},
	{
		id: "official",
		tab: "plugins",
		label: "Official",
		icon: "puzzle",
		tone: "text-violet-600! dark:text-violet-400!",
	},
	{
		id: "authoring",
		tab: "plugins",
		label: "Authoring",
		icon: "hammer",
		tone: "text-rose-600! dark:text-rose-400!",
	},
];

export const pagePath = (page: Pick<Page, "tab" | "slug">) => `/${page.tab}/${page.slug}`;

export const href = (page: Pick<Page, "tab" | "slug">) => docsHref(pagePath(page));

export const findPage = (tab: string, slug: string) =>
	pages.find((page) => page.tab === tab && page.slug === slug);

/** Reading order across the whole site: the Guide, then API, then Plugins. */
export function neighbours(page: Page) {
	const index = pages.indexOf(page);

	return { previous: pages[index - 1], next: pages[index + 1] };
}

export type Lang = "ts" | "js";

export function sampleFor(sample: Sample, lang: Lang) {
	return typeof sample === "string" ? sample : sample[lang];
}

const fence = (block: Extract<Block, { t: "code" }>, lang: Lang) =>
	`\`\`\`${block.lang ?? lang}\n${sampleFor(block.sample, lang)}\n\`\`\``;

function blockMarkdown(block: Block, lang: Lang): string {
	switch (block.t) {
		case "p":
			return block.text;

		case "list":
			return block.items.map((item) => `- ${item}`).join("\n");

		case "code": {
			const out = [fence(block, lang)];

			if (block.preview) {
				const response = block.preview;

				out.push(
					`Response to \`${response.method} ${response.url}\`: **${response.status} ${response.statusText}** in ${response.ms} ms\n\n\`\`\`json\n${response.body}\n\`\`\``,
				);
			}

			return out.join("\n\n");
		}

		case "options": {
			const head = `| ${block.labels?.name ?? "Name"} | Type | Default | Description |\n| --- | --- | --- | --- |`;
			const rows = block.rows.map(
				(row) =>
					`| \`${row.name}\`${row.required ? " (required)" : ""} | \`${row.type}\` | ${row.default ? `\`${row.default}\`` : ""} | ${row.description ?? ""} |`,
			);

			return [head, ...rows].join("\n");
		}
	}
}

export function toMarkdown(page: Page, lang: Lang) {
	const body = page.sections.map(
		(section) =>
			`## ${section.title}\n\n${section.blocks.map((block) => blockMarkdown(block, lang)).join("\n\n")}`,
	);

	return `# ${page.title}\n\n${page.summary}\n\n${body.join("\n\n")}\n`;
}

/** Plain words of a section, for the ⌘K search to match. */
export function sectionText(page: Page, id: string) {
	const section = page.sections.find((entry) => entry.id === id);

	if (!section) return "";

	return section.blocks
		.map((block) => {
			if (block.t === "p") return block.text;
			if (block.t === "list") return block.items.join(" ");

			if (block.t === "options") {
				return block.rows.map((row) => `${row.name} ${row.description ?? ""}`).join(" ");
			}

			return typeof block.sample === "string" ? block.sample : block.sample.ts;
		})
		.join(" ")
		.replace(/`/g, "");
}
