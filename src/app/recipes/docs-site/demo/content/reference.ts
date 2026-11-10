import type { Page } from "./types";

export const reference: Page[] = [
	{
		tab: "api",
		slug: "tern",
		group: "application",
		title: "tern()",
		summary:
			"Creates an app. Takes optional settings and returns the object you register routes on.",
		sections: [
			{
				id: "usage",
				title: "Usage",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `import { tern } from "tern-http";

const app = tern({ basePath: "/v1", strict: false });`,
							js: `import { tern } from "tern-http";

const app = tern({ basePath: "/v1", strict: false });`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/v1/health/",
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
				id: "options",
				title: "Options",
				blocks: [
					{
						t: "options",
						label: "tern options",
						labels: { name: "Option" },
						rows: [
							{
								name: "basePath",
								type: "string",
								default: '""',
								description: "Prefix added to every route, including those in groups.",
							},
							{
								name: "strict",
								type: "boolean",
								default: "true",
								description: "When `false`, `/a` and `/a/` match the same route.",
							},
							{
								name: "maxBodyBytes",
								type: "number",
								default: "1_048_576",
								description:
									"Largest request body `ctx.body` will read. Larger bodies get a `413`.",
							},
							{
								name: "requestId",
								type: "(req: Request) => string",
								default: "crypto.randomUUID",
								description:
									"Builds `ctx.id`. Return a header value to trace requests across services.",
							},
							{
								name: "trustProxy",
								type: "boolean",
								default: "false",
								description: "Read the client address from `x-forwarded-for` for `ctx.ip`.",
							},
						],
					},
				],
			},
			{
				id: "returns",
				title: "Returns",
				blocks: [
					{
						t: "p",
						text: "An `App` with the route methods, `use`, `group`, `onError`, `fetch` and `listen`. `fetch` has the shape `(req: Request) => Promise<Response>`.",
					},
				],
			},
		],
	},
	{
		tab: "api",
		slug: "listen",
		group: "application",
		title: "app.listen()",
		summary: "Starts a server on the current runtime and returns a handle that can stop it.",
		sections: [
			{
				id: "usage",
				title: "Usage",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `const server = app.listen({ port: 3000, hostname: "127.0.0.1" });

process.on("SIGTERM", () => server.stop({ graceMs: 4500 }));`,
							js: `const server = app.listen({ port: 3000, hostname: "127.0.0.1" });

process.on("SIGTERM", () => server.stop({ graceMs: 4500 }));`,
						},
					},
				],
			},
			{
				id: "options",
				title: "Options",
				blocks: [
					{
						t: "options",
						label: "listen options",
						labels: { name: "Option" },
						rows: [
							{
								name: "port",
								type: "number",
								default: "3000",
								description: "Port to bind. `0` picks a free one; read it back from `server.port`.",
							},
							{
								name: "hostname",
								type: "string",
								default: '"0.0.0.0"',
								description: "Interface to bind.",
							},
							{
								name: "signal",
								type: "AbortSignal",
								description: "Stops the server when aborted.",
							},
							{
								name: "onListen",
								type: "(info: { port: number; hostname: string }) => void",
								description: "Called once the socket is open.",
							},
						],
					},
				],
			},
		],
	},
	{
		tab: "api",
		slug: "routes",
		group: "routing",
		title: "app.get() and friends",
		summary: "Register a handler for a method and a path pattern.",
		sections: [
			{
				id: "signature",
				title: "Signature",
				blocks: [
					{
						t: "code",
						lang: "ts",
						sample: `app.get<Path extends string>(
  path: Path,
  handler: Handler<Path>,
  options?: RouteOptions,
): App;`,
					},
					{
						t: "p",
						text: "`post`, `put`, `patch`, `delete` and `all` share this signature. Each returns the app, so calls can be chained.",
					},
				],
			},
			{
				id: "route-options",
				title: "Route options",
				blocks: [
					{
						t: "options",
						label: "route options",
						labels: { name: "Option" },
						rows: [
							{
								name: "name",
								type: "string",
								description: "Label shown in logs and in the `x-tern-route` header.",
							},
							{
								name: "timeoutMs",
								type: "number",
								default: "30_000",
								description: "Aborts `ctx.signal` and answers `504` when the handler runs longer.",
							},
							{
								name: "use",
								type: "Middleware[]",
								default: "[]",
								description: "Middleware that runs for this route only, after the app-wide chain.",
							},
						],
					},
				],
			},
			{
				id: "example",
				title: "Example",
				blocks: [
					{
						t: "code",
						sample: `app
  .get("/stations", list, { name: "stations.list" })
  .get("/stations/:id", one, { timeoutMs: 1800 });`,
					},
				],
			},
		],
	},
	{
		tab: "api",
		slug: "context",
		group: "context",
		title: "Context",
		summary: "The single argument every handler and middleware receives.",
		sections: [
			{
				id: "properties",
				title: "Properties",
				blocks: [
					{
						t: "options",
						label: "context members",
						labels: { name: "Member" },
						rows: [
							{
								name: "req",
								type: "Request",
								required: true,
								description: "The underlying standard request.",
							},
							{
								name: "params",
								type: "Params<Path>",
								required: true,
								description: "Path params, typed from the route string.",
							},
							{
								name: "query",
								type: "URLSearchParams",
								required: true,
								description: "Parsed query string.",
							},
							{
								name: "id",
								type: "string",
								required: true,
								description: "Request id from the `requestId` option.",
							},
							{
								name: "ip",
								type: "string | undefined",
								description: "Client address; needs `trustProxy` behind a proxy.",
							},
							{
								name: "signal",
								type: "AbortSignal",
								required: true,
								description: "Aborts when the client disconnects or the route times out.",
							},
						],
					},
				],
			},
			{
				id: "methods",
				title: "Methods",
				blocks: [
					{
						t: "code",
						lang: "ts",
						sample: `ctx.header(name: string): string | null;
ctx.body<T>(schema: { parse(v: unknown): T }): Promise<T>;
ctx.json(data: unknown, init?: ResponseInit): Response;
ctx.text(data: string, init?: ResponseInit): Response;
ctx.redirect(to: string, status?: 301 | 302 | 303 | 307 | 308): Response;
ctx.stream(chunks: () => AsyncIterable<string | Uint8Array>): Response;`,
					},
				],
			},
		],
	},
	{
		tab: "api",
		slug: "http-error",
		group: "context",
		title: "HttpError",
		summary: "An error class that carries a status code and an optional detail object.",
		sections: [
			{
				id: "constructor",
				title: "Constructor",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `new HttpError(status: number, message: string, detail?: Record<string, unknown>)

throw new HttpError(409, "Station already exists", { id: "oslo-fjord" });`,
							js: `throw new HttpError(409, "Station already exists", { id: "oslo-fjord" });`,
						},
						preview: {
							method: "POST",
							url: "localhost:3000/stations",
							status: 409,
							statusText: "Conflict",
							ms: 2,
							headers: [["content-type", "application/json"]],
							body: `{
  "error": "Station already exists",
  "status": 409,
  "detail": { "id": "oslo-fjord" }
}`,
						},
					},
				],
			},
			{
				id: "fields",
				title: "Fields",
				blocks: [
					{
						t: "options",
						label: "HttpError fields",
						labels: { name: "Field" },
						rows: [
							{
								name: "status",
								type: "number",
								required: true,
								description: "HTTP status sent to the client.",
							},
							{
								name: "message",
								type: "string",
								required: true,
								description: "Shown as `error` in the JSON body.",
							},
							{
								name: "detail",
								type: "Record<string, unknown>",
								description: "Extra fields merged into the body under `detail`.",
							},
							{
								name: "headers",
								type: "HeadersInit",
								description: "Headers added to the error response, such as `retry-after`.",
							},
						],
					},
				],
			},
		],
	},
	{
		tab: "plugins",
		slug: "cors",
		group: "official",
		title: "cors",
		summary: "Answers preflight requests and adds the allow headers. 0.9 kB.",
		sections: [
			{
				id: "usage",
				title: "Usage",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `import { cors } from "tern-http/cors";

app.use(cors({ origin: ["https://tides.example"], credentials: true }));`,
							js: `import { cors } from "tern-http/cors";

app.use(cors({ origin: ["https://tides.example"], credentials: true }));`,
						},
						preview: {
							method: "OPTIONS",
							url: "localhost:3000/stations",
							status: 204,
							statusText: "No Content",
							ms: 1,
							headers: [
								["access-control-allow-origin", "https://tides.example"],
								["access-control-allow-credentials", "true"],
								["access-control-max-age", "600"],
								["vary", "origin"],
							],
							body: "",
						},
					},
				],
			},
			{
				id: "options",
				title: "Options",
				blocks: [
					{
						t: "options",
						label: "cors options",
						labels: { name: "Option" },
						rows: [
							{
								name: "origin",
								type: "string | string[] | ((o: string) => boolean)",
								default: '"*"',
								description: "Allowed origins. A function decides per request.",
							},
							{
								name: "methods",
								type: "string[]",
								default: "GET, HEAD, POST",
								description: "Sent as `access-control-allow-methods`.",
							},
							{
								name: "credentials",
								type: "boolean",
								default: "false",
								description: 'Allow cookies. Cannot be combined with `origin: "*"`.',
							},
							{
								name: "maxAge",
								type: "number",
								default: "600",
								description: "Seconds a browser may cache the preflight.",
							},
						],
					},
				],
			},
		],
	},
	{
		tab: "plugins",
		slug: "rate-limit",
		group: "official",
		title: "rateLimit",
		summary: "Fixed-window limits per client, with a pluggable store.",
		sections: [
			{
				id: "usage",
				title: "Usage",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `import { rateLimit } from "tern-http/rate-limit";

app.use(rateLimit({ max: 87, windowMs: 60_000, key: (ctx) => ctx.ip ?? "anon" }));`,
							js: `import { rateLimit } from "tern-http/rate-limit";

app.use(rateLimit({ max: 87, windowMs: 60_000, key: (ctx) => ctx.ip ?? "anon" }));`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/stations",
							status: 429,
							statusText: "Too Many Requests",
							ms: 1,
							headers: [
								["retry-after", "23"],
								["ratelimit-remaining", "0"],
								["content-type", "application/json"],
							],
							body: `{ "error": "Rate limit exceeded", "status": 429 }`,
						},
					},
				],
			},
			{
				id: "options",
				title: "Options",
				blocks: [
					{
						t: "options",
						label: "rateLimit options",
						labels: { name: "Option" },
						rows: [
							{
								name: "max",
								type: "number",
								required: true,
								description: "Requests allowed per window and key.",
							},
							{
								name: "windowMs",
								type: "number",
								default: "60_000",
								description: "Window length in milliseconds.",
							},
							{
								name: "key",
								type: "(ctx: Context) => string",
								default: "ctx.ip",
								description: "Groups requests; return an API token to limit per account.",
							},
							{
								name: "store",
								type: "RateStore",
								default: "in memory",
								description:
									"Where counts live. Use a shared store when running more than one instance.",
							},
						],
					},
				],
			},
		],
	},
	{
		tab: "plugins",
		slug: "define-plugin",
		group: "authoring",
		title: "definePlugin",
		summary: "Package middleware, routes and app settings as one reusable unit.",
		sections: [
			{
				id: "usage",
				title: "Usage",
				blocks: [
					{
						t: "code",
						sample: {
							ts: `import { definePlugin } from "tern-http";

export const healthz = definePlugin<{ path?: string }>((app, opts) => {
  app.get(opts.path ?? "/healthz", (ctx) => ctx.json({ up: true, id: ctx.id }));
});

// app.use(healthz({ path: "/up" }))`,
							js: `import { definePlugin } from "tern-http";

export const healthz = definePlugin((app, opts) => {
  app.get(opts.path ?? "/healthz", (ctx) => ctx.json({ up: true, id: ctx.id }));
});

// app.use(healthz({ path: "/up" }))`,
						},
						preview: {
							method: "GET",
							url: "localhost:3000/up",
							status: 200,
							statusText: "OK",
							ms: 1,
							headers: [["content-type", "application/json"]],
							body: `{ "up": true, "id": "9f2c41aa-07be-4d51" }`,
						},
					},
				],
			},
			{
				id: "rules",
				title: "Rules",
				blocks: [
					{
						t: "list",
						items: [
							"A plugin runs once, when passed to `app.use`.",
							"Routes it adds respect the `basePath` of the app it is mounted on.",
							"Throwing inside the setup function stops startup with the plugin's name in the message.",
						],
					},
				],
			},
		],
	},
	{
		tab: "plugins",
		slug: "hooks",
		group: "authoring",
		title: "Lifecycle hooks",
		summary: "Run code when the app starts, stops, or finishes a request.",
		sections: [
			{
				id: "hooks",
				title: "Hooks",
				blocks: [
					{
						t: "options",
						label: "lifecycle hooks",
						labels: { name: "Hook" },
						rows: [
							{
								name: "onStart",
								type: "(server) => void | Promise<void>",
								description: "After `listen` binds, before the first request.",
							},
							{
								name: "onResponse",
								type: "(ctx, res: Response) => void",
								description: "After the response is built, before it is sent. Read-only.",
							},
							{
								name: "onStop",
								type: "() => void | Promise<void>",
								description: "While `server.stop` drains. Close connections here.",
							},
						],
					},
					{
						t: "code",
						sample: {
							ts: `export const metrics = definePlugin((app) => {
  let served = 0;
  app.hook("onResponse", () => void served++);
  app.hook("onStop", () => console.log("served", served));
});`,
							js: `export const metrics = definePlugin((app) => {
  let served = 0;
  app.hook("onResponse", () => void served++);
  app.hook("onStop", () => console.log("served", served));
});`,
						},
					},
				],
			},
		],
	},
];
