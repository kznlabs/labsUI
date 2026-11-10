import { demoPath, withBase } from "@/site/config";

/** Root-relative path of a page inside the demo, for the router (it adds the base path). */
export const portfolioPath = (path = "") => `${demoPath("portfolio")}${path}`;

/** Href of a page inside the demo, for a plain `<a>`. */
export const portfolioHref = (path = "") => withBase(portfolioPath(path));

const photo = (name: string) => withBase(`/recipes/media/portfolio-${name}.webp`);

export const profile = {
	name: "Ines Marek",
	first: "Ines",
	last: "Marek",
	tagline:
		"I design and build products for small teams, from the first sketch to the code that ships.",
	email: "hello@inesmarek.example",
	location: "Gdańsk, working across Europe",
	about: [
		"I came to design through code: eight years ago I was the front-end developer who kept redrawing the buttons. Now I do both on purpose, and I work with one or two teams at a time so nothing gets handed over half-finished.",
		"My projects tend to be products where a confusing flow costs real money: payments, booking, onboarding, field tools. I prototype in the browser, test with ten real users instead of a hundred, and leave a design system and a codebase the team can keep growing.",
	],
};

export type Experience = {
	period: string;
	role: string;
	org: string;
	note: string;
	tags: string[];
};

export const experience: Experience[] = [
	{
		period: "2023 – now",
		role: "Freelance product designer and engineer",
		org: "Independent",
		note: "Embedded with two to three teams a year on product design, design systems and front-end builds.",
		tags: ["Product design", "React", "Design systems"],
	},
	{
		period: "2020 – 2023",
		role: "Lead designer",
		org: "Brightline Pay",
		note: "Led a team of four through a rebuilt checkout and a merchant dashboard used in nine countries.",
		tags: ["Fintech", "Checkout", "Research"],
	},
	{
		period: "2017 – 2020",
		role: "Front-end engineer, then product designer",
		org: "Studio Ostrów",
		note: "Shipped client sites and apps, moved into design when the handoffs became the bottleneck.",
		tags: ["TypeScript", "Prototyping", "Accessibility"],
	},
	{
		period: "2015 – 2017",
		role: "Junior developer",
		org: "Kraków Digital",
		note: "Built booking and e-commerce front ends for hotels and small retailers.",
		tags: ["JavaScript", "E-commerce"],
	},
];

export type Project = {
	slug: string;
	client: string;
	title: string;
	year: number;
	outcome: { value: string; label: string };
	summary: string;
	photo: string;
	photoAlt: string;
	role: string;
	duration: string;
	fee: string;
	tags: string[];
	body: { heading: string; text: string }[];
};

