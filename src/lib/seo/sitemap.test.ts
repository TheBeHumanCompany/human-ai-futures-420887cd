import { describe, expect, test } from "bun:test";
import { documentLastmod, escapeXml, validEpisodeSlug } from "./sitemap";
import { pageCanonical } from "./page";

describe("sitemap and canonical safety", () => {
  test("XML escapes URLs without changing the represented destination", () => {
    expect(escapeXml('https://thebehumancompany.ca/podcast?page=2&size=6')).toBe('https://thebehumancompany.ca/podcast?page=2&amp;size=6');
    expect(escapeXml('<"\'>')).toBe('&lt;&quot;&apos;&gt;');
  });
  test("only page-specific valid document dates become lastmod", () => {
    expect(documentLastmod("2026-11-30T21:51:33Z")).toBe("2026-11-30T21:51:33Z");
    expect(documentLastmod(null)).toBeUndefined();
    expect(documentLastmod("not-a-date")).toBeUndefined();
  });
  test("slugs cannot turn an episode canonical into another path or query", () => {
    expect(validEpisodeSlug("chris-jones-cannabis-xpress")).toBe(true);
    for (const slug of ["../contact", "abc?x=1", "abc/def", " ", "abc#fragment", "a".repeat(201)]) expect(validEpisodeSlug(slug)).toBe(false);
  });
  test("public canonicals use the custom domain and self-reference each page", () => {
    expect(pageCanonical("/podcast")).toEqual([{ rel: "canonical", href: "https://thebehumancompany.ca/podcast" }]);
    expect(pageCanonical("/next-generation-ceo")).toEqual([{ rel: "canonical", href: "https://thebehumancompany.ca/next-generation-ceo" }]);
    expect(pageCanonical("/")).toEqual([{ rel: "canonical", href: "https://thebehumancompany.ca/" }]);
  });
});