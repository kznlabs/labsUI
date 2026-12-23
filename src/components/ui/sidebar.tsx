"use client";

import { PanelLeft } from "lucide-react";
import { motion } from "motion/react";
import {
	type ComponentProps,
	createContext,
	type MouseEvent,
	type PointerEvent,
	type ReactNode,
	use,
	useState,
} from "react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { KbdGroup } from "@/components/ui/kbd";
import { Tooltip } from "@/components/ui/tooltip";
import { AppLink } from "@/lib/link";
import { useIsMac, useMediaQuery } from "@/lib/platform";
import { useControllableState } from "@/lib/use-controllable-state";
import { useHotkey } from "@/lib/use-hotkey";
import { cn, spring } from "@/lib/utils";

export type SidebarState = {
	/** The icon rail shows. Always false below md, where the sidebar is a drawer. */
	collapsed: boolean;
	/** Folds to the rail or back; does nothing to the drawer. */
	setCollapsed: (collapsed: boolean) => void;
	/** Below md: the sidebar is a drawer. */
	mobile: boolean;
	/** The drawer is open. */
	openMobile: boolean;
	/** Opens or closes the drawer, e.g. after a button in `header`. */
	setOpenMobile: (open: boolean) => void;
	/** What the trigger and the shortcut do: the drawer below md, else the rail. */
	toggle: () => void;
	/** ⌘B / Ctrl+B is on. */
	shortcut: boolean;
};

const SidebarContext = createContext<SidebarState | null>(null);

/** The sidebar's state, for your own trigger or a button in its header. Works inside SidebarLayout. */
export function useSidebar() {
	const ctx = use(SidebarContext);

	if (!ctx) throw new Error("Sidebar parts and useSidebar() must be used inside <SidebarLayout>");

	return ctx;
}

type SidebarLayoutProps = ComponentProps<"div"> & {
	/** Controlled rail state; pair with `onCollapsedChange`. */
	collapsed?: boolean;
	/** Start as the icon rail (uncontrolled). */
	defaultCollapsed?: boolean;
	/** Called from the trigger or the shortcut. */
	onCollapsedChange?: (collapsed: boolean) => void;
	/** Toggle with ⌘B / Ctrl+B (default: true). Ignored while typing in a field. */
	shortcut?: boolean;
};

/** Lays the sidebar and the page side by side and holds the rail state. Below md, the sidebar is a left drawer. */
export function SidebarLayout({
	collapsed: collapsedProp,
	defaultCollapsed = false,
	onCollapsedChange,
	shortcut = true,
	className,
	children,
	...props
}: SidebarLayoutProps) {
	const mobile = useMediaQuery("(max-width: 767px)");
	const [openMobile, setOpenMobile] = useState(false);
	const [stored, setStored] = useControllableState(
		collapsedProp,
		defaultCollapsed,
		onCollapsedChange,
	);
	// Below md it's a drawer: the toggle opens it instead of collapsing the rail.
	const collapsed = !mobile && stored;
	const toggle = () => (mobile ? setOpenMobile(!openMobile) : setStored(!stored));

	useHotkey(shortcut && "mod+b", toggle, { skipInFields: true });

	return (
		<SidebarContext
			value={{
				collapsed,
				setCollapsed: setStored,
				mobile,
				openMobile,
				setOpenMobile,
				toggle,
				shortcut,
			}}
		>
			<div className={cn("flex min-h-0 w-full", className)} {...props}>
				{children}
			</div>
		</SidebarContext>
	);
}

export type SidebarItem = {
	/** What `current` and `onSelect` refer to. Default: `href`, else `label`. */
	id?: string;
	/** Visible text; the rail shows it as a tooltip. */
	label: string;
	/** Leading icon; the only thing shown in the rail. */
	icon?: ReactNode;
	/** A link when set, otherwise a button that calls `onSelect`. */
	href?: string;
	/** Right-aligned count or status, hidden in the rail. */
	badge?: ReactNode;
};

export type SidebarGroup = {
	/** Heading above the items; fades out in the rail. */
	label?: string;
	/** The group's entries. */
	items: SidebarItem[];
	/** The heading folds the group (open at first unless `defaultOpen` is false). */
	collapsible?: boolean;
	/** With `collapsible`: start folded when false. */
	defaultOpen?: boolean;
	/** With `collapsible`: controlled state, to fold all groups at once or remember them. Pair with `onOpenChange`. */
	open?: boolean;
	/** Called when the heading folds or unfolds the group. */
	onOpenChange?: (open: boolean) => void;
};

type SidebarProps = {
	/** Accessible name for the navigation landmark. */
	label?: string;
	/** Top slot, e.g. the workspace name. */
	header?: ReactNode;
	/** The navigation, top to bottom. */
	groups: SidebarGroup[];
	/** Entries pinned to the bottom, e.g. settings. */
	footer?: SidebarItem[];
	/** Id of the current item: highlighted, `aria-current="page"` on links. */
	current?: string;
	/**
	 * Called with an item's id when it is picked. On a link the id defaults to its href, so client
	 * routing is `event.preventDefault()`, then your router's push.
	 */
	onSelect?: (id: string, event: MouseEvent<HTMLElement>) => void;
	className?: string;
};

const itemId = (item: SidebarItem) => item.id ?? item.href ?? item.label;
const fade = "transition-opacity group-data-[state=collapsed]/sidebar:opacity-0";

