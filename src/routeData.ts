// Adds a "New" badge to sidebar links (and their groups) for pages whose
// `added` date is still new. The rule lives in src/lib/new-content.ts.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { getCollection } from 'astro:content';
import { isNew } from './lib/new-content';

type Entry = {
  type: 'link' | 'group';
  href?: string;
  badge?: { text: string; variant: string } | undefined;
  entries?: Entry[];
};

let newHrefs: Set<string> | undefined;

async function collectNewHrefs(base: string): Promise<Set<string>> {
  if (newHrefs) return newHrefs;
  const set = new Set<string>();
  for (const doc of await getCollection('docs')) {
    if (await isNew((doc.data as { added?: Date }).added)) {
      const path = doc.id === 'index' ? '' : `${doc.id}/`;
      set.add(`${base}/${path}`);
    }
  }
  newHrefs = set;
  return set;
}

const NEW_BADGE = { text: 'New', variant: 'success' };

function mark(entries: Entry[], hrefs: Set<string>): boolean {
  let any = false;
  for (const entry of entries) {
    if (entry.type === 'link' && entry.href && hrefs.has(entry.href)) {
      if (!entry.badge) entry.badge = { ...NEW_BADGE };
      any = true;
    } else if (entry.type === 'group' && entry.entries) {
      if (mark(entry.entries, hrefs)) {
        if (!entry.badge) entry.badge = { ...NEW_BADGE };
        any = true;
      }
    }
  }
  return any;
}

export const onRequest = defineRouteMiddleware(async (context) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const hrefs = await collectNewHrefs(base);
  if (hrefs.size === 0) return;
  mark(context.locals.starlightRoute.sidebar as unknown as Entry[], hrefs);
});
