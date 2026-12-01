// Adds "New" / "Updated" badges to sidebar links (and their groups) for pages whose
// `added` / `updated` date is still new. The rule lives in src/lib/new-content.ts.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { getCollection } from 'astro:content';
import { isNew } from './lib/new-content';
import { recipeToc } from './lib/recipe-toc.mjs';

type Badge = { text: string; variant: string };
type Entry = {
  type: 'link' | 'group';
  href?: string;
  badge?: Badge | undefined;
  entries?: Entry[];
};

const NEW: Badge = { text: 'New', variant: 'success' };
const UPDATED: Badge = { text: 'Updated', variant: 'note' };

let badges: Map<string, Badge> | undefined;

async function collect(base: string): Promise<Map<string, Badge>> {
  if (badges) return badges;
  const map = new Map<string, Badge>();
  for (const doc of await getCollection('docs')) {
    const data = doc.data as { added?: Date; updated?: Date };
    const href = `${base}/${doc.id === 'index' ? '' : `${doc.id}/`}`;
    if (await isNew(data.added)) map.set(href, NEW);
    else if (await isNew(data.updated)) map.set(href, UPDATED);
  }
  badges = map;
  return map;
}

/** Marks links; returns the strongest badge found in this list (New beats Updated). */
function mark(entries: Entry[], map: Map<string, Badge>): Badge | undefined {
  let best: Badge | undefined;
  for (const entry of entries) {
    let found: Badge | undefined;
    if (entry.type === 'link' && entry.href) {
      found = map.get(entry.href);
    } else if (entry.type === 'group' && entry.entries) {
      found = mark(entry.entries, map);
    }
    if (found) {
      if (!entry.badge) entry.badge = { ...found };
      if (!best || found === NEW) best = found;
    }
  }
  return best;
}

export const onRequest = defineRouteMiddleware(async (context) => {
  // Recipe pages: list the recipe sections and their step groups in "On this page".
  const route = context.locals.starlightRoute as any;
  if (route.toc && route.entry?.body?.includes('<Recipe type=')) {
    const items = recipeToc(route.entry.body);
    if (items.length) {
      route.toc.items = [...route.toc.items.filter((i: any) => i.slug === '_top'), ...items];
      route.toc.maxHeadingLevel = Math.max(route.toc.maxHeadingLevel ?? 3, 3);
    }
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const map = await collect(base);
  if (map.size === 0) return;
  mark(context.locals.starlightRoute.sidebar as unknown as Entry[], map);
});
