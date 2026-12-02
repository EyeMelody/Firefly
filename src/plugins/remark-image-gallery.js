import { transformMarkdownBlocks } from "./markdown-blocks.js";

const START = "[gallery]";
const END = "[/gallery]";
const MARKER = /(^|\n)[ \t]*(\[\/?gallery\])[ \t]*(?=\n|$)/g;

function splitGalleryParagraph(node) {
	if (node.type !== "paragraph" || node.data?.hName) return [node];
	if (
		!node.children.some(
			(child) =>
				child.type === "text" &&
				(child.value.includes(START) || child.value.includes(END)),
		)
	) {
		return [node];
	}

	const parts = [];
	let children = [];
	const flush = () => {
		if (children.length) parts.push({ ...node, children });
		children = [];
	};

	for (const [index, child] of node.children.entries()) {
		if (child.type !== "text") {
			children.push(child);
			continue;
		}

		let offset = 0;
		for (const match of child.value.matchAll(MARKER)) {
			const start = match.index + match[1].length;
			const end = match.index + match[0].length;
			const previous = node.children[index - 1];
			const next = node.children[index + 1];
			if (
				(start === 0 && previous && previous.type !== "break") ||
				(end === child.value.length && next && next.type !== "break")
			) {
				continue;
			}

			if (start > offset) {
				children.push({ ...child, value: child.value.slice(offset, start) });
			}
			flush();
			parts.push(match[2]);
			offset = end;
		}
		if (offset === 0) children.push(child);
		else if (offset < child.value.length) {
			children.push({ ...child, value: child.value.slice(offset) });
		}
	}
	flush();
	return parts.some((part) => typeof part === "string") ? parts : [node];
}

function getGalleryImages(parts) {
	const images = [];
	for (const paragraph of parts) {
		if (paragraph.type !== "paragraph" || paragraph.data?.hName) return null;
		for (const child of paragraph.children) {
			if (child.type === "image" || child.type === "imageReference") {
				images.push(child);
			} else if (
				child.type !== "break" &&
				(child.type !== "text" || child.value.trim())
			) {
				return null;
			}
		}
	}
	return images;
}

function element(name, className, children) {
	return {
		type: "paragraph",
		data: { hName: name, hProperties: { className: [className] } },
		children,
	};
}

function buildGallery(images) {
	if (images.length === 1) return { type: "paragraph", children: images };

	const slides = images.map((image, index) => {
		const link =
			image.type === "image"
				? { type: "link", url: image.url }
				: {
						type: "linkReference",
						identifier: image.identifier,
						referenceType: image.referenceType,
					};
		return element("div", "post-image-gallery-slide", [
			{
				...link,
				data: {
					hProperties: {
						dataFancybox: "post-image-gallery",
						dataType: "image",
						dataNoSwup: "",
					},
				},
				children: [
					index === 0
						? image
						: {
								...image,
								data: {
									...image.data,
									hProperties: {
										...image.data?.hProperties,
										loading: "lazy",
									},
								},
							},
				],
			},
		]);
	});
	return element("post-image-gallery", "post-image-gallery", [
		element("div", "post-image-gallery-track", slides),
	]);
}

function processGalleryBlocks(children) {
	const parts = children.flatMap(splitGalleryParagraph);
	const result = [];
	let opening = -1;
	let next = 0;

	for (const [index, part] of parts.entries()) {
		if (part === START) opening = index;
		if (part !== END || opening === -1) continue;

		const images = getGalleryImages(parts.slice(opening + 1, index));
		if (images?.length) {
			result.push(...parts.slice(next, opening), buildGallery(images));
			next = index + 1;
		}
		opening = -1;
	}

	if (next === 0) return children;
	result.push(...parts.slice(next));
	return result.map((part) =>
		typeof part === "string"
			? { type: "paragraph", children: [{ type: "text", value: part }] }
			: part,
	);
}

export function remarkImageGallery() {
	return (tree) => {
		transformMarkdownBlocks(tree, processGalleryBlocks);
	};
}
