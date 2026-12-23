"use client";

import { CheckCircle2, Globe, Pause, Play, Siren, TriangleAlert } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chart } from "@/components/ui/chart";
import { toast } from "@/components/ui/toast";
import { cn, spring } from "@/lib/utils";

type Point = { t: string; ms: number };
type Site = {
	id: string;
	name: string;
	host: string;
	base: number;
	uptime: string;
	points: Point[];
	downSince: number | null;
};
type UpdateState = "Investigating" | "Identified" | "Resolved";
type Update = { time: string; state: UpdateState; text: string };
type Incident = { id: number; site: string; day: string; updates: Update[]; open: boolean };

const TIMEOUT_MS = 5000;
const POINTS = 24;
const START = 3 * 60;
const TICK_MS = 1400;

function clock(minute: number) {
	const wrapped = ((minute % 1440) + 1440) % 1440;

	return `${String(Math.floor(wrapped / 60)).padStart(2, "0")}:${String(wrapped % 60).padStart(2, "0")}`;
}

// Deterministic, so the server and the client draw the same first frame.
function wobble(seed: number, index: number) {
	return Math.sin(seed * 12.9898 + index * 4.1414) * 0.5 + Math.sin(seed * 3.3 + index * 1.7) * 0.5;
}

const seedSites = [
	{ id: "linde", name: "Linde Bakery", host: "lindebakery.example", base: 142, uptime: "99.994" },
	{ id: "voss", name: "Voss Dental", host: "vossdental.example", base: 211, uptime: "99.981" },
	{
		id: "kettle",
		name: "Kettle & Co. Shop",
		host: "kettleandco.example",
		base: 318,
		uptime: "99.962",
	},
	{ id: "harbour", name: "Harbour Yoga", host: "harbouryoga.example", base: 167, uptime: "99.997" },
	{
		id: "ostrava",
		name: "Ostrava Legal",
		host: "ostravalegal.example",
		base: 254,
		uptime: "99.988",
	},
];

function initialSites(): Site[] {
	return seedSites.map((site, seed) => ({
		...site,
		downSince: null,
		points: Array.from({ length: POINTS }, (_, index) => ({
			t: clock(START - (POINTS - 1 - index)),
			ms: Math.round(site.base + wobble(seed + 1, index) * site.base * 0.18),
		})),
	}));
}

const pastIncident: Incident = {
	id: 0,
	site: "Voss Dental",
	day: "Nov 4",
	open: false,
	updates: [
		{
			time: "14:20",
			state: "Resolved",
			text: "Certificate renewed. The site loads normally again.",
		},
		{
			time: "14:09",
			state: "Investigating",
			text: "Voss Dental is showing a certificate warning.",
		},
	],
};

