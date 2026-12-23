"use client";

import { Box, Braces, Hammer, Layers, Puzzle, Rocket, Route, Search, Server } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { Sidebar, SidebarLayout, SidebarTrigger } from "@/components/ui/sidebar";
import { AppLink } from "@/lib/link";
import { useHotkey } from "@/lib/use-hotkey";
import { cn } from "@/lib/utils";
import { docsHref, docsPath, type Group, type Tab } from "./content";
import { LangSwitch } from "./lang";

const icons = {
	rocket: Rocket,
	layers: Layers,
	server: Server,
	box: Box,
	route: Route,
	braces: Braces,
	puzzle: Puzzle,
	hammer: Hammer,
};

export type NavPage = { tab: Tab; slug: string; group: string; title: string };
export type SearchEntry = {
	href: string;
	title: string;
	where: string;
	tab: Tab;
	text: string;
	section?: boolean;
};

type Props = {
	tabs: { id: Tab; label: string; first: string }[];
	groups: Group[];
	pages: NavPage[];
	search: SearchEntry[];
	children: ReactNode;
};

export function DocsShell({ tabs, groups, pages, search, children }: Props) {
	const pathname = usePathname();
	const router = useRouter();
	const [searching, setSearching] = useState(false);
	// The route inside the demo, result.g. "/guide/introduction".
	const inside = pathname.replace(/\/$/, "").slice(docsPath().length) || "/guide/introduction";
	const tab = tabs.find((entry) => inside.startsWith(`/${entry.id}`)) ?? tabs[0];

	useHotkey("1", () => router.push(docsPath(tabs[0].first)));
	useHotkey("2", () => router.push(docsPath(tabs[1].first)));
	useHotkey("3", () => router.push(docsPath(tabs[2].first)));

	// The sidebar has no icon slot on a group heading, so each page carries its group's icon.
	const sidebarGroups = groups
		.filter((group) => group.tab === tab.id)
		.map((group) => {
			const Icon = icons[group.icon];

			return {
				label: group.label,
				collapsible: true,
				items: pages
					.filter((page) => page.tab === group.tab && page.group === group.id)
					.map((page) => ({
						label: page.title,
						href: docsHref(`/${page.tab}/${page.slug}`),
						icon: <Icon className={group.tone} aria-hidden />,
					})),
			};
		});

	const go = (path: string) => {
		setSearching(false);
		router.push(docsPath(path));
	};

	return (
		<SidebarLayout className="min-h-[calc(100dvh-3rem)] flex-col" shortcut>
			<a
				href="#content"
				className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-3 focus-visible:py-1.5 focus-visible:text-primary-foreground"
			>
				Skip to content
			</a>

			<header className="sticky top-12 z-30 flex shrink-0 flex-wrap items-center gap-x-3 border-b bg-background/85 px-3 backdrop-blur-xl max-md:py-1.5 md:h-11 md:flex-nowrap">
				<SidebarTrigger className="md:hidden" />

				<AppLink
					href={docsHref("/guide/introduction")}
					className="flex items-center gap-2 rounded-md font-mono font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
				>
					tern
					<Badge variant="secondary" className="font-mono text-[10px]">
						0.14.2
					</Badge>
				</AppLink>

				<nav
					aria-label="Sections"
					className="ml-2 flex h-11 items-stretch max-md:order-last max-md:-mb-1.5 max-md:ml-0 max-md:h-9 max-md:w-full"
				>
					{tabs.map((entry, index) => {
						const active = entry.id === tab.id;

						return (
							<AppLink
								key={entry.id}
								href={docsHref(entry.first)}
								aria-current={active ? "page" : undefined}
								aria-keyshortcuts={String(index + 1)}
								className={cn(
									"relative flex items-center px-3 text-sm outline-none transition-colors focus-visible:bg-accent",
									active
										? "font-medium text-foreground"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								{entry.label}

								{active && <span className="absolute inset-x-2 bottom-0 h-0.5 bg-primary" />}
							</AppLink>
						);
					})}
				</nav>

				<div className="ml-auto flex items-center gap-2">
					<Button
						variant="outline"
						size="sm"
						onClick={() => setSearching(true)}
						aria-keyshortcuts="Control+K Meta+K"
						className="w-44 justify-start gap-2 font-normal text-muted-foreground max-sm:w-auto"
					>
						<Search aria-hidden />

						<span className="max-sm:sr-only">Search docs</span>

						<Kbd className="ml-auto max-sm:hidden">⌘K</Kbd>
					</Button>

					<LangSwitch />
				</div>
			</header>

			<div className="flex min-h-0 flex-1">
				<Sidebar
					label={`${tab.label} navigation`}
					groups={sidebarGroups}
					current={docsHref(inside)}
					className="sticky top-[5.75rem] h-[calc(100dvh-5.75rem)] self-start"
				/>

				<main id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
					{children}
				</main>
			</div>

			<CommandDialog open={searching} onOpenChange={setSearching} title="Search the docs">
				<CommandInput label="Search the docs" placeholder="Search pages, sections and options…" />

				<CommandList>
					<CommandEmpty>Nothing matches that.</CommandEmpty>

					{tabs.map((entry) => (
						<CommandGroup key={entry.id} heading={entry.label}>
							{search
								.filter((result) => result.tab === entry.id)
								.map((result) => (
									<CommandItem
										key={result.href}
										value={`${result.title} ${result.where}`}
										keywords={[result.text]}
										onSelect={() => go(result.href)}
									>
										<span
											className={cn(result.section ? "pl-4 text-muted-foreground" : "font-medium")}
										>
											{result.title}
										</span>

										{result.section && (
											<span className="ml-auto text-muted-foreground text-xs">{result.where}</span>
										)}
									</CommandItem>
								))}
						</CommandGroup>
					))}
				</CommandList>
			</CommandDialog>
		</SidebarLayout>
	);
}
