"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { included } from "./data";

type Period = "monthly" | "yearly";

// Cents per monitor per month. Yearly is two months free: 10/12 of the monthly rate.
const rate: Record<Period, number> = { monthly: 240, yearly: 200 };
const min = 5;
const max = 120;

const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

function money(cents: number) {
	return euro.format(cents / 100);
}

export function Pricing() {
	const [period, setPeriod] = useState<Period>("monthly");
	const [monitors, setMonitors] = useState(37);

	const perMonth = monitors * rate[period];
	const total = period === "yearly" ? perMonth * 12 : perMonth;

	return (
		<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
			<div className="flex flex-col gap-8">
				<div className="flex flex-wrap items-center gap-3">
					<ToggleGroup
						type="single"
						aria-label="Billing period"
						value={period}
						onValueChange={(value) => value && setPeriod(value as Period)}
					>
						<ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>

						<ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
					</ToggleGroup>

					<span className="text-muted-foreground text-sm">Yearly gives you 2 months free.</span>
				</div>

				<Field
					label="Monitors"
					description="One monitor is one URL, one port or one cron heartbeat. Most client sites need two or three."
				>
					<Slider
						aria-label="Number of monitors"
						value={[monitors]}
						onValueChange={([value]) => setMonitors(value)}
						min={min}
						max={max}
						step={1}
					/>
				</Field>

				<p className="-mt-4 flex justify-between text-muted-foreground text-xs tabular-nums">
					<span>{min}</span>

					<span>{max}</span>
				</p>

				<ul className="grid gap-2.5 text-sm">
					{included.map((item) => (
						<li key={item} className="flex gap-2.5">
							<Check className="mt-0.5 size-4 shrink-0 text-primary-ink" aria-hidden="true" />

							{item}
						</li>
					))}
				</ul>
			</div>

			<div className="self-start rounded-2xl border bg-card p-6 shadow-sm">
				<h3 className="font-semibold text-sm">Your bill</h3>

				<p className="mt-3 flex items-baseline gap-2" aria-live="polite">
					<span className="font-display text-5xl tabular-nums tracking-tight">{money(total)}</span>

					<span className="text-muted-foreground text-sm">
						{period === "yearly" ? "per year" : "per month"}
					</span>
				</p>

				<dl className="mt-5 space-y-2 border-t pt-4 text-sm tabular-nums">
					<div className="flex justify-between gap-4">
						<dt className="text-muted-foreground">
							{monitors} monitors × {money(rate[period])}
						</dt>

						<dd>{money(perMonth)}</dd>
					</div>

					{period === "yearly" && (
						<div className="flex justify-between gap-4">
							<dt className="text-muted-foreground">× 12 months, billed once</dt>

							<dd>{money(total)}</dd>
						</div>
					)}

					<div className="flex justify-between gap-4">
						<dt className="text-muted-foreground">Status pages and alerts</dt>

						<dd>{money(0)}</dd>
					</div>

					<div className="flex justify-between gap-4 border-t pt-2 font-medium">
						<dt>
							{period === "yearly" ? `That is ${money(perMonth)} a month` : "Total, excluding VAT"}
						</dt>

						<dd>{money(total)}</dd>
					</div>
				</dl>

				<Button
					className="mt-5 w-full"
					onClick={() =>
						toast.success("Demo mode: no trial was started", {
							description: `${monitors} monitors, billed ${period}. A real signup would not ask for a card for 14 days.`,
						})
					}
				>
					Try it free for 14 days
				</Button>
			</div>
		</div>
	);
}
