/* Sample data. Every product, advisory, number and person here is invented. */
import { demoPath, withBase } from "@/site/config";

/** Root-relative path of a page inside the demo, for the router (it adds the base path). */
export const blogPath = (path = "") => `${demoPath("blog")}${path}`;

/** Href of a page inside the demo, for a plain `<a>`. */
export const blogHref = (path = "") => withBase(blogPath(path));

export type Severity = "critical" | "high" | "moderate";

export type Author = {
	slug: string;
	name: string;
	role: string;
	initials: string;
	bio: string;
	focus: string;
};

export type Block =
	| { t: "p"; text: string; note?: string }
	| { t: "h2"; id: string; text: string }
	| { t: "code"; lang: string; code: string }
	| { t: "ul"; items: string[] }
	| { t: "callout"; title: string; items: string[] };

export type Post = {
	slug: string;
	title: string;
	summary: string;
	date: string;
	author: string;
	series?: { slug: string; part: number };
	body: Block[];
};

export type BriefItem = {
	date: string;
	text: string;
	severity?: Severity;
};

export const authors: Author[] = [
	{
		slug: "ines-caldwell",
		name: "Ines Caldwell",
		role: "Security engineer, supply chain",
		initials: "IC",
		bio: "Spent six years on the receiving end of other people's dependencies at a payments company, then moved to the side that reviews them. Ines reads install scripts for fun and has opinions about lockfiles that she is working on keeping to herself.",
		focus: "Package registries, build provenance, vendoring",
	},
	{
		slug: "tomasz-wierzba",
		name: "Tomasz Wierzba",
		role: "Platform engineer",
		initials: "TW",
		bio: "Runs the on-call rota for a mid-sized hosting platform and writes up what broke afterwards. Tomasz prefers a boring fix with a graph attached to a clever one with a slide deck.",
		focus: "Reliability, key management, rate limiting",
	},
	{
		slug: "amara-osei-bonsu",
		name: "Amara Osei-Bonsu",
		role: "Application security lead and editor",
		initials: "AO",
		bio: "Came to security through a bug bounty and stayed for the incident reviews. Amara edits every piece here, decides what counts as news, and is the person to write to when we get something wrong.",
		focus: "Incident response, web vulnerabilities, writing",
	},
];

export const series = {
	"audit-the-tree": {
		title: "Auditing a dependency tree you did not write",
		blurb: "Three pieces on knowing what your build actually pulls in, and what to do about it.",
	},
} as const;

