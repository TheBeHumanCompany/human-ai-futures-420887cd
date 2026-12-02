import { absoluteUrl } from "@/lib/sanity/config";

export interface ArchiveSearch {
  page?: number;
  size?: number;
}

export function validateArchiveSearch(search: Record<string, unknown>): ArchiveSearch {
  return {
    ...(typeof search["page"] === "number" && Number.isFinite(search["page"]) ? { page: Math.trunc(search["page"]) } : {}),
    ...(search["size"] === 6 ? { size: 6 } : {}),
  };
}

export function archiveWindow<T>(episodes: readonly T[], search: ArchiveSearch, mobile = false) {
  const size = search.size === 6 || mobile ? 6 : 9;
  const pageCount = Math.max(1, Math.ceil(Math.max(0, episodes.length - 1) / size));
  const page = Math.max(1, Math.min(pageCount, Math.trunc(search.page ?? 1)));
  return {
    page, pageCount, size,
    featured: episodes[0],
    items: episodes.slice(1 + (page - 1) * size, 1 + page * size),
  };
}

export function archiveSearch(page: number, size: number): ArchiveSearch {
  return { ...(page > 1 ? { page } : {}), ...(size === 6 ? { size: 6 } : {}) };
}

export function archiveUrl(page: number, size: number): string {
  const url = new URL(absoluteUrl("/podcast"));
  if (page > 1) url.searchParams.set("page", String(page));
  if (size === 6) url.searchParams.set("size", "6");
  return url.toString();
}