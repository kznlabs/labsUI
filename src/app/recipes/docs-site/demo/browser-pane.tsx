import { AppWindow } from "@/components/ui/app-window";
import { Badge } from "@/components/ui/badge";
import type { Preview } from "./content";

/** What the request above returns, drawn as a small browser. Sample data, nothing is fetched. */
export function BrowserPane({ preview: response }: { preview: Preview }) {
	const ok = response.status < 400;

	return (
		<AppWindow
			className="text-xs"
			bodyClassName="p-0"
			header={
				<div className="flex min-w-0 flex-1 items-center gap-2 px-1">
					<span className="font-mono font-medium text-muted-foreground">{response.method}</span>

					<span
						role="note"
						aria-label={`Address: ${response.url}`}
						className="min-w-0 flex-1 truncate rounded-md bg-foreground/[0.06] px-2 py-0.5 font-mono"
					>
						http://{response.url}
					</span>
				</div>
			}
		>
			<section aria-label="Response preview">
				<div className="flex items-center gap-2 border-b px-3 py-1.5">
					<Badge variant={ok ? "success" : "destructive"} className="font-mono">
						{response.status} {response.statusText}
					</Badge>

					<span className="text-muted-foreground">{response.ms} ms</span>
				</div>

				<dl className="grid grid-cols-[auto_1fr] gap-x-3 border-b px-3 py-1.5 font-mono text-muted-foreground">
					{response.headers.map(([name, value]) => (
						<div key={name} className="contents">
							<dt>{name}</dt>

							<dd className="min-w-0 break-words text-foreground/80">{value}</dd>
						</div>
					))}
				</dl>

				<pre className="overflow-x-auto px-3 py-2 font-mono leading-5">
					{response.body || "(empty body)"}
				</pre>
			</section>
		</AppWindow>
	);
}
