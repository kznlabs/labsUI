import { Code, CodePanel } from "@/components/ui/code";

const source = 'export const answer = "forty-two";';

export default function CodeProbe() {
	return (
		<main className="grid gap-6 p-4">
			<h1>Code probes</h1>

			<div data-probe="top">
				<Code code={source} />
			</div>

			<div data-probe="unknown">
				<Code code="plain words" language="no-such-language" />

				<Code code="more words" language="no-such-language" />
			</div>

			<div className="h-[400vh]" />

			<div data-probe="far">
				<Code code={`${source} // far`} />
			</div>

			<div data-probe="panel">
				<CodePanel
					files={[
						{ name: "one.ts", code: "export const one = 1;" },
						{ name: "two.ts", code: "export const two = 2;" },
					]}
				/>
			</div>
		</main>
	);
}
