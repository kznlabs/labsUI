import { Fraunces } from "next/font/google";
import type { ReactNode } from "react";
import { DemoShell } from "@/site/recipe-parts";
import { LandingFooter, LandingHeader } from "./chrome";
import { SaasTheme } from "./saas-theme";
import "./saas.css";

const display = Fraunces({ variable: "--font-saas-display", subsets: ["latin"], axes: ["opsz"] });

// Runs before the first paint, so the page never flashes the site's own accent.
const firstPaint = `document.documentElement.setAttribute("data-accent","purple")`;

export default function DemoLayout({ children }: { children: ReactNode }) {
	return (
		<DemoShell title="SaaS landing" id="saas-landing">
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static pre-paint script */}
			<script dangerouslySetInnerHTML={{ __html: firstPaint }} />

			<SaasTheme fontClass={display.variable} />

			<LandingHeader />

			<main id="top">{children}</main>

			<LandingFooter />
		</DemoShell>
	);
}
