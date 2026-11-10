"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
	COIN_MAX,
	COIN_MIN,
	COIN_STEP,
	coinOff,
	coinPrice,
	eur,
	modes,
	num,
	type Period,
	type Product,
	rankPrice,
	type TileColor,
} from "./data";
import { PixelIcon } from "./pixel";

export type CartLine = {
	key: string;
	productId: string;
	name: string;
	detail?: string;
	icon: Product["icon"];
	color: TileColor;
	kind: "rank" | "coins" | "item";
	/** Cents for one unit. */
	unit: number;
	qty: number;
};

export const tileBg: Record<TileColor, string> = {
	yellow: "bg-[#ffd23f]",
	orange: "bg-[#ff8a3d]",
	pink: "bg-[#ff74b1]",
	cyan: "bg-[#4fd6ff]",
	lime: "bg-[#a6ee3c]",
	violet: "bg-[#b497ff]",
	red: "bg-[#ff5a5f]",
};

/** A darker band under the art, same hue. */
const tileFloor: Record<TileColor, string> = {
	yellow: "bg-[#e8b923]",
	orange: "bg-[#e66f21]",
	pink: "bg-[#e5529a]",
	cyan: "bg-[#2fb9e6]",
	lime: "bg-[#85d11f]",
	violet: "bg-[#9677f0]",
	red: "bg-[#e63f45]",
};

export function Price({ price, was, off }: { price: number; was: number; off: number }) {
	return (
		<div className="flex items-baseline gap-2">
			<span className="game-display text-2xl leading-none text-white">{eur(price)}</span>

			{off > 0 && (
				<s className="text-sm text-white/60">
					<span className="sr-only">was </span>

					{eur(was)}
				</s>
			)}
		</div>
	);
}

export function ProductTile({
	product,
	period,
	onAdd,
}: {
	product: Product;
	period: Period;
	onAdd: (line: Omit<CartLine, "qty">) => void;
}) {
	const [qty, setQty] = useState(3000);
	const isCoins = product.category === "coins";
	const isRank = product.category === "ranks";

	const { price, was, off } = isCoins
		? coinPrice(product, qty)
		: isRank
			? rankPrice(product, period)
			: {
					was: product.was,
					off: product.off ?? 0,
					price: Math.round((product.was * (100 - (product.off ?? 0))) / 100),
				};

	const periodLabel = period === "forever" ? "forever" : `${period} days`;
	const scoped = product.modes.length < 3 ? product.modes : [];

	const add = () =>
		onAdd({
			key: isRank ? "rank" : isCoins ? product.id : product.id,
			productId: product.id,
			name: product.name,
			detail: isRank ? periodLabel : isCoins ? `${num(qty)} coins` : undefined,
			icon: product.icon,
			color: product.color,
			kind: isRank ? "rank" : isCoins ? "coins" : "item",
			unit: price,
		});

	return (
		<article className="group flex flex-col bg-[#120e1f] text-white transition-transform duration-150 hover:-translate-y-1">
			<div className={cn("relative aspect-[5/4] overflow-hidden", tileBg[product.color])}>
				<div
					aria-hidden
					className={cn("absolute inset-x-0 bottom-0 h-[26%]", tileFloor[product.color])}
				/>

				<PixelIcon
					name={product.icon}
					className="absolute inset-x-[10%] inset-y-[6%] h-[88%] w-[80%] transition-transform duration-150 group-hover:scale-105"
				/>

				{off > 0 && (
					<span className="game-display absolute left-0 top-3 -rotate-2 bg-white px-3 py-1 text-lg text-[#120e1f]">
						−{off}%
					</span>
				)}

				{scoped.length > 0 && (
					<span className="absolute right-0 top-3 bg-[#120e1f] px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
						{scoped.map((scopedId) => modes.find((mode) => mode.id === scopedId)?.name).join(" + ")}
					</span>
				)}
			</div>

			<div className="flex flex-1 flex-col gap-3 p-4">
				<div>
					<h3 className="game-display text-xl uppercase leading-tight">{product.name}</h3>

					<p className="mt-1 text-sm text-white/65">{product.blurb}</p>
				</div>

				{isCoins && (
					<div className="grid gap-1">
						<div className="flex items-baseline justify-between text-sm">
							<span className="font-bold tabular-nums">{num(qty)} coins</span>

							<span className="text-white/60">
								{coinOff(qty) > 0 ? `Bulk −${coinOff(qty)}% applied` : "−4% from 2,000 coins"}
							</span>
						</div>

						<Slider
							aria-label={`${product.name} amount`}
							labels={["Coin amount"]}
							min={COIN_MIN}
							max={COIN_MAX}
							step={COIN_STEP}
							value={[qty]}
							onValueChange={(value) => setQty(value[0])}
						/>
					</div>
				)}

				<div className="mt-auto flex items-end justify-between gap-3">
					<div>
						<Price price={price} was={was} off={off} />

						{isRank && <p className="mt-1 text-xs text-white/60">for {periodLabel}</p>}
					</div>

					<Button onClick={add} aria-label={`Add ${product.name} to order`}>
						<Plus aria-hidden className="size-4" />
						Add
					</Button>
				</div>
			</div>
		</article>
	);
}
