import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/lib/link";
import { demoPath, site } from "@/site/config";
import {
	blogHref,
	brief,
	formatDate,
	formatShort,
	getAuthor,
	readingMinutes,
	type Severity,
	sortedPosts,
} from "./content";

const severity: Record<
	Severity,
	{ label: string; className?: string; variant: "destructive" | "outline" | "secondary" }
> = {
	critical: { label: "Critical", variant: "destructive" },
	high: { label: "High", variant: "outline", className: "border-warning-ink/50 text-warning-ink" },
	moderate: { label: "Moderate", variant: "secondary" },
};

const description =
	"A reference build of the blog recipe: short dated news beside a typographic list of long reads, serif long reads with a section list, margin notes, a series box and next and previous links, and an about page.";
const url = `${site.url}${demoPath("blog")}`;

export const metadata: Metadata = {
	title: "Blog demo",
	description,
	alternates: { canonical: url },
	openGraph: { url, title: `Blog demo · ${site.name}`, description },
};

export default function BlogDemo() {
	const [lead, ...rest] = sortedPosts;

	return (
		<main className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
			<Reveal y={30}>
				<h1 className="display max-w-3xl text-balance text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
					Security and engineering, from the people who carry the pager.
				</h1>
			</Reveal>

			<div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_21rem]">
				<section id="long-reads" aria-labelledby="long-reads-title" className="scroll-mt-20">
					<h2 id="long-reads-title" className="display text-2xl font-semibold">
						Long reads
					</h2>

					<ol className="mt-5">
						{[lead, ...rest].map((post, i) => {
							const author = getAuthor(post.author);

							return (
								<li
									key={post.slug}
									className="border-t first:border-t-2 first:border-foreground/80"
								>
									<Reveal delay={Math.min(i, 4) * 0.08} y={20}>
										<AppLink
											href={blogHref(`/posts/${post.slug}`)}
											className="group grid gap-x-8 gap-y-1 rounded-md py-6 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[6.75rem_minmax(0,1fr)]"
										>
											<time
												dateTime={post.date}
												className="pt-1.5 text-sm text-muted-foreground tabular-nums"
											>
												{formatDate(post.date)}
											</time>

											<div>
												<h3
													className={
														"display text-balance font-semibold leading-tight tracking-tight decoration-primary-ink decoration-2 underline-offset-4 group-hover:underline " +
														(i === 0 ? "text-3xl sm:text-4xl" : "text-2xl")
													}
												>
													{post.title}
												</h3>

												<p
													className={
														"mt-2 max-w-[62ch] text-pretty text-muted-foreground " +
														(i === 0 ? "text-lg" : "")
													}
												>
													{post.summary}
												</p>

												<p className="mt-2 text-sm text-muted-foreground">
													{author.name}, {readingMinutes(post)} min read
													{post.series && ` · part ${post.series.part} of 3`}
												</p>
											</div>
										</AppLink>
									</Reveal>
								</li>
							);
						})}
					</ol>
				</section>

				<aside
					id="in-brief"
					aria-labelledby="in-brief-title"
					className="scroll-mt-20 lg:border-l lg:pl-8"
				>
					<h2 id="in-brief-title" className="display text-2xl font-semibold">
						In brief
					</h2>

					<ul className="mt-5">
						{brief.map((item, index) => (
							<li
								key={item.date + item.text.slice(0, 12)}
								className="border-t py-3.5 first:border-t-2 first:border-foreground/80"
							>
								<Reveal delay={Math.min(index, 5) * 0.06} y={16}>
									<div className="flex items-center gap-2 text-sm text-muted-foreground">
										<time dateTime={item.date} className="tabular-nums">
											{formatShort(item.date)}
										</time>

										{item.severity && (
											<Badge
												variant={severity[item.severity].variant}
												className={severity[item.severity].className}
											>
												{severity[item.severity].label}
											</Badge>
										)}
									</div>

									<p className="mt-1 text-sm leading-snug text-pretty">{item.text}</p>
								</Reveal>
							</li>
						))}
					</ul>
				</aside>
			</div>
		</main>
	);
}
