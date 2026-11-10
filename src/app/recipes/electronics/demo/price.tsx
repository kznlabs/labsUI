import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
	discountPercent,
	euro,
	lowest30,
	lowestBefore,
	monthly,
	type Product,
	price,
} from "./catalog";

/** Price, a reduction only against the prior 30-day low, and that 30-day low as one plain line. */
export function PriceBlock({
	product,
	amount,
	size = "md",
}: {
	product: Product;
	amount?: number;
	size?: "md" | "lg";
}) {
	const now = amount ?? price(product);
	const pct = discountPercent(product);
	const ref = lowestBefore(product);
	const low = lowest30(product);

	return (
		<div className="min-w-0">
			<div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
				<span
					className={cn(
						"font-semibold tabular-nums tracking-tight",
						size === "lg" ? "text-3xl" : "text-xl",
					)}
				>
					{euro(now)}
				</span>

				{pct > 0 && amount === undefined && (
					<>
						<Badge variant="secondary" className="text-success-ink">
							−{pct}%
						</Badge>

						<span className="sr-only">compared with</span>

						<s className="text-sm text-muted-foreground tabular-nums">{euro(ref)}</s>
					</>
				)}
			</div>

			<p className="mt-1 text-muted-foreground text-xs leading-snug">
				Lowest price in the last 30 days:{" "}
				<span className="font-medium text-foreground tabular-nums">{euro(low)}</span>
			</p>
		</div>
	);
}

export function Instalments({ amount, className }: { amount: number; className?: string }) {
	return (
		<p className={cn("text-xs text-muted-foreground", className)}>
			or{" "}
			<span className="font-medium text-foreground tabular-nums">{euro(monthly(amount), 2)}</span>
			/mo × 12, 0 % (sample)
		</p>
	);
}
