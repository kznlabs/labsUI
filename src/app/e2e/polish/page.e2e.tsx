"use client";

import { useState } from "react";
import { Combobox } from "@/components/ui/combobox";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { NumberInput } from "@/components/ui/number-input";
import { Select } from "@/components/ui/select";
import { Tooltip } from "@/components/ui/tooltip";

const options = [
	{ value: "alpha", label: "Alpha" },
	{ value: "beta", label: "Beta" },
];

export default function Probe() {
	const [ranges, setRanges] = useState<string[]>([]);
	const [hinted, setHinted] = useState(false);

	return (
		<main className="space-y-4 p-6">
			<h1>Polish probe</h1>

			<Dialog defaultOpen>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Open from the start</DialogTitle>
					</DialogHeader>

					<input aria-label="First field" />
				</DialogContent>
			</Dialog>

			<DatePicker
				mode="range"
				aria-label="Stay"
				onValueChange={(range) => setRanges((all) => [...all, range.to ? "full" : "half"])}
			/>

			<output data-probe="ranges">{ranges.join()}</output>

			<Select aria-label="Letter" options={options} />

			<button type="button">After the select</button>

			<Combobox aria-label="Search" options={options} />

			<Field label="Seats" disabled>
				<NumberInput defaultValue={2} />
			</Field>

			<button type="button" onClick={() => setHinted(true)}>
				Open hints
			</button>

			<Dialog open={hinted} onOpenChange={setHinted}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Hints</DialogTitle>
					</DialogHeader>

					<Tooltip content="Saves the draft">
						<button type="button">Save</button>
					</Tooltip>
				</DialogContent>
			</Dialog>
		</main>
	);
}
