"use client";

import { ArrowUp, Paperclip, Square } from "lucide-react";
import {
	type ClipboardEvent,
	type ComponentProps,
	type DragEvent,
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
	useImperativeHandle,
	useRef,
	useState,
} from "react";
import { Button } from "@/components/ui/button";
import { useFieldControl, useFieldLabel } from "@/components/ui/field";
import { KbdGroup } from "@/components/ui/kbd";
import { Textarea } from "@/components/ui/textarea";
import { useIsMac } from "@/lib/platform";
import { useControllableState } from "@/lib/use-controllable-state";
import { cn } from "@/lib/utils";

type MessageComposerProps = Omit<
	ComponentProps<"textarea">,
	"value" | "defaultValue" | "children"
> & {
	/** Text in the field, when your app holds it. */
	value?: string;
	/** Text at the start, when the composer holds it. */
	defaultValue?: string;
	/** Called on every change, also when sending clears the text. */
	onValueChange?: (value: string) => void;
	/** Gets the trimmed text; the field clears. If the promise it returns rejects, the text comes back. */
	onSend: (text: string) => unknown;
	/** "enter" sends on Enter, Shift+Enter adds a line. "mod+enter" sends on Ctrl or ⌘ with Enter, for long texts. */
	sendKey?: "enter" | "mod+enter";
	/** Overrides when sending is allowed: `true` for files without text, `false` while they upload. */
	canSend?: boolean;
	/** A reply is on its way: nothing sends, and with `onStop` Send becomes Stop. */
	busy?: boolean;
	/** Stops the reply. */
	onStop?: () => void;
	/** Adds an attach button and takes files that are dropped or pasted. */
	onFiles?: (files: File[]) => void;
	/** File types the attach button offers, e.g. "image/*". Dropped and pasted files are not filtered. */
	accept?: string;
	/** Controls next to the attach button. */
	actions?: ReactNode;
	/** Shown above the text: attachments, suggestions. */
	children?: ReactNode;
};

/**
 * Message field that grows with its text, with Send, Stop and files. Other props go to the textarea,
 * `className` to the box. Works in a Field.
 */
export function MessageComposer({
	value,
	defaultValue = "",
	onValueChange,
	onSend,
	sendKey = "enter",
	canSend,
	busy = false,
	onStop,
	onFiles,
	accept,
	actions,
	children,
	className,
	ref,
	disabled: disabledProp,
	onChange,
	onKeyDown,
	onPaste,
	"aria-label": ariaLabel,
	...props
}: MessageComposerProps) {
	const [text, setText] = useControllableState(value, defaultValue, onValueChange);
	const [dragging, setDragging] = useState(false);
	const { disabled } = useFieldControl({ disabled: disabledProp });
	const fieldLabel = useFieldLabel();
	const textarea = useRef<HTMLTextAreaElement>(null);
	const picker = useRef<HTMLInputElement>(null);
	const isMac = useIsMac();
	const ready = !disabled && !busy && (canSend ?? text.trim() !== "");
	const stoppable = busy && onStop !== undefined;

	useImperativeHandle(ref, () => textarea.current as HTMLTextAreaElement, []);

	const send = () => {
		if (!ready) return;

		const result = onSend(text.trim());

		setText("");
		textarea.current?.focus();

		if (result instanceof Promise)
			result.catch((error) => {
				// Unless the next message is already being written.
				if (!textarea.current?.value) setText(text);
				throw error;
			});
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		onKeyDown?.(event);

		if (event.defaultPrevented || event.key !== "Enter") return;
		// Enter that picks a suggestion of an input method (Japanese, Chinese). Safari only has the code.
		if (event.nativeEvent.isComposing || event.keyCode === 229) return;

		const mod = event.ctrlKey || event.metaKey;

		if (sendKey === "enter" ? event.shiftKey || event.altKey : !mod) return;

		event.preventDefault();
		if (!event.repeat) send();
	};

	const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
		onPaste?.(event);

		const { files, types } = event.clipboardData;

		// Office apps add a picture of the copied text, there the text is what people want.
		if (event.defaultPrevented || !onFiles || !files.length || types.includes("text/plain")) return;

		event.preventDefault();
		onFiles([...files]);
	};

	const takesFiles = (event: DragEvent) =>
		onFiles && !disabled && event.dataTransfer.types.includes("Files");

	const handleStop = (event: MouseEvent) => {
		// Stopping turns this into the submit button before the click is over, it would send the draft.
		event.preventDefault();
		// The second click of a double click on Send lands here.
		if (event.detail > 1) return;

		onStop?.();
		textarea.current?.focus();
	};

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				send();
			}}
			onDragOver={(event) => {
				if (!takesFiles(event)) return;

				event.preventDefault();
				setDragging(true);
			}}
			onDragLeave={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
			}}
			onDrop={(event) => {
				setDragging(false);
				if (!takesFiles(event)) return;

				event.preventDefault();
				onFiles?.([...event.dataTransfer.files]);
			}}
			data-dragging={dragging || undefined}
			className={cn(
				"@container grid w-full min-w-0 gap-1.5 rounded-xl border border-input bg-field p-1.5 shadow-xs transition-[box-shadow,border-color] duration-200",
				"has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-[3px] has-[textarea:focus-visible]:ring-ring/50",
				"data-dragging:border-ring data-dragging:ring-[3px] data-dragging:ring-ring/50",
				"has-[textarea[aria-invalid=true]]:border-destructive",
				className,
			)}
		>
			{children}

			<Textarea
				ref={textarea}
				rows={1}
				value={text}
				disabled={disabled}
				enterKeyHint={sendKey === "enter" ? "send" : undefined}
				aria-label={ariaLabel ?? (fieldLabel ? undefined : "Message")}
				onChange={(event) => {
					setText(event.target.value);
					onChange?.(event);
				}}
				onKeyDown={handleKeyDown}
				onPaste={handlePaste}
				className="max-h-48 min-h-9 border-0 bg-transparent px-2 shadow-none focus-visible:ring-0"
				{...props}
			/>

			<div className="flex items-center gap-1.5">
				{onFiles && (
					<>
						<input
							ref={picker}
							type="file"
							multiple
							hidden
							accept={accept}
							onChange={(event) => {
								if (event.target.files?.length) onFiles([...event.target.files]);
								// The same file can be picked again.
								event.target.value = "";
							}}
						/>

						<Button
							variant="ghost"
							size="icon"
							aria-label="Attach files"
							disabled={disabled}
							onClick={() => picker.current?.click()}
						>
							<Paperclip />
						</Button>
					</>
				)}

				{actions}

				<span className="ml-auto flex items-center gap-2">
					{sendKey === "mod+enter" && (
						<KbdGroup keys={[isMac ? "⌘" : "Ctrl", "Enter"]} className="@max-xs:hidden" />
					)}

					<Button
						type={stoppable ? "button" : "submit"}
						size="icon"
						aria-label={stoppable ? "Stop" : "Send"}
						disabled={!stoppable && !ready}
						onClick={stoppable ? handleStop : undefined}
					>
						{stoppable ? <Square className="fill-current" /> : <ArrowUp />}
					</Button>
				</span>
			</div>
		</form>
	);
}
