"use client";

import { useEffect } from "react";

const accent = "green";

/** Applies the docs' accent and dense look to <html> while the demo is mounted. */
export function DocsTheme() {
	useEffect(() => {
		const root = document.documentElement;
		const previousAccent = root.getAttribute("data-accent");

		root.classList.add("docs-dense");
		root.setAttribute("data-accent", accent);

		return () => {
			root.classList.remove("docs-dense");

			if (previousAccent === null) root.removeAttribute("data-accent");
			else root.setAttribute("data-accent", previousAccent);
		};
	}, []);

	return null;
}