export function StatusDemo() {
	const [sites, setSites] = useState<Site[]>(initialSites);
	const [minute, setMinute] = useState(START);
	const [incidents, setIncidents] = useState<Incident[]>([pastIncident]);
	const [paused, setPaused] = useState(false);
	const nextPick = useRef(2);
	const nextId = useRef(1);

	const downSite = sites.find((site) => site.downSince !== null);

	// The clock lives in one place; each tick adds a point to every chart.
	useEffect(() => {
		if (paused) return;

		const timer = setInterval(() => {
			setMinute((current) => current + 1);
		}, TICK_MS);

		return () => clearInterval(timer);
	}, [paused]);

	const lastMinute = useRef(START);

	useEffect(() => {
		if (minute === lastMinute.current) return;

		lastMinute.current = minute;

		setSites((previous) =>
			previous.map((site) => {
				const ms =
					site.downSince !== null
						? TIMEOUT_MS
						: Math.round(site.base + (Math.random() - 0.5) * site.base * 0.36);

				return { ...site, points: [...site.points.slice(1), { t: clock(minute), ms }] };
			}),
		);
	}, [minute]);

	function simulate() {
		const pick = sites[nextPick.current % sites.length];
		const id = nextId.current++;
		const time = clock(minute);

		nextPick.current += 1;

		setSites((previous) =>
			previous.map((site) => (site.id === pick.id ? { ...site, downSince: minute } : site)),
		);
		setIncidents((previous) => [
			{
				id,
				site: pick.name,
				day: "Today",
				open: true,
				updates: [
					{
						time,
						state: "Investigating",
						text: `${pick.name} is not answering. We are looking into it.`,
					},
				],
			},
			...previous,
		]);
		toast.error(`${pick.name} is down`, {
			description: `3 of 3 checks timed out after 5 s. Sent by SMS to Anna at ${time}.`,
			action: {
				label: "I'm on it",
				onClick: () =>
					setIncidents((previous) =>
						previous.map((incident) =>
							incident.id === id &&
							incident.open &&
							incident.updates.every((update) => update.state !== "Identified")
								? {
										...incident,
										updates: [
											{
												time: clock(minute + 2),
												state: "Identified",
												text: "Cause found, a fix is on its way.",
											},
											...incident.updates,
										],
									}
								: incident,
						),
					),
			},
		});
	}

	function restore() {
		if (!downSite || downSite.downSince === null) return;

		const lasted = Math.max(1, minute - downSite.downSince);

		setSites((previous) => previous.map((site) => ({ ...site, downSince: null })));
		setIncidents((previous) =>
			previous.map((incident) =>
				incident.open
					? {
							...incident,
							open: false,
							updates: [
								{
									time: clock(minute),
									state: "Resolved",
									text: "The site is back. Everything is normal.",
								},
								...incident.updates,
							],
						}
					: incident,
			),
		);
		toast.success(`${downSite.name} is back`, {
			description: `Recovered after ${lasted} ${lasted === 1 ? "minute" : "minutes"}. The status page is updated.`,
		});
	}

	return (
		<div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
			<section aria-label="Your monitors" className="rounded-2xl border bg-card shadow-xs">
				<header className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
					<div>
						<h2 className="font-semibold text-sm">Your clients</h2>

						<p className="text-muted-foreground text-xs tabular-nums">
							Sample data · demo clock {clock(minute)} · checked every minute
						</p>
					</div>

					<div className="flex items-center gap-2">
						<Button
							variant="ghost"
							size="sm"
							onClick={() => setPaused((current) => !current)}
							aria-pressed={paused}
						>
							{paused ? <Play /> : <Pause />}

							{paused ? "Resume" : "Pause"}
						</Button>

						{downSite ? (
							<Button variant="outline" size="sm" onClick={restore}>
								<CheckCircle2 />
								Bring it back
							</Button>
						) : (
							<Button variant="outline" size="sm" onClick={simulate}>
								<Siren />
								Simulate an outage
							</Button>
						)}
					</div>
				</header>

				<ul className="divide-y">
					{sites.map((site) => {
						const last = site.points[site.points.length - 1];
						const down = site.downSince !== null;

						return (
							<li
								key={site.id}
								className={cn(
									"grid items-center gap-x-4 gap-y-1 px-4 py-2.5 transition-colors sm:grid-cols-[11rem_minmax(0,1fr)]",
									down && "bg-destructive/8",
								)}
							>
								<div className="min-w-0">
									<div className="flex items-center gap-2">
										<span className="truncate font-medium text-sm">{site.name}</span>

										{down ? (
											<Badge variant="destructive" dot pulse>
												Down
											</Badge>
										) : (
											<Badge variant="success" dot>
												Up
											</Badge>
										)}
									</div>

									<p className="truncate text-muted-foreground text-xs">{site.host}</p>

									<p
										className={cn(
											"mt-0.5 text-xs tabular-nums",
											down ? "font-medium text-destructive-ink" : "text-muted-foreground",
										)}
									>
										{down ? "Timed out (5000 ms)" : `${last.ms} ms`}
									</p>
								</div>

								<Chart
									type="area"
									label={`${site.name} response time in milliseconds`}
									data={site.points}
									index="t"
									height={64}
									series={[{ key: "ms", label: "ms", color: down ? 8 : 1 }]}
								/>
							</li>
						);
					})}
				</ul>
			</section>

			<section
				aria-label="Public status page"
				className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs"
			>
				<div className="flex items-center gap-2 border-b bg-muted px-4 py-2.5 text-muted-foreground text-xs">
					<Globe className="size-3.5" aria-hidden="true" />

					<span className="truncate font-mono">status.haldenweb.example</span>
				</div>

				<div className="flex flex-1 flex-col gap-4 p-4">
					<div>
						<h2 className="font-display text-xl">Halden Web Studio status</h2>

						<div
							role="status"
							className={cn(
								"mt-2 flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-sm",
								downSite
									? "bg-destructive/10 text-destructive-ink"
									: "bg-success/15 text-success-ink",
							)}
						>
							{downSite ? (
								<TriangleAlert className="size-4" aria-hidden="true" />
							) : (
								<CheckCircle2 className="size-4" aria-hidden="true" />
							)}

							{downSite ? `Major outage: ${downSite.name}` : "All client sites are running"}
						</div>
					</div>

					<ul className="divide-y rounded-lg border text-sm">
						{sites.map((site) => {
							const down = site.downSince !== null;

							return (
								<li key={site.id} className="flex items-center justify-between gap-3 px-3 py-1.5">
									<span className="truncate">{site.name}</span>

									<span className="flex items-center gap-2 text-xs tabular-nums">
										<span className="text-muted-foreground">{site.uptime}%</span>

										<span
											className={cn(
												"font-medium",
												down ? "text-destructive-ink" : "text-success-ink",
											)}
										>
											{down ? "Outage" : "Operational"}
										</span>
									</span>
								</li>
							);
						})}
					</ul>

					<div className="min-h-0 flex-1">
						<h3 className="mb-2 font-semibold text-sm">Incidents</h3>

						<ol className="flex max-h-56 flex-col gap-3 overflow-y-auto pr-1" aria-live="polite">
							{incidents.map((incident) => (
								<motion.li
									key={incident.id}
									initial={{ opacity: 0, y: -12 }}
									animate={{ opacity: 1, y: 0 }}
									transition={spring}
									className="text-sm"
								>
									<p className="font-medium">
										{incident.site}{" "}
										<span className="font-normal text-muted-foreground text-xs">
											· {incident.day}
										</span>
									</p>

									<ul className="mt-1 space-y-1 border-l pl-3">
										{incident.updates.map((update) => (
											<li key={update.state} className="text-muted-foreground text-xs">
												<span className="font-mono tabular-nums">{update.time}</span>{" "}
												<strong
													className={cn(
														"font-semibold",
														update.state === "Resolved"
															? "text-success-ink"
															: "text-destructive-ink",
													)}
												>
													{update.state}.
												</strong>{" "}
												{update.text}
											</li>
										))}
									</ul>
								</motion.li>
							))}
						</ol>

						{incidents.length === 1 && (
							<p className="mt-2 text-muted-foreground text-xs">
								Press “Simulate an outage” and watch this list.
							</p>
						)}
					</div>
				</div>
			</section>
		</div>
	);
}