/** Navigation sidebar from data. Collapses to an icon rail on a spring; labels clip but stay in the a11y tree. */
export function Sidebar({
	label = "Sidebar",
	header,
	groups,
	footer,
	current,
	onSelect,
	className,
}: SidebarProps) {
	const { collapsed, mobile, openMobile, setOpenMobile } = useSidebar();

	const select = (id: string, event: MouseEvent<HTMLElement>) => {
		onSelect?.(id, event);
		if (mobile) setOpenMobile(false);
	};

	const list = (items: SidebarItem[]) => (
		<ul className="flex flex-col gap-0.5">
			{items.map((item) => (
				<li key={itemId(item)}>
					<Entry
						item={item}
						active={current === itemId(item)}
						collapsed={collapsed}
						onSelect={select}
					/>
				</li>
			))}
		</ul>
	);
	const body = (
		<nav aria-label={label} className="flex min-h-0 flex-1 flex-col">
			{header && <div className="border-b p-2">{header}</div>}

			<div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overflow-x-hidden p-2">
				{groups.map((group, i) =>
					group.collapsible && group.label ? (
						<Collapsible
							// biome-ignore lint/suspicious/noArrayIndexKey: groups are positional and have no ids
							key={i}
							open={group.open}
							defaultOpen={group.defaultOpen ?? true}
							onOpenChange={group.onOpenChange}
						>
							{/* Invisible in the rail: no Tab stop, but it still names the group. */}
							<CollapsibleTrigger
								tabIndex={collapsed ? -1 : undefined}
								className={cn(
									"w-full px-2.5 pb-1 text-muted-foreground text-xs group-data-[state=collapsed]/sidebar:pointer-events-none",
									fade,
								)}
							>
								{group.label}
							</CollapsibleTrigger>

							<CollapsibleContent>{list(group.items)}</CollapsibleContent>
						</Collapsible>
					) : (
						// biome-ignore lint/suspicious/noArrayIndexKey: groups are positional and have no ids
						<div key={i}>
							{group.label && (
								<p
									className={cn(
										"truncate px-2.5 pb-1 font-medium text-muted-foreground text-xs",
										fade,
									)}
								>
									{group.label}
								</p>
							)}

							{list(group.items)}
						</div>
					),
				)}
			</div>

			{footer?.length ? <div className="border-t p-2">{list(footer)}</div> : null}
		</nav>
	);

	if (mobile)
		return (
			<Drawer open={openMobile} onOpenChange={setOpenMobile}>
				<DrawerContent side="left" className={cn("bg-background pt-12 text-sm", className)}>
					<DrawerTitle className="sr-only">{label}</DrawerTitle>

					{body}
				</DrawerContent>
			</Drawer>
		);

	// The server can't know the width, so below md the rail hides until the drawer takes over.
	return (
		<motion.aside
			aria-label={label}
			data-state={collapsed ? "collapsed" : "expanded"}
			initial={false}
			animate={{ width: collapsed ? "3.25rem" : "15rem" }}
			transition={spring}
			className={cn(
				"group/sidebar flex shrink-0 flex-col overflow-hidden border-r bg-background/60 text-sm backdrop-blur-2xl backdrop-saturate-[1.8] max-md:hidden",
				className,
			)}
		>
			{body}
		</motion.aside>
	);
}

/** A label cut by the ellipsis shows its full text on hover. */
function titleIfCut({ currentTarget: label }: PointerEvent<HTMLElement>) {
	label.title = label.scrollWidth > label.clientWidth ? (label.textContent ?? "") : "";
}

function Entry({
	item,
	active,
	collapsed,
	onSelect,
}: {
	item: SidebarItem;
	active: boolean;
	collapsed: boolean;
	onSelect: (id: string, event: MouseEvent<HTMLElement>) => void;
}) {
	const cls = cn(
		"flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-primary-ink",
		active
			? "bg-foreground/[0.08] font-medium text-foreground"
			: "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
	);
	const body = (
		<>
			{item.icon}

			<span onPointerEnter={titleIfCut} className="min-w-0 flex-1 truncate">
				{item.label}
			</span>

			{item.badge != null && (
				// The row's own color: muted on the current item's tint falls under 4.5:1.
				<span className="ml-auto font-normal text-xs tabular-nums">{item.badge}</span>
			)}
		</>
	);
	// Rail shows only the icon, `title` gives the label back on hover.
	const title = collapsed ? item.label : undefined;
	const pick = (event: MouseEvent<HTMLElement>) => onSelect(itemId(item), event);

	return item.href ? (
		<AppLink
			href={item.href}
			aria-current={active ? "page" : undefined}
			title={title}
			onClick={pick}
			className={cls}
		>
			{body}
		</AppLink>
	) : (
		<button type="button" aria-pressed={active} title={title} onClick={pick} className={cls}>
			{body}
		</button>
	);
}

type SidebarTriggerProps = {
	/** Replaces the panel icon. */
	icon?: ReactNode;
	/** Visible text next to the icon, e.g. "Chats"; it also names the button. */
	children?: ReactNode;
	className?: string;
};

/** Button that folds the sidebar to its rail, or opens the drawer below md. */
export function SidebarTrigger({ icon, children, className }: SidebarTriggerProps) {
	const { collapsed, toggle, mobile, openMobile, shortcut } = useSidebar();
	const mac = useIsMac();
	const expanded = mobile ? openMobile : !collapsed;

	const button = (
		<Button
			variant="ghost"
			size={children ? "sm" : "icon"}
			aria-label={children ? undefined : expanded ? "Collapse sidebar" : "Expand sidebar"}
			aria-expanded={expanded}
			aria-keyshortcuts={shortcut ? (mac ? "Meta+B" : "Control+B") : undefined}
			onClick={toggle}
			className={cn(!children && "size-8", className)}
		>
			{icon ?? <PanelLeft aria-hidden="true" />}

			{children}
		</Button>
	);

	return shortcut ? (
		<Tooltip content={<KbdGroup keys={mac ? ["⌘", "B"] : ["Ctrl", "B"]} />} side="bottom">
			{button}
		</Tooltip>
	) : (
		button
	);
}
