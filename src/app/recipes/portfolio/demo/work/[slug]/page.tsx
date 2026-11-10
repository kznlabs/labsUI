import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Pager } from "@/components/ui/pager";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/site/config";
import { getProject, portfolioHref, portfolioPath, profile, projects } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) return {};

	const url = `${site.url}${portfolioPath(`/work/${project.slug}`)}`;

	return {
		title: `${project.client}: ${project.title} · Portfolio demo`,
		description: project.summary,
		alternates: { canonical: url },
		openGraph: {
			url,
			title: `${project.title} · Portfolio demo · ${site.name}`,
			description: project.summary,
		},
	};
}

export default async function ProjectPage({ params }: Props) {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) notFound();

	const i = projects.indexOf(project);
	const prev = projects[i - 1];
	const next = projects[i + 1];

	const facts = [
		["Client", project.client],
		["Year", String(project.year)],
		["Role", project.role],
		["Duration", project.duration],
		["Fee", project.fee],
	];

	return (
		<div className="mx-auto max-w-6xl px-6 py-10 sm:px-10">
			<Breadcrumb
				items={[
					{ label: profile.name, href: portfolioHref() },
					{ label: "Projects", href: portfolioHref("#projects") },
					{ label: project.client },
				]}
			/>

			<Reveal y={48}>
				<h1 className="mt-10 max-w-4xl font-display text-5xl leading-[0.95] font-extrabold tracking-tighter text-balance sm:text-7xl">
					{project.title}
				</h1>
			</Reveal>

			<Reveal delay={0.12} y={32}>
				<div className="mt-10 flex flex-wrap items-end gap-x-6 gap-y-2">
					<p className="font-display text-7xl leading-none font-extrabold tracking-tighter text-primary-ink tabular-nums sm:text-8xl">
						{project.outcome.value}
					</p>

					<p className="pb-1 text-lg text-muted-foreground">{project.outcome.label}</p>
				</div>
			</Reveal>

			<Reveal delay={0.1} y={40}>
				<AspectRatio ratio={16 / 9} className="mt-12 overflow-hidden rounded-lg bg-muted">
					{/* biome-ignore lint/performance/noImgElement: the static export has no image optimizer */}
					<img src={project.photo} alt={project.photoAlt} />
				</AspectRatio>
			</Reveal>

			<div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
				<div className="grid max-w-2xl gap-10">
					<p className="text-2xl leading-snug text-balance">{project.summary}</p>

					{project.body.map((section) => (
						<section key={section.heading}>
							<h2 className="font-display text-2xl font-bold tracking-tight">{section.heading}</h2>

							<p className="mt-2 text-lg leading-relaxed text-muted-foreground">{section.text}</p>
						</section>
					))}
				</div>

				<Reveal delay={0.15}>
					<aside>
						<dl className="divide-y border-y">
							{facts.map(([label, value]) => (
								<div key={label} className="flex justify-between gap-4 py-3">
									<dt className="text-muted-foreground">{label}</dt>

									<dd className="text-right font-medium tabular-nums">{value}</dd>
								</div>
							))}
						</dl>

						<ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
							{project.tags.map((tag) => (
								<li key={tag}>
									<Badge variant="outline">{tag}</Badge>
								</li>
							))}
						</ul>
					</aside>
				</Reveal>
			</div>

			<Pager
				className="mt-20"
				label="More projects"
				previous={prev && { title: prev.title, href: portfolioHref(`/work/${prev.slug}`) }}
				next={next && { title: next.title, href: portfolioHref(`/work/${next.slug}`) }}
			/>
		</div>
	);
}
