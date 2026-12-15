// Bundles /content into the JSON that private.import_content() expects.
// Usage: node scripts/build-content-json.mjs > /tmp/content.json
// Then, in the Supabase SQL editor: select private.import_content('<paste json>'::jsonb);
// Re-running is safe: modules, sets, questions and media are matched on slug, key or URL.
import { modules } from "../content/paramedic/modules.mjs";
import { matchingSets } from "../content/paramedic/matching.mjs";
import { channels, topics } from "../content/media.mjs";

for (const m of modules)
  for (const item of m.questions)
    if (item.a < 0 || item.a >= item.c.length) throw new Error(`Bad answer index in ${item.k}`);

const byHandle = Object.fromEntries(channels.map((c) => [c.handle, c]));
const mediaTopics = [["channels", "Featured channels", null, 0]];
const items = channels.map((c) => ["channel", c.name, `https://www.youtube.com/@${c.handle}`, c.name, c.about, "channels"]);
topics.forEach(([slug, name, subs], i) => {
  mediaTopics.push([slug, name, null, i + 1]);
  subs.forEach(([subSlug, subName, query, handles], j) => {
    mediaTopics.push([subSlug, subName, slug, j]);
    for (const h of handles) {
      const c = byHandle[h];
      if (!c) throw new Error(`Unknown channel ${h}`);
      items.push(["search", `${subName}: ${c.name}`, `https://www.youtube.com/@${h}/search?query=${encodeURIComponent(query)}`,
        c.name, `Search ${c.name} for "${query}"`, subSlug]);
    }
  });
});

const part = process.argv[2]; // optional: "modules", "matching" or "media" to emit one section
const doc = { cert: "PARAMEDIC", modules, matching: matchingSets, media: { topics: mediaTopics, items } };
if (part) for (const k of ["modules", "matching", "media"]) if (k !== part) delete doc[k];
console.log(JSON.stringify(doc));
