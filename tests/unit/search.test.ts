import { describe, expect, it } from "vitest";
import { absoluteUrl, localePath, swapLocale, withBasePath } from "@/config/site";
import { isOnOrAfterToday } from "@/lib/dates";
import { parseFrontmatter } from "@/lib/markdown";
import { matchesQuery } from "@/lib/utils";

describe("search and routes", () => {
  it("matches names without caring about punctuation", () => {
    expect(matchesQuery("Shahedul Haque (Rowshan)", "rowshan")).toBe(true);
    expect(matchesQuery("Masud Chowdhury", "farid")).toBe(false);
    expect(matchesQuery("anything", "  ")).toBe(true);
  });

  it("builds locale paths with a trailing slash", () => {
    expect(localePath("bn")).toBe("/bn/");
    expect(localePath("en", "/news/reunion-2026")).toBe("/en/news/reunion-2026/");
    expect(withBasePath("/documents/constitution/yellow-society-constitution.pdf")).toBe(
      "/documents/constitution/yellow-society-constitution.pdf",
    );
    expect(absoluteUrl("/en/")).toBe("https://yellowsocietynewyork.org/en/");
    expect(swapLocale("/en/news/reunion-2026/", "bn")).toBe("/bn/news/reunion-2026/");
  });

  it("treats 27 December 2026 as upcoming on 16 December 2026", () => {
    const now = new Date("2026-12-16T12:00:00");
    expect(isOnOrAfterToday("2026-12-27", now)).toBe(true);
    expect(isOnOrAfterToday("2026-01-20", now)).toBe(false);
  });

  it("reads markdown frontmatter", () => {
    const parsed = parseFrontmatter(
      "---\ntitle: Reunion\ndate: 2026-12-27\n---\n\nHello **there**",
    );
    expect(parsed.data.title).toBe("Reunion");
    expect(parsed.body).toContain("Hello");
  });
});
