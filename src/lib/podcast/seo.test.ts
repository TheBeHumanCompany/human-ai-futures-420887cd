import { describe, expect, test } from "bun:test";

import { SITE_ORIGIN, episodeUrl } from "../sanity/config";
import {
  SERIES_NAME,
  buildEpisodeJsonLd,
  buildEpisodeMeta,
  episodeTitle,
  episodeDescription,
  shareImageUrl,
  type SeoEpisode,
} from "./seo";

/**
 * What a shared link renders.
 *
 * The rows that matter most here are the ones with LESS data, not more: two of
 * the thirty-nine episodes have no parsed guest, and every episode today has no
 * artwork at all. Those are the real shapes, so they are the ones asserted
 * rather than the fully-populated ideal.
 */

/**
 * A Sanity asset ref is a fixed shape; these are real-shaped, not placeholders.
 *
 * Assertions below match on the HASH rather than the whole ref, because
 * `imageUrl` rewrites `image-<hash>-<dims>-<ext>` into a CDN path of the form
 * `<hash>-<dims>.<ext>` — the ref itself never appears in the output.
 */
const COVER_HASH = "c".repeat(40);
const CARD_HASH = "d".repeat(40);
const COVER_REF = `image-${COVER_HASH}-3000x3000-jpg`;
const CARD_REF = `image-${CARD_HASH}-1200x630-png`;

function episode(overrides: Partial<SeoEpisode> = {}): SeoEpisode {
  return {
    slug: { current: "jenn-harper-cheekbone-beauty" },
    title: "Building Cheekbone Beauty",
    excerpt: "An Indigenous-owned cosmetics company built on giving back.",
    episodeNumber: 55,
    guestName: "Jenn Harper",
    guestPhoto: null,
    coverArtwork: COVER_REF,
    shareCard: null,
    audioUrl: "https://mcdn.podbean.com/a.mp3",
    publishedAt: "2025-02-01T00:00:00.000Z",
    durationSeconds: 3000,
    ...overrides,
  };
}

/* ------------------------------------------------- the precedence chain -- */

