// Builds the "On this page" list for recipe pages. Starlight only lists Markdown headings, and a
// recipe has none: its sections are <Recipe> components and its step groups are bold-only lines.
// The rehype plugin gives those bold-only lines ids; recipeToc() lists sections and groups.

export const SECTIONS = {
  ready: 'Getting ready',
  how: 'How to do it',
  works: 'How it works',
  more: "There's more",
  see: 'See also',
};

export function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function uniquer() {
  const seen = new Map();
  return (s) => {
    const n = seen.get(s) || 0;
    seen.set(s, n + 1);
    return n ? `${s}-${n + 1}` : s;
  };
}

/** Section and step-group entries from the raw MDX body, in page order. */
export function recipeToc(body) {
  const items = [];
  const unique = uniquer();
  const sectionIds = uniquer();
  let current = null;
  let fence = false;
  for (const line of String(body).split('\n')) {
    if (/^\s*```/.test(line)) { fence = !fence; continue; }
    if (fence) continue;
    const sec = line.match(/^\s*<Recipe\s+type="(\w+)"(?:\s+title="([^"]*)")?/);
    if (sec && SECTIONS[sec[1]]) {
      const text = sec[2] || SECTIONS[sec[1]];
      current = { depth: 2, slug: sectionIds('rs-' + sec[1]), text, children: [] };
      items.push(current);
      continue;
    }
    const bold = line.match(/^\*\*([^*]+)\*\*\s*$/);
    if (bold && current) {
      const text = bold[1].replace(/`/g, '').trim();
      current.children.push({ depth: 3, slug: unique('step-' + slug(text)), text, children: [] });
    }
  }
  return items;
}

/** rehype plugin: ids on paragraphs that hold nothing but one <strong>, matching recipeToc(). */
export function rehypeStepIds() {
  return (tree) => {
    const unique = uniquer();
    const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
    const walk = (node) => {
      for (const child of node.children || []) {
        if (child.type === 'element' && child.tagName === 'p') {
          const kids = (child.children || []).filter((k) => !(k.type === 'text' && !k.value.trim()));
          if (kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'strong') {
            child.properties = child.properties || {};
            if (!child.properties.id) child.properties.id = unique('step-' + slug(text(kids[0])));
            const cls = child.properties.className || [];
            child.properties.className = [].concat(cls, 'rs-step');
          }
        }
        walk(child);
      }
    };
    walk(tree);
  };
}
