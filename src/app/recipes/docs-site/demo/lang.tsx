"use client";

import { useSyncExternalStore } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Lang } from "./content";

const KEY = "tern-docs-lang";
const EVENT = "tern-lang";

function subscribe(callback: () => void) {
	window.addEventListener(EVENT, callback);
	window.addEventListener("storage", callback);

	return () => {
		window.removeEventListener(EVENT, callback);
		window.removeEventListener("storage", callback);
	};
}

function read(): Lang {
	try {
		return localStorage.getItem(KEY) === "js" ? "js" : "ts";
	} catch {
		return "ts";
	}
}

/** The reader's language, shared by every sample on the site and kept between visits. */
export function useLang(): Lang {
	return useSyncExternalStore(subscribe, read, () => "ts");
}

export function setLang(lang: Lang) {
	try {
		localStorage.setItem(KEY, lang);
	} catch {}

	window.dispatchEvent(new Event(EVENT));
}

export function LangSwitch() {
	const lang = useLang();

	return (
		<ToggleGroup
			aria-label="Code language"
			size="sm"
			value={lang}
			onValueChange={(value: string) => value && setLang(value as Lang)}
		>
			<ToggleGroupItem value="ts" className="font-mono text-xs">
				TS
			</ToggleGroupItem>

			<ToggleGroupItem value="js" className="font-mono text-xs">
				JS
			</ToggleGroupItem>
		</ToggleGroup>
	);
}
