"use client";

import { Gift, Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { eur } from "./data";
import { PixelIcon } from "./pixel";
import { type CartLine, tileBg } from "./product-tile";

const NICK = /^[A-Za-z0-9_]{3,16}$/;

export function OrderPanel({
	lines,
	onQty,
	onRemove,
	onPaid,
}: {
	lines: CartLine[];
	onQty: (key: string, delta: number) => void;
	onRemove: (key: string) => void;
	onPaid: (info: { total: number; recipient: string; gift: boolean; lines: CartLine[] }) => void;
}) {
	const [gift, setGift] = useState(false);
	const [nick, setNick] = useState("");
	const [error, setError] = useState<string>();
	const [pay, setPay] = useState("card");
	const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

	const total = lines.reduce((sum, line) => sum + line.unit * line.qty, 0);

	const submit = (event: React.FormEvent) => {
		event.preventDefault();

		if (lines.length === 0) {
			toast("Your order is empty. Add something first.", { variant: "error" });

			return;
		}

		if (!NICK.test(nick)) {
			setError(
				nick
					? "3 to 16 characters: letters, numbers and underscores."
					: gift
						? "Type your friend's nickname."
						: "Type the nickname that should get the items.",
			);

			return;
		}

		setError(undefined);
		setStatus("loading");
		// Sample checkout: no payment provider is called.
		setTimeout(() => {
			setStatus("success");
			toast(gift ? `Gift on its way to ${nick}` : `Delivered to ${nick}. Check in game.`, {
				variant: "success",
			});
			onPaid({ total, recipient: nick, gift, lines });
			setNick("");
			setTimeout(() => setStatus("idle"), 1800);
		}, 900);
	};

	return (
		<form onSubmit={submit} noValidate id="order" className="flex flex-col gap-5 bg-card p-5">
			<h2 className="game-display text-2xl uppercase">Your order</h2>

			{lines.length === 0 ? (
				<p className="border-2 border-dashed border-white/20 p-4 text-sm text-white/65">
					Nothing here yet. Pick a tile and hit Add.
				</p>
			) : (
				<ul className="grid gap-2">
					{lines.map((line) => (
						<li key={line.key} className="flex items-center gap-3 bg-muted p-2">
							<span className={cn("grid size-12 shrink-0 place-items-center", tileBg[line.color])}>
								<PixelIcon name={line.icon} className="size-9" />
							</span>

							<div className="min-w-0 flex-1">
								<p className="truncate text-sm font-bold">{line.name}</p>

								<p className="truncate text-xs text-white/60">{line.detail ?? eur(line.unit)}</p>
							</div>

							{line.kind === "item" && (
								<div className="flex items-center">
									<button
										type="button"
										aria-label={`One less ${line.name}`}
										onClick={() => onQty(line.key, -1)}
										className="grid size-6 place-items-center bg-white/10 hover:bg-white/20"
									>
										<Minus className="size-3" />
									</button>

									<span className="w-6 text-center text-sm font-bold tabular-nums">{line.qty}</span>

									<button
										type="button"
										aria-label={`One more ${line.name}`}
										onClick={() => onQty(line.key, 1)}
										className="grid size-6 place-items-center bg-white/10 hover:bg-white/20"
									>
										<Plus className="size-3" />
									</button>
								</div>
							)}

							<span className="w-16 text-right text-sm font-bold tabular-nums">
								{eur(line.unit * line.qty)}
							</span>

							<button
								type="button"
								aria-label={`Remove ${line.name}`}
								onClick={() => onRemove(line.key)}
								className="grid size-6 place-items-center text-white/60 hover:bg-white/10 hover:text-white"
							>
								<X className="size-4" />
							</button>
						</li>
					))}
				</ul>
			)}

			<div className="flex items-baseline justify-between border-t-2 border-white/15 pt-3">
				<span className="game-display text-lg uppercase">Total</span>

				<span className="game-display text-3xl">{eur(total)}</span>
			</div>

			<Field
				label={gift ? "Friend's nickname" : "Your in-game nickname"}
				description={
					gift
						? "They get the items and a note that they're from you."
						: "The items are delivered to this account."
				}
				error={error}
				required
			>
				<Input
					name="nickname"
					value={nick}
					onChange={(event) => {
						setNick(event.target.value);
						if (error) setError(undefined);
					}}
					placeholder={gift ? "Their exact nickname" : "e.g. Mira_77"}
					autoComplete="off"
					spellCheck={false}
					maxLength={16}
					pattern="[A-Za-z0-9_]{3,16}"
				/>
			</Field>

			<div className="flex items-center justify-between gap-3 bg-muted p-3">
				<Label htmlFor="gift" className="flex items-center gap-2 font-bold">
					<Gift aria-hidden className="size-4" />
					Send as a gift
				</Label>

				<Switch id="gift" checked={gift} onCheckedChange={setGift} />
			</div>

			<RadioGroup
				legend="Pay with"
				name="payment"
				variant="card"
				value={pay}
				onValueChange={setPay}
			>
				<RadioGroupItem value="card" description="Visa, Mastercard" end="No fee">
					Card
				</RadioGroupItem>

				<RadioGroupItem value="paypal" description="Balance or linked bank" end="No fee">
					PayPal
				</RadioGroupItem>

				<RadioGroupItem value="bank" description="SEPA, arrives in 1 day" end="No fee">
					Bank transfer
				</RadioGroupItem>

				<RadioGroupItem value="voucher" description="Prepaid code" end="+€0.35">
					Voucher
				</RadioGroupItem>
			</RadioGroup>

			<Button
				type="submit"
				size="lg"
				status={status}
				loadingLabel="Paying…"
				successLabel={gift ? "Gift sent!" : "Delivered!"}
				className="game-display uppercase"
			>
				Pay {eur(total + (pay === "voucher" && total > 0 ? 35 : 0))}
			</Button>

			<p className="text-xs text-white/50">Sample store: no real payment is taken.</p>
		</form>
	);
}
