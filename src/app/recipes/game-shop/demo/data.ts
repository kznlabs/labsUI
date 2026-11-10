import type { IconName } from "./pixel";

export type ModeId = "survival" | "skyblock" | "boxpvp";
export type Category = "bundles" | "ranks" | "coins" | "boosters";
export type Period = "30" | "90" | "forever";
export type TileColor = "yellow" | "orange" | "pink" | "cyan" | "lime" | "violet" | "red";

export const SERVER_ADDRESS = "play.cubeyard.gg";

export const modes: {
	id: ModeId;
	name: string;
	players: number;
	color: TileColor;
	icon: IconName;
	line: string;
}[] = [
	{
		id: "survival",
		name: "Survival",
		players: 812,
		color: "lime",
		icon: "tree",
		line: "Claim land, build big",
	},
	{
		id: "skyblock",
		name: "SkyBlock",
		players: 604,
		color: "cyan",
		icon: "island",
		line: "One island, no limits",
	},
	{
		id: "boxpvp",
		name: "BoxPvP",
		players: 431,
		color: "red",
		icon: "glove",
		line: "Small arena, fast rounds",
	},
];

export const categories: { id: Category; label: string }[] = [
	{ id: "bundles", label: "Bundles" },
	{ id: "ranks", label: "Ranks" },
	{ id: "coins", label: "Coins" },
	{ id: "boosters", label: "Boosters" },
];

export const periods: { id: Period; label: string }[] = [
	{ id: "30", label: "30 days" },
	{ id: "90", label: "90 days" },
	{ id: "forever", label: "Forever" },
];

/** Prices are integer cents. `off` is a percent taken off `was`. */
export type Product = {
	id: string;
	name: string;
	category: Category;
	modes: ModeId[];
	color: TileColor;
	icon: IconName;
	blurb: string;
	was: number;
	off?: number;
	/** Ranks: base price per period, in cents. */
	periodWas?: Record<Period, number>;
	/** Coins: price per 1,000 coins, in cents. */
	per1000?: number;
};

const all: ModeId[] = ["survival", "skyblock", "boxpvp"];

export const products: Product[] = [
	{
		id: "starter-chest",
		name: "Starter Chest",
		category: "bundles",
		modes: all,
		color: "yellow",
		icon: "chest",
		blurb: "Tools, food and a 4×4 plot",
		was: 1332,
		off: 25,
	},
	{
		id: "builder-crate",
		name: "Builder's Crate",
		category: "bundles",
		modes: ["survival", "skyblock"],
		color: "cyan",
		icon: "pickaxe",
		blurb: "2,304 blocks, 6 palettes",
		was: 1890,
	},
	{
		id: "warlord-kit",
		name: "Warlord Kit",
		category: "bundles",
		modes: ["boxpvp"],
		color: "red",
		icon: "sword",
		blurb: "Armour, blades, 3 revives",
		was: 2490,
		off: 15,
	},
	{
		id: "crystal-vault",
		name: "Crystal Vault",
		category: "bundles",
		modes: all,
		color: "violet",
		icon: "gem",
		blurb: "7 rare cosmetics, one unlock",
		was: 3490,
	},
	{
		id: "islander-pack",
		name: "Islander Pack",
		category: "bundles",
		modes: ["skyblock"],
		color: "lime",
		icon: "island",
		blurb: "Bigger island, 2 starter pets",
		was: 1590,
		off: 20,
	},
	{
		id: "gold-rush",
		name: "Gold Rush Crate",
		category: "bundles",
		modes: ["survival"],
		color: "orange",
		icon: "coin",
		blurb: "Ore finder + 1,750 coins",
		was: 1190,
	},

	{
		id: "scout",
		name: "Scout",
		category: "ranks",
		modes: all,
		color: "lime",
		icon: "shield",
		blurb: "Colour chat, 2 homes, /hat",
		was: 0,
		periodWas: { "30": 490, "90": 1290, forever: 2990 },
	},
	{
		id: "knight",
		name: "Knight",
		category: "ranks",
		modes: ["survival", "skyblock"],
		color: "cyan",
		icon: "sword",
		blurb: "5 homes, kits, flight in spawn",
		was: 0,
		off: 25,
		periodWas: { "30": 890, "90": 2290, forever: 5490 },
	},
	{
		id: "baron",
		name: "Baron",
		category: "ranks",
		modes: ["survival", "boxpvp"],
		color: "yellow",
		icon: "crown",
		blurb: "12 homes, priority queue, /nick",
		was: 0,
		periodWas: { "30": 1490, "90": 3890, forever: 8990 },
	},
	{
		id: "islander",
		name: "Islander",
		category: "ranks",
		modes: ["skyblock"],
		color: "pink",
		icon: "island",
		blurb: "Island warp, member slots +6",
		was: 0,
		off: 10,
		periodWas: { "30": 790, "90": 1990, forever: 4590 },
	},
	{
		id: "brawler",
		name: "Brawler",
		category: "ranks",
		modes: ["boxpvp"],
		color: "orange",
		icon: "glove",
		blurb: "Kill effects, 2 extra kit slots",
		was: 0,
		periodWas: { "30": 690, "90": 1790, forever: 4190 },
	},

	{
		id: "coins-survival",
		name: "Survival Coins",
		category: "coins",
		modes: ["survival"],
		color: "orange",
		icon: "coin",
		blurb: "Spend at shops and auctions",
		was: 0,
		per1000: 249,
	},
	{
		id: "coins-skyblock",
		name: "SkyBlock Coins",
		category: "coins",
		modes: ["skyblock"],
		color: "cyan",
		icon: "coin",
		blurb: "Island upgrades and trades",
		was: 0,
		per1000: 279,
	},
	{
		id: "coins-boxpvp",
		name: "BoxPvP Coins",
		category: "coins",
		modes: ["boxpvp"],
		color: "red",
		icon: "coin",
		blurb: "Kits, revives and cosmetics",
		was: 0,
		per1000: 219,
	},

	{
		id: "double-xp",
		name: "Double XP · 24 h",
		category: "boosters",
		modes: all,
		color: "violet",
		icon: "bolt",
		blurb: "Everything levels twice as fast",
		was: 390,
	},
	{
		id: "lucky-loot",
		name: "Lucky Loot · 3 days",
		category: "boosters",
		modes: ["survival", "skyblock"],
		color: "pink",
		icon: "gem",
		blurb: "Better odds on every drop",
		was: 1050,
		off: 25,
	},
	{
		id: "swift-hands",
		name: "Swift Hands · 24 h",
		category: "boosters",
		modes: ["survival", "skyblock"],
		color: "cyan",
		icon: "pickaxe",
		blurb: "Dig and chop at haste speed",
		was: 290,
	},
	{
		id: "second-wind",
		name: "Second Wind · 7 days",
		category: "boosters",
		modes: ["boxpvp"],
		color: "red",
		icon: "heart",
		blurb: "Start each round with +4 hearts",
		was: 650,
	},
	{
		id: "brew-pack",
		name: "Brew Pack · 24 h",
		category: "boosters",
		modes: all,
		color: "lime",
		icon: "potion",
		blurb: "Speed, night vision, fire guard",
		was: 590,
		off: 20,
	},
];

