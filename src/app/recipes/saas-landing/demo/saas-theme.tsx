"use client";

import { useEffect } from "react";

const accent = "purple";

/** Applies the landing's accent and display font to <html> while the demo is mounted. */
export function SaasTheme({ fontClass }: { fontClass: string }) {
	useEffect(() => {
		const root = document.documentElement;
		const previousAccent = root.getAttribute("data-accent");

		root.classList.add("saas-landing", fontClass);
		root.setAttribute("data-accent", accent);

		return () => {
			root.classList.remove("saas-landing", fontClass);

			if (previousAccent === null) root.removeAttribute("data-accent");
			else root.setAttribute("data-accent", previousAccent);
		};
	}, [fontClass]);

	return null;
}
