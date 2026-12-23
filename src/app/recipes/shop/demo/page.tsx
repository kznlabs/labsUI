import type { Metadata } from "next";
import { Suspense } from "react";
import { Reveal } from "@/components/ui/reveal";
import { demoPath, site, withBase } from "@/site/config";
import { products } from "./catalog";
import { CollectionFromUrl } from "./collection";
import { Footer } from "./footer";
import { Header } from "./header";
import { HeroPhoto } from "./hero-photo";

const description =
	"A reference build of the fashion recipe: a lookbook with a transparent header, filters, product pages, a bag and a checkout.";
const url = `${site.url}${demoPath("shop")}`;

export const metadata: Metadata = {
	title: "Fashion store demo",
	description,
	alternates: { canonical: url },
	openGraph: { url, title: `Fashion store demo · ${site.name}`, description },
};

export default function Home() {
	return (
		<main>
			<Header overHero />

			<section className="relative h-[calc(100svh-3rem)] min-h-[560px] overflow-hidden bg-muted">
				<HeroPhoto
					src={withBase("/recipes/media/shop-1cxi0cspe5.webp")}
					alt="A woman in a long green printed dress lifts the skirt between two sand-coloured walls."
				/>

				{/* Scrims keep the white header and headline readable on any part of the photo. */}
				<div
					aria-hidden="true"
					className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/55 to-transparent"
				/>

				<div
					aria-hidden="true"
					className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 via-black/35 to-transparent"
				/>

				<div className="absolute inset-x-0 bottom-0 px-4 pb-8 text-white sm:px-6 sm:pb-12">
					<Reveal y={56}>
						<h1 className="shop-display max-w-[11ch] text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
							Winter, in green
						</h1>
					</Reveal>

					<Reveal delay={0.15} y={20}>
						<a
							href="#collection"
							className="shop-caps mt-6 inline-block py-2 underline underline-offset-8 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70"
						>
							Twelve pieces, below
						</a>
					</Reveal>
				</div>
			</section>

			<section className="grid gap-10 px-4 py-28 sm:px-6 md:grid-cols-12 md:py-40">
				<Reveal y={36} className="md:col-span-6 md:col-start-5">
					<p className="shop-display text-3xl leading-snug md:text-4xl">
						Suede that softens, knits that hold their shape, linen that is meant to crease. We chose
						the cold months for what they ask of clothes: to be worn every day, and to look better
						for it.
					</p>
				</Reveal>
			</section>

			<section id="collection" className="scroll-mt-26">
				<Suspense fallback={<div className="h-[100svh]" />}>
					<CollectionFromUrl products={products} />
				</Suspense>
			</section>

			<Footer />
		</main>
	);
}
