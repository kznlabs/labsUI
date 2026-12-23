/** Usage snippets shown in the showcase. CodePanel runs Prettier on them at display time. */
export const snippets: Record<string, { name: string; code: string }[]> = {
	button: [
		{
			name: "save-button.tsx",
			code: 'import { Button } from "@/components/ui/button";\nexport function SaveButton({\n  saving,\n  saved,\n}: {\n  saving: boolean;\n  saved: boolean;\n}) {\n  return (\n    <Button\n      variant="outline"\n      status={saving ? "loading" : saved ? "success" : "idle"}\n      loadingLabel="Saving…"\n      successLabel="Saved!"\n    >\n      Save\n    </Button>\n  );\n}',
		},
		{
			name: "delete-account.tsx",
			code: 'import { Button } from "@/components/ui/button";\nexport function DeleteAccount({\n  status,\n  onDelete,\n}: {\n  status: "idle" | "loading" | "success";\n  onDelete: () => Promise<void>;\n}) {\n  return (\n    <Button\n      variant="destructive"\n      confirmLabel="Yes, delete my account"\n      loadingLabel="Deleting…"\n      successLabel="Account deleted"\n      status={status}\n      onClick={onDelete}\n    >\n      Delete account\n    </Button>\n  );\n}',
		},
	],
	badge: [
		{
			name: "status.tsx",
			code: 'import { Badge } from "@/components/ui/badge";\nexport function Status() {\n  return (\n    <Badge variant="success" shape="pill" dot pulse>\n      Live\n    </Badge>\n  );\n}',
		},
	],
	forms: [
		{
			name: "sign-up.tsx",
			code: 'import { Input } from "@/components/ui/input";\nimport { Label } from "@/components/ui/label";\nimport { Switch } from "@/components/ui/switch";\nimport { Textarea } from "@/components/ui/textarea";\nexport function SignUp({ error }: { error: boolean }) {\n  return (\n    <form className="grid gap-4">\n      <div className="grid gap-2">\n        <Label htmlFor="email">Email</Label>\n        <Input id="email" type="email" aria-invalid={error} />\n      </div>\n      <div className="grid gap-2">\n        <Label htmlFor="bio">Bio</Label>\n        <Textarea id="bio" maxLength={160} />\n      </div>\n      <Switch defaultChecked />\n    </form>\n  );\n}',
		},
	],
	card: [
		{
			name: "revenue.tsx",
			code: 'import { Badge } from "@/components/ui/badge";\nimport {\n  Card,\n  CardDescription,\n  CardFooter,\n  CardHeader,\n  CardTitle,\n} from "@/components/ui/card";\nimport { CountTo } from "@/components/ui/count-to";\nexport function Revenue() {\n  return (\n    <Card>\n      <CardHeader>\n        <CardDescription>Monthly revenue</CardDescription>\n        <CardTitle>\n          <CountTo to={48290} prefix="$" />\n        </CardTitle>\n      </CardHeader>\n      <CardFooter>\n        <Badge variant="success" shape="pill">\n          +12.4%\n        </Badge>\n      </CardFooter>\n    </Card>\n  );\n}',
		},
	],
	avatar: [
		{
			name: "user.tsx",
			code: 'import { Bot } from "lucide-react";\nimport { Avatar } from "@/components/ui/avatar";\nexport function User() {\n  return (\n    <Avatar\n      src="/jane.png"\n      alt="Jane Doe"\n      status="online"\n      size="lg"\n      fallback={<Bot />}\n    />\n  );\n}',
		},
	],
	accordion: [
		{
			name: "faq.tsx",
			code: 'import {\n  Accordion,\n  AccordionContent,\n  AccordionItem,\n  AccordionTrigger,\n} from "@/components/ui/accordion";\nexport function Faq() {\n  return (\n    <Accordion type="single" collapsible defaultValue="a">\n      <AccordionItem value="a">\n        <AccordionTrigger>Is it accessible?</AccordionTrigger>\n        <AccordionContent>\n          Yes, keyboard and screen reader friendly.\n        </AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}',
		},
	],
	chat: [
		{
			name: "message.tsx",
			code: 'import { Avatar } from "@/components/ui/avatar";\nimport { Code } from "@/components/ui/code";\nimport { MessageBubble } from "@/components/ui/message-bubble";\nexport function Reply({ code }: { code: string }) {\n  return (\n    <MessageBubble\n      from="assistant"\n      avatar={<Avatar size="sm" alt="Assistant" />}\n      streaming\n    >\n      <p>Here is the component:</p>\n      <Code code={code} language="tsx" />\n    </MessageBubble>\n  );\n}',
		},
	],
	dialog: [
		{
			name: "edit-profile.tsx",
			code: 'import {\n  Dialog,\n  DialogClose,\n  DialogContent,\n  DialogDescription,\n  DialogFooter,\n  DialogHeader,\n  DialogTitle,\n  DialogTrigger,\n} from "@/components/ui/dialog";\nexport function EditProfile() {\n  return (\n    <Dialog>\n      <DialogTrigger variant="outline">Edit profile</DialogTrigger>\n      <DialogContent>\n        <DialogHeader>\n          <DialogTitle>Edit profile</DialogTitle>\n          <DialogDescription>Changes apply to your account.</DialogDescription>\n        </DialogHeader>\n        <DialogFooter>\n          <DialogClose>Cancel</DialogClose>\n        </DialogFooter>\n      </DialogContent>\n    </Dialog>\n  );\n}',
		},
	],
	toast: [
		{
			name: "save.tsx",
			code: 'import { toast } from "@/components/ui/toast";\nexport function notifySaved(undo: () => void) {\n  toast.success("Changes saved", {\n    description: "All changes synced",\n    action: { label: "Undo", onClick: undo },\n  });\n}',
		},
	],
	"app-window": [
		{
			name: "preview.tsx",
			code: 'import { AppWindow } from "@/components/ui/app-window";\nexport function Preview() {\n  return (\n    <AppWindow title="Preview" onClose={close} glass bodyClassName="p-5">\n      <p>Window content goes here.</p>\n    </AppWindow>\n  );\n}',
		},
		{
			name: "deploys-window.tsx",
			code: `"use client";

import { useState } from "react";
import { AppWindow } from "@/components/ui/app-window";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";

const views = ["Overview", "Activity", "Settings"];

export function DeploysWindow({ onClose }: { onClose: () => void }) {
  const [view, setView] = useState(views[0]);
  return (
    <AppWindow
      onClose={onClose}
      header={<SegmentedTabs label="Views" items={views} value={view} onChange={setView} />}
      bodyClassName="p-5"
    >
      <h2 className="font-medium">{view}</h2>
    </AppWindow>
  );
}`,
		},
	],
	"theme-toggle": [
		{
			name: "header.tsx",
			code: 'import { ThemeToggle } from "@/components/ui/theme-toggle";\nexport function Header() {\n  return <ThemeToggle />;\n}',
		},
	],
	cursor: [
		{
			name: "layout.tsx",
			code: 'import { CustomCursor } from "@/components/ui/custom-cursor";\nexport function Layout({ enabled }: { enabled: boolean }) {\n  return <>{enabled && <CustomCursor />}</>;\n}',
		},
	],
	"count-to": [
		{
			name: "stats.tsx",
			code: 'import { CountTo } from "@/components/ui/count-to";\nexport function Stats() {\n  return <CountTo to={99.9} decimals={1} suffix="%" />;\n}',
		},
	],
	reveal: [
		{
			name: "feature.tsx",
			code: 'import { Reveal } from "@/components/ui/reveal";\nexport function Feature() {\n  return (\n    <Reveal delay={0.1}>\n      <article>Rises into view on scroll.</article>\n    </Reveal>\n  );\n}',
		},
	],
	"avatar-group": [
		{
			name: "team.tsx",
			code: 'import { AvatarGroup } from "@/components/ui/avatar-group";\nexport function Team({ users }: { users: { alt: string; src?: string }[] }) {\n  return <AvatarGroup users={users} max={4} size="lg" />;\n}',
		},
	],
	quote: [
		{
			name: "testimonial.tsx",
			code: 'import { Avatar } from "@/components/ui/avatar";\nimport { Quote } from "@/components/ui/quote";\nexport function Testimonial() {\n  return (\n    <Quote\n      variant="card"\n      author="Adam Mickiewicz"\n      subtitle="Pan Tadeusz \u00B7 tr. G. R. Noyes"\n      avatar={<Avatar size="sm" alt="Adam Mickiewicz" />}\n      typewriter\n    >\n      Lithuania, my country, thou art like health; how much thou shouldst be prized only he can learn who has lost thee.\n    </Quote>\n  );\n}',
		},
	],
	breadcrumb: [
		{
			name: "nav-trail.tsx",
			code: 'import { Breadcrumb } from "@/components/ui/breadcrumb";\n\nexport function NavTrail({ post }: { post: { title: string } }) {\n  return (\n    <Breadcrumb\n      items={[\n        { label: "Home", href: "/" },\n        { label: "Blog", href: "/blog" },\n        { label: post.title },\n      ]}\n    />\n  );\n}',
		},
	],
	"button-group": [
		{
			name: "segmented-actions.tsx",
			code: 'import { Button } from "@/components/ui/button";\nimport { ButtonGroup } from "@/components/ui/button-group";\n\nexport function SegmentedActions() {\n  return (\n    <ButtonGroup>\n      <Button variant="outline" size="sm">Years</Button>\n      <Button variant="outline" size="sm">Months</Button>\n      <Button variant="default" size="sm">Days</Button>\n    </ButtonGroup>\n  );\n}',
		},
	],
	collapsible: [
		{
			name: "starred.tsx",
			code: 'import {\n  Collapsible,\n  CollapsibleContent,\n  CollapsibleTrigger,\n} from "@/components/ui/collapsible";\n\nexport function Starred({ repos }: { repos: string[] }) {\n  return (\n    <Collapsible>\n      <CollapsibleTrigger>Starred {repos.length} repositories</CollapsibleTrigger>\n      <CollapsibleContent className="grid gap-2">\n        {repos.map((r) => (\n          <div key={r}>{r}</div>\n        ))}\n      </CollapsibleContent>\n    </Collapsible>\n  );\n}',
		},
	],
	pagination: [
		{
			name: "posts-pager.tsx",
			// biome-ignore lint/suspicious/noTemplateCurlyInString: snippet source contains template literals
			code: 'import { Pagination } from "@/components/ui/pagination";\n\n// Server page: plain links, so paging works without JavaScript.\nexport function PostsPager({ page, total }: { page: number; total: number }) {\n  return <Pagination page={page} total={total} href={(p) => `/blog?page=${p}`} />;\n}',
		},
	],
	sidebar: [
		{
			name: "admin-layout.tsx",
			code: '"use client";\n\nimport { Home, Inbox, Settings } from "lucide-react";\nimport { usePathname } from "next/navigation";\nimport { Sidebar, SidebarLayout, SidebarTrigger } from "@/components/ui/sidebar";\n\nconst groups = [\n  {\n    label: "Server",\n    items: [\n      { label: "Overview", href: "/", icon: <Home /> },\n      { label: "Inbox", href: "/inbox", icon: <Inbox />, badge: 12 },\n    ],\n  },\n];\n\nexport function AdminLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <SidebarLayout className="h-dvh">\n      <Sidebar\n        label="Admin"\n        groups={groups}\n        footer={[{ label: "Settings", href: "/settings", icon: <Settings /> }]}\n        current={usePathname()}\n      />\n      <main className="min-w-0 flex-1">\n        <SidebarTrigger />\n        {children}\n      </main>\n    </SidebarLayout>\n  );\n}',
		},
	],
	typewriter: [
		{
			name: "headline.tsx",
			code: 'import { Typewriter } from "@/components/ui/typewriter";\n\nexport function Headline() {\n  return (\n    <h2>\n      Built for{" "}\n      <Typewriter\n        text={["clean details.", "accessible navigation.", "delightful springs."]}\n        speed={40}\n      />\n    </h2>\n  );\n}',
		},
	],
	"text-swap": [
		{
			name: "dynamic-tag.tsx",
			code: 'import { TextSwap } from "@/components/ui/text-swap";\n\nexport function DynamicTag() {\n  return (\n    <span className="font-medium">\n      Crafted with{" "}\n      <TextSwap items={["Next.js 16", "Tailwind CSS 4", "motion 14"]} direction="up" />\n    </span>\n  );\n}',
		},
	],
	"search-input": [
		{
			name: "member-search.tsx",
			code: `"use client";

import { useState } from "react";
import { SearchInput } from "@/components/ui/search-input";

export function MemberSearch({ members }: { members: string[] }) {
  const [query, setQuery] = useState("");
  const found = members.filter((m) => m.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <SearchInput value={query} onValueChange={setQuery} shortcut="/" label="Search members" placeholder="Search members…" />
      <ul>
        {found.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </>
  );
}`,
		},
	],
	field: [
		{
			name: "signup-form.tsx",
			code: `"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SignupForm() {
  const [error, setError] = useState<string>();
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get("email"));
        setError(email.includes("@") ? undefined : "Enter a valid email address.");
      }}
    >
      <Field label="Email" description="We never share it." error={error} required>
        <Input name="email" type="email" />
      </Field>
      <Button type="submit">Create account</Button>
    </form>
  );
}`,
		},
	],
	"input-group": [
		{
			name: "site-address.tsx",
			code: `import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";

export function SiteAddress() {
  return (
    <InputGroup>
      <InputGroupAddon>https://</InputGroupAddon>
      <Input aria-label="Site address" placeholder="labsui" className="px-0" />
      <InputGroupAddon align="end">.dev</InputGroupAddon>
    </InputGroup>
  );
}`,
		},
	],
	checkbox: [
		{
			name: "select-all.tsx",
			code: `"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function SelectAll({ items }: { items: string[] }) {
  const [on, setOn] = useState<string[]>([]);
  const all = on.length === items.length;
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="all" checked={all} indeterminate={on.length > 0 && !all} onCheckedChange={() => setOn(all ? [] : items)} />
      <Label htmlFor="all">Select all</Label>
    </div>
  );
}`,
		},
	],
	"radio-group": [
		{
			name: "plan-picker.tsx",
			code: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function PlanPicker() {
  return (
    <RadioGroup legend="Plan" name="plan" defaultValue="pro">
      <RadioGroupItem value="free" description="1 server, 50 clips a month.">Free</RadioGroupItem>
      <RadioGroupItem value="pro" description="10 servers, unlimited clips.">Pro</RadioGroupItem>
    </RadioGroup>
  );
}`,
		},
		{
			name: "shipping-picker.tsx",
			code: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function ShippingPicker() {
  return (
    <RadioGroup legend="Shipping" name="shipping" variant="card" defaultValue="courier" required>
      <RadioGroupItem value="locker" description="Parcel locker, 1-2 days." end="Free">Locker</RadioGroupItem>
      <RadioGroupItem value="courier" description="To your door, next day." end="$4.99">Courier</RadioGroupItem>
    </RadioGroup>
  );
}`,
		},
	],
	slider: [
		{
			name: "price-filter.tsx",
			code: `"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";

export function PriceFilter() {
  const [price, setPrice] = useState([40, 180]);
  return (
    <Field label="Price" description={\`$\${price[0]} – $\${price[1]}\`}>
      <Slider value={price} onValueChange={setPrice} min={0} max={250} step={5} name="price" />
    </Field>
  );
}`,
		},
	],
	"toggle-group": [
		{
			name: "view-switch.tsx",
			code: `"use client";

import { LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function ViewSwitch() {
  const [view, setView] = useState("grid");
  return (
    <ToggleGroup aria-label="View" value={view} onValueChange={setView}>
      <ToggleGroupItem value="grid" aria-label="Grid view"><LayoutGrid /></ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="List view"><List /></ToggleGroupItem>
    </ToggleGroup>
  );
}`,
		},
	],
	"native-select": [
		{
			name: "timezone-field.tsx",
			code: `import { Field } from "@/components/ui/field";
import { NativeSelect, NativeSelectGroup, NativeSelectOption } from "@/components/ui/native-select";

export function TimezoneField() {
  return (
    <Field label="Timezone" required>
      <NativeSelect name="zone" defaultValue="">
        <NativeSelectOption value="" disabled>Pick a timezone</NativeSelectOption>
        <NativeSelectGroup label="Europe">
          <NativeSelectOption value="Europe/Warsaw">Warsaw (CET)</NativeSelectOption>
          <NativeSelectOption value="Europe/London">London (GMT)</NativeSelectOption>
        </NativeSelectGroup>
      </NativeSelect>
    </Field>
  );
}`,
		},
	],
	"number-input": [
		{
			name: "cart-quantity.tsx",
			code: `"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { NumberInput } from "@/components/ui/number-input";

export function CartQuantity() {
  const [qty, setQty] = useState(1);
  return (
    <Field label="Quantity">
      <NumberInput value={qty} onValueChange={setQty} min={1} max={10} name="qty" />
    </Field>
  );
}`,
		},
	],
	meter: [
		{
			name: "storage.tsx",
			code: `import { Meter } from "@/components/ui/meter";

export function Storage() {
  return (
    <Meter
      label="Clip storage"
      valueText="71 GB of 100 GB"
      segments={[
        { label: "Clips", value: 48 },
        { label: "Thumbnails", value: 9 },
        { label: "Backups", value: 14 },
      ]}
    />
  );
}`,
		},
	],
	rating: [
		{
			name: "product-rating.tsx",
			code: `import { Rating } from "@/components/ui/rating";

export function ProductRating({ average, count }: { average: number; count: number }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Rating readOnly value={average} size="sm" />
      <span className="font-medium">{average}</span>
      <span className="text-muted-foreground">· {count} reviews</span>
    </div>
  );
}`,
		},
	],
	"relative-time": [
		{
			name: "mod-log-entry.tsx",
			code: `import { RelativeTime } from "@/components/ui/relative-time";

export function ModLogEntry({ text, at }: { text: string; at: Date }) {
  return (
    <li className="flex justify-between gap-3 text-sm">
      {text}
      <RelativeTime date={at} className="text-muted-foreground text-xs" />
    </li>
  );
}`,
		},
	],
	select: [
		{
			name: "role-picker.tsx",
			code: `"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";

const roles = [
  { value: "admin", label: "Admin" },
  { value: "moderator", label: "Moderator" },
  { value: "member", label: "Member" },
];

export function RolePicker() {
  const [role, setRole] = useState("member");
  return (
    <Field label="Role">
      <Select name="role" options={roles} value={role} onValueChange={setRole} />
    </Field>
  );
}`,
		},
	],
	popover: [
		{
			name: "clip-filters.tsx",
			code: `import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function ClipFilters() {
  return (
    <Popover>
      <PopoverTrigger variant="outline">Filters</PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <p className="font-medium text-sm">Filter clips</p>
        <Button size="sm">Apply</Button>
      </PopoverContent>
    </Popover>
  );
}`,
		},
	],
	tooltip: [
		{
			name: "format-toolbar.tsx",
			code: `import { Bold, Italic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export function FormatToolbar() {
  return (
    <div className="flex gap-1">
      <Tooltip content="Bold ⌘B">
        <Button variant="ghost" size="icon" aria-label="Bold"><Bold /></Button>
      </Tooltip>
      <Tooltip content="Italic ⌘I">
        <Button variant="ghost" size="icon" aria-label="Italic"><Italic /></Button>
      </Tooltip>
    </div>
  );
}`,
		},
	],
	"hover-card": [
		{
			name: "user-mention.tsx",
			code: `import { Avatar } from "@/components/ui/avatar";
import { HoverCard } from "@/components/ui/hover-card";

export function UserMention({ name, handle }: { name: string; handle: string }) {
  return (
    <HoverCard
      content={
        <div className="flex items-center gap-3">
          <Avatar alt={name} />
          <div className="grid">
            <span className="font-semibold text-sm">{name}</span>
            <span className="text-muted-foreground text-xs">@{handle}</span>
          </div>
        </div>
      }
    >
      <a href={"/u/" + handle}>@{handle}</a>
    </HoverCard>
  );
}`,
		},
	],
	"context-menu": [
		{
			name: "clip-card.tsx",
			code: `import { Copy, Play, Trash2 } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

export function ClipCard({ title, onDelete }: { title: string; onDelete: () => void }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger aria-label={title}>{title}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem><Play />Play</ContextMenuItem>
        <ContextMenuItem shortcut="⌘C"><Copy />Copy link</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive" onSelect={onDelete}><Trash2 />Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,
		},
	],
	alert: [
		{
			name: "token-warning.tsx",
			code: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function TokenWarning() {
  return (
    <Alert variant="warning" action={<Button size="sm" variant="outline">Renew</Button>}>
      <AlertTitle>Token expires in 2 days</AlertTitle>
      <AlertDescription>Renew it to keep the dashboard in sync.</AlertDescription>
    </Alert>
  );
}`,
		},
	],
	progress: [
		{
			name: "upload-progress.tsx",
			code: `import { Progress } from "@/components/ui/progress";

export function UploadProgress({ percent }: { percent?: number }) {
  // Pass no value while the size is unknown: the bar sweeps instead.
  return <Progress label="Uploading clip.mp4" value={percent} showValue />;
}`,
		},
	],
	empty: [
		{
			name: "no-clips.tsx",
			code: `import { Film, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";

export function NoClips() {
  return (
    <Empty bordered icon={<Film />} title="No clips yet" description="Upload a video from your computer.">
      <Button size="sm"><Upload />Upload clip</Button>
    </Empty>
  );
}`,
		},
	],
	"dropdown-menu": [
		{
			name: "clip-actions.tsx",
			code: `"use client";

import { Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ClipActions({ onDelete }: { onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger variant="ghost" size="icon" aria-label="Clip actions">
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem><Pencil />Rename</DropdownMenuItem>
        <DropdownMenuItem shortcut="⌘C"><Copy />Copy link</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={onDelete}><Trash2 />Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
		},
	],
	drawer: [
		{
			name: "cart-drawer.tsx",
			code: `import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function CartDrawer({ items }: { items: string[] }) {
  return (
    <Drawer>
      <DrawerTrigger variant="outline">Cart</DrawerTrigger>
      <DrawerContent side="right">
        <DrawerHeader>
          <DrawerTitle>Your cart</DrawerTitle>
          <DrawerDescription>{items.length} items</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose>Keep shopping</DrawerClose>
          <DrawerClose variant="default">Checkout</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,
		},
	],
	command: [
		{
			name: "site-palette.tsx",
			code: `"use client";

import { FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const pages = [
  { href: "/", title: "Home" },
  { href: "/blog", title: "Blog" },
  { href: "/clips", title: "Clips" },
];

export function SitePalette() {
  const router = useRouter();
  return (
    <CommandDialog shortcut="mod+k">
      <CommandInput placeholder="Search pages…" />
      <CommandList>
        <CommandEmpty>No pages found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map((p) => (
            <CommandItem key={p.href} onSelect={() => router.push(p.href)}><FileText />{p.title}</CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}`,
		},
	],
	tabs: [
		{
			name: "settings-tabs.tsx",
			code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SettingsTabs() {
  return (
    <Tabs defaultValue="account" variant="underline">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings</TabsContent>
      <TabsContent value="password">Password settings</TabsContent>
    </Tabs>
  );
}`,
		},
	],
	kbd: [
		{
			name: "shortcut-hint.tsx",
			code: `import { Kbd, KbdGroup } from "@/components/ui/kbd";

export function ShortcutHint() {
  return (
    <p>
      Press <KbdGroup keys={["⌘", "K"]} /> to search, <Kbd>Esc</Kbd> to close.
    </p>
  );
}`,
		},
	],
	separator: [
		{
			name: "profile-links.tsx",
			code: `import { Separator } from "@/components/ui/separator";

export function ProfileLinks() {
  return (
    <div>
      <div className="flex h-5 items-center gap-3 text-sm">
        <a href="/docs">Docs</a>
        <Separator orientation="vertical" />
        <a href="/blog">Blog</a>
      </div>
      <Separator label="or" className="my-4" />
    </div>
  );
}`,
		},
	],
	skeleton: [
		{
			name: "profile-skeleton.tsx",
			code: `import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton";

export function ProfileSkeleton() {
  return (
    <SkeletonGroup label="Loading profile" className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </SkeletonGroup>
  );
}`,
		},
	],
	table: [
		{
			name: "members-table.tsx",
			code: `"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Member = { name: string; messages: number };

export function MembersTable({ members }: { members: Member[] }) {
  const [dir, setDir] = useState<"ascending" | "descending">("descending");
  const rows = [...members].sort((a, b) =>
    dir === "ascending" ? a.messages - b.messages : b.messages - a.messages,
  );
  return (
    <Table striped>
      <TableHeader>
        <TableRow>
          <TableHead>Member</TableHead>
          <TableHead
            className="text-right"
            sort={dir}
            onSort={() => setDir(dir === "ascending" ? "descending" : "ascending")}
          >
            Messages
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((m) => (
          <TableRow key={m.name}>
            <TableCell className="font-medium">{m.name}</TableCell>
            <TableCell className="text-right tabular-nums">{m.messages}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`,
		},
	],
	"data-table": [
		{
			name: "members-data-table.tsx",
			code: `"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type DataTableColumn, DataTable } from "@/components/ui/data-table";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

type Member = { id: string; name: string; messages: number };

const columns: DataTableColumn<Member>[] = [
  { id: "name", header: "Member", accessor: (m) => m.name, sortable: true },
  {
    id: "messages",
    header: "Messages",
    accessor: (m) => m.messages,
    sortable: true,
    className: "text-right tabular-nums",
  },
];

export function MembersDataTable({
  members,
  onKick,
}: {
  members: Member[];
  onKick: (ids: string[]) => void;
}) {
  return (
    <DataTable
      label="Members"
      data={members}
      columns={columns}
      getRowId={(m) => m.id}
      rowLabel={(m) => m.name}
      defaultSort={{ id: "messages", dir: "descending" }}
      selectable
      toolbar={(selected) =>
        selected.length > 0 && (
          <Button size="sm" variant="destructive" onClick={() => onKick(selected.map((m) => m.id))}>
            Kick {selected.length}
          </Button>
        )
      }
      rowActions={(m) => (
        <DropdownMenuItem variant="destructive" onSelect={() => onKick([m.id])}>
          <Trash2 />
          Kick
        </DropdownMenuItem>
      )}
    />
  );
}`,
		},
	],
	"navigation-menu": [
		{
			name: "main-nav.tsx",
			code: `import { Bot, Clapperboard, ShoppingBag } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export function MainNav({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent className="w-80">
            <NavigationMenuLink href="/bot" icon={<Bot />} title="Discord bot" description="Moderation, logs and slash commands" />
            <NavigationMenuLink href="/clips" icon={<Clapperboard />} title="Clips" description="Record, trim and share highlights" />
            <NavigationMenuLink href="/shop" icon={<ShoppingBag />} title="Shop" description="Merch and server boosts" />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/blog" active={pathname.startsWith("/blog")}>
            Blog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`,
		},
	],
	menubar: [
		{
			name: "editor-menubar.tsx",
			code: `"use client";

import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";

export function EditorMenubar({ onNew, onExport }: { onNew: () => void; onExport: () => void }) {
  const [sidebar, setSidebar] = useState(true);
  return (
    <Menubar aria-label="Editor">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="⌘N" onSelect={onNew}>New clip</MenubarItem>
          <MenubarSeparator />
          <MenubarItem shortcut="⌘E" onSelect={onExport}>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
            Show sidebar
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,
		},
	],
	attachment: [
		{
			name: "clip-upload.tsx",
			code: `import { FileDropzone } from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { uploadClips } from "./actions";

// Picked and dropped files both land in the input, so the Server Action gets them.
export function ClipUpload() {
  return (
    <form action={uploadClips} className="grid gap-3">
      <FileDropzone name="clips" multiple accept="video/*" maxSize={500 * 1024 * 1024} required />
      <Button type="submit">Upload</Button>
    </form>
  );
}`,
		},
		{
			name: "attachments.tsx",
			code: `"use client";

import { Attachment, AttachmentList } from "@/components/ui/attachment";

type File = { id: string; name: string; size: number; type: string; progress?: number };

export function Attachments({ files, onRemove }: { files: File[]; onRemove: (id: string) => void }) {
  return (
    <AttachmentList aria-label="Attachments">
      {files.map((f) => (
        <Attachment
          key={f.id}
          name={f.name}
          size={f.size}
          type={f.type}
          progress={f.progress}
          onRemove={() => onRemove(f.id)}
        />
      ))}
    </AttachmentList>
  );
}`,
		},
		{
			name: "actions.ts",
			code: `"use server";

export async function uploadClips(formData: FormData) {
  const clips = formData.getAll("clips") as File[];

  console.log(clips.map((clip) => clip.name));
}`,
		},
	],
	stepper: [
		{
			name: "setup-wizard.tsx",
			code: `import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Stepper, StepperFooter, StepperList, StepperStep } from "@/components/ui/stepper";
import { createBot } from "./actions";

const steps = [
  { value: "server", title: "Server", description: "Where the bot will live." },
  { value: "bot", title: "Bot", description: "How members will see it." },
];

// Server page: steps are plain data and the form posts to a Server Action.
export default function SetupPage() {
  return (
    <Stepper steps={steps} action={createBot}>
      <StepperList />
      <StepperStep value="server">
        <Field label="Server ID" required>
          <Input name="serverId" pattern="[0-9]{17,20}" />
        </Field>
      </StepperStep>
      <StepperStep value="bot">
        <Field label="Display name" required>
          <Input name="botName" maxLength={32} />
        </Field>
      </StepperStep>
      <StepperFooter submitLabel="Create bot" />
    </Stepper>
  );
}`,
		},
		{
			name: "actions.ts",
			code: `"use server";

export async function createBot(formData: FormData) {
  const serverId = String(formData.get("serverId"));
  const botName = String(formData.get("botName"));

  console.log({ serverId, botName });
}`,
		},
	],
	calendar: [
		{
			name: "booking-calendar.tsx",
			code: `"use client";

import { useState } from "react";
import { Calendar, type DateRange } from "@/components/ui/calendar";

const weekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;

export function BookingCalendar() {
  const [stay, setStay] = useState<DateRange>({});
  return <Calendar mode="range" value={stay} onValueChange={setStay} isDisabled={weekend} />;
}`,
		},
	],
	"date-picker": [
		{
			name: "report-filters.tsx",
			code: `"use client";

import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";

const today = new Date();
const ago = (days: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - days);

// Submits period=2026-10-03/2026-10-09 with the form.
export function ReportFilters() {
  return (
    <Field label="Report period">
      <DatePicker
        mode="range"
        name="period"
        max={today}
        presets={[
          { label: "Last 7 days", value: { from: ago(6), to: today } },
          { label: "Last 30 days", value: { from: ago(29), to: today } },
        ]}
      />
    </Field>
  );
}`,
		},
	],
	confirm: [
		{
			name: "delete-project.tsx",
			code: `"use client";

import { Button } from "@/components/ui/button";
import { confirm } from "@/components/ui/confirm";
import { toast } from "@/components/ui/toast";

export function DeleteProject({ onDelete }: { onDelete: () => Promise<void> }) {
  return (
    <Button
      variant="destructive"
      onClick={async () => {
        const ok = await confirm({
          title: "Delete project?",
          description: "All clips are removed. This cannot be undone.",
          destructive: true,
        });
        if (ok) toast.promise(onDelete(), { loading: "Deleting…", success: "Deleted", error: "Failed" });
      }}
    >
      Delete project
    </Button>
  );
}`,
		},
		{
			name: "use-disclosure.tsx",
			code: `"use client";

import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/lib/use-disclosure";

// Open state for any overlay, opened from anywhere.
export function Cart() {
  const cart = useDisclosure();
  return (
    <>
      <Button onClick={cart.show}>Cart</Button>
      <Drawer {...cart.props}>
        <DrawerContent side="right">
          <DrawerTitle>Your cart</DrawerTitle>
        </DrawerContent>
      </Drawer>
    </>
  );
}`,
		},
	],
	chart: [
		{
			name: "revenue-chart.tsx",
			code: `import { Chart } from "@/components/ui/chart";

const revenue = [
  { month: "Jan", web: 4200, app: 2400 },
  { month: "Feb", web: 4600, app: 2900 },
  { month: "Mar", web: 5100, app: 3100 },
  { month: "Apr", web: 4800, app: 3600 },
];

// Server-safe to render: every prop is plain data.
export function RevenueChart() {
  return (
    <Chart
      type="bar"
      stacked
      label="Revenue by channel"
      data={revenue}
      index="month"
      series={[
        { key: "web", label: "Web" },
        { key: "app", label: "App" },
      ]}
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
    />
  );
}`,
		},
	],
	carousel: [
		{
			name: "project-gallery.tsx",
			code: `import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type Project = { slug: string; title: string; cover: string };

// Slides scroll natively (touch, trackpad, no JS); buttons, dots and drag spring.
export function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <Carousel label="Projects">
      <CarouselContent className="sm:[--per-view:2] lg:[--per-view:3]">
        {projects.map((p) => (
          <CarouselItem key={p.slug}>
            <AspectRatio ratio={16 / 9} className="rounded-xl">
              <img src={p.cover} alt={p.title} />
            </AspectRatio>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}`,
		},
	],
	marker: [
		{
			name: "transcript-line.tsx",
			code: `import { Highlight, Marker } from "@/components/ui/marker";

export function Pitch() {
  return (
    <p>
      Clips that are <Marker draw>short</Marker> get shared{" "}
      <Marker draw delay={0.3} color="green">
        three times more
      </Marker>
      .
    </p>
  );
}

// Search hits in a transcript line; query can be one term or several.
export function TranscriptLine({ text, query }: { text: string; query: string }) {
  return <Highlight text={text} query={query} />;
}`,
		},
	],
	code: [
		{
			name: "server-snippet.tsx",
			code: `import { Code } from "@/components/ui/code";

const server = \`import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";

new Elysia()
  .use(cors())
  .post("/clips", ({ body }) => body, {
    body: t.Object({ title: t.String() }),
  })
  .listen(3000);\`;

export function ServerSnippet() {
  return (
    <Code
      code={server}
      language="ts"
      lineNumbers
      highlight={[[6, 8]]}
      marks={["t.Object", { line: 9, start: 2, end: 15 }]}
      notes={{ 2: "Remember to add it: bun add @elysiajs/cors" }}
    />
  );
}`,
		},
		{
			name: "excerpt.tsx",
			code: `import { Code } from "@/components/ui/code";

// An excerpt from line 42 of a file: numbers, highlights and notes use the shown numbers.
export function Excerpt({ code }: { code: string }) {
  return <Code code={code} language="ts" lineNumbers={42} highlight={[44]} />;
}`,
		},
	],
	terminal: [
		{
			name: "install.tsx",
			code: `import { Terminal } from "@/components/ui/terminal";

// Server-safe props: the lines are plain data. Copy grabs just the commands.
export function Install() {
  return (
    <Terminal
      typing
      lines={[
        { kind: "command", text: "bun add motion lucide-react" },
        { kind: "success", text: "2 packages installed [612ms]" },
      ]}
    />
  );
}`,
		},
		{
			name: "bot-log.tsx",
			code: `"use client";

import { useEffect, useState } from "react";
import { type TerminalLine, Terminal } from "@/components/ui/terminal";

export function BotLog({ url }: { url: string }) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  useEffect(() => {
    const source = new EventSource(url);
    source.onmessage = (e) => setLines((ls) => [...ls, JSON.parse(e.data)].slice(-500));
    return () => source.close();
  }, [url]);
  return <Terminal title="bot.log" log lines={lines} copyText={false} bodyClassName="h-80" />;
}`,
		},
	],
	timeline: [
		{
			name: "changelog.tsx",
			code: `import { GitMerge, Rocket } from "lucide-react";
import { Timeline, TimelineItem } from "@/components/ui/timeline";

export function Changelog() {
  return (
    <Timeline>
      <TimelineItem
        icon={<Rocket />}
        variant="active"
        time="Oct 21, 2026"
        dateTime="2026-10-21"
        title="v0.3 released"
      >
        Table, Input OTP, Timeline, Spinner and Aspect ratio.
      </TimelineItem>
      <TimelineItem icon={<GitMerge />} time="Oct 18, 2026" dateTime="2026-10-18" title="Merged #128" />
      <TimelineItem time="Sep 2, 2026" title="Project started" />
    </Timeline>
  );
}`,
		},
	],
	spinner: [
		{
			name: "syncing.tsx",
			code: `import { Spinner } from "@/components/ui/spinner";

export function Syncing() {
  // label="" silences the spinner; the text next to it is the status.
  return (
    <div className="flex items-center gap-2 text-sm">
      <Spinner label="" />
      <span role="status">Syncing 3 servers…</span>
    </div>
  );
}`,
		},
	],
	"input-otp": [
		{
			name: "two-factor.tsx",
			code: `"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { InputOTP } from "@/components/ui/input-otp";

export function TwoFactor({ verify }: { verify: (code: string) => Promise<boolean> }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [verified, setVerified] = useState(false);
  return (
    <Field label="Verification code" error={error}>
      <InputOTP
        name="code"
        groups={[3, 3]}
        value={code}
        onValueChange={(v) => {
          setCode(v);
          setError(undefined);
        }}
        verified={verified}
        onComplete={async (v) => {
          if (await verify(v)) setVerified(true);
          else setError("That code is not right.");
        }}
      />
    </Field>
  );
}`,
		},
	],
	"aspect-ratio": [
		{
			name: "clip-thumb.tsx",
			code: `import { AspectRatio } from "@/components/ui/aspect-ratio";

export function ClipThumb({ src, title }: { src: string; title: string }) {
  return (
    <AspectRatio ratio={9 / 16} className="w-40 rounded-xl border">
      <img src={src} alt={title} />
    </AspectRatio>
  );
}`,
		},
	],
	combobox: [
		{
			name: "channel-picker.tsx",
			code: `"use client";

import { Hash } from "lucide-react";
import { useState } from "react";
import { Combobox } from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";

export function ChannelPicker({ channels }: { channels: string[] }) {
  const [channel, setChannel] = useState("");
  return (
    <Field label="Post clips to">
      <Combobox
        name="channel"
        options={channels.map((c) => ({ value: c, label: c, icon: <Hash /> }))}
        value={channel}
        onValueChange={setChannel}
        placeholder="Pick a channel…"
      />
    </Field>
  );
}`,
		},
		{
			name: "role-picker.tsx",
			code: `"use client";

import { useState } from "react";
import { Combobox } from "@/components/ui/combobox";

const roles = [
  { value: "admin", label: "Admin", keywords: ["owner"] },
  { value: "moderator", label: "Moderator", keywords: ["mod"] },
  { value: "member", label: "Member" },
];

export function RolePicker() {
  const [picked, setPicked] = useState<string[]>([]);
  return (
    <Combobox
      multiple
      aria-label="Roles"
      options={roles}
      value={picked}
      onValueChange={setPicked}
      placeholder="Add roles…"
    />
  );
}`,
		},
	],
	"tag-input": [
		{
			name: "clip-tags.tsx",
			code: `"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { TagInput } from "@/components/ui/tag-input";

export function ClipTags() {
  const [tags, setTags] = useState<string[]>([]);
  return (
    <Field label="Tags" description="Enter or comma to add.">
      <TagInput
        name="tags"
        value={tags}
        onValueChange={setTags}
        max={5}
        validate={(t) => t.length <= 24}
        placeholder="Add a tag…"
      />
    </Field>
  );
}`,
		},
	],
	"scroll-area": [
		{
			name: "mod-log.tsx",
			code: `import { ScrollArea } from "@/components/ui/scroll-area";

export function ModLog({ entries }: { entries: { id: string; text: string }[] }) {
  return (
    <ScrollArea aria-label="Moderation log" className="h-64 rounded-xl border bg-card">
      <ol className="divide-y px-4">
        {entries.map((e) => (
          <li key={e.id} className="py-2.5 text-sm">
            {e.text}
          </li>
        ))}
      </ol>
    </ScrollArea>
  );
}`,
		},
		{
			name: "jump-to-latest.tsx",
			code: `"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export function LiveLog({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);

  return (
    <div className="grid gap-3">
      <ScrollArea viewportRef={viewport} aria-label="Live log" className="h-64 rounded-xl border">
        {children}
      </ScrollArea>
      <Button
        variant="outline"
        onClick={() => viewport.current?.scrollTo({ top: viewport.current.scrollHeight })}
      >
        Jump to latest
      </Button>
    </div>
  );
}`,
		},
	],
	resizable: [
		{
			name: "admin-layout.tsx",
			code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

export function AdminLayout({ nav, log, children }: {
  nav: React.ReactNode;
  log: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <ResizablePanelGroup
      className="h-dvh"
      onLayout={(sizes) => {
        document.cookie = \`layout=\${JSON.stringify(sizes)}; path=/\`;
      }}
    >
      <ResizablePanel defaultSize={22} minSize={15} maxSize={40} collapsible>
        {nav}
      </ResizablePanel>
      <ResizableHandle aria-label="Resize navigation" withHandle />
      <ResizablePanel>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={70}>{children}</ResizablePanel>
          <ResizableHandle aria-label="Resize log" />
          <ResizablePanel minSize={15} collapsible>
            {log}
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
		},
	],
	"accent-picker": [
		{
			name: "appearance-settings.tsx",
			code: `import { AccentPicker } from "@/components/ui/accent-picker";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function AppearanceSettings() {
  return (
    <section aria-labelledby="appearance" className="grid gap-3">
      <h2 id="appearance" className="font-medium">Appearance</h2>
      <div className="flex items-center justify-between">
        <span className="text-sm">Theme</span>
        <ThemeToggle />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">Accent color</span>
        <AccentPicker />
      </div>
    </section>
  );
}`,
		},
		{
			name: "header-actions.tsx",
			code: `import { AccentPicker } from "@/components/ui/accent-picker";
import { ThemeToggle } from "@/components/ui/theme-toggle";

// A dot in the current color; the others slide out over what sits to its left.
export function HeaderActions() {
  return (
    <div className="ml-auto flex items-center gap-2">
      <AccentPicker folded />
      <ThemeToggle />
    </div>
  );
}`,
		},
		{
			name: "brand-accent.ts",
			code: `import { setAccent } from "@/lib/theme";

// One of the presets, persisted and applied before paint on the next visit:
setAccent("green");

// Or your own color, in CSS: :root { --accent-hue: 160; --accent-chroma: 0.15; }`,
		},
	],
	pricing: [
		{
			name: "pricing-page.tsx",
			code: `import { Pricing } from "@/components/blocks/pricing";
import { Button } from "@/components/ui/button";

export function PricingPage() {
  return (
    <Pricing
      currency="EUR"
      locale="de-DE"
      periods={[
        { value: "monthly", label: "Monthly", priceNote: "/ month" },
        { value: "yearly", label: "Yearly", note: "−20%", priceNote: "/ month" },
      ]}
      plans={[
        {
          name: "Starter",
          description: "For side projects.",
          price: { monthly: 0, yearly: 0 },
          features: ["1 project", "Community support"],
          cta: <Button variant="outline" className="w-full">Start free</Button>,
        },
        {
          name: "Team",
          description: "For small teams shipping weekly.",
          price: { monthly: 12, yearly: 9.99 },
          features: ["10 projects", "Roles and audit log", "Email support"],
          featured: true,
          badge: "Popular",
          cta: <Button className="w-full">Start 14-day trial</Button>,
        },
      ]}
    />
  );
}`,
		},
		{
			name: "rank-shop.tsx",
			code: `"use client";

import { Pricing } from "@/components/blocks/pricing";
import { Button } from "@/components/ui/button";

// A rank for 30 days, 90 days or forever works like monthly and yearly.
export function RankShop({ onBuy }: { onBuy: (rank: string, period: string) => void }) {
  return (
    <Pricing
      label="Rank duration"
      currency="PLN"
      locale="pl-PL"
      lowestPriceLabel="Najniższa cena z 30 dni przed obniżką"
      periods={[
        { value: "30", label: "30 days", priceNote: "for 30 days" },
        { value: "90", label: "90 days", priceNote: "for 90 days" },
        { value: "forever", label: "Forever", priceNote: "forever" },
      ]}
      plans={[
        {
          name: "Gold",
          price: { 30: 19.99, 90: 49.99, forever: 129 },
          // During a promotion only: the app owns the price history.
          compareAt: { forever: 149 },
          lowestPrice: { forever: 149 },
          features: ["Gold name colour", "Cosmetic trail"],
          cta: (period) => (
            <Button className="w-full" onClick={() => onBuy("gold", period)}>
              Buy Gold
            </Button>
          ),
        },
      ]}
    />
  );
}`,
		},
	],
	"plan-card": [
		{
			name: "rank-cards.tsx",
			code: `import { PlanCard, PlanGrid } from "@/components/blocks/plan-card";
import { buttonVariants } from "@/components/ui/button-variants";

export function RankCards() {
  return (
    <PlanGrid>
      <PlanCard
        name="Iron"
        price={9.99}
        note="for 30 days"
        features={["Iron name colour"]}
        cta={<a className={buttonVariants({ variant: "outline", className: "w-full" })} href="/buy/iron">Buy</a>}
      />
      <PlanCard
        name="Gold"
        price={129}
        compareAt={149}
        lowestPrice={149}
        note="forever"
        badge="Sale"
        featured
        features={["Gold name colour", "Cosmetic trail"]}
        cta={<a className={buttonVariants({ className: "w-full" })} href="/buy/gold">Buy</a>}
      />
    </PlanGrid>
  );
}`,
		},
	],
	"message-list": [
		{
			name: "chat.tsx",
			code: `"use client";

import { MessageComposer } from "@/components/blocks/message-composer";
import { MessageList } from "@/components/blocks/message-list";
import { MessageBubble } from "@/components/ui/message-bubble";

type Message = { id: string; from: "user" | "assistant"; text: string };

type ChatProps = {
  messages: Message[];
  replying: boolean;
  hasOlder: boolean;
  loadOlder: () => Promise<void>;
  send: (text: string) => Promise<void>;
  stop: () => void;
};

export function Chat({ messages, replying, hasOlder, loadOlder, send, stop }: ChatProps) {
  const newest = messages.at(-1);
  const lastSent = messages.findLast((message) => message.from === "user");

  return (
    <div className="flex h-dvh flex-col gap-3 p-3">
      <MessageList
        className="flex-1"
        hasOlder={hasOlder}
        onLoadOlder={loadOlder}
        jumpKey={lastSent?.id}
        announcement={!replying && newest?.from === "assistant" ? newest.text : undefined}
      >
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            from={message.from}
            streaming={replying && message === newest && message.from === "assistant"}
          >
            {message.text}
          </MessageBubble>
        ))}
      </MessageList>

      <MessageComposer onSend={send} busy={replying} onStop={stop} />
    </div>
  );
}`,
		},
	],
	"message-composer": [
		{
			name: "prompt-box.tsx",
			code: `"use client";

import { useState } from "react";
import { MessageComposer } from "@/components/blocks/message-composer";
import { Attachment, AttachmentList } from "@/components/ui/attachment";

export function PromptBox({ send }: { send: (text: string, files: File[]) => Promise<void> }) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  return (
    <MessageComposer
      placeholder="Write a prompt"
      sendKey="mod+enter"
      value={text}
      onValueChange={setText}
      canSend={text.trim() !== "" || files.length > 0}
      onSend={async (message) => {
        await send(message, files);
        setFiles([]);
      }}
      onFiles={(added) => setFiles((current) => [...current, ...added])}
    >
      {files.length > 0 && (
        <AttachmentList>
          {files.map((file) => (
            <Attachment
              key={file.name}
              name={file.name}
              size={file.size}
              type={file.type}
              onRemove={() => setFiles((current) => current.filter((item) => item !== file))}
            />
          ))}
        </AttachmentList>
      )}
    </MessageComposer>
  );
}`,
		},
	],
	testimonial: [
		{
			name: "customer-quote.tsx",
			code: `import { Testimonial } from "@/components/blocks/testimonial";

const customers = ["Wade Warren", "Esther Howard", "Guy Hawkins", "Robert Fox"].map(
  (alt) => ({ alt }),
);

export function CustomerQuote() {
  return (
    <Testimonial
      author="Jane Cooper"
      subtitle="Head of Support, Northwind"
      avatar="/team/jane.png"
      others={customers}
      othersLabel="and 1,200 other teams"
    >
      We moved every ticket view into one dashboard and cut our reply time in half.
    </Testimonial>
  );
}`,
		},
	],
	"stats-strip": [
		{
			name: "landing-stats.tsx",
			code: `import { StatsStrip } from "@/components/blocks/stats-strip";

export function LandingStats({ users, uptime }: { users: number; uptime: number }) {
  return (
    <StatsStrip
      stats={[
        { label: "Active users", value: users, hint: "last 30 days" },
        { label: "Uptime", value: uptime, suffix: "%", decimals: 2 },
        { label: "Requests", value: 2.4, suffix: "M", decimals: 1 },
      ]}
    />
  );
}`,
		},
	],
	"product-card": [
		{
			name: "product-grid.tsx",
			code: `import { ProductCard } from "@/components/blocks/product-card";

type Product = {
  id: string;
  name: string;
  price: number;
  compareAt?: number;
  lowestPrice?: number;
  rating?: number;
  reviews?: number;
  stock: number;
  images: string[];
};

export function ProductGrid({
  products,
  onAdd,
}: {
  products: Product[];
  onAdd: (id: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          name={p.name}
          price={p.price}
          compareAt={p.compareAt}
          lowestPrice={p.lowestPrice}
          badge={p.compareAt ? "Sale" : undefined}
          rating={p.rating}
          ratingNote={p.reviews ? \`\${p.reviews} reviews\` : undefined}
          soldOut={p.stock === 0}
          href={\`/products/\${p.id}\`}
          media={p.images.map((src) => <img key={src} src={src} alt="" />)}
          onAddToCart={() => onAdd(p.id)}
        />
      ))}
    </div>
  );
}`,
		},
	],
	pager: [
		{
			name: "docs-pager.tsx",
			code: `import { Pager } from "@/components/ui/pager";

export function DocsPager() {
  return (
    <Pager
      label="More guides"
      previous={{ title: "Install", href: "/docs/install" }}
      next={{ title: "Theming", href: "/docs/theming" }}
    />
  );
}`,
		},
	],
	"table-of-contents": [
		{
			name: "docs-page.tsx",
			code: `import { Prose } from "@/components/ui/prose";
import { TableOfContents } from "@/components/ui/table-of-contents";

const sections = [
  { id: "install", label: "Install" },
  { id: "options", label: "Options" },
  { id: "defaults", label: "Defaults", level: 3 },
  { id: "faq", label: "FAQ" },
];

export function DocsPage() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem]">
      <Prose as="article">
        <h2 id="install">Install</h2>
        <p>Long text…</p>
        <h2 id="options">Options</h2>
        <p>Long text…</p>
        <h3 id="defaults">Defaults</h3>
        <p>Long text…</p>
        <h2 id="faq">FAQ</h2>
        <p>Short text.</p>
      </Prose>

      <aside className="max-lg:hidden">
        <TableOfContents
          items={sections}
          className="sticky top-24 max-h-[calc(100dvh-7rem)]"
        />
      </aside>
    </div>
  );
}`,
		},
	],
	"props-table": [
		{
			name: "retry-options.tsx",
			code: `import { PropsTable } from "@/components/ui/props-table";

export function RetryOptions() {
  return (
    <PropsTable
      label="Retry options"
      labels={{ name: "Option" }}
      rows={[
        {
          name: "signal",
          type: "AbortSignal",
          required: true,
          description: "Stops waiting between tries.",
        },
        {
          name: "attempts",
          type: "number",
          default: "3",
          description: "Tries before giving up.",
        },
      ]}
    />
  );
}`,
		},
	],
	"post-card": [
		{
			name: "blog-list.tsx",
			code: `import { PostCard } from "@/components/blocks/post-card";

export function BlogList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <PostCard
        as="h2"
        title="Keeping clips after a match"
        href="/blog/keeping-clips"
        time="Oct 21, 2026"
        dateTime="2026-10-21"
        meta="6 min read"
        excerpt="Where clips go once a match ends and how long they stay."
        tags={["Guides"]}
        media={<img src="/covers/clips.jpg" alt="" />}
      />
      <PostCard
        as="h2"
        title="Why we moved to one spring"
        href="/blog/one-spring"
        time="Sep 3, 2026"
        dateTime="2026-09-03"
        excerpt="A text-only post needs no cover."
      />
    </div>
  );
}`,
		},
		{
			name: "project.tsx",
			code: `import { PostCard } from "@/components/blocks/post-card";

export function Project() {
  return (
    <PostCard
      title="Harbor booking"
      href="/work/harbor"
      time="2026"
      meta="Client work"
      excerpt="A booking flow for a small marina."
      tags={["Next.js", "Postgres"]}
      action={<a className="text-sm underline" href="https://example.com/harbor">Source</a>}
    />
  );
}`,
		},
	],
	"comparison-table": [
		{
			name: "laptops.tsx",
			code: `import { ComparisonTable } from "@/components/blocks/comparison-table";
import { buttonVariants } from "@/components/ui/button-variants";

export function Laptops() {
  return (
    <ComparisonTable
      label="Laptops compared"
      stickyTop="3.5rem"
      items={[
        { id: "lumen", name: "Lumen 13", details: "$899" },
        {
          id: "harbor",
          name: "Harbor 15",
          details: "$1,399",
          badge: "Popular",
          featured: true,
          action: <a className={buttonVariants({ size: "sm" })} href="/buy/harbor">Buy</a>,
        },
      ]}
      groups={[
        {
          label: "Display",
          rows: [
            { label: "Size", values: { lumen: "13.3 in", harbor: "15.6 in" } },
            { label: "Touch screen", values: { lumen: false, harbor: true } },
          ],
        },
        {
          label: "Ports",
          rows: [{ label: "USB-C", values: { lumen: 2, harbor: 2 } }],
        },
      ]}
    />
  );
}`,
		},
		{
			name: "own-cells.tsx",
			code: `import { ComparisonTable } from "@/components/blocks/comparison-table";
import { Badge } from "@/components/ui/badge";

// Your own nodes can't be compared, so say whether the row differs.
export function Support() {
  return (
    <ComparisonTable
      items={[
        { id: "iron", name: "Iron" },
        { id: "gold", name: "Gold" },
      ]}
      groups={[
        {
          label: "Support",
          rows: [
            {
              label: "Reply within",
              differs: true,
              values: { iron: <Badge variant="secondary">48 h</Badge>, gold: <Badge>4 h</Badge> },
            },
          ],
        },
      ]}
    />
  );
}`,
		},
	],
	"product-gallery": [
		{
			name: "product-photos.tsx",
			code: `import { ProductGallery } from "@/components/blocks/product-gallery";

type Photo = { src: string; thumb: string; alt: string };

export function ProductPhotos({ name, photos }: { name: string; photos: Photo[] }) {
  return (
    <ProductGallery
      label={\`\${name} photos\`}
      media={photos.map((photo) => <img key={photo.src} src={photo.src} alt={photo.alt} />)}
      thumbnails={photos.map((photo) => <img key={photo.thumb} src={photo.thumb} alt="" />)}
    />
  );
}`,
		},
	],
	cart: [
		{
			name: "shop.tsx",
			code: `"use client";

import { useState } from "react";
import { CartLine, CartList, OrderSummary } from "@/components/blocks/cart";
import { ProductCard } from "@/components/blocks/product-card";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useDisclosure } from "@/lib/use-disclosure";

type Product = { id: string; name: string; price: number; image: string };

export function Shop({ products, onCheckout }: { products: Product[]; onCheckout: () => void }) {
  // One Drawer for the page. Adding opens it; call toast() there instead to stay on the page.
  const cart = useDisclosure();
  const [lines, setLines] = useState<Record<string, number>>({});
  const inCart = products.filter((product) => lines[product.id]);
  const total = inCart.reduce((sum, product) => sum + product.price * (lines[product.id] ?? 0), 0);

  const setQuantity = (id: string, quantity: number) =>
    setLines((current) => ({ ...current, [id]: quantity }));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            media={[<img key={product.image} src={product.image} alt="" />]}
            onAddToCart={() => {
              setQuantity(product.id, (lines[product.id] ?? 0) + 1);
              cart.show();
            }}
          />
        ))}
      </div>

      <Drawer {...cart.props}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Your cart</DrawerTitle>
          </DrawerHeader>

          <DrawerBody>
            <CartList>
              {inCart.map((product) => (
                <CartLine
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  quantity={lines[product.id]}
                  media={<img src={product.image} alt="" />}
                  onQuantityChange={(quantity) => setQuantity(product.id, quantity)}
                  onRemove={() => setQuantity(product.id, 0)}
                />
              ))}
            </CartList>
          </DrawerBody>

          <DrawerFooter className="border-t">
            <OrderSummary
              className="w-full"
              lines={[{ label: "Shipping", amount: "Free" }]}
              total={total}
              // Payment and delivery plug in here: your app owns them.
              action={<Button className="w-full" onClick={onCheckout}>Checkout</Button>}
            />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}`,
		},
	],
	"clip-card": [
		{
			name: "clip-list.tsx",
			code: `import { ClipCard } from "@/components/blocks/clip-card";
import { ContextMenuItem, ContextMenuSeparator } from "@/components/ui/context-menu";

type Clip = { id: string; title: string; duration: string; thumb: string; watched: number };

export function ClipList({
  clips,
  onPlay,
  onDelete,
}: {
  clips: Clip[];
  onPlay: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {clips.map((c) => (
        <ClipCard
          key={c.id}
          title={c.title}
          duration={c.duration}
          watched={c.watched}
          thumbnail={<img src={c.thumb} alt="" />}
          actions={
            <>
              <ContextMenuItem onSelect={() => onPlay(c.id)}>Play</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive" onSelect={() => onDelete(c.id)}>
                Delete
              </ContextMenuItem>
            </>
          }
        />
      ))}
    </div>
  );
}`,
		},
	],
	"stat-tile": [
		{
			name: "revenue-tile.tsx",
			code: `import { StatTile } from "@/components/blocks/stat-tile";

export function RevenueTile({ months }: { months: { month: string; value: number }[] }) {
  return (
    <StatTile
      label="Revenue"
      value="$48,290"
      delta={12.5}
      period="vs last month"
      data={months}
      index="month"
      dataKey="value"
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
    />
  );
}`,
		},
		{
			name: "error-rate-tile.tsx",
			code: `import { StatTile } from "@/components/blocks/stat-tile";

// invert: going down is the good news here, so a negative delta is green.
export function ErrorRateTile({ weeks }: { weeks: { week: string; value: number }[] }) {
  return (
    <StatTile
      label="Error rate"
      value="0.42%"
      delta={-18}
      invert
      period="vs last week"
      data={weeks}
      index="week"
      format={{ style: "percent", maximumFractionDigits: 2 }}
    />
  );
}`,
		},
	],
	changelog: [
		{
			name: "changelog-page.tsx",
			code: `import { Changelog } from "@/components/blocks/changelog";

export function ChangelogPage() {
  return (
    <Changelog
      releases={[
        {
          version: "v2.1",
          title: "Faster search",
          date: "Oct 24, 2026",
          dateTime: "2026-10-24",
          changes: [
            { type: "new", text: "Search across every project from the command palette." },
            { type: "improved", text: "Results show up as you type." },
          ],
          shortcut: ["⌘", "K"],
        },
        {
          version: "v2.0",
          title: "Teams",
          date: "Oct 3, 2026",
          dateTime: "2026-10-03",
          changes: [{ type: "fixed", text: "Invites no longer expire early." }],
        },
      ]}
    />
  );
}`,
		},
	],
	newsletter: [
		{
			name: "release-notes-signup.tsx",
			code: `"use client";

import { Newsletter } from "@/components/blocks/newsletter";

export function ReleaseNotesSignup() {
  return (
    <Newsletter
      title="Release notes in your inbox"
      description="One email per release. Unsubscribe any time."
      successMessage="Check your inbox to confirm."
      onSubscribe={async (email) => {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          body: JSON.stringify({ email }),
        });
        // A rejection shows its message as an error toast.
        if (!res.ok) throw new Error("Could not subscribe, try again later.");
      }}
    />
  );
}`,
		},
	],
	"site-header": [
		{
			name: "header.tsx",
			code: `import { BookOpen, Gauge } from "lucide-react";
import { SiteHeader } from "@/components/blocks/site-header";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header({ pathname }: { pathname: string }) {
  return (
    <SiteHeader
      brand={<a href="/">Acme</a>}
      current={pathname}
      nav={[
        {
          label: "Product",
          items: [
            { title: "Dashboard", href: "/dashboard", icon: <Gauge />, description: "Usage at a glance" },
            { title: "Docs", href: "/docs", icon: <BookOpen />, description: "Guides and API reference" },
          ],
        },
        { label: "Blog", href: "/blog" },
        { label: "Pricing", href: "/pricing" },
      ]}
      actions={
        <>
          <ThemeToggle />
          <Button size="sm">Sign in</Button>
        </>
      }
    />
  );
}`,
		},
	],
	"site-footer": [
		{
			name: "footer.tsx",
			code: `import { SiteFooter } from "@/components/blocks/site-footer";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Footer() {
  return (
    <SiteFooter
      brand={<a href="/">Acme</a>}
      description="Clips, bots and merch for game communities."
      actions={<ThemeToggle />}
      columns={[
        {
          title: "Product",
          links: [
            { label: "Clips", href: "/clips" },
            { label: "Shop", href: "/shop" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "About", href: "/about" },
            { label: "Blog", href: "/blog" },
          ],
        },
      ]}
      legal="© 2026 Acme"
    />
  );
}`,
		},
	],
	hero: [
		{
			name: "landing.tsx",
			code: `import { Hero } from "@/components/blocks/hero";
import { buttonVariants } from "@/components/ui/button-variants";

export function Landing() {
  return (
    <Hero
      title="Every clip your server remembers"
      description="Record, trim and share highlights without leaving the match."
      actions={
        <a className={buttonVariants()} href="/start">
          Start recording
        </a>
      }
      media={<img src="/clips.png" alt="A wall of match highlights" />}
    />
  );
}`,
		},
	],
	prose: [
		{
			name: "post.tsx",
			code: `import { Prose } from "@/components/ui/prose";

// Children: an MDX body, or your own markup.
export function Post() {
  return (
    <Prose as="article">
      <h2>Keeping clips after a match</h2>
      <p>Clips stay on your server until you delete them.</p>
    </Prose>
  );
}

// Rendered Markdown: sanitize it first if users wrote any of it.
export function RenderedPost({ html }: { html: string }) {
  return <Prose as="article" dangerouslySetInnerHTML={{ __html: html }} />;
}`,
		},
	],
};
