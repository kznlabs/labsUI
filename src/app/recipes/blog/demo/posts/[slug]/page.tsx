import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Pager } from "@/components/ui/pager";
import { Reveal } from "@/components/ui/reveal";
import { TableOfContents } from "@/components/ui/table-of-contents";
import { AppLink } from "@/lib/link";
import { site } from "@/site/config";
import {
	blogHref,
	blogPath,
	formatDate,
	getAuthor,
	getPost,
	neighbours,
	posts,
	readingMinutes,
	series,
	seriesParts,
} from "../../content";
import { footnotes, PostBody } from "../../post-body";
import { ReadingProgress } from "../../reading-progress";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return posts.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const post = getPost(slug);

	if (!post) return {};

	const url = `${site.url}${blogPath(`/posts/${post.slug}`)}`;

	return {
		title: `${post.title} · Blog demo`,
		description: post.summary,
		alternates: { canonical: url },
		openGraph: {
			url,
			title: `${post.title} · Blog demo · ${site.name}`,
			description: post.summary,
		},
	};
}

export default async function PostPage({ params }: Props) {
	const { slug } = await params;
	const post = getPost(slug);

	if (!post) notFound();

	const author = getAuthor(post.author);
	const sections = post.body.flatMap((b) => (b.t === "h2" ? [{ id: b.id, label: b.text }] : []));
	const notes = footnotes(post.body);
	const { previous, next } = neighbours(post);
	const parts = post.series ? seriesParts(post.series.slug) : [];
	const seriesInfo = post.series ? series[post.series.slug as keyof typeof series] : null;

	const toc = <TableOfContents items={sections} label="In this piece" />;

	return (
		<main className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 xl:grid xl:grid-cols-[13rem_minmax(0,38rem)_15rem] xl:justify-center xl:gap-x-14">
			<ReadingProgress />

			<aside className="hidden xl:block">
				<div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pt-1.5">{toc}</div>
			</aside>

			<article className="mx-auto w-full max-w-[38rem] xl:mx-0">
				<Reveal y={24}>
					<header>
						<p className="text-sm text-muted-foreground">
							<time dateTime={post.date}>{formatDate(post.date)}</time>
							{" · "}
							{readingMinutes(post)} min read
						</p>

						<h1 className="display mt-3 text-balance text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
							{post.title}
						</h1>

						<p className="mt-4 text-pretty text-xl leading-snug text-muted-foreground">
							{post.summary}
						</p>

						<div className="mt-6 flex items-center gap-3">
							<Avatar alt={author.name} />

							<div className="text-sm">
								<AppLink
									href={blogHref("/about")}
									className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
								>
									{author.name}
								</AppLink>

								<p className="text-muted-foreground">{author.role}</p>
							</div>
						</div>
					</header>
				</Reveal>

				{seriesInfo && post.series && (
					<Reveal delay={0.1} y={20}>
						<section aria-labelledby="series-title" className="mt-8 rounded-lg border bg-card p-5">
							<h2 id="series-title" className="display text-xl font-semibold">
								Part {post.series.part} of {parts.length}
								<span className="font-normal text-muted-foreground">: {seriesInfo.title}</span>
							</h2>

							<ol className="mt-3 space-y-1 text-sm">
								{parts.map((entry) => (
									<li key={entry.slug} className="flex gap-2">
										<span className="w-12 shrink-0 text-muted-foreground tabular-nums">
											Part {entry.series?.part}
										</span>

										{entry.slug === post.slug ? (
											<span aria-current="page" className="font-medium">
												{entry.title}
											</span>
										) : (
											<AppLink
												href={blogHref(`/posts/${entry.slug}`)}
												className="rounded-sm underline-offset-2 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
											>
												{entry.title}
											</AppLink>
										)}
									</li>
								))}
							</ol>
						</section>
					</Reveal>
				)}

				<details className="mt-8 rounded-lg border bg-card px-4 py-3 xl:hidden">
					<summary className="cursor-pointer rounded-sm text-sm font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
						Sections in this piece ({sections.length})
					</summary>

					<div className="mt-3">{toc}</div>
				</details>

				<div className="mt-10">
					<PostBody body={post.body} />
				</div>

				{notes.length > 0 && (
					<section aria-labelledby="notes-title" className="mt-12 border-t pt-6 xl:hidden">
						<h2 id="notes-title" className="display text-xl font-semibold">
							Notes
						</h2>

						<ol className="mt-3 space-y-3 text-sm text-muted-foreground">
							{notes.map((note, i) => (
								<li key={note} id={`endnote-${i + 1}`} className="flex gap-3 scroll-mt-24">
									<span className="display w-4 shrink-0 font-semibold text-primary-ink">
										{i + 1}
									</span>

									<span>
										{note}{" "}
										<a
											href={`#ref-${i + 1}`}
											aria-label={`Back to note ${i + 1} in the text`}
											className="rounded-sm text-primary-ink underline outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
										>
											↩
										</a>
									</span>
								</li>
							))}
						</ol>
					</section>
				)}

				<Reveal>
					<Pager
						className="mt-14"
						label={post.series ? "More in this series" : "More long reads"}
						previous={
							previous && { title: previous.title, href: blogHref(`/posts/${previous.slug}`) }
						}
						next={next && { title: next.title, href: blogHref(`/posts/${next.slug}`) }}
						previousLabel={post.series ? "Previous part" : "Earlier"}
						nextLabel={post.series ? "Next part" : "Later"}
					/>
				</Reveal>
			</article>
		</main>
	);
}
