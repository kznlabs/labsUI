import type { ReactNode } from "react";
import { DemoShell } from "@/site/recipe-parts";
import { groups, pagePath, pages, sectionText, tabs } from "./content";
import { DocsTheme } from "./docs-theme";
import { DocsShell, type SearchEntry } from "./shell";
import "./docs.css";

// Runs before the first paint, so the page never flashes the site's own accent.
const firstPaint = `document.documentElement.setAttribute("data-accent","green")`;

const search: SearchEntry[] = pages.flatMap((page) => [
	{
		href: pagePath(page),
		title: page.title,
		where: page.summary,
		tab: page.tab,
		text: [page.summary, ...page.sections.map((section) => section.title)].join(" "),
	},
	...page.sections.map((section) => ({
		href: `${pagePath(page)}#${section.id}`,
		title: section.title,
		where: page.title,
		tab: page.tab,
		text: `${page.title} ${sectionText(page, section.id)}`,
		section: true,
	})),
]);

export default function DemoLayout({ children }: { children: ReactNode }) {
	return (
		<DemoShell title="Documentation site" id="docs-site">
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static pre-paint script */}
			<script dangerouslySetInnerHTML={{ __html: firstPaint }} />

			<DocsTheme />

			<div className="text-[13.5px]">
				<DocsShell
					tabs={tabs}
					groups={groups}
					pages={pages.map(({ tab, slug, group, title }) => ({ tab, slug, group, title }))}
					search={search}
				>
					{children}
				</DocsShell>
			</div>
		</DemoShell>
	);
}
