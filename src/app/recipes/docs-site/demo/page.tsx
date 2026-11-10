import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/site/config";
import { docsPath, findPage } from "./content";
import { DocView } from "./doc-page";

const description =
	"A reference build of the documentation recipe: Guide, API and Plugins tabs, collapsible groups with their own icons, ⌘K search, a TypeScript and JavaScript switch that changes every sample, a mock browser under the main example, options tables, a contents list and a copy-as-Markdown button.";
const url = `${site.url}${docsPath()}`;

export const metadata: Metadata = {
	title: "Docs demo",
	description,
	alternates: { canonical: url },
	openGraph: { url, title: `Docs demo · ${site.name}`, description },
};

export default function DocsDemo() {
	const page = findPage("guide", "introduction");

	if (!page) notFound();

	return <DocView page={page} />;
}
