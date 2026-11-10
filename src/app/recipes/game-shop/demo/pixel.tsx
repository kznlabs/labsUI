import { cn } from "@/lib/utils";

/** Palette shared by every icon. "." is transparent. */
const palette: Record<string, string> = {
	o: "#120e1f",
	w: "#ffffff",
	y: "#ffd23f",
	Y: "#d9961a",
	r: "#ff4d57",
	R: "#a8213f",
	g: "#dfe6f3",
	G: "#7f8aa6",
	b: "#5ad1ff",
	B: "#1f7fc4",
	n: "#a86a32",
	N: "#6b3f1c",
	l: "#7fe05a",
	L: "#2f9e44",
	p: "#c79bff",
	P: "#7440c8",
};

const art = {
	sword: [
		".....oo.....",
		"....owgo....",
		"....owGo....",
		"....owGo....",
		"....owGo....",
		"....owGo....",
		"....owGo....",
		"..ooYYYYoo..",
		"..oYYYYYYo..",
		"....onNo....",
		"....onNo....",
		".....oo.....",
	],
	shield: [
		"..oooooooo..",
		".owwbbbbbbo.",
		".owbbbbbbBo.",
		".obbbyybbBo.",
		".obbbyybbBo.",
		".obbbbbbbBo.",
		"..obbbbbBo..",
		"..obbbbBBo..",
		"...obbBBo...",
		"....obBo....",
		".....oo.....",
		"............",
	],
	crown: [
		"............",
		"............",
		".o...oo...o.",
		"oyo.oyyo.oyo",
		"oyyooyyooyyo",
		"oyyyyyyyyyyo",
		"oyyyyrryyyyo",
		"oyyyyyyyyyyo",
		"oYYYYYYYYYYo",
		".oooooooooo.",
		"............",
		"............",
	],
	chest: [
		"............",
		"..oooooooo..",
		".onnnnnnnno.",
		".onNNNNNNno.",
		".onnnnnnnno.",
		".ooooyyoooo.",
		".onnnYYnnno.",
		".onnnnnnnno.",
		".onNNNNNNno.",
		".onnnnnnnno.",
		"..oooooooo..",
		"............",
	],
	coin: [
		"............",
		"....oooo....",
		"..ooyyyyoo..",
		".oyywwyyyYo.",
		".oywyyyyyYo.",
		".oyyyYYyyYo.",
		".oyyyYYyyYo.",
		".oyyyyyyyYo.",
		"..ooyyYYoo..",
		"....oooo....",
		"............",
		"............",
	],
	potion: [
		"....oooo....",
		"....owwo....",
		"....owwo....",
		"...oowwoo...",
		"..owpppppPo.",
		".owppppppPPo",
		".opppwpppPPo",
		".opppppppPPo",
		".opppppppPPo",
		"..oPPPPPPPo.",
		"...oooooooo.",
		"............",
	],
	bolt: [
		"....oooooo..",
		"...oyyyyyo..",
		"..oyyyyyo...",
		"..oyyyyo....",
		".oyyyyyyyyo.",
		".ooooyyyyyo.",
		"....oyyyo...",
		"....oyyo....",
		"...oyyo.....",
		"...oyo......",
		"...oo.......",
		"............",
	],
	pickaxe: [
		"..oooooooo..",
		".owggggggGo.",
		"owgo.onn.ogo",
		"ogo..onN..oo",
		"oo...onN....",
		".....onN....",
		".....onN....",
		".....onN....",
		".....onN....",
		".....onN....",
		".....ooo....",
		"............",
	],
	island: [
		"....oooo....",
		"...olLLLo...",
		"..olllLLLo..",
		"...ooNNoo...",
		"....oNNo....",
		"ollllllllllo",
		"onnnnnnnnnno",
		".onnnNNnnno.",
		"..onnNNnno..",
		"...onnnno...",
		"....oNNo....",
		".....oo.....",
	],
	tree: [
		"...oooooo...",
		"..ollllllo..",
		".ollLllLllo.",
		".olllllLlLo.",
		".ollLllllllo",
		"..ollLllLlo.",
		"...ooLLLoo..",
		".....oNo....",
		".....oNo....",
		".....oNo....",
		"....onNno...",
		"....oooo....",
	],
	glove: [
		"...oooooo...",
		"..orrrrrro..",
		".orrwrrrrRo.",
		".orwrrrrrRRo",
		".orrrrrrrRRo",
		".orrrrrrrRo.",
		"..orrrrrRo..",
		"..oooooooo..",
		"..owwwwwwo..",
		"..owgwgwgo..",
		"..oGGGGGGo..",
		"..oooooooo..",
	],
	gem: [
		"............",
		"...oooooo...",
		"..obwwbbBo..",
		".obwbbbbbBo.",
		"obbbbbbbbbBo",
		".obbbbbbbBo.",
		"..obbbbbBo..",
		"...obbbBo...",
		"....obBo....",
		".....oo.....",
		"............",
		"............",
	],
	heart: [
		"............",
		"..ooo..ooo..",
		".orrrooorrRo",
		"orwrrrrrrrRo",
		"orwrrrrrrrRo",
		"orrrrrrrrrRo",
		".orrrrrrrRo.",
		"..orrrrrRo..",
		"...orrrRo...",
		"....orRo....",
		".....oo.....",
		"............",
	],
} as const;

export type IconName = keyof typeof art;

/** Build one rect per horizontal run of the same colour, so the SVG stays small. */
function runs(rows: readonly string[]) {
	const out: { x: number; y: number; w: number; fill: string }[] = [];

	rows.forEach((row, y) => {
		let x = 0;

		while (x < row.length) {
			const ch = row[x];
			let width = 1;

			while (row[x + width] === ch) width++;
			if (ch !== "." && palette[ch]) out.push({ x, y, w: width, fill: palette[ch] });
			x += width;
		}
	});

	return out;
}

/** Hand-drawn pixel icon as inline SVG. Scales to its box with hard edges. */
export function PixelIcon({
	name,
	className,
	title,
}: {
	name: IconName;
	className?: string;
	title?: string;
}) {
	const rows = art[name];

	return (
		<svg
			viewBox={`0 0 ${rows[0].length} ${rows.length}`}
			shapeRendering="crispEdges"
			role={title ? "img" : undefined}
			aria-label={title}
			aria-hidden={title ? undefined : true}
			className={cn("block", className)}
		>
			{runs(rows).map((run) => (
				<rect
					key={`${run.x}-${run.y}`}
					x={run.x}
					y={run.y}
					width={run.w + 0.02}
					height={1.02}
					fill={run.fill}
				/>
			))}
		</svg>
	);
}
