"use client";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { footerColumns, navLinks, product, wrap } from "./data";

function Brand() {
	return (
		<a href="#top" className="inline-flex min-h-6 items-center gap-2 font-semibold">
			<span aria-hidden="true" className="grid size-6 place-items-center rounded-md bg-primary">
				<span className="size-2 rounded-full bg-primary-foreground" />
			</span>

			{product.name}
		</a>
	);
}

export function LandingHeader() {
	return (
		<header className="sticky top-12 z-30 border-b bg-background/85 backdrop-blur">
			<div className={cn(wrap, "flex h-14 items-center justify-between")}>
				<Brand />

				<nav aria-label="Main" className="flex items-center gap-1 text-sm">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="hidden min-h-6 items-center rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:inline-flex"
						>
							{link.label}
						</a>
					))}

					<a href="#pricing" className={cn(buttonVariants({ size: "sm" }), "ml-2")}>
						Start free
					</a>
				</nav>
			</div>
		</header>
	);
}

export function LandingFooter() {
	return (
		<footer className="border-t bg-card">
			<div
				className={cn(
					wrap,
					"grid gap-12 py-14 lg:grid-cols-[minmax(0,2.4fr)_repeat(3,minmax(0,1fr))]",
				)}
			>
				<div className="max-w-lg">
					<Brand />

					<p className="mt-4 font-display text-2xl leading-snug">
						Built in Gdańsk by people who have been woken up by a client’s website.
					</p>

					<div className="mt-6 flex flex-wrap items-center gap-3">
						<Badge variant="success" shape="pill" dot>
							All Watchpost systems running
						</Badge>
					</div>
				</div>

				{footerColumns.map((column) => (
					<nav key={column.title} aria-label={column.title}>
						<p className="font-semibold text-sm">{column.title}</p>

						<ul className="mt-3 space-y-1 text-sm">
							{column.links.map((link) => (
								<li key={link}>
									<button
										type="button"
										onClick={() => toast.info("Demo mode: this page isn't part of the demo")}
										className="inline-flex min-h-6 items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
									>
										{link}
									</button>
								</li>
							))}
						</ul>
					</nav>
				))}
			</div>

			<div className="border-t">
				<p className={cn(wrap, "py-4 text-muted-foreground text-xs")}>
					© 2026 {product.name}. A sample product with sample data. Prices in euros, excluding VAT.
				</p>
			</div>
		</footer>
	);
}