export const posts: Post[] = [
	{
		slug: "what-a-lockfile-promises",
		title: "What a lockfile actually promises",
		summary:
			"It pins versions and hashes, not behaviour. A tour of the three things a lockfile cannot tell you.",
		date: "2026-09-29",
		author: "ines-caldwell",
		series: { slug: "audit-the-tree", part: 1 },
		body: [
			{
				t: "p",
				text: "A lockfile is a receipt. It records which versions your package manager resolved and, in most formats, the hash of each tarball it downloaded. If the same receipt is presented tomorrow, you get the same bytes. That is a real guarantee and it is worth having.",
			},
			{
				t: "p",
				text: "It is also the only guarantee. Teams tend to hear “locked” and file the dependency problem under solved, which is how a tree of 1,412 packages ends up with nobody who has read a line of it.",
				note: "The count is from a mid-sized web app we audited with the owner's permission. The median across the eleven trees we looked at was 947.",
			},
			{ t: "h2", id: "pins-bytes", text: "It pins bytes, not intent" },
			{
				t: "p",
				text: "The hash in your lockfile proves that the tarball has not changed since you first resolved it. It says nothing about whether that tarball was what the maintainer meant to publish. If an attacker publishes a malicious `1.4.3` and you resolve it on the wrong afternoon, the lockfile will faithfully preserve the malicious `1.4.3` for as long as you keep it.",
			},
			{
				t: "code",
				lang: "json",
				code: `{
  "node_modules/tiny-retry": {
    "version": "2.0.1",
    "resolved": "https://registry.example/tiny-retry/-/tiny-retry-2.0.1.tgz",
    "integrity": "sha512-q3Zl0w8Hk2sVx1c4Tn0yO7g6w2YFvB2mQd9uRk1nAe5cJt0PqY8sLw==",
    "hasInstallScript": true
  }
}`,
			},
			{
				t: "p",
				text: "Look at the last line. `hasInstallScript` is the lockfile quietly telling you that this package runs code on your machine during install. Most people have never filtered on it. Part 2 does.",
			},
			{ t: "h2", id: "range-drift", text: "Ranges drift every time you refresh" },
			{
				t: "p",
				text: "The first lockfile is a snapshot. Every `update` after that is a new decision made by a resolver, and the diff is rarely read. A pull request that changes 212 lines of lockfile gets approved on the strength of the one line of `package.json` above it.",
				note: "Tools that group lockfile changes by direct dependency make this review tractable. Reading it raw is not a reasonable ask of a reviewer.",
			},
			{
				t: "ul",
				items: [
					"New transitive packages that did not exist before the update.",
					"Packages whose `resolved` host changed.",
					"Packages that gained `hasInstallScript`.",
				],
			},
			{ t: "h2", id: "what-is-missing", text: "What it cannot tell you" },
			{
				t: "p",
				text: "A lockfile does not record who published a version, whether the maintainer changed last week, or whether the code matches the repository it links to. Those are provenance questions, and they need a different tool. We come back to them in part 3, where vendoring becomes the more honest answer.",
			},
			{
				t: "callout",
				title: "What to do now",
				items: [
					"Commit your lockfile and make CI fail when it is out of date with the manifest.",
					"Read lockfile diffs for new packages and new install scripts, not for version bumps.",
					"Write down your number: how many packages, how many with install scripts. You will want it for part 2.",
				],
			},
		],
	},
	{
		slug: "install-scripts-quiet-attack-surface",
		title: "Install scripts are the quiet half of your attack surface",
		summary:
			"Counting, then constraining, the code that runs before your own code does. With a script that does the counting.",
		date: "2026-10-20",
		author: "ines-caldwell",
		series: { slug: "audit-the-tree", part: 2 },
		body: [
			{
				t: "p",
				text: "When you type `install`, your machine downloads archives and then, for some of them, runs a program the author supplied. It runs as you, on your laptop or your build runner, with your environment variables and your network access. It runs before a single test has had a chance to complain.",
			},
			{
				t: "p",
				text: "Most of those scripts are harmless: they compile a native module or fetch a prebuilt binary. The problem is that harmless and hostile look identical until somebody reads them, and nobody is reading them.",
			},
			{ t: "h2", id: "counting", text: "Counting what you trust" },
			{
				t: "p",
				text: "Start with a number. The lockfile already knows which packages declare a lifecycle script, so you do not need to install anything to ask.",
				note: "This works with npm's lockfile v2 and v3. Other package managers record the same fact under different keys; check yours before trusting an empty result.",
			},
			{
				t: "code",
				lang: "bash",
				code: `# every package in the tree that runs code at install time
jq -r '.packages | to_entries[]
  | select(.value.hasInstallScript == true)
  | .key | ltrimstr("node_modules/")' package-lock.json | sort`,
			},
			{
				t: "p",
				text: "On our own site this printed 7 names out of 603. Four were expected: an image library, a file watcher and two native crypto bindings. Three were not, and one of those was a logging helper that had no business compiling anything.",
			},
			{ t: "h2", id: "reading", text: "Reading what they actually do" },
			{
				t: "p",
				text: "A count is a start. The next step is to see the command each package runs, so you can decide whether it belongs. This script reads the manifests already on disk and prints the hook and the command side by side.",
			},
			{
				t: "code",
				lang: "ts",
				code: `import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const HOOKS = ["preinstall", "install", "postinstall"] as const;
const root = "node_modules";

for (const name of readdirSync(root)) {
  // scoped packages live one directory deeper
  const dirs = name.startsWith("@")
    ? readdirSync(join(root, name)).map((n) => join(name, n))
    : [name];

  for (const dir of dirs) {
    const file = join(root, dir, "package.json");
    if (!existsSync(file)) continue;

    const { scripts = {} } = JSON.parse(readFileSync(file, "utf8"));
    for (const hook of HOOKS) {
      if (scripts[hook]) console.log(\`\${dir}  \${hook}: \${scripts[hook]}\`);
    }
  }
}`,
			},
			{
				t: "p",
				text: "Anything that pipes a download into a shell, reaches for `curl`, or reads from `process.env` outside of a build step deserves a closer look. Most of what you find will be `node-gyp rebuild`, and you can move on.",
			},
			{ t: "h2", id: "constraining", text: "Switching them off without breaking the build" },
			{
				t: "p",
				text: "The sturdier answer is to deny by default and allow by name. Both npm and Bun support this, and the allowlist doubles as documentation of what you decided to trust.",
				note: "Bun refuses to run dependency scripts unless the package is listed under `trustedDependencies`. npm needs `ignore-scripts` set explicitly, then `npm rebuild <name>` for the ones you approve.",
			},
			{
				t: "code",
				lang: "ini",
				code: `# .npmrc
ignore-scripts=true

# then, in the one CI step that needs native modules:
#   npm rebuild sharp esbuild`,
			},
			{
				t: "callout",
				title: "What to do now",
				items: [
					"Run the jq line above against your main lockfile and keep the output in the repository.",
					"Turn scripts off in CI first. Developer machines can follow once the allowlist is short.",
					"Add a CI check that fails when a new package gains an install script.",
				],
			},
			{ t: "h2", id: "found", text: "What we found in our own tree" },
			{
				t: "p",
				text: "With scripts off, three builds failed. Two needed a single rebuild line. The third was the logging helper, whose script downloaded a binary from a personal storage bucket. We replaced the package with a forty-line function and have not missed it.",
			},
		],
	},
	{
		slug: "pin-vendor-patch",
		title: "Pinning, vendoring, and the day you have to patch a dependency",
		summary:
			"When the maintainer has gone quiet and the fix is eleven lines, your options are narrower than they look.",
		date: "2026-11-05",
		author: "ines-caldwell",
		series: { slug: "audit-the-tree", part: 3 },
		body: [
			{
				t: "p",
				text: "Sooner or later a vulnerability lands in a package whose maintainer has not answered an issue since spring. You have the fix. It is eleven lines. The question is where those eleven lines live.",
			},
			{ t: "h2", id: "options", text: "Three places the patch can go" },
			{
				t: "ul",
				items: [
					"A fork, published under your own name. Honest, but now you maintain a package.",
					"A patch file applied at install time. Small and reviewable, until the upstream file moves.",
					"A vendored copy committed to your repository. The most work up front and the least surprise afterwards.",
				],
			},
			{
				t: "p",
				text: "We lean towards vendoring for anything that is small, security-relevant and abandoned. The copy is yours, the diff against upstream is visible in review, and no registry decision can change what you build.",
				note: "Keep the upstream licence file next to the vendored source, and record the commit you copied from in a one-line README.",
			},
			{ t: "h2", id: "patch-file", text: "A patch you can still read in a year" },
			{
				t: "code",
				lang: "diff",
				code: `--- a/lib/decode.js
+++ b/lib/decode.js
@@ -41,7 +41,10 @@ function readPalette(buf, offset) {
   const count = buf[offset];
-  const out = new Array(count);
+  if (offset + 1 + count * 3 > buf.length) {
+    throw new RangeError("palette table runs past end of buffer");
+  }
+  const out = new Array(count);
   for (let i = 0; i < count; i++) {`,
			},
			{
				t: "p",
				text: "Whichever route you take, leave a note in the code saying why it exists and what would let you delete it. A patch without an exit condition is how a temporary fix becomes the load-bearing wall.",
			},
			{ t: "h2", id: "closing", text: "Closing the series" },
			{
				t: "p",
				text: "Know what you have (part 1), know what runs (part 2), and know how you will change it when you have to (this part). None of it is clever. All of it is cheaper before the advisory arrives.",
			},
			{
				t: "callout",
				title: "What to do now",
				items: [
					"Pick one abandoned dependency in your tree and decide, in writing, whether you would fork, patch or vendor it.",
					"Add an owner and an expiry date to every patch you carry.",
				],
			},
		],
	},
	{
		slug: "incident-channel-is-a-log",
		title: "The incident channel is a log, too",
		summary:
			"Chat is where the real timeline gets written. Treat it like evidence from the first message.",
		date: "2026-10-13",
		author: "amara-osei-bonsu",
		body: [
			{
				t: "p",
				text: "Every incident review we have run reconstructs the timeline from the same three sources: monitoring, deploy history and the chat channel where people argued about it. Only the first two were designed to be kept.",
			},
			{ t: "h2", id: "what-chat-holds", text: "What chat records that nothing else does" },
			{
				t: "p",
				text: "Chat holds the hypotheses people ruled out, the time somebody first said “that looks wrong”, and the moment a decision was made and by whom. Those are the details a review needs and the ones a dashboard cannot supply.",
				note: "In our last review the first mention of the failing dependency was in chat, 41 minutes before the first alert fired.",
			},
			{ t: "h2", id: "habits", text: "Four habits that cost nothing" },
			{
				t: "ul",
				items: [
					"Open a dedicated channel per incident, named with the date.",
					"Say what you are about to do before you do it, with the time.",
					"Paste command output rather than describing it.",
					"Export the channel when the incident closes, before retention rules delete it.",
				],
			},
			{
				t: "callout",
				title: "What to do now",
				items: [
					"Check how long your chat tool keeps messages, and whether an export exists.",
					"Add “export the channel” to your incident close-out checklist.",
				],
			},
		],
	},
	{
		slug: "rotating-a-signing-key",
		title: "Rotating a signing key without a maintenance window",
		summary:
			"Publish the new key before you need it, sign with both for a while, and retire the old one on a date you announced.",
		date: "2026-11-02",
		author: "tomasz-wierzba",
		body: [
			{
				t: "p",
				text: "Key rotation goes badly when it is a single event. It goes well when it is a schedule that happens to include a day on which the old key stops being accepted.",
			},
			{ t: "h2", id: "overlap", text: "Overlap is the whole trick" },
			{
				t: "p",
				text: "Verifiers need to trust the new key before anything is signed with it. So the order is: publish the new public key, wait for caches to expire, start signing with the new key, keep accepting the old one, then stop.",
				note: "Our key set document is cached for up to 24 hours by clients we do not control. We waited 36 before the first signature.",
			},
			{
				t: "code",
				lang: "ts",
				code: `const keys = [
  { kid: "2026-11", use: "sign", accept: true },
  { kid: "2026-05", use: "verify-only", accept: true, retireOn: "2026-12-07" },
];

export function signingKey() {
  return keys.find((k) => k.use === "sign")!;
}

export function acceptedKeys(now = new Date()) {
  return keys.filter((k) => !k.retireOn || new Date(k.retireOn) > now);
}`,
			},
			{ t: "h2", id: "retire", text: "Retiring the old key" },
			{
				t: "p",
				text: "Announce the retirement date when you publish the new key, then keep it. The only people hurt by a firm date are the ones who ignored two months of notice, and you can find them in the logs of rejected signatures.",
			},
			{
				t: "callout",
				title: "What to do now",
				items: [
					"Give every key an identifier and a retirement date the day it is created.",
					"Rehearse a rotation in staging this quarter, including the retirement.",
				],
			},
		],
	},
	{
		slug: "rate-limiter-that-lied",
		title: "Why our rate limiter lied for eleven days",
		summary:
			"A clock skew of 640 milliseconds turned a sliding window into a suggestion. How we found it and what we changed.",
		date: "2026-09-15",
		author: "tomasz-wierzba",
		body: [
			{
				t: "p",
				text: "The complaints were contradictory. Some customers were throttled well under their quota; a few were clearly sailing past it. Nothing in the limiter's code had changed in months.",
			},
			{ t: "h2", id: "symptom", text: "The shape of the symptom" },
			{
				t: "p",
				text: "Plotting rejected requests by node showed that two of the nine nodes accounted for nearly all the early rejections. Both had drifted ahead of the others by 640 milliseconds after an NTP source was quietly retired.",
				note: "The drift was visible in our metrics the whole time, on a dashboard nobody had open.",
			},
			{ t: "h2", id: "fix", text: "What we changed" },
			{
				t: "ul",
				items: [
					"Window boundaries now come from the shared store's clock, not each node's.",
					"A clock-offset alert fires at 150 milliseconds, not 5 seconds.",
					"The limiter's tests inject a skewed clock on purpose.",
				],
			},
			{
				t: "callout",
				title: "What to do now",
				items: [
					"Find out which clock your rate limiter reads, and whether two nodes can disagree.",
					"Alert on offset between hosts, not only on absolute drift.",
				],
			},
		],
	},
];

