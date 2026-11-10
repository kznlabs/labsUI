import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { goal as baseGoal, eur, type FeedItem, topBuyers } from "./data";
import { tileBg } from "./product-tile";

export function GoalBar({ raised }: { raised: number }) {
	const { title, target, endsIn } = baseGoal;
	const pct = Math.min(100, Math.floor((raised / target) * 100));

	return (
		<section aria-labelledby="goal-title" className="bg-[#ffd23f] p-5 text-[#120e1f] sm:p-6">
			<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
				<h2 id="goal-title" className="game-display text-3xl uppercase">
					{title}
				</h2>

				<p className="font-bold">{endsIn}</p>
			</div>

			<div className="my-4 [&_[role=progressbar]]:h-6 [&_[role=progressbar]]:bg-[#120e1f]/20 [&_[role=progressbar]>*]:bg-[#120e1f]">
				<Progress aria-label="Community goal" value={raised} max={target} size="default" />
			</div>

			<p className="flex flex-wrap justify-between gap-2 text-lg">
				<span>
					<b className="game-display text-2xl">{eur(raised)}</b> of {eur(target)} · {pct}%
				</span>

				<span className="font-bold">{eur(Math.max(0, target - raised))} to go</span>
			</p>
		</section>
	);
}

export function TopBuyers({ extra }: { extra: Record<string, number> }) {
	const list = topBuyers
		.map((b) => ({ ...b, spent: b.spent + (extra[b.name] ?? 0) }))
		.sort((a, b) => b.spent - a.spent);

	return (
		<section aria-labelledby="buyers-title" className="bg-card p-5">
			<h2 id="buyers-title" className="game-display text-2xl uppercase">
				Top buyers this week
			</h2>

			<ol className="mt-4 grid gap-2">
				{list.map((b, i) => (
					<li key={b.name} className="flex items-center gap-3 bg-muted p-2 pr-3">
						<span
							className={cn(
								"game-display grid size-10 place-items-center text-xl text-[#120e1f]",
								tileBg[b.color],
							)}
						>
							{i + 1}
						</span>

						<span className="flex-1 truncate font-bold">{b.name}</span>

						<span className="game-display tabular-nums">{eur(b.spent)}</span>
					</li>
				))}
			</ol>
		</section>
	);
}

function ago(sec: number) {
	if (sec < 45) return "just now";

	const minutes = Math.round(sec / 60);

	if (minutes < 60) return `${minutes} min ago`;

	const hours = Math.floor(minutes / 60);

	return `${hours} h ago`;
}

export function Feed({ items, elapsed }: { items: FeedItem[]; elapsed: number }) {
	return (
		<section aria-labelledby="feed-title" className="bg-card p-5">
			<h2 id="feed-title" className="game-display text-2xl uppercase">
				Just bought
			</h2>

			<ul className="mt-4 grid gap-1" aria-live="polite">
				{items.slice(0, 7).map((entry) => (
					<li
						key={entry.id}
						className="game-feed-in flex items-baseline justify-between gap-3 border-b border-white/10 py-2 last:border-0"
					>
						<span>
							<b>{entry.who}</b> {entry.verb} <b className="text-primary-ink">{entry.item}</b>
						</span>

						<span className="shrink-0 text-xs text-white/55">{ago(entry.ageSec + elapsed)}</span>
					</li>
				))}
			</ul>
		</section>
	);
}
