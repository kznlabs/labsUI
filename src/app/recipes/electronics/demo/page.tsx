import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button-variants";
import { Rating } from "@/components/ui/rating";
import { Reveal } from "@/components/ui/reveal";
import { AppLink } from "@/lib/link";
import { AddToCart } from "./add-to-cart";
import { bySlug, categories, discountPercent, price, products, storeHref } from "./catalog";
import { Instalments, PriceBlock } from "./price";

export default function Home() {
	const reduced = products
		.filter((product) => discountPercent(product) > 0 && product.stock > 0)
		.sort((a, b) => discountPercent(b) - discountPercent(a))
		.slice(0, 4);
	const aero = bySlug("aero-14");

	if (!aero) notFound();

	return (
		<div className="space-y-12">
			<Reveal y={32}>
				<section
					aria-labelledby="intro"
					className="grid overflow-hidden rounded-2xl border bg-card md:h-[26rem] md:grid-rows-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
				>
					<div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
						<h1
							id="intro"
							className="text-balance font-semibold text-3xl leading-tight tracking-tight sm:text-4xl"
						>
							Phones, laptops and audio, with the specs laid out.
						</h1>

						<p className="max-w-md text-muted-foreground">
							Every product lists what it is made of, in the same order. Choose up to four and see
							only what differs.
						</p>

						<div className="flex flex-wrap gap-2">
							<AppLink href={storeHref("/c/laptops")} className={buttonVariants({ size: "lg" })}>
								Shop laptops
							</AppLink>

							<AppLink
								href={storeHref("/c/all")}
								className={buttonVariants({ variant: "outline", size: "lg" })}
							>
								All {products.length} products
							</AppLink>
						</div>
					</div>

					{/* biome-ignore lint/performance/noImgElement: the static export has no image optimizer */}
					<img
						src={categories[1].image}
						alt="Two hands hold a phone showing a harbour photo."
						className="aspect-[16/9] size-full min-h-0 object-cover object-[50%_55%] md:aspect-auto"
						fetchPriority="high"
					/>
				</section>
			</Reveal>

			<nav aria-label="Shop by category">
				<ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
					{categories.map((entry, index) => (
						<li key={entry.id}>
							<Reveal delay={index * 0.05} y={24}>
								<AppLink
									href={storeHref(`/c/${entry.id}`)}
									className="group block overflow-hidden rounded-xl border bg-card outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
								>
									{/* biome-ignore lint/performance/noImgElement: the static export has no image optimizer */}
									<img
										src={entry.image}
										alt=""
										className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
										style={{ objectPosition: entry.position }}
									/>

									<span className="block p-3 font-medium text-sm">{entry.label}</span>
								</AppLink>
							</Reveal>
						</li>
					))}
				</ul>
			</nav>

			<section aria-labelledby="reduced">
				<Reveal>
					<div className="flex items-end justify-between gap-4">
						<h2 id="reduced" className="font-semibold text-2xl tracking-tight">
							Reduced this week
						</h2>

						<AppLink
							href={storeHref("/prices")}
							className="text-muted-foreground text-sm underline underline-offset-2 hover:text-foreground"
						>
							How we show discounts
						</AppLink>
					</div>
				</Reveal>

				<ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{reduced.map((product, index) => (
						<li key={product.slug}>
							<Reveal
								delay={index * 0.07}
								y={28}
								className="flex h-full flex-col rounded-xl border bg-card p-3"
							>
								{/* biome-ignore lint/performance/noImgElement: the static export has no image optimizer */}
								<img
									src={product.image}
									alt=""
									className="aspect-square w-full rounded-lg object-cover"
									style={{ objectPosition: product.imagePosition }}
								/>

								<h3 className="mt-3 font-semibold leading-snug">
									<AppLink href={storeHref(`/p/${product.slug}`)} className="hover:underline">
										{product.name}
									</AppLink>
								</h3>

								<p className="text-muted-foreground text-xs">
									{product.key.map(([, value]) => value).join(" · ")}
								</p>

								<Rating readOnly value={product.rating} size="sm" className="mt-1.5" />

								<div className="mt-3 flex-1">
									<PriceBlock product={product} />

									<Instalments amount={price(product)} className="mt-1" />
								</div>

								<AddToCart product={product} className="mt-3 w-full" />
							</Reveal>
						</li>
					))}
				</ul>
			</section>

			<Reveal y={28}>
				<section
					aria-labelledby="build"
					className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6"
				>
					<div className="max-w-xl">
						<h2 id="build" className="font-semibold text-xl tracking-tight">
							Build your {aero.name}
						</h2>

						<p className="mt-1 text-muted-foreground text-sm">
							Four questions: size, chip, memory, storage. The price and the delivery date update as
							you answer.
						</p>
					</div>

					<AppLink
						href={storeHref("/configure/aero-14")}
						className={buttonVariants({ size: "lg" })}
					>
						Start configuring
						<ArrowRight aria-hidden="true" />
					</AppLink>
				</section>
			</Reveal>
		</div>
	);
}