export const brief: BriefItem[] = [
	{
		date: "2026-11-09",
		severity: "critical",
		text: "Kestrel 2.14.1 closes a request-smuggling path when proxy and origin disagree on chunk extensions. Upgrade the proxy first.",
	},
	{
		date: "2026-11-08",
		text: "Hexagon CI stops accepting long-lived deploy tokens on 1 December. Short-lived ones already work.",
	},
	{
		date: "2026-11-06",
		severity: "high",
		text: "libgrain 4.2.0 to 4.2.6 can write past a buffer decoding malformed palette tables. 4.2.7 fixes it.",
	},
	{
		date: "2026-11-05",
		severity: "moderate",
		text: "A typosquat of tiny-retry was pulled after 38 hours and 1,906 downloads. Check lockfiles for tiny-retrry.",
	},
	{
		date: "2026-11-03",
		text: "This week's Postgres minor releases carry no security fixes. Extension authors should rebuild anyway.",
	},
	{
		date: "2026-10-31",
		severity: "high",
		text: "Fennel Auth sessions issued before the 29th can be replayed after logout. Rotate the session secret.",
	},
	{
		date: "2026-10-29",
		text: "The Alder Linux mirror list moved. The old URL redirects until January.",
	},
	{
		date: "2026-10-28",
		severity: "moderate",
		text: "Quill's report generator evaluates templates in titles containing a double brace. Sanitise titles until 0.9.3.",
	},
];

