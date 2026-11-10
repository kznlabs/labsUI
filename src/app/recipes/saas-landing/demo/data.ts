import type { ChangelogRelease } from "@/components/blocks/changelog";

/** Page width and gutters, shared by every section. */
export const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export const product = { name: "Watchpost" };

export const navLinks = [
	{ label: "Story", href: "#story" },
	{ label: "Pricing", href: "#pricing" },
	{ label: "Changelog", href: "#changelog" },
	{ label: "FAQ", href: "#faq" },
];

export const faqs = [
	{
		question: "How often do you check a site?",
		answer:
			"Every 60 seconds, from three places at once. An alert goes out only when at least two of the three agree, so a hiccup on one network does not wake you.",
	},
	{
		question: "Can my clients see the status page without an account?",
		answer:
			"Yes. Each client gets a public page, on your domain if you point a CNAME at us. Clients can subscribe by email, and you decide which monitors appear on it.",
	},
	{
		question: "What counts as one monitor?",
		answer:
			"One URL, one port or one cron heartbeat. A typical client with a website, a shop checkout and a booking form uses three.",
	},
	{
		question: "Is VAT included in the prices?",
		answer:
			"Prices are shown without VAT. EU businesses with a valid VAT number pay no VAT; everyone else pays the rate of their country at checkout.",
	},
	{
		question: "What happens if I go over my monitor count?",
		answer:
			"Nothing breaks. Monitors you add mid-month are billed pro rata, and the bill you see in the slider is the bill you get.",
	},
	{
		question: "Can I cancel in the middle of a yearly plan?",
		answer:
			"You can, and we refund the months you have not used. Your status pages stay readable for 30 days after.",
	},
];

export const notFor = [
	"You run a platform team and need traces, logs and metrics from inside your servers. We only look from the outside.",
	"You need on-call rotations with escalation chains for forty engineers. Watchpost alerts a handful of people, well.",
	"You have a single site and check it yourself every morning. A free tool will do.",
	"You need monitors that log in and click through a multi-step flow. We check one URL at a time.",
];

export const releases: ChangelogRelease[] = [
	{
		version: "v1.14",
		title: "Quiet hours",
		date: "Nov 4, 2026",
		dateTime: "2026-11-04",
		changes: [
			{ type: "new", text: "Mark a site as non-urgent and its alerts wait until 07:00." },
			{ type: "improved", text: "SMS alerts now include the last good response time." },
		],
	},
	{
		version: "v1.13",
		title: "Subscribers on status pages",
		date: "Oct 21, 2026",
		dateTime: "2026-10-21",
		changes: [
			{ type: "new", text: "Clients can subscribe to a status page by email." },
			{ type: "fixed", text: "Incident times showed UTC on pages set to another time zone." },
		],
	},
	{
		version: "v1.12",
		title: "Cron heartbeats",
		date: "Oct 6, 2026",
		dateTime: "2026-10-06",
		changes: [
			{ type: "new", text: "A monitor can wait for your nightly backup to check in." },
			{ type: "improved", text: "Charts load 40% faster on long histories." },
		],
	},
];

export const footerColumns = [
	{ title: "Product", links: ["Status pages", "Alerts", "Pricing", "Changelog"] },
	{ title: "Company", links: ["About", "Contact", "Careers"] },
	{ title: "Legal", links: ["Terms", "Privacy", "Data processing"] },
];

export const included = [
	"Checks every 60 seconds from Frankfurt, Dublin and Warsaw",
	"SMS, email and Slack alerts, with a quiet-hours schedule",
	"One public status page per client, on your own domain",
	"Response-time history for 13 months",
	"Unlimited team members",
];
