"use client";

import { Code } from "@/components/ui/code";
import { BrowserPane } from "./browser-pane";
import { type Preview, type Sample, sampleFor } from "./content";
import { useLang } from "./lang";

/** One code sample in the reader's language, with the mock browser under it when it has a result. */
export function CodeSample({
	sample,
	lang,
	preview,
}: {
	sample: Sample;
	lang?: string;
	preview?: Preview;
}) {
	const chosen = useLang();
	const code = sampleFor(sample, chosen);

	return (
		<div className="not-prose my-3 flex flex-col gap-2">
			<Code code={code} language={lang ?? chosen} className="my-0" />

			{preview && <BrowserPane preview={preview} />}
		</div>
	);
}
