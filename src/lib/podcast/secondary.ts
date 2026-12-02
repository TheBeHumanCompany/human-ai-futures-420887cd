/** Related links are optional; a failure must not make the actual episode unavailable. */
export async function relatedOrEmpty<T>(read: () => Promise<T[]>): Promise<T[]> {
  try {
    return await read();
  } catch {
    console.warn("[podcast] Related episodes unavailable; preserving the episode page.");
    return [];
  }
}