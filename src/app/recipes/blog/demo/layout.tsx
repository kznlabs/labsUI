import { Fraunces } from "next/font/google";
import type { ReactNode } from "react";
import { DemoShell } from "@/site/recipe-parts";
import { BlogTheme } from "./blog-theme";
import { BlogFooter, BlogHeader } from "./chrome";
import "./blog.css";

const display = Fraunces({
	variable: "--font-blog-display",
	subsets: ["latin"],
	axes: ["opsz"],
	display: "swap",
});

// Runs before the first paint, so the page never flashes the site's own accent.
const firstPaint = `document.documentElement.setAttribute("data-accent","purple")`;

export default function DemoLayout({ children }: { children: ReactNode }) {
	return (
		<DemoShell title="Blog" id="blog">
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static pre-paint script */}
			<script dangerouslySetInnerHTML={{ __html: firstPaint }} />

			<BlogTheme fontClass={display.variable} />

			<BlogHeader />

			{children}

			<BlogFooter />
		</DemoShell>
	);
}
