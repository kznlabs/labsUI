"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string };

/** In-page nav that marks the section crossing the upper third of the viewport. */
export function SectionNav({ items }: { items: Item[] }) {
	const [active, setActive] = useState(items[0]?.id);

	useEffect(() => {
		const sections = items
			.map((item) => document.getElementById(item.id))
			.filter((element): element is HTMLElement => element !== null);
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
			},
			{ rootMargin: "-30% 0px -60% 0px" },
		);

		for (const section of sections) observer.observe(section);

		return () => observer.disconnect();
	}, [items]);

	return (
		<nav aria-label="Sections">
			<ul className="flex flex-col gap-1">
				{items.map((item, i) => {
					const on = item.id === active;

					return (
						<li key={item.id}>
							<a
								href={`#${item.id}`}
								aria-current={on ? "location" : undefined}
								className={cn(
									"group inline-flex min-h-6 items-center gap-3 rounded-sm py-1 text-lg outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
									on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
								)}
							>
								<span
									aria-hidden
									className={cn(
										"h-0.5 bg-primary transition-all duration-300",
										on ? "w-10" : "w-3 group-hover:w-6",
									)}
								/>

								<span className="font-display font-medium">{item.label}</span>

								<span className="sr-only">{`Section ${i + 1}`}</span>
							</a>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
