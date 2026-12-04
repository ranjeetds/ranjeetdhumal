/**
 * Wraps a Mermaid SVG from `rehype-mermaid` so the figure can scroll inside the
 * column and pick up the theme tokens in `global.css`.
 */

interface ElementNode {
  type: 'element';
  tagName: string;
  properties?: Record<string, unknown>;
  children: Node[];
}

interface ParentNode {
  children: Node[];
}

type Node = ElementNode | { type: string; children?: Node[] };

function isElement(node: Node): node is ElementNode {
  return node.type === 'element' && 'tagName' in node && typeof node.tagName === 'string' && Array.isArray(node.children);
}

function classNames(properties: Record<string, unknown> | undefined): string[] {
  const value = properties?.className;
  if (typeof value === 'string') return value.split(/\s+/);
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function isMermaidSvg(node: ElementNode): boolean {
  if (node.tagName !== 'svg') return false;
  const id = node.properties?.id;
  if (typeof id === 'string' && id.startsWith('mermaid')) return true;
  return classNames(node.properties).some((name) => name === 'flowchart' || name.startsWith('mermaid'));
}

function walk(parent: ParentNode, found: { parent: ParentNode; index: number; node: ElementNode }[]): void {
  for (let index = 0; index < parent.children.length; index += 1) {
    const child = parent.children[index];
    if (!child || !isElement(child)) continue;
    if (isMermaidSvg(child)) {
      found.push({ parent, index, node: child });
      continue;
    }
    walk(child, found);
  }
}

/** Rehype plugin. Run it after `rehype-mermaid`. */
export function rehypeDiagramFrame() {
  return (tree: ParentNode) => {
    const found: { parent: ParentNode; index: number; node: ElementNode }[] = [];
    walk(tree, found);
    for (const { parent, index, node } of found) {
      const figure: ElementNode = {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['diagram', 'not-prose'] },
        children: [node],
      };
      parent.children[index] = figure;
    }
  };
}
