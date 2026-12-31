export interface Heading {
  id: string;
  text: string;
  level: number;
}

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
}

const textOf = (node: Node): string =>
  node.value ?? (node.children ?? []).map(textOf).join("");

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "") || "section";

/**
 * Rehype plugin: gives each top-level heading an id and records it in
 * `headings` for the table of contents. Drops a first heading that repeats the
 * post title, and shifts levels so the page keeps a single h1.
 */
export function headingsPlugin({
  title,
  headings,
}: {
  title: string;
  headings: Heading[];
}) {
  return (tree: Node) => {
    const children = tree.children ?? [];
    const isHeading = (n: Node) => /^h[1-6]$/.test(n.tagName ?? "");

    const first = children.findIndex(isHeading);
    if (first >= 0 && textOf(children[first]).trim() === title.trim()) {
      children.splice(first, 1);
    }

    const nodes = children.filter(isHeading);
    const shift = nodes.some((n) => n.tagName === "h1") ? 1 : 0;
    const seen = new Map<string, number>();

    for (const node of nodes) {
      const level = Math.min(6, Number(node.tagName![1]) + shift);
      const text = textOf(node).trim();
      const base = slugify(text);
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count ? `${base}-${count + 1}` : base;

      node.tagName = `h${level}`;
      node.properties = { ...node.properties, id };
      headings.push({ id, text, level });
    }
  };
}
