"use client";

import { ArrowDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
	type ReactNode,
	type Ref,
	useEffect,
	useEffectEvent,
	useImperativeHandle,
	useRef,
	useState,
} from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

/** Rounding slack: scroll positions can be fractional. */
const AT_END = 2;
/** How far up the reader has to be before the button back down shows. */
const FAR = 80;

type MessageListProps = {
	/** Names the scrollable region. */
	label?: string;
	/** There are older messages to load: shows the button on top. */
	hasOlder?: boolean;
	/** Loads older messages; runs from the button and when the reader scrolls near the top. Return the promise, so it doesn't run twice at once. */
	onLoadOlder?: () => unknown;
	/** Text of the button that loads older messages. */
	olderLabel?: ReactNode;
	/** Text of the button that goes back to the newest message. */
	latestLabel?: ReactNode;
	/** A new value goes to the newest message even if the reader scrolled up: the id of the last message they sent. */
	jumpKey?: string | number;
	/** Read out by screen readers when it changes: the newest message, once it's complete. */
	announcement?: string;
	/** The element that scrolls, to read or set its position. */
	viewportRef?: Ref<HTMLDivElement>;
	className?: string;
	/** Messages, oldest first, each with a stable `key`. */
	children?: ReactNode;
};

/**
 * Scrolling chat history. Starts at the newest message and follows it, until the reader scrolls up.
 * Messages loaded above don't move what's on screen. Give it a height.
 */
export function MessageList({
	label = "Conversation",
	hasOlder = false,
	onLoadOlder,
	olderLabel = "Show earlier",
	latestLabel = "Jump to latest",
	jumpKey,
	announcement,
	viewportRef,
	className,
	children,
}: MessageListProps) {
	const viewport = useRef<HTMLDivElement>(null);
	const content = useRef<HTMLDivElement>(null);
	const items = useRef<HTMLDivElement>(null);
	const following = useRef(true);
	const loadingRef = useRef(false);
	const [loading, setLoading] = useState(false);
	const [away, setAway] = useState(false);

	useImperativeHandle(viewportRef, () => viewport.current as HTMLDivElement, []);

	const loadOlder = () => {
		if (!hasOlder || !onLoadOlder || loadingRef.current) return;

		const result = onLoadOlder();

		if (!(result instanceof Promise)) return;

		loadingRef.current = true;
		setLoading(true);

		return result.finally(() => {
			loadingRef.current = false;
			setLoading(false);
		});
	};

	const nearTop = useEffectEvent(loadOlder);

	useEffect(() => {
		const scroller = viewport.current;
		const list = items.current;

		if (!scroller || !list || !content.current) return;

		let lastTop = scroller.scrollTop;
		let anchor: HTMLElement | undefined;
		let anchorTop = 0;

		const fromEnd = () => scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;

		// The first message in view. Its offset is measured in the content, so scrolling doesn't change it.
		const remember = () => {
			anchor = undefined;

			for (const child of list.children) {
				if (!(child instanceof HTMLElement)) continue;
				if (child.offsetTop + child.offsetHeight <= scroller.scrollTop) continue;

				anchor = child;
				anchorTop = child.offsetTop;
				break;
			}
		};

		const onScroll = () => {
			const top = scroller.scrollTop;
			const up = top < lastTop;

			lastTop = top;

			if (fromEnd() <= AT_END) following.current = true;
			else if (up) following.current = false;

			setAway(!following.current && fromEnd() > FAR);
			remember();

			if (up && !following.current && top < scroller.clientHeight) nearTop();
		};

		// Runs before paint, so neither correction is visible.
		const onResize = () => {
			if (following.current) scroller.scrollTop = scroller.scrollHeight;
			else if (anchor?.isConnected) scroller.scrollTop += anchor.offsetTop - anchorTop;

			lastTop = scroller.scrollTop;
			setAway(!following.current && fromEnd() > FAR);
			remember();
		};

		const observer = new ResizeObserver(onResize);

		observer.observe(scroller);
		observer.observe(content.current);
		scroller.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			observer.disconnect();
			scroller.removeEventListener("scroll", onScroll);
		};
	}, []);

	useEffect(() => {
		if (jumpKey === undefined || !viewport.current) return;

		following.current = true;
		viewport.current.scrollTop = viewport.current.scrollHeight;
	}, [jumpKey]);

	const jump = () => {
		const scroller = viewport.current;

		if (!scroller) return;

		following.current = true;
		scroller.scrollTop = scroller.scrollHeight;
		// The button is about to leave, focus must not leave with it.
		scroller.focus({ preventScroll: true });
	};

	const loadFromButton = async () => {
		await loadOlder();
	};

	// The last page takes the button away; if it had focus, the list gets it.
	const olderFocused = useRef(false);

	useEffect(() => {
		if (hasOlder || !olderFocused.current) return;

		olderFocused.current = false;
		viewport.current?.focus({ preventScroll: true });
	}, [hasOlder]);

	return (
		<div className={cn("relative min-h-0", className)}>
			<ScrollArea
				aria-label={label}
				viewportRef={viewport}
				className="size-full"
				// The list keeps its own place, the browser's would add to it.
				viewportClassName="[overflow-anchor:none]"
			>
				<div ref={content} className="relative flex flex-col gap-4 p-4">
					{hasOlder && (
						<Button
							variant="ghost"
							size="sm"
							className="self-center"
							loading={loading}
							onClick={loadFromButton}
							onFocus={() => {
								olderFocused.current = true;
							}}
							onBlur={() => {
								olderFocused.current = false;
							}}
						>
							{olderLabel}
						</Button>
					)}

					<div ref={items} className="flex flex-col gap-4">
						{children}
					</div>
				</div>
			</ScrollArea>

			<AnimatePresence>
				{away && (
					<motion.div
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 8 }}
						className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center"
					>
						{/* Solid: the outline button lets messages show through in the dark theme. */}
						<div className="pointer-events-auto rounded-full bg-popover">
							<Button variant="outline" size="sm" className="rounded-full" onClick={jump}>
								<ArrowDown aria-hidden="true" />

								{latestLabel}
							</Button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			<p role="status" className="sr-only">
				{announcement}
			</p>
		</div>
	);
}
