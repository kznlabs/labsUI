"use client";

import { Check, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useHotkey } from "@/lib/use-hotkey";
import { docsPath } from "./content";
import { useLang } from "./lang";

/** Copies the page as Markdown, with its samples in the language chosen in the header. */
export function CopyMarkdown({ markdown }: { markdown: { ts: string; js: string } }) {
	const lang = useLang();
	const [done, setDone] = useState(false);

	async function copy() {
		try {
			await navigator.clipboard.writeText(markdown[lang]);
			setDone(true);
			toast(`Copied as Markdown (${lang === "ts" ? "TypeScript" : "JavaScript"} samples)`);
			setTimeout(() => setDone(false), 1800);
		} catch {
			toast("Copying was blocked by the browser");
		}
	}

	return (
		<Button variant="outline" size="sm" onClick={copy} className="shrink-0">
			{done ? <Check aria-hidden /> : <FileText aria-hidden />}

			{done ? "Copied" : "Copy page as Markdown"}
		</Button>
	);
}

/** `[` and `]` step to the previous and next page; both are paths inside the demo. */
export function PageKeys({ previous, next }: { previous?: string; next?: string }) {
	const router = useRouter();

	useHotkey("[", () => (previous ? router.push(docsPath(previous)) : false));
	useHotkey("]", () => (next ? router.push(docsPath(next)) : false));

	return null;
}
