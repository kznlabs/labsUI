"use client";

import { useRef, useState } from "react";
import { MessageComposer } from "@/components/blocks/message-composer";
import { MessageList } from "@/components/blocks/message-list";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

const page = (from: number) => Array.from({ length: 20 }, (_, i) => from + i);

export default function ChatProbe() {
	const [ids, setIds] = useState(() => page(100));
	const [loads, setLoads] = useState(0);
	const [jumpKey, setJumpKey] = useState(0);
	const [grown, setGrown] = useState(false);
	const [sent, setSent] = useState<string[]>([]);
	const [files, setFiles] = useState<string[]>([]);
	const [busy, setBusy] = useState(false);
	const release = useRef<() => void>(undefined);

	const add = () => setIds((current) => [...current, (current.at(-1) ?? 0) + 1]);

	return (
		<main className="grid gap-6 p-4">
			<h1>Chat probes</h1>

			<MessageList
				label="Probe chat"
				className="h-80"
				hasOlder={(ids[0] ?? 0) > 60}
				jumpKey={jumpKey}
				onLoadOlder={async () => {
					setLoads((count) => count + 1);
					await new Promise<void>((resolve) => {
						release.current = resolve;
					});
					setIds((current) => [...page((current[0] ?? 0) - 20), ...current]);
				}}
			>
				{ids.map((id) => (
					<p key={id} data-message={id} className="min-h-10">
						Message {id}
						{grown && id === ids.at(-1) && <span className="block h-60">Streamed</span>}
					</p>
				))}
			</MessageList>

			<div className="flex flex-wrap gap-2">
				<Button onClick={add}>Receive</Button>

				<Button onClick={() => setGrown(true)}>Grow</Button>

				<Button onClick={() => release.current?.()}>Finish loading</Button>

				<Button
					onClick={() => {
						add();
						setJumpKey((key) => key + 1);
					}}
				>
					Send mine
				</Button>
			</div>

			<output data-probe="loads">{loads}</output>

			<MessageComposer
				aria-label="Enter composer"
				busy={busy}
				onStop={() => setBusy(false)}
				onSend={(text) => {
					setSent((current) => [...current, text]);
					setBusy(true);
				}}
				onFiles={(added) => setFiles((current) => [...current, ...added.map((file) => file.name)])}
			/>

			<Field label="Labelled message">
				<MessageComposer
					sendKey="mod+enter"
					onSend={(text) => setSent((current) => [...current, text])}
				/>
			</Field>

			<MessageComposer
				aria-label="Failing composer"
				onSend={() => Promise.reject(new Error("Offline"))}
			/>

			<output data-probe="sent">{JSON.stringify(sent)}</output>

			<output data-probe="files">{files.join(",")}</output>
		</main>
	);
}
