import { Bricolage_Grotesque } from "next/font/google";
import type { ReactNode } from "react";
import { DemoShell } from "@/site/recipe-parts";
import { PortfolioTheme } from "./portfolio-theme";
import "./portfolio.css";

const display = Bricolage_Grotesque({
	variable: "--font-portfolio-display",
	subsets: ["latin"],
	axes: ["opsz", "wdth"],
});

// Runs before the first paint, so the page never flashes the site's own accent.
const firstPaint = `document.documentElement.setAttribute("data-accent","orange")`;

export default function DemoLayout({ children }: { children: ReactNode }) {
	return (
		<DemoShell title="Portfolio" id="portfolio">
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static pre-paint script */}
			<script dangerouslySetInnerHTML={{ __html: firstPaint }} />

			<PortfolioTheme fontClass={display.variable} />

			{children}
		</DemoShell>
	);
}
