import { Bungee, Figtree } from "next/font/google";
import type { ReactNode } from "react";
import { DemoShell } from "@/site/recipe-parts";
import { GameTheme } from "./game-theme";
import "./game.css";

const display = Bungee({ variable: "--font-game-display", subsets: ["latin"], weight: "400" });
const body = Figtree({ variable: "--font-game-body", subsets: ["latin"] });

// Runs before the first paint, so the page never flashes the site's own theme.
const firstPaint = `document.documentElement.classList.add("game-shop");document.documentElement.setAttribute("data-accent","green")`;

export default function DemoLayout({ children }: { children: ReactNode }) {
	return (
		<DemoShell title="Game item shop" id="game-shop">
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static pre-paint script */}
			<script dangerouslySetInnerHTML={{ __html: firstPaint }} />

			<GameTheme fontClass={`${display.variable} ${body.variable}`} />

			{children}
		</DemoShell>
	);
}