/* ---------- helpers ---------- */

const byDateDesc = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

export const sortedPosts = [...posts].sort(byDateDesc);

export const getPost = (slug: string) => posts.find((entry) => entry.slug === slug);

export function getAuthor(slug: string) {
	return authors.find((author) => author.slug === slug) ?? authors[0];
}

export function seriesParts(slug: string) {
	return posts
		.filter((entry) => entry.series?.slug === slug)
		.sort((a, b) => (a.series?.part ?? 0) - (b.series?.part ?? 0));
}

/** Previous and next in the series if there is one, otherwise by date. */
export function neighbours(post: Post) {
	const list = post.series ? seriesParts(post.series.slug) : [...sortedPosts].reverse();
	const i = list.findIndex((entry) => entry.slug === post.slug);

	return { previous: list[i - 1], next: list[i + 1] };
}

export function readingMinutes(post: Post) {
	const words = post.body
		.map((block) => {
			if (block.t === "p") return `${block.text} ${block.note ?? ""}`;
			if (block.t === "h2") return block.text;
			if (block.t === "ul") return block.items.join(" ");
			if (block.t === "callout") return `${block.title} ${block.items.join(" ")}`;

			return "";
		})
		.join(" ")
		.split(/\s+/).length;
	const codeLines = post.body.reduce(
		(total, block) => (block.t === "code" ? total + block.code.split("\n").length : total),
		0,
	);

	// 220 words a minute, and about 4 seconds a line of code
	return Math.max(2, Math.round(words / 220 + (codeLines * 4) / 60));
}

const fmt = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});
const fmtShort = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	timeZone: "UTC",
});

export const formatDate = (iso: string) => fmt.format(new Date(iso));
export const formatShort = (iso: string) => fmtShort.format(new Date(iso));
