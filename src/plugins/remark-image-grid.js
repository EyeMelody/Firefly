import { visit } from "unist-util-visit";
import { transformMarkdownBlocks } from "./markdown-blocks.js";

/**
 * Custom Remark plugin for creating responsive image grids.
 *
 * Supports `[grid columns=4]` / `[/grid]` and `:::grid{columns="4"}` / `:::`.
 * Both forms accept `aspect="16/9"` and `fit="contain"`.
 * Explicit column counts range from 1 to 6. The default uses the image count
 * with up to 3 columns, and still works with existing unconfigured grids.
 *
 * Grids are processed not only at the document root but also inside nested block
 * containers (admonitions, blockquotes, lists, directives, MDX JSX components),
 * so `[grid]` / `[/grid]` blocks keep working when placed inside such containers,
 * for example in the children of `<TimelineItem>` or `<StepItem>` in `.mdx` posts.
 *
 * Example:
 * [grid columns=2]
 * ![image1](/url1)
 * ![image2](/url2)
 * [/grid]
 *
 * @returns {import('unified').Plugin}
 */

// Markdown typography may turn straight attribute quotes into curly quotes.
const GRID_ATTRIBUTE =
	/(columns|aspect|fit)[ \t]*=[ \t]*(?:["“”]([^"“”\n]*)["“”]|['‘’]([^'‘’\n]*)['‘’]|([^\s\]"'“”‘’]+))/;
const GRID_MARKER = new RegExp(
	`\\[grid((?:[ \\t]+${GRID_ATTRIBUTE.source})*)[ \\t]*\\]`,
);
const GRID_START = new RegExp(`^\\s*${GRID_MARKER.source}\\s*`);
const GRID_AFTER_TEXT = new RegExp(
	`^([\\s\\S]*?)\\n[ \\t]*${GRID_MARKER.source}[ \\t]*(?=\\n|$)`,
);

const DESKTOP_COLUMN_CLASSES = [
	"md:grid-cols-1",
	"md:grid-cols-2",
	"md:grid-cols-3",
	"md:grid-cols-4",
	"md:grid-cols-5",
	"md:grid-cols-6",
];

const DEFAULT_ASPECT_RATIO = "16 / 10";

function parseGridAttributes(text) {
	const attributes = {};
	for (const match of text.matchAll(new RegExp(GRID_ATTRIBUTE, "g"))) {
		attributes[match[1]] = match[2] ?? match[3] ?? match[4];
	}
	return attributes;
}

function parseAspectRatio(value) {
	const match =
		typeof value === "string"
			? value.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/)
			: null;
	if (!match) return DEFAULT_ASPECT_RATIO;

	const ratio = Number(match[1]) / Number(match[2]);
	return Number.isFinite(ratio) && ratio > 0
		? `${match[1]} / ${match[2]}`
		: DEFAULT_ASPECT_RATIO;
}

/** Count all images found inside the given nodes, recursively. */
function countImages(nodes) {
	let imgCount = 0;
	nodes.forEach((node) => {
		visit(node, ["image", "imageReference"], () => {
			imgCount++;
		});
	});
	return imgCount;
}

/** A paragraph of images should contribute one grid item per image. */
function getImageItems(node) {
	if (node.type !== "paragraph" || node.data?.hName) return undefined;

	const items = node.children.filter(
		(child) =>
			child.type !== "break" &&
			(child.type !== "text" || child.value.trim() !== ""),
	);
	return items.length > 0 &&
		items.every(
			(child) =>
				child.type === "image" ||
				child.type === "imageReference" ||
				((child.type === "link" || child.type === "linkReference") &&
					child.children.length === 1 &&
					["image", "imageReference"].includes(child.children[0].type)),
		)
		? items
		: undefined;
}

/** Wrap the given nodes into a grid `div` paragraph node. */
function buildGridNode(nodes, attributes = {}, framed = false) {
	const { columns: configuredColumns, aspect, fit } = attributes;
	const frameStyle =
		framed || aspect !== undefined || fit !== undefined
			? `--image-grid-aspect: ${parseAspectRatio(aspect)}; --image-grid-fit: ${fit === "contain" ? "contain" : "cover"}`
			: undefined;
	const columns = /^[1-6]$/.test(configuredColumns)
		? Number(configuredColumns)
		: undefined;
	const desktopColumns = columns ?? Math.min(countImages(nodes) || 2, 3);

	return {
		type: "paragraph",
		data: {
			hName: "div",
			hProperties: {
				className: [
					"image-grid",
					...(frameStyle ? ["image-grid-framed"] : []),
					"grid",
					"grid-cols-1",
					...(columns > 1 ? ["sm:grid-cols-2"] : []),
					DESKTOP_COLUMN_CLASSES[desktopColumns - 1],
					"gap-4",
					"my-4",
				],
				...(frameStyle ? { style: frameStyle } : {}),
			},
		},
		children: nodes,
	};
}

