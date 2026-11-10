import type { Metadata } from "next";
import { Avatar } from "@/components/ui/avatar";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/lib/link";
import { authors, blogHref, formatDate, sortedPosts } from "../content";

export const metadata: Metadata = {
	title: "About · Blog demo",
	description: "Who writes Lockfile, and how we handle mistakes.",
};

export default function AboutPage() {
	return (
		<main className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
			<div className="grid gap-14 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-24">
				<div>
					<Reveal y={30}>
						<h1 className="display text-balance text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
							Three people, one pager rota between them.
						</h1>
					</Reveal>

					<p className="mt-5 text-pretty text-lg text-muted-foreground">
						Lockfile is a small publication about security and engineering. We write long pieces
						when we have worked something out, and short items when something is on fire. We would
						rather be late and right.
					</p>

					<section id="corrections" className="mt-10 scroll-mt-20 border-t pt-6">
						<h2 className="display text-xl font-semibold">When we get it wrong</h2>

						<p className="mt-2 text-pretty text-muted-foreground">
							Corrections go at the top of the piece with the date, not into a quiet edit. Amara
							reads everything that arrives at the corrections address and replies to all of it,
							including the rude ones.
						</p>
					</section>
				</div>

				<section aria-labelledby="authors-title">
					<h2 id="authors-title" className="display text-2xl font-semibold">
						The authors
					</h2>

					<ul className="mt-5">
						{authors.map((author, i) => {
							const theirs = sortedPosts.filter((entry) => entry.author === author.slug);

							return (
								<li
									key={author.slug}
									id={author.slug}
									className="scroll-mt-20 border-t py-8 first:border-t-2 first:border-foreground/80"
								>
									<Reveal delay={i * 0.1} y={24}>
										<div className="flex items-center gap-4">
											<Avatar alt={author.name} size="lg" />

											<div>
												<h3
													className={
														"display font-semibold tracking-tight " +
														(i === 0 ? "text-3xl" : "text-2xl")
													}
												>
													{author.name}
												</h3>

												<p className="text-muted-foreground">{author.role}</p>
											</div>
										</div>

										<p className="mt-4 max-w-[62ch] text-pretty">{author.bio}</p>

										<p className="mt-3 text-sm text-muted-foreground">
											<span className="font-medium text-foreground">Writes about </span>

											{author.focus.toLowerCase()}
										</p>

										<ul className="mt-4 space-y-1.5 text-sm">
											{theirs.map((entry) => (
												<li key={entry.slug} className="flex gap-3">
													<time
														dateTime={entry.date}
														className="w-24 shrink-0 text-muted-foreground tabular-nums"
													>
														{formatDate(entry.date)}
													</time>

													<AppLink
														href={blogHref(`/posts/${entry.slug}`)}
														className="rounded-sm underline-offset-2 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
													>
														{entry.title}
													</AppLink>
												</li>
											))}
										</ul>
									</Reveal>
								</li>
							);
						})}
					</ul>
				</section>
			</div>
		</main>
	);
}
