"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export type DemoView = "polished" | "prompt";

export type RawRun = {
	/** Where the run's static build is served. */
	src: string;
	costUsd: number;
	seconds: number;
};

// The nav's switch and the demo's body live in different places in the tree, so they share a store.
let current: DemoView = "polished";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
	listeners.add(listener);

	return () => listeners.delete(listener);
}

function setView(view: DemoView) {
	current = view;

	for (const listener of listeners) listener();
}

function useView() {
	return useSyncExternalStore(
		subscribe,
		() => current,
		() => "polished" as const,
	);
}

function minutes(seconds: number) {
	return `${Math.max(1, Math.round(seconds / 60))} min`;
}

/** Polished reference build or the unedited output of one prompt, side by side by switching. */
export function ViewSwitch() {
	const view = useView();

	return (
		<ToggleGroup
			aria-label="Which build to show"
			size="sm"
			value={view}
			onValueChange={(value: string) => value && setView(value as DemoView)}
		>
			<ToggleGroupItem value="polished">Polished</ToggleGroupItem>

			<ToggleGroupItem value="prompt">Single prompt</ToggleGroupItem>
		</ToggleGroup>
	);
}

/** The subtitle in the demo's bar: what is being shown, and for the prompt run what it cost. */
export function ViewLabel({ run }: { run?: RawRun }) {
	const view = useView();

	if (view === "prompt" && run) {
		return (
			<span className="hidden text-muted-foreground sm:inline">
				{" "}
				· one prompt, unedited ({`$${run.costUsd.toFixed(2)}`}, {minutes(run.seconds)})
			</span>
		);
	}

	return <span className="hidden text-muted-foreground sm:inline"> · reference build</span>;
}

/** The demo, or the run's own build in a frame when "Single prompt" is on. */
export function DemoBody({
	title,
	run,
	children,
}: {
	title: string;
	run?: RawRun;
	children: ReactNode;
}) {
	const view = useView();

	if (view === "prompt" && run) {
		return (
			<iframe
				title={`${title}, as one prompt built it`}
				src={run.src}
				className="block h-[calc(100dvh-3rem)] w-full border-0 bg-background"
			/>
		);
	}

	return children;
}
