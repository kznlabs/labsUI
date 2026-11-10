"use client";

import { useEffect } from "react";

const accent = "purple";

/** Applies the publication's paper tones, accent and serif to <html> while the demo is mounted. */
export function BlogTheme({ fontClass }: { fontClass: string }) {
	useEffect(() => {
		const root = document.documentElement;
		const previousAccent = root.getAttribute("data-accent");

		root.classList.add("blog-journal", fontClass);
		root.setAttribute("data-accent", accent);

		return () => {
			root.classList.remove("blog-journal", fontClass);

			if (previousAccent === null) root.removeAttribute("data-accent");
			else root.setAttribute("data-accent", previousAccent);
		};
	}, [fontClass]);

	return null;
}
