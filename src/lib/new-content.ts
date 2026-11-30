// Decides when content counts as "New".
//
// A page or section is new when its `added` date is
//   1. within NEW_DAYS of the build date, and
//   2. part of the newest batch: no page was added on a later date.
// So the badge drops off after NEW_DAYS, or as soon as newer content is published.
// The site rebuilds daily (see .github/workflows/deploy.yml), so expiry happens on time.
import { getCollection } from 'astro:content';

export const NEW_DAYS = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

let latestCache: number | null | undefined;

function dayOf(d: Date | string): number {
  const date = typeof d === 'string' ? new Date(d) : d;
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/** The newest `added` or `updated` date across all pages, as a UTC day timestamp. */
export async function latestAdded(): Promise<number | null> {
  if (latestCache !== undefined) return latestCache;
  const docs = await getCollection('docs');
  let latest: number | null = null;
  for (const doc of docs) {
    const data = doc.data as { added?: Date; updated?: Date };
    for (const d of [data.added, data.updated]) {
      if (!d) continue;
      const day = dayOf(d);
      if (latest === null || day > latest) latest = day;
    }
  }
  latestCache = latest;
  return latest;
}

/** True when content added on `added` should still show the New badge. */
export async function isNew(added: Date | string | undefined): Promise<boolean> {
  if (!added) return false;
  const day = dayOf(added);
  if (Number.isNaN(day)) return false;
  const age = (dayOf(new Date()) - day) / DAY_MS;
  if (age < 0 || age >= NEW_DAYS) return false;
  const latest = await latestAdded();
  return latest === null || day >= latest;
}
