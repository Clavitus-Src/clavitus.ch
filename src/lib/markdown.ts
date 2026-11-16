import { marked } from "marked";

// Configure `marked` exactly like the original Vue `Text-Block` component:
//  - render `mermaid` fenced code blocks as `<div class="mermaid">` (hydrated later on the client)
//  - support the custom `==highlight==` inline extension
marked.use({
  renderer: {
    code({ text, lang }) {
      if (lang === "mermaid") {
        return `<div class="mermaid">${text}</div>`;
      }
      // `false` tells marked to fall back to the default code renderer.
      return false;
    },
  },
  extensions: [
    {
      name: "highlight",
      level: "inline",
      start(src) {
        return src.indexOf("==");
      },
      tokenizer(src) {
        const match = /^==(?=\S)([\s\S]*?\S)==/.exec(src);
        if (match) {
          return { type: "highlight", raw: match[0], text: match[1] };
        }
        return undefined;
      },
      renderer(token) {
        return `<mark>${this.parser.parseInline(
          token.tokens || [{ type: "text", raw: token.text, text: token.text }],
        )}</mark>`;
      },
    },
  ],
});

/** Render a markdown string to an HTML string (runs at build time). */
export function renderMarkdown(text: string): string {
  return marked(text) as string;
}
