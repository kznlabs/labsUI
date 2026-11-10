import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/site/config";
import { docsPath, findPage, pages } from "../../content";
import { DocView } from "../../doc-page";

type Props = { params: Promise<{ tab: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return pages.map((page) => ({ tab: page.tab, slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { tab, slug } = await params;
	const page = findPage(tab, slug);

	if (!page) return {};

	const url = `${site.url}${docsPath(`/${page.tab}/${page.slug}`)}`;

	return {
		title: `${page.title} · Docs demo`,
		description: page.summary,
		alternates: { canonical: url },
		openGraph: {
			url,
			title: `${page.title} · Docs demo · ${site.name}`,
			description: page.summary,
		},
	};
}

export default async function DocPage({ params }: Props) {
	const { tab, slug } = await params;
	const page = findPage(tab, slug);

	if (!page) notFound();

	return <DocView page={page} />;
}