/**
 * Detach the paragraph text that sits before an opening `[grid]` marker on its
 * own line. Markdown joins adjacent lines into a single paragraph, so
 * `正文` followed directly by `[grid]` would otherwise keep the marker buried
 * inside that paragraph and the grid would never be recognized.
 *
 * The node is mutated in place (the marker is moved to the start of its first
 * text node) and the detached leading paragraph is returned, if any.
 */
function detachLeadingText(node) {
	const first = node.children[0];
	if (first?.type !== "text") return null;

	const match = first.value.match(GRID_AFTER_TEXT);
	if (!match || match[1].trim() === "") return null;

	first.value = first.value.slice(match[1].length + 1);
	return { type: "paragraph", children: [{ type: "text", value: match[1] }] };
}

/**
 * Detach the paragraph text that sits after a closing `[/grid]` marker, i.e.
 * `[/grid]` followed by more text within the same paragraph. Same reasoning as
 * {@link detachLeadingText}; returns the detached trailing paragraph, if any.
 */
function detachTrailingText(node) {
	const last = node.children[node.children.length - 1];
	if (last?.type !== "text") return null;

	const match = last.value.match(/\[\/grid\][ \t]*\n([\s\S]+)$/);
	if (!match || match[1].trim() === "") return null;

	last.value = last.value
		.slice(0, last.value.length - match[1].length)
		.trimEnd();
	return { type: "paragraph", children: [{ type: "text", value: match[1] }] };
}

/**
 * Split paragraphs that carry surrounding text into separate blocks so the
 * `[grid]` / `[/grid]` markers end up on paragraph boundaries and the grid
 * detection below can work on them.
 */
function detachParagraphText(children) {
	const result = [];

	for (const node of children) {
		if (node.type !== "paragraph" || node.children.length === 0) {
			result.push(node);
			continue;
		}

		const leading = detachLeadingText(node);
		const trailing = detachTrailingText(node);

		if (leading) result.push(leading);
		result.push(node);
		if (trailing) result.push(trailing);
	}

	return result;
}

/**
 * Process `[grid]` / `[/grid]` blocks within a flat list of block children.
 * Returns a new children array with grids replaced by grid `div` nodes.
 */
function processGridBlocks(children) {
	const blocks = detachParagraphText(children);

	const newChildren = [];
	let inGrid = false;
	let gridChildren = [];
	let gridAttributes;

	for (const node of blocks) {
		if (node.type === "containerDirective" && node.name === "grid") {
			const gridNode = buildGridNode(
				node.children
					.filter((child) => !child.data?.directiveLabel)
					.flatMap((child) => getImageItems(child) ?? [child]),
				node.attributes ?? {},
				true,
			);
			(inGrid ? gridChildren : newChildren).push(gridNode);
			continue;
		}

		// Check if paragraph contains [grid] or [/grid]
		if (node.type === "paragraph" && node.children.length > 0) {
			const first = node.children[0];
			const last = node.children[node.children.length - 1];

			const gridStart =
				first.type === "text" ? first.value.match(GRID_START) : null;
			const containsGridEnd =
				last.type === "text" && last.value.trimEnd().endsWith("[/grid]");

			// Case 1: [grid] and [/grid] in the SAME paragraph
			if (gridStart && containsGridEnd && !inGrid) {
				first.value = first.value.slice(gridStart[0].length);
				last.value = last.value.replace(/\s*\[\/grid\]\s*$/, "");

				newChildren.push(
					buildGridNode(
						getImageItems(node) ??
							node.children.filter(
								(n) => n.type !== "text" || n.value.trim() !== "",
							),
						parseGridAttributes(gridStart[1]),
					),
				);
				continue;
			}

			// Case 2: Multi-paragraph
			if (!inGrid && gridStart) {
				inGrid = true;
				gridAttributes = gridStart[1]
					? parseGridAttributes(gridStart[1])
					: undefined;
				first.value = first.value.slice(gridStart[0].length);
				if (node.children.length === 1 && first.value.trim() === "") {
					// [grid] stood alone, ignore this node
				} else {
					gridChildren.push(node);
				}
				continue;
			}

			if (inGrid && containsGridEnd) {
				inGrid = false;
				last.value = last.value.replace(/\s*\[\/grid\]\s*$/, "");
				if (node.children.length === 1 && last.value.trim() === "") {
					// [/grid] stood alone
				} else {
					gridChildren.push(node);
				}

				newChildren.push(
					buildGridNode(
						gridAttributes === undefined
							? gridChildren
							: gridChildren.flatMap(
									(child) => getImageItems(child) ?? [child],
								),
						gridAttributes,
					),
				);
				gridChildren = [];
				gridAttributes = undefined;
				continue;
			}
		}

		if (inGrid) {
			gridChildren.push(node);
		} else {
			newChildren.push(node);
		}
	}

	// If unclosed, just append them
	if (inGrid) {
		newChildren.push(...gridChildren);
	}

	return newChildren;
}

export function remarkImageGrid() {
	return (tree) => {
		transformMarkdownBlocks(tree, processGridBlocks);
	};
}
