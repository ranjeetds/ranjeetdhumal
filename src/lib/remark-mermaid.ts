/**
 * Turn ```mermaid fences into inline SVG before syntax highlighting.
 *
 * Shiki runs before user rehype plugins, in both the Markdown and MDX
 * pipelines. A fence it highlights is no longer `language-mermaid`, so
 * `rehype-mermaid` never sees it and the note ships a code block. Replacing
 * the code node here, while it is still a fenced block, avoids that order.
 */
import { createMermaidRenderer, type MermaidRenderer } from 'mermaid-isomorphic';

interface Node {
  type: string;
  lang?: string | null;
  value?: string;
  children?: Node[];
}

const MERMAID_CONFIG = {
  securityLevel: 'strict' as const,
  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
  theme: 'neutral' as const,
};

let renderer: MermaidRenderer | undefined;

function isParent(node: Node): node is Node & { children: Node[] } {
  return Array.isArray(node.children);
}

function isMermaidCode(node: Node): node is Node & { value: string } {
  return node.type === 'code' && node.lang === 'mermaid' && typeof node.value === 'string';
}

function collect(node: Node, found: { parent: Node & { children: Node[] }; index: number; value: string }[]): void {
  if (!isParent(node)) return;
  for (let index = 0; index < node.children.length; index += 1) {
    const child = node.children[index];
    if (!child) continue;
    if (isMermaidCode(child)) {
      found.push({ parent: node, index, value: child.value });
      continue;
    }
    collect(child, found);
  }
}

export function remarkMermaid() {
  renderer ??= createMermaidRenderer();
  const render = renderer;
  return async (tree: Node) => {
    const blocks: { parent: Node & { children: Node[] }; index: number; value: string }[] = [];
    collect(tree, blocks);
    if (blocks.length === 0) return;
    const results = await render(
      blocks.map((block) => block.value),
      { mermaidConfig: MERMAID_CONFIG },
    );
    for (let index = 0; index < blocks.length; index += 1) {
      const block = blocks[index];
      const result = results[index];
      if (!block || !result) continue;
      if (result.status === 'rejected') {
        const reason = result.reason instanceof Error ? result.reason.message : 'Mermaid failed to render';
        throw new Error(reason);
      }
      const html: Node = {
        type: 'html',
        value: `<figure class="diagram not-prose">${result.value.svg}</figure>`,
      };
      block.parent.children[block.index] = html;
    }
  };
}
