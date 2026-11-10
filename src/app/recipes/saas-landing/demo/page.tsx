import { ArrowDown, X } from "lucide-react";
import type { Metadata } from "next";
import { Changelog } from "@/components/blocks/changelog";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button-variants";
import { Quote } from "@/components/ui/quote";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { demoPath, site } from "@/site/config";
import { faqs, notFor, releases, wrap } from "./data";
import { Pricing } from "./pricing";
import { StatusDemo } from "./status-demo";
import { Story } from "./story";

const description =
	"A reference build of the SaaS landing recipe: an uptime monitor whose hero is a working status board with an outage simulator, a three-row story, pricing with a monitor slider and an exact bill, a not-for-you list, a quote, a changelog and an FAQ.";
const url = `${site.url}${demoPath("saas-landing")}`;

export const metadata: Metadata = {
	title: "SaaS landing demo",
	description,
	alternates: { canonical: url },
	openGraph: { url, title: `SaaS landing demo · ${site.name}`, description },
};

const heading = "font-display text-3xl leading-tight tracking-tight sm:text-4xl";
const split = "grid gap-8 py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14";

export default function SaasLandingDemo() {
	return (
		<>
			<section className={cn(wrap, "pt-12 pb-16 sm:pt-16 lg:pt-20")}>
				<Reveal y={36}>
					<h1 className="max-w-4xl text-balance font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
						Know the minute a client’s website goes down, and tell the client before they ask.
					</h1>
				</Reveal>

				<Reveal delay={0.12} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<a href="#pricing" className={buttonVariants({ size: "lg" })}>
						Start 14 days free
					</a>

					<a
						href="#story"
						className="inline-flex min-h-6 items-center gap-1.5 rounded-md font-medium text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
					>
						See a 3 a.m. outage play out
						<ArrowDown className="size-4" aria-hidden="true" />
					</a>
				</Reveal>

				<Reveal delay={0.2}>
					<p className="mt-5 max-w-xl text-muted-foreground">
						Watchpost checks every client site each minute, texts you when one stops answering and
						keeps a public status page current while you fix it. Try it below.
					</p>
				</Reveal>

				<Reveal delay={0.28} y={48} className="mt-10">
					<StatusDemo />
				</Reveal>
			</section>

			<section id="story" aria-labelledby="story-heading" className="border-t bg-card">
				<div className={cn(wrap, "py-20")}>
					<Reveal>
						<h2 id="story-heading" className={cn(heading, "max-w-2xl")}>
							One night, from the first failed check to the client’s inbox.
						</h2>
					</Reveal>

					<div className="mt-14">
						<Story />
					</div>
				</div>
			</section>

			<section id="pricing" aria-labelledby="pricing-heading" className={cn(wrap, "py-20")}>
				<Reveal>
					<h2 id="pricing-heading" className={cn(heading, "max-w-2xl")}>
						You pay for the monitors you run, to the cent.
					</h2>
				</Reveal>

				<p className="mt-3 max-w-xl text-muted-foreground">
					No plans to compare. Slide to the number of monitors you need and read the bill.
				</p>

				<div className="mt-10">
					<Reveal y={32}>
						<Pricing />
					</Reveal>
				</div>
			</section>

			<section aria-labelledby="not-for-heading" className="border-t">
				<div className={cn(wrap, split, "md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]")}>
					<Reveal>
						<h2 id="not-for-heading" className={heading}>
							Not for you if…
						</h2>
					</Reveal>

					<ul className="divide-y">
						{notFor.map((text, index) => (
							<li key={text} className="flex gap-3 py-3.5 first:pt-0">
								<Reveal delay={index * 0.08} className="flex gap-3">
									<X className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />

									<span>{text}</span>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section aria-label="A customer" className="border-t bg-card">
				<div className={cn(wrap, "py-20")}>
					<div className="max-w-4xl">
						<Reveal y={32}>
							<Quote
								variant="large"
								author="Marta Eklund"
								subtitle="Founder, Eklund & Voss Digital · 9 client sites"
							>
								A client thanked us for telling them their site was down. It had been down for
								eleven minutes and they had not noticed yet.
							</Quote>
						</Reveal>
					</div>
				</div>
			</section>

			<section id="changelog" aria-labelledby="changelog-heading" className={cn(wrap, split)}>
				<div>
					<Reveal>
						<h2 id="changelog-heading" className={heading}>
							Recently shipped
						</h2>
					</Reveal>

					<p className="mt-3 text-muted-foreground">
						The last three releases. We ship every other Tuesday.
					</p>
				</div>

				<Reveal delay={0.1}>
					<Changelog releases={releases} />
				</Reveal>
			</section>

			<section id="faq" aria-labelledby="faq-heading" className="border-t">
				<div className={cn(wrap, split)}>
					<Reveal>
						<h2 id="faq-heading" className={heading}>
							Questions agencies ask
						</h2>
					</Reveal>

					<Reveal delay={0.1}>
						<Accordion type="single" collapsible defaultValue="question-0">
							{faqs.map((faq, index) => (
								<AccordionItem key={faq.question} value={`question-${index}`}>
									<AccordionTrigger>{faq.question}</AccordionTrigger>

									<AccordionContent>{faq.answer}</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</Reveal>
				</div>
			</section>
		</>
	);
}
