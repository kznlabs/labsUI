import type { Metadata } from "next";
import { demoPath, site } from "@/site/config";
import { Store } from "./store";

const description =
	"A reference build of the game item shop recipe: a server address to copy, game-mode tiles that scope the shop, bundles, ranks, coins on a slider, a nickname-first checkout with a gift switch, a community goal, top buyers and a live purchase feed.";
const url = `${site.url}${demoPath("game-shop")}`;

export const metadata: Metadata = {
	title: "Game item shop demo",
	description,
	alternates: { canonical: url },
	openGraph: { url, title: `Game item shop demo · ${site.name}`, description },
};

export default function GameShopDemo() {
	return <Store />;
}
