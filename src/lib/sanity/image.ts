import { SANITY_DATASET, SANITY_IMAGE_HOST, SANITY_PROJECT_ID } from "./config";

/**
 * Sanity image reference → CDN URL.
 *
 * A Sanity image asset `_ref` encodes everything needed to build the URL:
 * `image-<assetId>-<width>x<height>-<format>`. Hand-rolled for the same reason
 * as the query transport — this reaches the deployed bundle, and it is a string
 * split.
 *
 * Returns `null` rather than a broken URL for anything malformed. A missing
 * image should render nothing; a 404'd `og:image` is worse than no `og:image`,
 * because a share card with a broken image looks like a broken site.
 */

export interface ImageTransform {
  width?: number;
  height?: number;
  /** Sanity's crop behaviour. `crop` respects the hotspot set in Studio. */
  fit?: "crop" | "clip" | "fill" | "max" | "min" | "scale";
  quality?: number;
}

const REF_PATTERN = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/;

export interface SanityImageLike {
  asset?: { _ref?: string } | null;
}

/** Extracts the `_ref` from an image field, tolerating an empty wrapper. */
export function imageRef(image: SanityImageLike | null | undefined): string | null {
  // Studio can leave the image object present with no asset attached, which is
  // exactly why enrichment is tested on `asset._ref` rather than on the field.
  return image?.asset?._ref ?? null;
}

export function imageUrl(
  image: SanityImageLike | string | null | undefined,
  transform: ImageTransform = {},
): string | null {
  const ref = typeof image === "string" ? image : imageRef(image);
  if (!ref) return null;

  const match = REF_PATTERN.exec(ref);
  if (!match) return null;

  const [, assetId, dimensions, format] = match;
  const url = new URL(
    `${SANITY_IMAGE_HOST}/images/${SANITY_PROJECT_ID}/${SANITY_DATASET}/${assetId}-${dimensions}.${format}`,
  );

  if (transform.width) url.searchParams.set("w", String(transform.width));
  if (transform.height) url.searchParams.set("h", String(transform.height));
  if (transform.fit) url.searchParams.set("fit", transform.fit);
  if (transform.quality) url.searchParams.set("q", String(transform.quality));
  // Serves webp/avif to browsers that accept them, jpeg to those that don't.
  url.searchParams.set("auto", "format");

  return url.toString();
}

/**
 * The Open Graph variant: an exact 1200×627 canvas with the whole photograph
 * contained inside it. `fit=fill` preserves the source aspect ratio, `pad=40`
 * guarantees headroom and `bg` fills the remaining canvas with brand ink.
 * No hotspot crop is applied, so composite portraits keep every guest visible.
 */
export function ogImageUrl(image: SanityImageLike | string | null | undefined): string | null {
  const url = imageUrl(image, { width: 1200, height: 627, fit: "fill", quality: 85 });
  if (!url) return null;

  const shareUrl = new URL(url);
  shareUrl.searchParams.set("pad", "40");
  shareUrl.searchParams.set("bg", "1c1b18");
  shareUrl.searchParams.set("fm", "jpg");
  shareUrl.searchParams.delete("auto");
  return shareUrl.toString();
}
