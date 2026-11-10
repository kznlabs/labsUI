"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { demoPath, withBase } from "@/site/config";
import { Feed, GoalBar, TopBuyers } from "./community";
import {
	type Category,
	categories,
	eur,
	type FeedItem,
	goal,
	initialFeed,
	type ModeId,
	modes,
	num,
	type Period,
	periods,
	products,
	SERVER_ADDRESS,
	sampleBuyers,
} from "./data";
import { OrderPanel } from "./order-panel";
import { PixelIcon } from "./pixel";
import { type CartLine, ProductTile, tileBg } from "./product-tile";

const nav = ["Shop", "Vote", "Rules", "Live map", "Discord"];

export function Store() {
	const [mode, setMode] = useState<ModeId | null>(null);
	const [category, setCategory] = useState<Category>("bundles");
	const [period, setPeriod] = useState<Period>("30");
	const [lines, setLines] = useState<CartLine[]>([]);
	const [copied, setCopied] = useState(false);

	const [feed, setFeed] = useState<FeedItem[]>(initialFeed);
	const [elapsed, setElapsed] = useState(0);
	const [raised, setRaised] = useState(goal.raised);
	const [drift, setDrift] = useState(0);
	const [extra, setExtra] = useState<Record<string, number>>({});

	// Keeps new feed entries at "just now" regardless of the running clock.
	const elapsedRef = useRef(0);

	elapsedRef.current = elapsed;

	// Sample "live" activity: the clock, player count and feed move on their own.
	useEffect(() => {
		let id = 100;
		const timer = setInterval(() => {
			setElapsed((seconds) => seconds + 6);
			setDrift((value) =>
				Math.max(-40, Math.min(40, value + Math.round((Math.random() - 0.5) * 8))),
			);

			if (Math.random() < 0.3) {
				const pool = products.filter((product) => product.category !== "coins");
				const product = pool[Math.floor(Math.random() * pool.length)];
				const who = sampleBuyers[Math.floor(Math.random() * sampleBuyers.length)];

				setFeed((current) =>
					[
						{ id: ++id, who, verb: "bought", item: product.name, ageSec: -elapsedRef.current },
						...current,
					].slice(0, 12),
				);
			}
		}, 6000);

		return () => clearInterval(timer);
	}, []);

	const online = modes.reduce((sum, option) => sum + option.players, 0) + drift;
	const modePlayers = (id: ModeId, base: number) =>
		base +
		(id === "survival"
			? Math.round(drift * 0.45)
			: id === "skyblock"
				? Math.round(drift * 0.33)
				: drift - Math.round(drift * 0.45) - Math.round(drift * 0.33));

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(SERVER_ADDRESS);
		} catch {}

		setCopied(true);
		toast(`${SERVER_ADDRESS} copied. Paste it into Add Server.`, { variant: "success" });
		setTimeout(() => setCopied(false), 2000);
	};

	const visible = (tab: Category) =>
		products.filter(
			(product) => product.category === tab && (mode === null || product.modes.includes(mode)),
		);

	const add = (line: Omit<CartLine, "qty">) => {
		setLines((prev) => {
			if (line.kind === "rank") {
				const old = prev.find((entry) => entry.kind === "rank");

				if (old && old.productId !== line.productId)
					toast(`${line.name} replaces ${old.name}. One rank per order.`);

				return [...prev.filter((entry) => entry.kind !== "rank"), { ...line, qty: 1 }];
			}

			if (line.kind === "coins") {
				return [...prev.filter((entry) => entry.key !== line.key), { ...line, qty: 1 }];
			}

			const found = prev.find((entry) => entry.key === line.key);

			return found
				? prev.map((entry) => (entry.key === line.key ? { ...entry, qty: entry.qty + 1 } : entry))
				: [...prev, { ...line, qty: 1 }];
		});
		toast(`${line.name} added`, { variant: "success" });
	};

	const changeQty = (key: string, delta: number) =>
		setLines((prev) =>
			prev.map((entry) =>
				entry.key === key ? { ...entry, qty: Math.max(1, entry.qty + delta) } : entry,
			),
		);

	const paid = ({
		total,
		recipient,
		gift,
		lines: bought,
	}: {
		total: number;
		recipient: string;
		gift: boolean;
		lines: CartLine[];
	}) => {
		setRaised((current) => current + total);
		if (!gift) setExtra((x) => ({ ...x, [recipient]: (x[recipient] ?? 0) + total }));

		const label =
			bought.length === 1
				? bought[0].detail && bought[0].kind === "coins"
					? `${bought[0].detail}`
					: bought[0].name
				: `${bought.length} items`;

		setFeed((current) => [
			{
				id: Date.now(),
				who: gift ? "Someone" : recipient,
				verb: gift ? "gifted" : "bought",
				item: gift ? `${label} to ${recipient}` : label,
				ageSec: -elapsed,
			},
			...current,
		]);
		setLines([]);
	};

	const total = lines.reduce((sum, entry) => sum + entry.unit * entry.qty, 0);
	const count = lines.reduce((sum, entry) => sum + entry.qty, 0);

	return (
		<div className="mx-auto w-full max-w-[1400px] px-4 pb-24 sm:px-6 lg:pb-12">
			<header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
				<a
					href={withBase(demoPath("game-shop"))}
					className="game-display flex items-center gap-3 text-2xl uppercase"
				>
					<span className="grid size-9 place-items-center bg-primary">
						<PixelIcon name="chest" className="size-7" />
					</span>
					Cubeyard
				</a>

				<nav aria-label="Main">
					<ul className="game-display flex flex-wrap gap-x-6 gap-y-1 text-sm uppercase">
						{nav.map((label, index) => (
							<li key={label}>
								<a
									href={withBase(demoPath("game-shop"))}
									onClick={
										index === 0
											? undefined
											: (event) => {
													event.preventDefault();
													toast(`Demo mode: ${label} would open here`);
												}
									}
									aria-current={index === 0 ? "page" : undefined}
									className={cn(
										"py-1 hover:text-primary-ink",
										index === 0 ? "border-b-4 border-primary" : "text-white/70",
									)}
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<section
				className="grid gap-px bg-primary text-primary-foreground lg:grid-cols-[1fr_auto]"
				aria-label="Server"
			>
				<div className="p-6 sm:p-8">
					<Reveal y={40}>
						<h1 className="game-display text-[clamp(1.75rem,6vw,4.75rem)] break-words leading-none">
							{SERVER_ADDRESS}
						</h1>
					</Reveal>

					<p className="mt-3 max-w-md font-medium">
						Java and Bedrock, one address. Buy below, then walk in with the nickname you typed.
					</p>

					<Button
						size="lg"
						onClick={copy}
						status={copied ? "success" : "idle"}
						successLabel="Copied!"
						className="game-display mt-6 h-14 gap-3 bg-[#120e1f] px-8 text-lg uppercase text-white hover:bg-[#120e1f]/85"
					>
						<Copy aria-hidden className="size-5" />
						Copy address
					</Button>
				</div>

				<div className="flex flex-col justify-end bg-[#120e1f] p-6 text-white sm:p-8 lg:min-w-72">
					<p className="flex items-center gap-2 text-sm font-bold">
						<span aria-hidden className="size-3 animate-pulse bg-primary" />
						Playing right now
					</p>

					<p className="game-display mt-1 text-6xl tabular-nums leading-none" aria-live="off">
						{num(online)}
					</p>
				</div>
			</section>

			<fieldset className="mt-3 grid min-w-0 gap-3 border-0 p-0 sm:grid-cols-3">
				<legend className="sr-only">Game mode</legend>

				{modes.map((option) => {
					const on = mode === option.id;

					return (
						<button
							key={option.id}
							type="button"
							aria-pressed={on}
							onClick={() => setMode(on ? null : option.id)}
							className={cn(
								"relative flex items-center gap-4 p-4 text-left text-[#120e1f] outline-none transition-[opacity,transform] focus-visible:ring-[3px] focus-visible:ring-white",
								tileBg[option.color],
								mode && !on && "opacity-55 hover:opacity-100",
								on && "-translate-y-1 outline-4 outline-offset-2 outline-white",
							)}
						>
							<PixelIcon name={option.icon} className="size-16 shrink-0" />

							<span className="min-w-0">
								<span className="game-display block text-2xl uppercase leading-none">
									{option.name}
								</span>

								<span className="mt-1 block text-sm font-semibold">{option.line}</span>

								<span className="mt-1 block text-sm font-bold tabular-nums">
									{num(modePlayers(option.id, option.players))} online
								</span>
							</span>

							{on && <Check aria-hidden className="absolute right-3 top-3 size-6 stroke-[4]" />}
						</button>
					);
				})}
			</fieldset>

			<div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
				<main className="min-w-0">
					<Tabs value={category} onValueChange={(value) => setCategory(value as Category)}>
						<div className="flex flex-wrap items-center justify-between gap-3">
							<TabsList aria-label="Shop category" className="game-display uppercase">
								{categories.map((tab) => (
									<TabsTrigger key={tab.id} value={tab.id}>
										{tab.label}
									</TabsTrigger>
								))}
							</TabsList>

							<p className="text-sm text-white/70">
								{mode ? (
									<>
										Showing <b>{modes.find((option) => option.id === mode)?.name}</b> ·{" "}
										<button
											type="button"
											onClick={() => setMode(null)}
											className="underline underline-offset-2 hover:text-white"
										>
											show all modes
										</button>
									</>
								) : (
									"Showing every mode"
								)}
							</p>
						</div>

						{categories.map((tab) => (
							<TabsContent key={tab.id} value={tab.id}>
								{tab.id === "ranks" && (
									<Tabs
										value={period}
										onValueChange={(value) => setPeriod(value as Period)}
										className="mb-4"
									>
										<TabsList aria-label="Rank length">
											{periods.map((option) => (
												<TabsTrigger key={option.id} value={option.id}>
													{option.label}
												</TabsTrigger>
											))}
										</TabsList>
									</Tabs>
								)}

								{category === tab.id &&
									(visible(tab.id).length === 0 ? (
										<p className="bg-card p-6">Nothing in this category for that mode yet.</p>
									) : (
										<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
											{visible(tab.id).map((product, index) => (
												<Reveal
													key={product.id}
													delay={(index % 3) * 0.06}
													y={28}
													className="flex *:flex-1"
												>
													<ProductTile product={product} period={period} onAdd={add} />
												</Reveal>
											))}
										</div>
									))}
							</TabsContent>
						))}
					</Tabs>

					<div className="mt-10 grid gap-4">
						<Reveal y={32}>
							<GoalBar raised={raised} />
						</Reveal>

						<div className="grid gap-4 md:grid-cols-[5fr_6fr]">
							<Reveal y={28}>
								<TopBuyers extra={extra} />
							</Reveal>

							<Reveal delay={0.08} y={28}>
								<Feed items={feed} elapsed={elapsed} />
							</Reveal>
						</div>
					</div>
				</main>

				<aside className="lg:sticky lg:top-4">
					<OrderPanel
						lines={lines}
						onQty={changeQty}
						onRemove={(key) =>
							setLines((previous) => previous.filter((entry) => entry.key !== key))
						}
						onPaid={paid}
					/>
				</aside>
			</div>

			<a
				href="#order"
				className="game-display fixed inset-x-0 bottom-0 z-20 flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground lg:hidden"
			>
				<span>{count} in order</span>

				<span>Checkout · {eur(total)}</span>
			</a>
		</div>
	);
}
