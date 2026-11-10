export type Tab = "guide" | "api" | "plugins";

export const tabs: { id: Tab; label: string; first: string }[] = [
	{ id: "guide", label: "Guide", first: "/guide/introduction" },
	{ id: "api", label: "API", first: "/api/tern" },
	{ id: "plugins", label: "Plugins", first: "/plugins/cors" },
];

/** One sample, or a TypeScript and a JavaScript version of it. */
export type Sample = string | { ts: string; js: string };

export type Preview = {
	method: string;
	url: string;
	status: number;
	statusText: string;
	ms: number;
	headers: [string, string][];
	body: string;
};

export type Row = {
	name: string;
	type: string;
	required?: boolean;
	default?: string;
	description?: string;
};

export type Block =
	| { t: "p"; text: string }
	| { t: "list"; items: string[] }
	| { t: "code"; sample: Sample; lang?: string; preview?: Preview }
	| { t: "options"; label: string; labels?: { name?: string }; rows: Row[] };

export type Section = { id: string; title: string; blocks: Block[] };

export type Page = {
	tab: Tab;
	slug: string;
	group: string;
	title: string;
	summary: string;
	sections: Section[];
};

export type Group = {
	id: string;
	tab: Tab;
	label: string;
	icon: "rocket" | "layers" | "server" | "box" | "route" | "braces" | "puzzle" | "hammer";
	/** Tailwind text colour for the group's icon. */
	tone: string;
};
