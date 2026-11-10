"use client";

import { useEffect } from "react";

const accent = "orange";

/** Applies the portfolio's accent, corners and display face to <html> while the demo is mounted. */
export function PortfolioTheme({ fontClass }: { fontClass: string }) {
	useEffect(() => {
		const root = document.documentElement;
		const previousAccent = root.getAttribute("data-accent");

		root.classList.add("portfolio-demo", fontClass);
		root.setAttribute("data-accent", accent);

		return () => {
			root.classList.remove("portfolio-demo", fontClass);

			if (previousAccent === null) root.removeAttribute("data-accent");
			else root.setAttribute("data-accent", previousAccent);
		};
	}, [fontClass]);

	return null;
}
