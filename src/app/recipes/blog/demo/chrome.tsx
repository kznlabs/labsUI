"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/blocks/site-footer";
import { SiteHeader } from "@/components/blocks/site-header";
import { AppLink } from "@/lib/link";
import { blogHref } from "./content";

function Brand() {
	return (
		<AppLink href={blogHref()} className="display font-semibold text-xl tracking-tight">
			Lockfile
		</AppLink>
	);
}

export function BlogHeader() {
	const pathname = usePathname();
	const onAbout = /\/about\/?$/.test(pathname);

	return (
		<SiteHeader
			className="top-12"
			label="Lockfile"
			brand={<Brand />}
			nav={[
				{ label: "Reading", href: blogHref() },
				{ label: "About", href: blogHref("/about") },
			]}
			current={onAbout ? blogHref("/about") : blogHref()}
		/>
	);
}

export function BlogFooter() {
	return (
		<SiteFooter
			className="mt-24"
			brand={<Brand />}
			description="Security and engineering, written by people who run production systems."
			columns={[
				{
					title: "Read",
					links: [
						{ label: "Long reads", href: blogHref("#long-reads") },
						{ label: "In brief", href: blogHref("#in-brief") },
					],
				},
				{
					title: "Write to us",
					links: [
						{ label: "The authors", href: blogHref("/about") },
						{ label: "Corrections", href: blogHref("/about#corrections") },
					],
				},
			]}
			legal="Sample publication: every product, advisory, figure and person on this site is invented."
		/>
	);
}