export const COIN_MIN = 500;
export const COIN_MAX = 12000;
export const COIN_STEP = 250;

/** Bulk discount for coins, in percent. Starts at 2,000 coins. */
export function coinOff(qty: number) {
	return qty >= 2000 ? Math.min(25, Math.floor(qty / 500)) : 0;
}

export const cut = (was: number, off = 0) => Math.round((was * (100 - off)) / 100);

export function coinPrice(product: Product, qty: number) {
	const was = Math.round((qty / 1000) * (product.per1000 ?? 0));

	return { was, off: coinOff(qty), price: cut(was, coinOff(qty)) };
}

export function rankPrice(product: Product, period: Period) {
	const was = product.periodWas?.[period] ?? product.was;

	return { was, off: product.off ?? 0, price: cut(was, product.off) };
}

export const eur = (cents: number) =>
	new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(cents / 100);

export const num = (value: number) => new Intl.NumberFormat("en-IE").format(value);

export const goal = {
	title: "Unlock the Cloud Market",
	raised: 134735,
	target: 186200,
	endsIn: "3 d 7 h left",
};

export const topBuyers = [
	{ name: "Mira", spent: 14780, color: "yellow" },
	{ name: "Kasimir_V", spent: 11290, color: "cyan" },
	{ name: "PixelPaw", spent: 9840, color: "pink" },
	{ name: "Orla", spent: 7190, color: "lime" },
	{ name: "Bram_x", spent: 5370, color: "orange" },
] as const;

export type FeedItem = { id: number; who: string; verb: string; item: string; ageSec: number };

export const initialFeed: FeedItem[] = [
	{ id: 1, who: "Mira", verb: "bought", item: "Knight", ageSec: 120 },
	{ id: 2, who: "Tobi_88", verb: "bought", item: "Starter Chest", ageSec: 340 },
	{ id: 3, who: "Orla", verb: "bought", item: "6,750 SkyBlock Coins", ageSec: 515 },
	{ id: 4, who: "Bram_x", verb: "gifted Baron to", item: "Lenka", ageSec: 870 },
	{ id: 5, who: "PixelPaw", verb: "bought", item: "Double XP · 24 h", ageSec: 1320 },
	{ id: 6, who: "Kasimir_V", verb: "bought", item: "Crystal Vault", ageSec: 2210 },
];

export const sampleBuyers = [
	"Juno",
	"Hex_Fox",
	"Nell",
	"Ravi_P",
	"Soren",
	"Wick",
	"Dax_21",
	"Ivy_B",
];
