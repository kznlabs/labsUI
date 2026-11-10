"use client";

import { useState } from "react";
import { Button, type ButtonStatus } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { budgets, topics } from "./data";

export function ContactForm() {
	const [status, setStatus] = useState<ButtonStatus>("idle");

	function onSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const form = event.currentTarget;

		setStatus("loading");
		// Sample site: no backend. Point this at a Server Action or form service to send for real.
		setTimeout(() => {
			setStatus("success");
			toast.success("Demo mode: nothing was sent", {
				description: "A real portfolio would post this to a form service or a Server Action.",
			});
			form.reset();
			setTimeout(() => setStatus("idle"), 2400);
		}, 700);
	}

	return (
		<form onSubmit={onSubmit} className="grid max-w-2xl gap-6">
			<div className="grid gap-6 sm:grid-cols-2">
				<Field label="Your name" required>
					<Input name="name" autoComplete="name" />
				</Field>

				<Field label="Email" required>
					<Input name="email" type="email" autoComplete="email" />
				</Field>
			</div>

			<Field label="Topic" required>
				<NativeSelect name="topic" defaultValue="" required>
					<NativeSelectOption value="" disabled>
						What is it about?
					</NativeSelectOption>

					{topics.map((topic) => (
						<NativeSelectOption key={topic} value={topic}>
							{topic}
						</NativeSelectOption>
					))}
				</NativeSelect>
			</Field>

			<RadioGroup
				legend="Budget"
				name="budget"
				variant="card"
				required
				className="sm:grid sm:grid-cols-2"
			>
				{budgets.map((budget) => (
					<RadioGroupItem key={budget.value} value={budget.value} description={budget.description}>
						{budget.label}
					</RadioGroupItem>
				))}
			</RadioGroup>

			<Field label="Message" description="Where you are, what is stuck, and when you need it.">
				<Textarea name="message" rows={5} required />
			</Field>

			<div>
				<Button type="submit" size="lg" status={status} loadingLabel="Sending…" successLabel="Sent">
					Send message
				</Button>
			</div>
		</form>
	);
}
