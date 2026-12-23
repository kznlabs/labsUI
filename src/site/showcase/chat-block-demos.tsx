"use client";

import { Bot } from "lucide-react";
import { useState } from "react";
import { MessageComposer } from "@/components/blocks/message-composer";
import { MessageList } from "@/components/blocks/message-list";
import { Attachment, AttachmentList } from "@/components/ui/attachment";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MessageBubble } from "@/components/ui/message-bubble";
import { toast } from "@/components/ui/toast";

type Message = { id: number; from: "user" | "assistant"; text: string };

const lines = [
	"Can the backup run at night?",
	"Yes. It starts at 02:00 and takes about ten minutes.",
	"And if it fails?",
	"It tries twice more, then sends you an email with the log.",
	"Where do the copies go?",
	"To the storage you connected. The last 14 stay, older ones are removed.",
];

const FIRST = 100;
const PAGE = 10;

/** The history repeats the same talk, so any page of it can be made on the spot. */
const page = (from: number, count: number): Message[] =>
	Array.from({ length: count }, (_, i) => ({
		id: from + i,
		from: (from + i) % 2 === 0 ? "user" : "assistant",
		text: lines[(from + i) % lines.length] ?? "",
	}));

const bot = <Avatar size="sm" alt="Assistant" fallback={<Bot className="size-4" />} />;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function MessageListDemo() {
	const [messages, setMessages] = useState(() => page(FIRST, PAGE));
	const [sent, setSent] = useState<number>();
	const oldest = messages[0]?.id ?? 0;
	const newest = messages.at(-1);

	const loadOlder = async () => {
		await wait(600);
		setMessages((current) => [...page((current[0]?.id ?? PAGE) - PAGE, PAGE), ...current]);
	};

	const add = (from: Message["from"], text: string) => {
		const id = (newest?.id ?? 0) + 1;

		setMessages((current) => [...current, { id, from, text }]);
		if (from === "user") setSent(id);
	};

	return (
		<div className="grid w-full max-w-xl gap-3">
			<MessageList
				className="h-96 rounded-xl border bg-background"
				hasOlder={oldest > FIRST - PAGE * 3}
				onLoadOlder={loadOlder}
				jumpKey={sent}
				announcement={newest?.from === "assistant" ? newest.text : undefined}
			>
				{messages.map((message) => (
					<MessageBubble
						key={message.id}
						from={message.from}
						avatar={message.from === "assistant" ? bot : undefined}
					>
						<p>{message.text}</p>
					</MessageBubble>
				))}
			</MessageList>

			<div className="flex flex-wrap justify-center gap-2">
				<Button
					variant="outline"
					size="sm"
					onClick={() => add("assistant", "The backup just finished.")}
				>
					Receive a message
				</Button>

				<Button variant="outline" size="sm" onClick={() => add("user", "Thanks!")}>
					Send one
				</Button>
			</div>
		</div>
	);
}

export function MessageComposerDemo() {
	const [files, setFiles] = useState<{ id: string; file: File }[]>([]);
	const [text, setText] = useState("");
	const [busy, setBusy] = useState(false);

	const send = (message: string) => {
		toast("Demo mode: nothing is sent", { description: message || `${files.length} files` });
		setFiles([]);
		setBusy(true);
	};

	return (
		<MessageComposer
			className="max-w-xl"
			placeholder="Write a message"
			value={text}
			onValueChange={setText}
			onSend={send}
			canSend={text.trim() !== "" || files.length > 0}
			busy={busy}
			onStop={() => setBusy(false)}
			onFiles={(added) =>
				setFiles((current) => [
					...current,
					...added.map((file) => ({ id: crypto.randomUUID(), file })),
				])
			}
		>
			{files.length > 0 && (
				<AttachmentList>
					{files.map(({ id, file }) => (
						<Attachment
							key={id}
							name={file.name}
							size={file.size}
							type={file.type}
							onRemove={() => setFiles((current) => current.filter((item) => item.id !== id))}
						/>
					))}
				</AttachmentList>
			)}
		</MessageComposer>
	);
}
