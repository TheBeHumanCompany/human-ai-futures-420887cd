import { absoluteUrl, episodeUrl } from "../sanity/config";
import { episodeShareImage } from "./imagery";
import { cleanShowNotes } from "./show-notes";

/**
 * Everything a shared link renders: the meta tags, the structured data, and the
 * image a crawler shows.
 *
 * This module is the whole success condition of the project restated as code. A
 * guest posts `/podcast/<slug>` on LinkedIn; what that link renders — the title,
 * the description, the picture — is what the work is for. So the rules here are
 * absolute rather than best-effort: every URL is absolute because a crawler has
 * no page context to resolve a relative one against. Explicit share images use
 * a sized rendition of the actual page photograph, or are omitted.
 */

/** The series, named as the feed and the directory page already name it. */
export const SERIES_NAME = "The People-Driven CEO Podcast";

/**
 * The fields SEO assembly needs — structural rather than the full episode, so
 * these functions can be exercised without inventing a whole document.
 *
 * `shareCard` is optional because it is generated rather than authored and does
 * not exist on the schema yet; the precedence chain below is written so its
 * absence is an ordinary case rather than a branch to add later.
 */
export interface SeoEpisode {
  slug: { current: string };
  title: string;
  excerpt: string | null;
  description?: string;
  episodeNumber: number | null;
  guestName: string | null;
  coverArtwork: string | null;
  guestPhoto?: string | null;
  shareCard?: string | null;
  audioUrl: string;
  publishedAt: string;
  durationSeconds?: number;
}

/**
 * The hero's subject on a contained social canvas. Every supplied portrait has
 * a pre-sized absolute rendition; pages without any imagery omit image tags.
 */
export function shareImageUrl(episode: SeoEpisode): string | null {
  return episodeShareImage({
    episodeNumber: episode.episodeNumber,
    guestPhoto: episode.guestPhoto ?? null,
    coverArtwork: episode.coverArtwork,
  });
}

/** Metadata-only fallback; visible copy and CMS fields are never rewritten. */
export function episodeDescription(episode: SeoEpisode): string {
  if (episode.excerpt?.trim()) return episode.excerpt.trim();
  const source = (cleanShowNotes(episode.description) || episode.title).replace(/\s+/g, " ").trim();
  if (source.length <= 160) return source;
  const cut = source.slice(0, 159);
  const boundary = cut.lastIndexOf(" ");
  return `${boundary > 100 ? cut.slice(0, boundary) : cut}…`;
}

/**
 * The page title, and the reason it is a function rather than a template
 * literal at the call site.
 *
 * Two of the thirty-nine episodes have no parsed guest — their titles name a
 * company, not a person, and the parser declines to guess rather than render a
 * brand as a human being. A naive `` `${title} with ${guestName}` `` emits
 * "… with " on those two, which is the kind of defect that ships because nobody
 * tests the row that has less data.
 */
export function episodeTitle(episode: SeoEpisode): string {
  const base = episode.guestName ? `${episode.title} — ${episode.guestName}` : episode.title;
  return `${base} | ${SERIES_NAME}`;
}

/**
 * The `head()` payload for an episode: meta tags plus the canonical link.
 *
 * Returned in TanStack's own `{meta, links}` shape so a route can spread it
 * directly. The canonical is a `link`, not a `meta` — emitting it as a meta tag
 * is a common and completely silent mistake, since nothing renders differently
 * and no crawler honours it.
 */
export function buildEpisodeMeta(episode: SeoEpisode): {
  meta: Array<Record<string, string>>;
  links: Array<Record<string, string>>;
} {
  const url = episodeUrl(episode.slug.current);
  const title = episodeTitle(episode);
  const image = shareImageUrl(episode);
  const description = episodeDescription(episode);

  return {
    meta: [
      { title },
      { name: "description", content: description },

      { property: "og:type", content: "article" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "627" },
            { property: "og:image:type", content: "image/jpeg" },
            { property: "og:image:alt", content: `Share image for ${episode.title}` },
          ]
        : []),
      { property: "og:site_name", content: SERIES_NAME },

      // The large-image card uses the same uncropped 1200×627 photograph.
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image
        ? [
            { name: "twitter:image", content: image },
            { name: "twitter:image:alt", content: `Share image for ${episode.title}` },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/**
 * `PodcastEpisode` structured data.
 *
 * Built as a plain object and serialized by the caller, so the tests can assert
 * it field by field rather than regex a string. Optional fields are OMITTED
 * rather than emitted as null: `"episodeNumber": null` is not absence to a
 * consumer, it is a declared null, and the two are read differently.
 */
export function buildEpisodeJsonLd(episode: SeoEpisode): Record<string, unknown> {
  const url = episodeUrl(episode.slug.current);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    name: episode.title,
    url,
    datePublished: episode.publishedAt,
    description: episodeDescription(episode),
    associatedMedia: {
      "@type": "MediaObject",
      contentUrl: episode.audioUrl,
    },
    partOfSeries: {
      "@type": "PodcastSeries",
      name: SERIES_NAME,
      url: absoluteUrl("/podcast"),
    },
    ...(shareImageUrl(episode) ? { image: shareImageUrl(episode) } : {}),
  };

  if (episode.episodeNumber !== null) jsonLd.episodeNumber = episode.episodeNumber;

  // Only claim a duration when there is one. ISO-8601 durations are what
  // schema.org expects, and `PT0S` would assert a zero-length episode.
  if (episode.durationSeconds && episode.durationSeconds > 0) {
    jsonLd.duration = `PT${episode.durationSeconds}S`;
  }

  return jsonLd;
}
