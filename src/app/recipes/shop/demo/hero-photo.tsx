"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { spring } from "@/lib/utils";

/** The campaign photo: settles from a slight zoom on load, then drifts slower than the page. */
export function HeroPhoto({ src, alt }: { src: string; alt: string }) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
	const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

	return (
		<div ref={ref} className="absolute inset-0 overflow-hidden">
			<motion.div style={{ y }} className="absolute inset-x-0 -top-[6%] h-[112%]">
				<motion.img
					src={src}
					alt={alt}
					initial={{ scale: 1.1 }}
					animate={{ scale: 1 }}
					transition={spring}
					className="size-full object-cover object-[50%_40%]"
					fetchPriority="high"
				/>
			</motion.div>
		</div>
	);
}
