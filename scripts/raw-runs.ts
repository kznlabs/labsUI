/*
 * Builds the unedited output of each prompt round (the apps the agent wrote, from the folders in
 * `PROMPT_ROUND`) as a static export under `public/recipes/raw/<id>/`, and writes each run's cost
 * and time to `src/site/raw-runs.json`. A demo's "Single prompt" switch shows that build in an
 * iframe, so the polished reference build can be compared with what the prompt gave.
 *
 *   bun scripts/raw-runs.ts [id ...]
 *
 * The run's own files are put back after the build. Two things differ from the agent's setup, both
 * needed for a static export: Tailwind goes through PostCSS (the agent's Turbopack loader needs a
 * `node` binary on PATH), and Cache Components stay off (they can't be exported), so a `"use cache"`
 * directive is dropped for the build. A plain `<img src="/photos/…">` skips `basePath`, so the copy
 * gets that prefix added to its `/photos/` paths, or the photos would load from the domain root.
 */
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.PROMPT_ROUND ?? "C:/Microsoft/kzn/prompt-round";
const repo = join(import.meta.dir, "..");

/** Recipe id, the run's folder and the file holding its `claude -p` result. */
const runs = [
	{ id: "saas-landing", dir: "r23-saas", result: "r23-saas-result.json" },
	{ id: "blog", dir: "r23-blog", result: "r23-blog-result.json" },
	{ id: "docs-site", dir: "r23-docs", result: "r23-docs-result.json" },
	{ id: "portfolio", dir: "r23-portfolio", result: "r23-portfolio-result.json" },
	{ id: "electronics", dir: "r23-electronics", result: "r23-electronics-result.json" },
	{ id: "game-shop", dir: "r23-game", result: "r23-game-result.json" },
	{ id: "shop", dir: "r23-shop", result: "r23-shop-result.json" },
	{ id: "admin-panel", dir: "r22-admin", result: "r22-admin-result.json" },
	{ id: "analytics", dir: "r22-analytics", result: "r22-analytics-result.json" },
];

const only = process.argv.slice(2);
const stats: Record<string, { model: string; costUsd: number; seconds: number }> = {};
const statsFile = join(repo, "src/site/raw-runs.json");

if (existsSync(statsFile)) Object.assign(stats, JSON.parse(readFileSync(statsFile, "utf8")));

function exportConfig(id: string) {
	return `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: "export",
	basePath: "/labsUI/recipes/raw/${id}",
	trailingSlash: true,
	images: { unoptimized: true },
};

export default nextConfig;
`;
}

/** Adds the run's base path to quoted root paths under `/photos/` in the exported text files. */
function prefixPhotos(dir: string, id: string) {
	const prefix = `/labsUI/recipes/raw/${id}`;

	for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
		if (!entry.isFile() || !/\.(html|txt|js|css)$/.test(entry.name)) continue;

		const file = join(entry.parentPath, entry.name);
		const source = readFileSync(file, "utf8");
		const result = source.replace(/(["'(])\/photos\//g, `$1${prefix}/photos/`);

		if (result !== source) writeFileSync(file, result);
	}
}

async function build(run: (typeof runs)[number]) {
	const dir = join(root, run.dir);
	const files = ["next.config.ts", "package.json", "bun.lock"].map((name) => join(dir, name));
	const backups = files.map((file) => (existsSync(file) ? readFileSync(file) : null));
	const postcss = join(dir, "postcss.config.mjs");
	const hadPostcss = existsSync(postcss);
	const cached = [...new Bun.Glob("src/**/*.{ts,tsx}").scanSync({ cwd: dir })]
		.map((name) => join(dir, name))
		.filter((file) => readFileSync(file, "utf8").includes('"use cache"'))
		.map((file) => ({ file, source: readFileSync(file, "utf8") }));

	try {
		writeFileSync(files[0], exportConfig(run.id));

		for (const { file, source } of cached) {
			writeFileSync(file, source.replace(/^\s*["']use cache["'];?\s*$/gm, ""));
		}

		if (!hadPostcss) {
			writeFileSync(postcss, 'export default { plugins: { "@tailwindcss/postcss": {} } };\n');
		}

		if (!existsSync(join(dir, "node_modules/@tailwindcss/postcss"))) {
			await Bun.spawn(["bun", "add", "-d", "@tailwindcss/postcss@4"], { cwd: dir }).exited;
		}

		rmSync(join(dir, "out"), { recursive: true, force: true });

		const code = await Bun.spawn(["bun", "run", "build"], {
			cwd: dir,
			stdout: "inherit",
			stderr: "inherit",
		}).exited;

		if (code !== 0) throw new Error(`${run.id}: the build failed`);

		const target = join(repo, "public/recipes/raw", run.id);

		rmSync(target, { recursive: true, force: true });
		cpSync(join(dir, "out"), target, { recursive: true });
		prefixPhotos(target, run.id);
	} finally {
		files.forEach((file, index) => {
			const backup = backups[index];

			if (backup) writeFileSync(file, backup);
		});

		for (const { file, source } of cached) writeFileSync(file, source);

		if (!hadPostcss) rmSync(postcss, { force: true });

		rmSync(join(dir, "out"), { recursive: true, force: true });
	}

	const result = JSON.parse(readFileSync(join(root, run.result), "utf8"));

	stats[run.id] = {
		model: Object.keys(result.modelUsage)[0],
		costUsd: Math.round(result.total_cost_usd * 100) / 100,
		seconds: Math.round(result.duration_ms / 1000),
	};
}

for (const run of runs) {
	if (only.length > 0 && !only.includes(run.id)) continue;

	try {
		console.log(`\n== ${run.id}`);
		await build(run);
	} catch (error) {
		console.error(error instanceof Error ? error.message : error);
	}
}

writeFileSync(statsFile, `${JSON.stringify(stats, null, "\t")}\n`);