export const projects: Project[] = [
	{
		slug: "fjordline-checkout",
		client: "Fjordline Bank",
		title: "A checkout that stops asking twice",
		year: 2025,
		outcome: { value: "+23.6%", label: "completed card payments" },
		summary:
			"Rebuilt the mobile payment flow of a regional bank's merchant app around one screen instead of five.",
		photo: photo("glass"),
		photoAlt: "Dark glass towers seen from below under a stormy sky",
		role: "Product design, front-end",
		duration: "11 weeks",
		fee: "€38,400",
		tags: ["Fintech", "Mobile", "React Native"],
		body: [
			{
				heading: "The problem",
				text: "Merchants abandoned a third of card payments at the amount-confirm step. Session recordings showed people retyping the same amount on screens three and four.",
			},
			{
				heading: "What I did",
				text: "I merged amount, method and confirmation into a single screen with a persistent summary, then built it in React Native with the bank's team so it shipped behind a flag in week eight.",
			},
			{
				heading: "Result",
				text: "Over a six-week A/B test with 4,812 merchants, completed payments rose by 23.6% and support contacts about 'lost payments' fell to nearly zero.",
			},
		],
	},
	{
		slug: "stairwell-booking",
		client: "Stairwell Coworking",
		title: "Booking a desk in two taps",
		year: 2025,
		outcome: { value: "1,847", label: "bookings in the first month" },
		summary:
			"A member app for a three-building coworking operator: floor plans, desk booking and door access.",
		photo: photo("staircase"),
		photoAlt: "White staircase framed in a narrow window on a pale wall",
		role: "Design, engineering",
		duration: "9 weeks",
		fee: "€27,900",
		tags: ["Web app", "Next.js", "Booking"],
		body: [
			{
				heading: "The problem",
				text: "Members booked through a spreadsheet and a chat group. Front-desk staff spent two hours a day resolving double bookings.",
			},
			{
				heading: "What I did",
				text: "I designed the booking flow around the floor plan, not a calendar, and built the app in Next.js with a small Postgres backend and QR door access.",
			},
			{
				heading: "Result",
				text: "1,847 bookings in the first month, zero double bookings, and the front desk got its two hours back.",
			},
		],
	},
	{
		slug: "monolith-design-system",
		client: "Monolith Analytics",
		title: "One system for four products",
		year: 2024,
		outcome: { value: "−2.7 s", label: "median time to interactive" },
		summary:
			"Consolidated four dashboards onto one accessible component library and cut the front-end bundle by half.",
		photo: photo("mumok"),
		photoAlt: "A dim concrete stairwell with a slatted wall at the top",
		role: "Design system lead",
		duration: "5 months",
		fee: "€61,000",
		tags: ["Design system", "TypeScript", "Accessibility"],
		body: [
			{
				heading: "The problem",
				text: "Four products, four button styles, and 14 slightly different date pickers. Every new feature started with a debate about which to copy.",
			},
			{
				heading: "What I did",
				text: "I audited 212 screens, defined tokens and 31 components, and migrated the highest-traffic pages first so the team saw gains early.",
			},
			{
				heading: "Result",
				text: "Median time to interactive dropped by 2.7 seconds, and all four products now pass WCAG AA on their core flows.",
			},
		],
	},
	{
		slug: "ruler-field-tools",
		client: "Ruler & Co. Surveying",
		title: "Field notes that sync themselves",
		year: 2023,
		outcome: { value: "€184k", label: "saved in rework, first year" },
		summary:
			"An offline-first tablet app for land surveyors, replacing paper forms and evening data entry.",
		photo: photo("ruler"),
		photoAlt: "A white mug, spiral notebook, pencil and ruler beside a laptop on a white desk",
		role: "Research, design, engineering",
		duration: "14 weeks",
		fee: "€52,300",
		tags: ["Offline-first", "PWA", "Field research"],
		body: [
			{
				heading: "The problem",
				text: "Surveyors wrote on paper and retyped everything at night. Transcription errors triggered site revisits that cost the firm real money.",
			},
			{
				heading: "What I did",
				text: "After shadowing five crews I built an offline-first PWA with large touch targets, glove-friendly controls and background sync.",
			},
			{
				heading: "Result",
				text: "Rework dropped enough to save an estimated €184,000 in the first year, and evening data entry disappeared.",
			},
		],
	},
];

export function getProject(slug: string) {
	return projects.find((project) => project.slug === slug);
}

export const budgets = [
	{ value: "under-5k", label: "Under €5,000", description: "A focused audit or prototype" },
	{ value: "5-20k", label: "€5,000 – €20,000", description: "One flow, designed and built" },
	{ value: "20-50k", label: "€20,000 – €50,000", description: "A product or a design system" },
	{ value: "50k-plus", label: "Over €50,000", description: "A longer embedded engagement" },
];

export const topics = [
	"A new product",
	"Redesign of an existing one",
	"Design system",
	"Front-end build",
	"Something else",
];

/** Photos are CC0 on Wikimedia Commons, first published on Unsplash. */
export const photoCredits = [
	{ photographer: "Mike Wilson", title: "Dark glass facade" },
	{ photographer: "Todd Quackenbush", title: "White staircase" },
	{ photographer: "Atanas Teodosiev", title: "Mumok, Wien, Austria" },
	{ photographer: "Oli Dale", title: "Ruler and laptop on a desk" },
];
