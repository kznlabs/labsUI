"use client";

import { motion } from "motion/react";
import { spring } from "@/lib/utils";
import { useAdmin } from "./admin-store";
import { Customers } from "./customers";
import { OrderDrawer } from "./order-drawer";
import { Orders } from "./orders";
import { Overview } from "./overview";
import { Products } from "./products";
import { Settings } from "./settings";

const screens = {
	overview: Overview,
	orders: Orders,
	products: Products,
	customers: Customers,
	settings: Settings,
};

export function AdminApp() {
	const { view } = useAdmin();
	const Screen = screens[view];

	return (
		<>
			<motion.div
				key={view}
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={spring}
			>
				<Screen />
			</motion.div>

			<OrderDrawer />
		</>
	);
}
