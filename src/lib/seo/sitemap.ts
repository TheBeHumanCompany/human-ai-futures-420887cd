/** Escape data, not markup; valid URLs may contain XML-reserved characters. */
export function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
    };
    return entities[character] ?? character;
  });
}

export function validEpisodeSlug(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 200 && /^[\p{L}\p{N}_-]+$/u.test(value);
}

/** Only an actual document timestamp may become lastmod. Never use today's date. */
export function documentLastmod(value: unknown): string | undefined {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T/.test(value) || !Number.isFinite(Date.parse(value))) return;
  return value;
}