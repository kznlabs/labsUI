import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Kbd } from "@/components/ui/kbd";
import { Pager } from "@/components/ui/pager";
import { inlineCode, PropsTable } from "@/components/ui/props-table";
import { Prose } from "@/components/ui/prose";
import { Reveal } from "@/components/ui/reveal";
import { TableOfContents } from "@/components/ui/table-of-contents";
import { cn } from "@/lib/utils";
import {
	docsHref,
	groups,
	href,
	neighbours,
	type Page,
	pagePath,
	tabs,
	toMarkdown,
} from "./content";
import { CopyMarkdown, PageKeys } from "./page-actions";
import { CodeSample } from "./sample";

/** One documentation page: header, samples, options, contents and previous / next. */
export function DocView({ page }: { page: Page }) {
	const { previous, next } = neighbours(page);
	const group = groups.find((entry) => entry.tab === page.tab && entry.id === page.group);
	const tabLabel = tabs.find((tab) => tab.id === page.tab)?.label ?? "";
	// API headings are code: they name functions and members.
	const mono = page.tab === "api";

	return (
		<div className="mx-auto grid max-w-6xl gap-8 px-5 py-6 xl:grid-cols-[minmax(0,1fr)_13rem]">
			<PageKeys previous={previous && pagePath(previous)} next={next && pagePath(next)} />

			<Reveal y={14} className="min-w-0">
				<article>
					<Breadcrumb
						items={[
							{ label: tabLabel, href: docsHref(tabs.find((tab) => tab.id === page.tab)?.first) },
							{ label: group?.label ?? "" },
							{ label: page.title },
						]}
					/>

					<div className="mt-2 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
						<h1
							className={cn("font-semibold text-2xl tracking-tight", mono && "font-mono text-xl")}
						>
							{page.title}
						</h1>

						<CopyMarkdown markdown={{ ts: toMarkdown(page, "ts"), js: toMarkdown(page, "js") }} />
					</div>

					<p className="mt-1 mb-4 max-w-prose text-muted-foreground">{page.summary}</p>

					<Prose
						className={cn(
							"max-w-none text-[13.5px] leading-6 [&_h2]:mt-7 [&_h2]:mb-2 [&_h2]:text-base [&_p]:my-2 [&_ul]:my-2",
							mono && "[&_h2]:font-mono [&_h2]:text-[15px]",
						)}
					>
						{page.sections.map((section) => (
							<section key={section.id} aria-labelledby={section.id}>
								<h2 id={section.id}>{section.title}</h2>

								{section.blocks.map((block, position) => {
									const key = `${position}-${block.t}`;

									switch (block.t) {
										case "p":
											return <p key={key}>{inlineCode(block.text)}</p>;

										case "list":
											return (
												<ul key={key}>
													{block.items.map((item) => (
														<li key={item}>{inlineCode(item)}</li>
													))}
												</ul>
											);

										case "code":
											return (
												<CodeSample
													key={key}
													sample={block.sample}
													lang={block.lang}
													preview={block.preview}
												/>
											);

										case "options":
											return (
												<PropsTable
													key={key}
													label={block.label}
													labels={block.labels}
													rows={block.rows.map((row) => ({
														...row,
														description: row.description && inlineCode(row.description),
													}))}
												/>
											);

										default:
											return null;
									}
								})}
							</section>
						))}
					</Prose>

					<Pager
						className="mt-10"
						label="Previous and next page"
						previous={previous && { title: previous.title, href: href(previous) }}
						next={next && { title: next.title, href: href(next) }}
					/>

					<p className="mt-3 text-muted-foreground text-xs">
						<Kbd>[</Kbd> and <Kbd>]</Kbd> move between pages, <Kbd>1</Kbd>–<Kbd>3</Kbd> switch tabs.
					</p>
				</article>
			</Reveal>

			<Reveal delay={0.15} y={10} className="max-xl:hidden">
				<aside className="h-full">
					<TableOfContents
						className="sticky top-[7.5rem] max-h-[calc(100dvh-8.5rem)]"
						items={page.sections.map((section) => ({ id: section.id, label: section.title }))}
					/>
				</aside>
			</Reveal>
		</div>
	);
}
