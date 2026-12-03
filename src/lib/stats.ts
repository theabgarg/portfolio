const DAY = 60 * 60 * 24;

/** Last-week downloads from the npm registry, or null if it can't be reached. */
export async function getWeeklyDownloads(pkg: string): Promise<number | null> {
  try {
    const res = await fetch(
      `https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(pkg)}`,
      { next: { revalidate: DAY } },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { downloads?: unknown };
    return typeof data.downloads === "number" ? data.downloads : null;
  } catch {
    return null;
  }
}
