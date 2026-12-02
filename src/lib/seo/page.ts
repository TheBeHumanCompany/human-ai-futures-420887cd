import { absoluteUrl } from "@/lib/sanity/config";

/** Canonicals belong to leaf pages, never the shared root. */
export function pageCanonical(path: string) {
  return [{ rel: "canonical", href: absoluteUrl(path) }];
}

export function pageSocialMeta(path: string, title: string, description: string) {
  return [
    { property: "og:url", content: absoluteUrl(path) },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}