import { Fragment, type ReactNode } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Prose } from "@/components/ui/prose";
import { CodeBlock } from "./code-block";
import type { Block } from "./content";

/** Inline `code`, **bold**, and the footnote marker [^]. */
function Inline({ text, note }: { text: string; note?: number }) {
	// Odd-numbered parts are the matches; a part's position is its identity.
	return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[\^\])/g).map((part, position) => {
		const key = `${position}-${part}`;

		if (part === "[^]" && note) {
			return (
				<sup key={key} id={`ref-${note}`} className="ml-px font-medium">
					<a
						href={`#endnote-${note}`}
						aria-label={`Note ${note}`}
						className="no-underline! xl:hidden"
					>
						{note}
					</a>

					<span aria-hidden="true" className="hidden text-primary-ink xl:inline">
						{note}
					</span>
				</sup>
			);
		}

		if (part.startsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>;
		if (part.startsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;

		return <Fragment key={key}>{part}</Fragment>;
	});
}

export function footnotes(body: Block[]) {
	return body.flatMap((block) => (block.t === "p" && block.note ? [block.note] : []));
}

function blockKey(block: Block, position: number) {
	return `${position}-${block.t}`;
}

export function PostBody({ body }: { body: Block[] }) {
	let noteNumber = 0;

	return (
		<Prose as="div" className="article text-[1.0625rem] leading-[1.7]">
			{body.map((block, position): ReactNode => {
				const key = blockKey(block, position);

				switch (block.t) {
					case "h2":
						return (
							<h2 key={key} id={block.id}>
								{block.text}
							</h2>
						);

					case "p": {
						const note = block.note ? ++noteNumber : undefined;

						return (
							<p key={key} className="relative">
								<Inline
									text={note && !block.text.includes("[^]") ? `${block.text}[^]` : block.text}
									note={note}
								/>

								{note && block.note && (
									<span className="absolute top-0.5 left-full ml-14 hidden w-60 text-muted-foreground text-sm leading-snug xl:block">
										<span className="display mr-1.5 font-semibold text-primary-ink">{note}</span>

										<Inline text={block.note} />
									</span>
								)}
							</p>
						);
					}

					case "ul":
						return (
							<ul key={key}>
								{block.items.map((item) => (
									<li key={item}>
										<Inline text={item} />
									</li>
								))}
							</ul>
						);

					case "code":
						return <CodeBlock key={key} code={block.code} language={block.lang} />;

					case "callout":
						return (
							<Alert key={key} variant="info">
								<AlertTitle className="display text-lg">{block.title}</AlertTitle>

								<AlertDescription>
									<ol className="mt-2 list-decimal space-y-1.5 pl-5 marker:text-muted-foreground">
										{block.items.map((item) => (
											<li key={item}>
												<Inline text={item} />
											</li>
										))}
									</ol>
								</AlertDescription>
							</Alert>
						);

					default:
						return null;
				}
			})}
		</Prose>
	);
}
