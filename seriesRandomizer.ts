/**
 * Helper guaranteeing that whenever a candidate opens a rubric, switches modes,
 * restarts, or clicks "Changer au hasard", a genuinely NEW series is picked from
 * the available pool (never repeating the immediately previous series).
 */

const STORAGE_PREFIX = "tcf_last_series_";

export function getLastSeriesId(storageKey: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(`${STORAGE_PREFIX}${storageKey}`);
  } catch {
    return null;
  }
}

export function recordSeriesId(storageKey: string, seriesId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${storageKey}`, seriesId);
  } catch {
    // Ignore storage quota errors
  }
}

export function pickFreshRandomSeriesId(
  storageKey: string,
  candidates: string[],
  currentId?: string | null
): string {
  if (!candidates || candidates.length === 0) return "";
  if (candidates.length === 1) {
    recordSeriesId(storageKey, candidates[0]);
    return candidates[0];
  }

  const lastStored = getLastSeriesId(storageKey);
  let filtered = candidates.filter((id) => id !== currentId && id !== lastStored);
  if (filtered.length === 0) {
    filtered = candidates.filter((id) => id !== (currentId || lastStored));
  }
  if (filtered.length === 0) {
    filtered = candidates;
  }

  const chosen = filtered[Math.floor(Math.random() * filtered.length)];
  recordSeriesId(storageKey, chosen);
  return chosen;
}
