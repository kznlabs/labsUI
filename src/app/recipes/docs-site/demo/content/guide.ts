import type { Page, Preview } from "./types";

const station: Preview = {
	method: "GET",
	url: "localhost:3000/stations/oslo-fjord",
	status: 200,
	statusText: "OK",
	ms: 3,
	headers: [
		["content-type", "application/json"],
		["content-length", "118"],
		["x-tern-route", "/stations/:id"],
	],
	body: `{
  "id": "oslo-fjord",
  "name": "Oslo Fjord buoy",
  "tideCm": 142,
  "tempC": 6.4,
  "pressureHpa": 1009.3,
  "readAt": "2026-11-09T07:42:11Z"
}`,
};

export const guide: Page[] = [
	{
		tab: "guide",
		slug: "introduction",
		group: "start",
		title: "Introduction",
		summary:
			"Tern is an HTTP framework built on Request and Response. It is 14.2 kB with no dependencies.",
		sections: [
			{
				id: "what-it-is",
				title: "What it is",
				blocks: [
					{
						t: "p",
						text: "Tern routes a standard `Request` to a handler and sends back a standard `Response`. There is no custom server object, so the same app runs on Bun, Node 22, Deno and edge runtimes.",
					},
					{
						t: "code",
						sample: {
							ts: `import { tern } from "tern-http";

const app = tern();

app.get("/stations/:id", (ctx) => {
  return ctx.json({ id: ctx.params.id, tideCm: 142, tempC: 6.4 });
});

export default app;`,
							js: `import { tern } from "tern-http";

const app = tern();

app.get("/stations/:id", (ctx) => {
  return ctx.json({ id: ctx.params.id, tideCm: 142, tempC: 6.4 });
});

export default app;`,
						},
						preview: {
							...station,
							headers: station.headers.slice(0, 2),
							body: `{
  "id": "oslo-fjord",
  "tideCm": 142,
  "tempC": 6.4
}`,
							url: "localhost:3000/stations/oslo-fjord",
							status: 200,
							statusText: "OK",
							ms: 2,
						},
					},
				],
			},
			{
				id: "design-rules",
				title: "Design rules",
				blocks: [
					{
						t: "list",
						items: [
							"Handlers take one argument, `ctx`, and return a value, a `Response` or nothing.",
							"Everything that can be typed is typed from the route string: `:id` becomes `ctx.params.id`.",
							"Features beyond routing ship as plugins, so an unused feature costs zero bytes.",
							"Every public function is reachable from the keyboard-first docs: press `⌘K` to jump to it.",
						],
					},
				],
			},
			{
				id: "where-next",
				title: "Where to go next",
				blocks: [
					{
						t: "p",
						text: "Install the package in the next page, then follow the quick start to build a small tide-gauge API. The API tab lists every option; Plugins covers CORS, rate limits and writing your own.",
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "installation",
		group: "start",
		title: "Installation",
		summary: "Add the package, pick a runtime entry, and confirm it answers.",
		sections: [
			{
				id: "add-the-package",
				title: "Add the package",
				blocks: [
					{ t: "code", lang: "bash", sample: "bun add tern-http" },
					{
						t: "p",
						text: "npm, pnpm and Yarn work the same way: `npm i tern-http`. The package is ESM only and ships its own types.",
					},
				],
			},
			{
				id: "runtime-entry",
				title: "Runtime entry",
				blocks: [
					{
						t: "p",
						text: "Export the app as the default export. Bun and Deno serve a default export with a `fetch` method directly; on Node, use `listen()`.",
					},
					{
						t: "code",
						sample: {
							ts: `import { tern } from "tern-http";

const app = tern();
app.get("/health", (ctx) => ctx.text("ok"));

app.listen({ port: 3000 });`,
							js: `import { tern } from "tern-http";

const app = tern();
app.get("/health", (ctx) => ctx.text("ok"));

app.listen({ port: 3000 });`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/health",
							status: 200,
							statusText: "OK",
							ms: 1,
							headers: [["content-type", "text/plain; charset=utf-8"]],
							body: "ok",
						},
					},
				],
			},
			{
				id: "typescript-config",
				title: "TypeScript config",
				blocks: [
					{
						t: "p",
						text: "Set `moduleResolution` to `bundler` or `nodenext` so the package's `exports` map resolves. No other compiler options are required.",
					},
					{
						t: "code",
						lang: "json",
						sample: `{\n  "compilerOptions": {\n    "module": "esnext",\n    "moduleResolution": "bundler",\n    "strict": true\n  }\n}`,
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "quick-start",
		group: "start",
		title: "Quick start",
		summary: "Build a tide-gauge API with a list route, a lookup route and a validated write.",
		sections: [
			{
				id: "the-app",
				title: "The app",
				blocks: [
					{
						t: "p",
						text: "Three routes over an in-memory list of stations. Open the preview below the code to see what `GET /stations/oslo-fjord` returns.",
					},
					{
						t: "code",
						sample: {
							ts: `import { tern, HttpError } from "tern-http";

type Station = { id: string; name: string; tideCm: number; tempC: number };

const stations: Station[] = [
  { id: "oslo-fjord", name: "Oslo Fjord buoy", tideCm: 142, tempC: 6.4 },
  { id: "tromso-quay", name: "Tromsø quay", tideCm: 211, tempC: 2.9 },
];

const app = tern();

app.get("/stations", (ctx) => ctx.json(stations));

app.get("/stations/:id", (ctx) => {
  const found = stations.find((s) => s.id === ctx.params.id);
  if (!found) throw new HttpError(404, "No such station");
  return ctx.json(found);
});

app.listen({ port: 3000 });`,
							js: `import { tern, HttpError } from "tern-http";

const stations = [
  { id: "oslo-fjord", name: "Oslo Fjord buoy", tideCm: 142, tempC: 6.4 },
  { id: "tromso-quay", name: "Tromsø quay", tideCm: 211, tempC: 2.9 },
];

const app = tern();

app.get("/stations", (ctx) => ctx.json(stations));

app.get("/stations/:id", (ctx) => {
  const found = stations.find((s) => s.id === ctx.params.id);
  if (!found) throw new HttpError(404, "No such station");
  return ctx.json(found);
});

app.listen({ port: 3000 });`,
						},
						preview: station,
					},
				],
			},
			{
				id: "run-it",
				title: "Run it",
				blocks: [
					{
						t: "code",
						lang: "bash",
						sample: "bun run server.ts\ncurl -i localhost:3000/stations/tromso-quay",
					},
					{
						t: "p",
						text: "A missing id throws `HttpError`, which Tern turns into a JSON `404`. See Errors for how to change the shape.",
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "routing",
		group: "core",
		title: "Routing",
		summary: "Match methods and paths, read params, and group routes under a prefix.",
		sections: [
			{
				id: "params",
				title: "Params and wildcards",
				blocks: [
					{
						t: "p",
						text: "`:name` matches one segment, `:name?` makes it optional and `*` matches the rest of the path as `ctx.params['*']`. Static segments win over params.",
					},
					{
						t: "code",
						sample: {
							ts: `app.get("/stations/:id/readings/:day?", (ctx) => {
  const { id, day = "today" } = ctx.params; // both typed as string
  return ctx.json({ id, day });
});

app.get("/files/*", (ctx) => ctx.text(ctx.params["*"]));`,
							js: `app.get("/stations/:id/readings/:day?", (ctx) => {
  const { id, day = "today" } = ctx.params;
  return ctx.json({ id, day });
});

app.get("/files/*", (ctx) => ctx.text(ctx.params["*"]));`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/stations/tromso-quay/readings",
							status: 200,
							statusText: "OK",
							ms: 2,
							headers: [["content-type", "application/json"]],
							body: `{ "id": "tromso-quay", "day": "today" }`,
						},
					},
				],
			},
			{
				id: "groups",
				title: "Groups",
				blocks: [
					{
						t: "p",
						text: "`app.group(prefix, fn)` mounts routes under a prefix and scopes any middleware registered inside it.",
					},
					{
						t: "code",
						sample: `app.group("/v2", (v2) => {
  v2.get("/stations", (ctx) => ctx.json([]));
  v2.get("/stations/:id", (ctx) => ctx.json({ id: ctx.params.id }));
});`,
					},
				],
			},
			{
				id: "method-helpers",
				title: "Method helpers",
				blocks: [
					{
						t: "p",
						text: "`get`, `post`, `put`, `patch`, `delete` and `all` register a handler. `HEAD` is answered from `GET` automatically and `OPTIONS` is handled by the cors plugin.",
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "requests",
		group: "core",
		title: "Requests",
		summary: "Read query strings, headers and JSON bodies, with validation on the way in.",
		sections: [
			{
				id: "query",
				title: "Query and headers",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `app.get("/stations", (ctx) => {
  const limit = Number(ctx.query.get("limit") ?? 20);
  const lang = ctx.header("accept-language") ?? "en";
  return ctx.json({ limit, lang });
});`,
							js: `app.get("/stations", (ctx) => {
  const limit = Number(ctx.query.get("limit") ?? 20);
  const lang = ctx.header("accept-language") ?? "en";
  return ctx.json({ limit, lang });
});`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/stations?limit=7",
							status: 200,
							statusText: "OK",
							ms: 2,
							headers: [["content-type", "application/json"]],
							body: `{ "limit": 7, "lang": "nb-NO" }`,
						},
					},
				],
			},
			{
				id: "json-bodies",
				title: "JSON bodies",
				blocks: [
					{
						t: "p",
						text: "`ctx.body(schema)` parses JSON and checks it against any schema with a `parse` method, so Zod, Valibot or a hand-written function all work. A failure becomes a `422` with the issues listed.",
					},
					{
						t: "code",
						sample: {
							ts: `import { z } from "zod";

const Reading = z.object({ tideCm: z.number(), tempC: z.number() });

app.post("/stations/:id/readings", async (ctx) => {
  const reading = await ctx.body(Reading); // typed from the schema
  return ctx.json({ saved: true, ...reading }, { status: 201 });
});`,
							js: `import { z } from "zod";

const Reading = z.object({ tideCm: z.number(), tempC: z.number() });

app.post("/stations/:id/readings", async (ctx) => {
  const reading = await ctx.body(Reading);
  return ctx.json({ saved: true, ...reading }, { status: 201 });
});`,
						},
						preview: {
							method: "POST",
							url: "localhost:3000/stations/oslo-fjord/readings",
							status: 201,
							statusText: "Created",
							ms: 4,
							headers: [["content-type", "application/json"]],
							body: `{ "saved": true, "tideCm": 138, "tempC": 6.1 }`,
						},
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "responses",
		group: "core",
		title: "Responses",
		summary: "Return plain values, helpers or a full Response, and stream when the body is large.",
		sections: [
			{
				id: "return-values",
				title: "Return values",
				blocks: [
					{
						t: "p",
						text: "A string becomes `text/plain`, an object becomes JSON, `undefined` becomes `204`, and a `Response` is sent as is.",
					},
					{
						t: "code",
						sample: `app.get("/ping", () => "pong");
app.get("/tide", () => ({ tideCm: 142 }));
app.delete("/stations/:id", () => undefined);
app.get("/old", (ctx) => ctx.redirect("/stations", 308));`,
						preview: {
							method: "GET",
							url: "localhost:3000/tide",
							status: 200,
							statusText: "OK",
							ms: 1,
							headers: [["content-type", "application/json"]],
							body: `{ "tideCm": 142 }`,
						},
					},
				],
			},
			{
				id: "streaming",
				title: "Streaming",
				blocks: [
					{
						t: "p",
						text: "Return `ctx.stream(iterable)` to send chunks as they are produced. The connection closes when the iterable ends or the client leaves.",
					},
					{
						t: "code",
						sample: {
							ts: `app.get("/readings.ndjson", (ctx) =>
  ctx.stream(async function* () {
    for await (const r of readings()) yield JSON.stringify(r) + "\\n";
  }),
);`,
							js: `app.get("/readings.ndjson", (ctx) =>
  ctx.stream(async function* () {
    for await (const r of readings()) yield JSON.stringify(r) + "\\n";
  }),
);`,
						},
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "middleware",
		group: "core",
		title: "Middleware",
		summary: "Wrap handlers with code that runs before and after, in registration order.",
		sections: [
			{
				id: "use",
				title: "app.use",
				blocks: [
					{
						t: "p",
						text: "A middleware receives `ctx` and `next`. Await `next()` to run the rest of the chain and get its `Response` back; return early to stop it.",
					},
					{
						t: "code",
						sample: {
							ts: `app.use(async (ctx, next) => {
  const started = performance.now();
  const res = await next();
  res.headers.set("server-timing", "app;dur=" + (performance.now() - started).toFixed(1));
  return res;
});`,
							js: `app.use(async (ctx, next) => {
  const started = performance.now();
  const res = await next();
  res.headers.set("server-timing", "app;dur=" + (performance.now() - started).toFixed(1));
  return res;
});`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/health",
							status: 200,
							statusText: "OK",
							ms: 1,
							headers: [
								["content-type", "text/plain; charset=utf-8"],
								["server-timing", "app;dur=0.4"],
							],
							body: "ok",
						},
					},
				],
			},
			{
				id: "order",
				title: "Order and scope",
				blocks: [
					{
						t: "p",
						text: "Middleware runs in the order it was registered and only covers routes registered after it. Inside `app.group` it covers that group alone.",
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "errors",
		group: "core",
		title: "Errors",
		summary: "Throw HttpError for expected failures and handle the rest in one place.",
		sections: [
			{
				id: "throwing",
				title: "Throwing",
				blocks: [
					{
						t: "code",
						sample: `import { HttpError } from "tern-http";

app.get("/stations/:id", (ctx) => {
  throw new HttpError(404, "No such station", { id: ctx.params.id });
});`,
						preview: {
							method: "GET",
							url: "localhost:3000/stations/atlantis",
							status: 404,
							statusText: "Not Found",
							ms: 1,
							headers: [["content-type", "application/json"]],
							body: `{
  "error": "No such station",
  "status": 404,
  "detail": { "id": "atlantis" }
}`,
						},
					},
				],
			},
			{
				id: "on-error",
				title: "Handling the rest",
				blocks: [
					{
						t: "p",
						text: "Any other thrown value becomes a bare `500` with no message, so internals never leak. Replace that with `app.onError`.",
					},
					{
						t: "code",
						sample: {
							ts: `app.onError((err, ctx) => {
  console.error(ctx.id, err);
  return ctx.json({ error: "Something broke", ref: ctx.id }, { status: 500 });
});`,
							js: `app.onError((err, ctx) => {
  console.error(ctx.id, err);
  return ctx.json({ error: "Something broke", ref: ctx.id }, { status: 500 });
});`,
						},
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "testing",
		group: "ship",
		title: "Testing",
		summary: "Call app.fetch with a Request. No port, no network.",
		sections: [
			{
				id: "fetch",
				title: "Calling the app",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `import { expect, test } from "bun:test";
import app from "./server";

test("returns a station", async () => {
  const res = await app.fetch(new Request("http://x/stations/oslo-fjord"));
  expect(res.status).toBe(200);
  expect((await res.json()).tideCm).toBe(142);
});`,
							js: `import { expect, test } from "bun:test";
import app from "./server";

test("returns a station", async () => {
  const res = await app.fetch(new Request("http://x/stations/oslo-fjord"));
  expect(res.status).toBe(200);
  expect((await res.json()).tideCm).toBe(142);
});`,
						},
					},
				],
			},
		],
	},
	{
		tab: "guide",
		slug: "deployment",
		group: "ship",
		title: "Deployment",
		summary: "One app, four hosts: pick the entry that matches where it runs.",
		sections: [
			{
				id: "entries",
				title: "Entries by host",
				blocks: [
					{
						t: "list",
						items: [
							"Bun: `export default app`, then `bun run server.ts`.",
							"Node 22: call `app.listen({ port })` and run with `node --experimental-strip-types`.",
							"Deno Deploy: `Deno.serve(app.fetch)`.",
							"Edge workers: `export default { fetch: app.fetch }`.",
						],
					},
				],
			},
			{
				id: "env",
				title: "Environment",
				blocks: [
					{
						t: "p",
						text: "Tern reads no environment variables itself. Pass `port` and `hostname` to `listen()` from whatever your host provides.",
					},
				],
			},
		],
	},
];
