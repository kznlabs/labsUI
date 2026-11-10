import { Code } from "@/components/ui/code";
import { highlightCode } from "@/lib/highlight";

// Highlighted at build time, so the browser never loads Shiki.
export async function CodeBlock({ code, language }: { code: string; language: string }) {
	const tokens = await highlightCode(code, language);

	return <Code code={code} language={language} tokens={tokens ?? undefined} />;
}