describe("share images match the actual hero subject", () => {
  test("Sanity guest portrait wins over artwork", () => {
    const url = shareImageUrl(episode({ guestPhoto: CARD_REF, coverArtwork: COVER_REF }));
    expect(url).toContain(CARD_HASH);
    expect(url).not.toContain(COVER_HASH);
    expect(url).toContain("w=1200&h=627");
  });

  test("artwork is used when it is the hero source", () => {
    expect(shareImageUrl(episode({ coverArtwork: COVER_REF }))).toContain(COVER_HASH);
  });

  test("bundled guest portraits use their own sized share card", () => {
    expect(shareImageUrl(episode({ episodeNumber: 5, guestPhoto: CARD_REF, coverArtwork: COVER_REF }))).toBe(
      "https://thebehumancompany.ca/og/episodes/episode-5.jpg",
    );
  });

  test("no episode photograph means no explicit social image", () => {
    const bare = episode({ coverArtwork: null, shareCard: CARD_REF });
    expect(shareImageUrl(bare)).toBeNull();
    const tags = buildEpisodeMeta(bare).meta;
    expect(tags.some((tag) => tag.property === "og:image" || tag.name === "twitter:image")).toBe(false);
    expect(buildEpisodeJsonLd(bare)).not.toHaveProperty("image");
  });

  test("OG and Twitter use the same absolute sized photograph", () => {
    const tags = buildEpisodeMeta(episode()).meta;
    const image = tags.find((tag) => tag.property === "og:image")?.content;
    expect(image).toMatch(/^https:\/\//);
    expect(tags.find((tag) => tag.name === "twitter:image")?.content).toBe(image);
    expect(tags.find((tag) => tag.property === "og:image:width")?.content).toBe("1200");
    expect(tags.find((tag) => tag.property === "og:image:height")?.content).toBe("627");
    expect(tags.find((tag) => tag.property === "og:image:type")?.content).toBe("image/jpeg");
  });
});

 describe("missing-excerpt fallback", () => {
  test("uses the existing summary for Chris Jones rather than an empty description", () => {
    const candidate = episode({ slug: { current: "chris-jones-cannabis-xpress" }, excerpt: null, description: "Chris Jones shares his approach to entrepreneurship and people-first leadership." });
    const description = "Chris Jones shares his approach to entrepreneurship and people-first leadership.";
    expect(episodeDescription(candidate)).toBe(description);
    for (const tag of buildEpisodeMeta(candidate).meta.filter((tag) => tag.name === "description" || tag.property === "og:description" || tag.name === "twitter:description")) expect(tag.content).toBe(description);
    expect(buildEpisodeJsonLd(candidate).description).toBe(description);
    expect(candidate.excerpt).toBeNull();
  });
  test("blank excerpts use a bounded summary without promotional links", () => {
    const candidate = episode({ excerpt: "   ", description: "Leadership and culture. ".repeat(20) + "Mobile viewers: https://example.com" });
    expect(episodeDescription(candidate).length).toBeLessThanOrEqual(160);
    expect(episodeDescription(candidate)).not.toContain("https:");
    expect(episodeDescription(candidate)).toStartWith("Leadership and culture.");
  });
  test("when both fields are absent, only the existing title is used", () => {
    expect(episodeDescription(episode({ excerpt: null, description: "" }))).toBe("Building Cheekbone Beauty");
  });
});

/* --------------------------------------------------------------- titles -- */

describe("episodeTitle", () => {
  test("includes the guest when there is one", () => {
    expect(episodeTitle(episode())).toBe(
      `Building Cheekbone Beauty — Jenn Harper | ${SERIES_NAME}`,
    );
  });

  test("omits the guest entirely when there is none — no dangling separator", () => {
    // Episodes 1 and 6 are really like this. A naive template emits a trailing
    // "with " and nobody notices until it is on LinkedIn.
    const title = episodeTitle(episode({ title: "The Story So Far", guestName: null }));
    expect(title).toBe(`The Story So Far | ${SERIES_NAME}`);
    expect(title).not.toContain("—");
    expect(title).not.toMatch(/(with|—)\s*\|/);
  });
});

/* ----------------------------------------------------------------- meta -- */

describe("buildEpisodeMeta", () => {
  const meta = buildEpisodeMeta(episode());
  const find = (predicate: (tag: Record<string, string>) => boolean) => meta.meta.find(predicate);

  test("canonical is a LINK equal to episodeUrl, not a meta tag", () => {
    expect(meta.links).toEqual([
      { rel: "canonical", href: episodeUrl("jenn-harper-cheekbone-beauty") },
    ]);
    expect(find((tag) => tag.rel === "canonical")).toBeUndefined();
  });

  test("emits the six Open Graph tags", () => {
    for (const property of [
      "og:type",
      "og:title",
      "og:description",
      "og:url",
      "og:image",
      "og:site_name",
    ]) {
      expect(find((tag) => tag.property === property)).toBeDefined();
    }
  });

  test("emits the Twitter card tags, using the large-image variant", () => {
    expect(find((tag) => tag.name === "twitter:card")?.content).toBe("summary_large_image");
    for (const name of ["twitter:title", "twitter:description", "twitter:image"]) {
      expect(find((tag) => tag.name === name)).toBeDefined();
    }
  });

  test("every emitted URL is absolute", () => {
    const urlTags = meta.meta.filter(
      (tag) =>
        tag.property === "og:url" || tag.property === "og:image" || tag.name === "twitter:image",
    );
    // Floor: proves we actually found URL tags rather than filtering to nothing.
    expect(urlTags.length).toBe(3);
    for (const tag of urlTags) expect(tag.content).toMatch(/^https:\/\//);
    for (const link of meta.links) expect(link.href).toMatch(/^https:\/\//);
  });

  test("description uses the bounded excerpt rather than the unbounded description", () => {
    expect(find((tag) => tag.name === "description")?.content).toBe(
      "An Indigenous-owned cosmetics company built on giving back.",
    );
  });

  test("an episode with no guest still emits a complete, well-formed tag set", () => {
    const bare = buildEpisodeMeta(
      episode({ guestName: null, coverArtwork: null, shareCard: null }),
    );
    expect(bare.meta.find((tag) => tag.name === "description")?.content).toBe("An Indigenous-owned cosmetics company built on giving back.");
    expect(bare.meta.find((tag) => tag.property === "og:url")?.content).toBe("https://thebehumancompany.ca/podcast/jenn-harper-cheekbone-beauty");
    for (const tag of bare.meta) {
      for (const value of Object.values(tag)) {
        expect(value).not.toContain("null");
        expect(value).not.toContain("undefined");
      }
    }
  });
});

/* -------------------------------------------------------------- JSON-LD -- */

describe("buildEpisodeJsonLd", () => {
  const jsonLd = buildEpisodeJsonLd(episode());

  test("survives a JSON round trip — it is emitted into a script tag", () => {
    expect(JSON.parse(JSON.stringify(jsonLd))).toEqual(jsonLd);
  });

  test("declares the schema.org context and the PodcastEpisode type", () => {
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("PodcastEpisode");
  });

  test("carries name, url and description", () => {
    expect(jsonLd.name).toBe("Building Cheekbone Beauty");
    expect(jsonLd.url).toBe(episodeUrl("jenn-harper-cheekbone-beauty"));
    expect(typeof jsonLd.description).toBe("string");
    expect((jsonLd.description as string).length).toBeGreaterThan(0);
  });

  test("datePublished is ISO-8601 and actually parses", () => {
    expect(typeof jsonLd.datePublished).toBe("string");
    expect(Number.isNaN(new Date(jsonLd.datePublished as string).getTime())).toBe(false);
    expect(jsonLd.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  test("associatedMedia is a MediaObject pointing at the audio", () => {
    expect(jsonLd.associatedMedia).toEqual({
      "@type": "MediaObject",
      contentUrl: "https://mcdn.podbean.com/a.mp3",
    });
  });

  test("partOfSeries is a PodcastSeries with an absolute url", () => {
    const series = jsonLd.partOfSeries as Record<string, string>;
    expect(series["@type"]).toBe("PodcastSeries");
    expect(series.name).toBe(SERIES_NAME);
    expect(series.url).toMatch(/^https:\/\//);
  });

  test("episodeNumber is present when the episode has one", () => {
    expect(jsonLd.episodeNumber).toBe(55);
  });

  test("episodeNumber is OMITTED, not null, when the episode has none", () => {
    // A declared null is not absence to a consumer. The schema does not require
    // the field, so it is left out.
    const numberless = buildEpisodeJsonLd(episode({ episodeNumber: null }));
    expect(numberless).not.toHaveProperty("episodeNumber");
  });

  test("duration is omitted rather than asserting a zero-length episode", () => {
    const noDuration = buildEpisodeJsonLd(episode({ durationSeconds: 0 }));
    expect(noDuration).not.toHaveProperty("duration");
    expect(jsonLd.duration).toBe("PT3000S");
  });
});
