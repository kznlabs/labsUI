"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { spring } from "@/lib/utils";

/** A thin bar under the site header that fills as the long read scrolls by. */
export function ReadingProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, spring);

	return (
		<motion.div
			aria-hidden="true"
			style={{ scaleX }}
			className="fixed inset-x-0 top-[6.5rem] z-30 h-0.5 origin-left bg-primary"
		/>
	);
}
