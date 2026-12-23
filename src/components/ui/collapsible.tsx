"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { type ComponentProps, createContext, type ReactNode, use, useId, useState } from "react";
import { useControllableState } from "@/lib/use-controllable-state";
import { cn, spring } from "@/lib/utils";

type CollapsibleCtx = { open: boolean; setOpen: (open: boolean) => void; id: string };

const CollapsibleContext = createContext<CollapsibleCtx | null>(null);

function useCollapsible() {
	const ctx = use(CollapsibleContext);

	if (!ctx) throw new Error("Collapsible parts must be used inside <Collapsible>");

	return ctx;
}

type CollapsibleProps = {
	/** Controlled state; pair with `onOpenChange`. */
	open?: boolean;
	/** Open at first render (uncontrolled). */
	defaultOpen?: boolean;
	/** Called when the trigger toggles it. */
	onOpenChange?: (open: boolean) => void;
	className?: string;
	/** `CollapsibleTrigger` and `CollapsibleContent`. */
	children: ReactNode;
};

/** One show/hide region. Controlled (`open` + `onOpenChange`) or uncontrolled (`defaultOpen`). */
export function Collapsible({
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	className,
	children,
}: CollapsibleProps) {
	const id = useId();
	const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);

	return (
		<CollapsibleContext value={{ open, setOpen, id }}>
			<div data-state={open ? "open" : "closed"} className={className}>
				{children}
			</div>
		</CollapsibleContext>
	);
}

type CollapsibleTriggerProps = Omit<ComponentProps<"button">, "type"> & {
	/** Show a rotating chevron after the label (default: true). */
	chevron?: boolean;
};

export function CollapsibleTrigger({
	chevron = true,
	className,
	children,
	onClick,
	...props
}: CollapsibleTriggerProps) {
	const { open, setOpen, id } = useCollapsible();

	return (
		<button
			type="button"
			id={`${id}-trigger`}
			aria-expanded={open}
			aria-controls={`${id}-content`}
			onClick={(event) => {
				onClick?.(event);
				if (!event.defaultPrevented) setOpen(!open);
			}}
			className={cn(
				"inline-flex min-h-6 cursor-pointer items-center gap-2 rounded-md text-left font-medium text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
				className,
			)}
			{...props}
		>
			{children}

			{chevron && (
				<motion.span
					animate={{ rotate: open ? 180 : 0 }}
					transition={spring}
					className="ml-auto text-muted-foreground"
				>
					<ChevronDown className="size-4" aria-hidden="true" />
				</motion.span>
			)}
		</button>
	);
}

/** Stays mounted when closed (inert, height 0) so content remains crawlable; `lazy` opts out. */
export function CollapsibleContent({
	lazy = false,
	className,
	children,
}: {
	/** Mount the content on first open, for heavy content that needn't be in the HTML. It stays mounted after. */
	lazy?: boolean;
	className?: string;
	/** Content that springs open; stays in the HTML while closed, unless `lazy`. */
	children: ReactNode;
}) {
	const { open, id } = useCollapsible();
	const [opened, setOpened] = useState(open);

	if (open && !opened) setOpened(true);

	return (
		<motion.div
			id={`${id}-content`}
			role="region"
			aria-labelledby={`${id}-trigger`}
			inert={!open}
			initial={false}
			animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
			transition={spring}
			className="overflow-hidden"
		>
			<div className={className}>{(opened || !lazy) && children}</div>
		</motion.div>
	);
}
