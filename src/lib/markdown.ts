import type { ReactNode } from "react";
import { createElement, Fragment } from "react";
import { withBasePath } from "@/config/site";

export type Frontmatter = Record<string, string>;

export function parseFrontmatter(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {} as Frontmatter, body: source.trim() };
  const data: Frontmatter = {};
  for (const line of match[1].split("\n")) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    data[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  }
  return { data, body: source.slice(match[0].length).trim() };
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    if (match[1] && match[2]) {
      const external = match[2].startsWith("http");
      nodes.push(
        createElement(
          "a",
          {
            key: `${keyPrefix}-a-${index}`,
            href: external ? match[2] : withBasePath(match[2]),
            className: "font-semibold text-green underline decoration-gold underline-offset-4",
            ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
          },
          match[1],
        ),
      );
    } else if (match[3]) {
      nodes.push(createElement("strong", { key: `${keyPrefix}-s-${index}` }, match[3]));
    }
    last = start + match[0].length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function renderMarkdown(source: string): ReactNode[] {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith("### ")) {
      return createElement(
        "h3",
        { key: index, className: "mt-8 font-display text-2xl text-navy" },
        inline(trimmed.slice(4), `h3-${index}`),
      );
    }
    if (trimmed.startsWith("## ")) {
      return createElement(
        "h2",
        { key: index, className: "mt-10 font-display text-3xl text-navy" },
        inline(trimmed.slice(3), `h2-${index}`),
      );
    }
    if (trimmed.split("\n").every((line) => line.startsWith("- "))) {
      return createElement(
        "ul",
        { key: index, className: "mt-4 list-disc space-y-2 pl-5 text-navy-soft" },
        trimmed
          .split("\n")
          .map((line, item) =>
            createElement("li", { key: item }, inline(line.slice(2), `li-${index}-${item}`)),
          ),
      );
    }
    return createElement(
      "p",
      { key: index, className: "mt-4 text-lg leading-8 text-navy-soft" },
      inline(trimmed.replace(/\n/g, " "), `p-${index}`),
    );
  });
}

export function Markdown({ source }: { source: string }) {
  return createElement(Fragment, null, renderMarkdown(source));
}
