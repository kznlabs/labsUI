"use client";

import { MessageSquare } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar, SidebarLayout, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

const names = ["Runs", "Checks"];

function NewChat({ onNew }: { onNew: () => void }) {
	const { setOpenMobile } = useSidebar();

	return (
		<Button
			size="sm"
			onClick={() => {
				onNew();
				setOpenMobile(false);
			}}
		>
			New chat
		</Button>
	);
}

export default function SidebarProbe() {
	const [open, setOpen] = useState<Record<string, boolean>>({ Runs: true, Checks: false });
	const [chats, setChats] = useState(0);

	return (
		<SidebarLayout>
			<Sidebar
				label="Controlled"
				header={<NewChat onNew={() => setChats((count) => count + 1)} />}
				groups={names.map((name) => ({
					label: name,
					collapsible: true,
					open: open[name],
					onOpenChange: (next) => setOpen((current) => ({ ...current, [name]: next })),
					items: [{ label: `${name} item`, href: `#${name}` }],
				}))}
			/>

			<main className="grid content-start justify-items-start gap-4 p-4">
				<h1>Sidebar probes</h1>

				<SidebarTrigger icon={<MessageSquare aria-hidden="true" />}>Chats</SidebarTrigger>

				<Button onClick={() => setOpen({ Runs: false, Checks: false })}>Collapse all</Button>

				<output data-probe="open">{names.filter((name) => open[name]).join(",")}</output>

				<output data-probe="chats">{chats}</output>
			</main>
		</SidebarLayout>
	);
}
