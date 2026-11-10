import { MessageSquareText } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const checks = [
	{ time: "03:00", place: "Frankfurt", code: "200", ms: "318 ms", bad: false },
	{ time: "03:01", place: "Frankfurt", code: "timeout", ms: "5000 ms", bad: true },
	{ time: "03:01", place: "Dublin", code: "timeout", ms: "5000 ms", bad: true },
	{ time: "03:02", place: "Warsaw", code: "timeout", ms: "5000 ms", bad: true },
];

function Row({
	title,
	text,
	flip,
	children,
}: {
	title: string;
	text: string;
	flip?: boolean;
	children: ReactNode;
}) {
	return (
		<article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
			<Reveal className={cn(flip && "md:order-2")}>
				<h3 className="font-display text-2xl leading-snug">{title}</h3>

				<p className="mt-3 text-muted-foreground">{text}</p>
			</Reveal>

			<Reveal delay={0.12} y={40} className={cn(flip && "md:order-1")}>
				{children}
			</Reveal>
		</article>
	);
}

export function Story() {
	return (
		<div className="flex flex-col gap-20">
			<Row
				title="03:02. The shop stops answering."
				text="Kettle & Co. sells tea until midnight and nobody is at a desk. One failed check can be a blip, so Watchpost asks two more places at once. By 03:02 all three have timed out, and the outage has a start time you can quote."
			>
				<div className="rounded-2xl border bg-background p-4 font-mono text-xs shadow-xs">
					<p className="mb-2 font-sans font-semibold text-sm">kettleandco.example</p>

					<ul className="space-y-1.5 tabular-nums">
						{checks.map((check) => (
							<li key={`${check.time}${check.place}`} className="flex gap-3">
								<span className="text-muted-foreground">{check.time}</span>

								<span className="w-20">{check.place}</span>

								<span className={check.bad ? "text-destructive-ink" : "text-success-ink"}>
									{check.code}
								</span>

								<span className="ml-auto text-muted-foreground">{check.ms}</span>
							</li>
						))}
					</ul>

					<p className="mt-3 border-t pt-3 font-sans text-destructive-ink text-sm">
						3 of 3 locations agree. Incident opened at 03:02.
					</p>
				</div>
			</Row>

			<Row
				flip
				title="03:02. Your phone buzzes, once."
				text="The text names the site, says what failed and how long it has been, and links straight to the incident. If you have not answered in five minutes it goes to your backup, Jonas. Sites you mark as non-urgent wait until 07:00."
			>
				<div className="mx-auto max-w-sm rounded-2xl border bg-background p-4 shadow-xs">
					<p className="flex items-center gap-2 text-muted-foreground text-xs">
						<MessageSquareText className="size-3.5" aria-hidden="true" />
						Messages · Watchpost
					</p>

					<div className="mt-3 rounded-2xl rounded-tl-sm bg-muted p-3 text-sm">
						<p className="font-semibold">Kettle & Co. Shop is down</p>

						<p className="mt-1 text-muted-foreground">
							Timeout on all 3 checks since 03:02. Last good response 318 ms at 03:00.
						</p>

						<p className="mt-2 text-primary-ink underline">watchpost.example/i/4f2c</p>
					</div>

					<p className="mt-2 text-right text-muted-foreground text-xs">Delivered 03:02</p>
				</div>
			</Row>

			<Row
				title="03:19. The client reads the page, not a panic email."
				text="The moment the incident opened, the status page said so. You post “Identified” from your phone in one tap and “Resolved” when the shop is back. At 08:30 the owner opens a page that already explains the night."
			>
				<div className="rounded-2xl border bg-background p-4 text-sm shadow-xs">
					<p className="font-display text-lg">Halden Web Studio status</p>

					<ul className="mt-3 space-y-3 border-l pl-3 text-muted-foreground text-xs">
						<li>
							<span className="font-mono tabular-nums">03:19</span>{" "}
							<strong className="text-success-ink">Resolved.</strong> The payment provider’s
							certificate was renewed and checkout works again.
						</li>

						<li>
							<span className="font-mono tabular-nums">03:08</span>{" "}
							<strong className="text-destructive-ink">Identified.</strong> An expired certificate
							is blocking checkout. A fix is on its way.
						</li>

						<li>
							<span className="font-mono tabular-nums">03:02</span>{" "}
							<strong className="text-destructive-ink">Investigating.</strong> Kettle & Co. Shop is
							not answering.
						</li>
					</ul>
				</div>
			</Row>
		</div>
	);
}
