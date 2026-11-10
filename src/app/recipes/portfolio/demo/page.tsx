import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/lib/link";
import { demoPath, site } from "@/site/config";
import { ContactForm } from "./contact-form";
import { experience, photoCredits, portfolioHref, profile, projects } from "./data";
import { SectionNav } from "./section-nav";

const sections = [
	{ id: "about", label: "About" },
	{ id: "experience", label: "Experience" },
	{ id: "projects", label: "Projects" },
	{ id: "contact", label: "Contact" },
];

const description =
	"A reference build of the portfolio recipe: a sticky column with the name set very large and a section nav that follows the scroll, an about, experience rows that highlight on hover, projects with an outcome number and their own pages, and a contact form with budget cards.";
const url = `${site.url}${demoPath("portfolio")}`;

export const metadata: Metadata = {
	title: "Portfolio demo",
	description,
	alternates: { canonical: url },
	openGraph: { url, title: `Portfolio demo · ${site.name}`, description },
};

export default function PortfolioDemo() {
	return (
		<div className="mx-auto grid max-w-[96rem] gap-x-16 px-6 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
			<header className="flex flex-col gap-8 py-10 lg:sticky lg:top-12 lg:h-[calc(100dvh-3rem)] lg:justify-between lg:py-12">
				<div>
					<Reveal y={64}>
						<h1 className="font-display text-[clamp(4.5rem,13vw,13rem)] leading-[0.82] font-extrabold tracking-tighter [font-variation-settings:'wdth'_90]">
							{profile.first}

							<br />

							<span className="text-primary-ink">{profile.last}</span>
						</h1>
					</Reveal>

					<Reveal delay={0.15} y={24}>
						<p className="mt-8 max-w-md text-xl leading-snug text-balance sm:text-2xl">
							{profile.tagline}
						</p>
					</Reveal>
				</div>

				<Reveal delay={0.3} y={16} className="hidden lg:block">
					<SectionNav items={sections} />
				</Reveal>
			</header>

			<main className="pb-24 lg:py-12">
				<section id="about" className="max-w-xl">
					<Reveal>
						<h2 className="font-display text-3xl font-bold tracking-tight">About</h2>
					</Reveal>

					<Reveal delay={0.08}>
						<div className="mt-5 grid gap-4 text-lg leading-relaxed text-muted-foreground">
							{profile.about.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</Reveal>
				</section>

				<section id="experience" className="mt-24">
					<Reveal>
						<h2 className="font-display text-3xl font-bold tracking-tight">Experience</h2>
					</Reveal>
					<Reveal delay={0.08}>
						<ul className="-mx-4 mt-6 [&:hover>li:not(:hover)]:opacity-45">
							{experience.map((job) => (
								<li
									key={job.period}
									className="grid gap-x-8 gap-y-2 rounded-lg px-4 py-5 transition-[background-color,opacity] hover:bg-primary/10 sm:grid-cols-[8.5rem_1fr]"
								>
									<p className="text-sm text-muted-foreground tabular-nums sm:pt-1">{job.period}</p>

									<div>
										<h3 className="text-lg leading-snug font-semibold">
											{job.role}

											<span className="font-normal text-muted-foreground"> · {job.org}</span>
										</h3>

										<p className="mt-1.5 text-muted-foreground">{job.note}</p>

										<ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Skills">
											{job.tags.map((tag) => (
												<li key={tag}>
													<Badge variant="outline">{tag}</Badge>
												</li>
											))}
										</ul>
									</div>
								</li>
							))}
						</ul>
					</Reveal>{" "}
				</section>

				<section id="projects" className="mt-24">
					<Reveal>
						<h2 className="font-display text-3xl font-bold tracking-tight">Projects</h2>
					</Reveal>

					<ul className="mt-6 border-t">
						{projects.map((project, index) => (
							<li key={project.slug} className="border-b">
								<Reveal delay={Math.min(index, 3) * 0.07} y={28}>
									<AppLink
										href={portfolioHref(`/work/${project.slug}`)}
										className="group grid gap-x-6 gap-y-4 py-6 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[9rem_1fr] md:grid-cols-[9rem_1fr_auto]"
									>
										<AspectRatio
											ratio={4 / 3}
											className="hidden overflow-hidden rounded-lg sm:block"
										>
											{/* biome-ignore lint/performance/noImgElement: the static export has no image optimizer */}
											<img
												src={project.photo}
												alt=""
												className="transition-transform duration-500 group-hover:scale-105"
											/>
										</AspectRatio>

										<div className="min-w-0">
											<p className="text-sm text-muted-foreground tabular-nums">
												{project.client} · {project.year}
											</p>

											<h3 className="mt-1 flex items-start gap-1 font-display text-2xl leading-tight font-bold tracking-tight">
												<span className="group-hover:underline decoration-primary decoration-2 underline-offset-4">
													{project.title}
												</span>

												<ArrowUpRight
													aria-hidden
													className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-ink"
												/>
											</h3>

											<p className="mt-2 text-muted-foreground">{project.summary}</p>
										</div>

										<p className="sm:col-start-2 md:col-start-auto md:text-right">
											<span className="block font-display text-4xl leading-none font-extrabold tracking-tight text-primary-ink tabular-nums">
												{project.outcome.value}
											</span>

											<span className="mt-1 block max-w-40 text-sm text-muted-foreground md:ml-auto">
												{project.outcome.label}
											</span>
										</p>
									</AppLink>
								</Reveal>
							</li>
						))}
					</ul>
				</section>

				<section id="contact" className="mt-24">
					<Reveal>
						<h2 className="font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">
							Have something stuck? Tell me about it.
						</h2>
					</Reveal>

					<p className="mt-4 mb-10 text-lg text-muted-foreground">
						Or write directly to{" "}
						<a
							href={`mailto:${profile.email}`}
							className="rounded-sm text-foreground underline decoration-primary decoration-2 underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
						>
							{profile.email}
						</a>
						. {profile.location}.
					</p>

					<Reveal delay={0.1}>
						<ContactForm />
					</Reveal>
				</section>

				<footer className="mt-24 border-t pt-6 text-muted-foreground text-sm">
					<p>
						A sample portfolio: the person, the clients and the numbers are invented. Photos are
						CC0, by {photoCredits.map((credit) => credit.photographer).join(", ")}.
					</p>
				</footer>
			</main>
		</div>
	);
}
