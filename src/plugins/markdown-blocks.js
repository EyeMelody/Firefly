const BLOCK_CONTAINER_TYPES = new Set([
	"root",
	"blockquote",
	"containerDirective",
	"list",
	"listItem",
	"mdxJsxFlowElement",
]);

// Visit nested containers first so a transform can safely replace their children.
export function transformMarkdownBlocks(node, transform) {
	if (!Array.isArray(node.children)) return;

	for (const child of node.children) {
		transformMarkdownBlocks(child, transform);
	}

	if (BLOCK_CONTAINER_TYPES.has(node.type)) {
		node.children = transform(node.children);
	}
}
