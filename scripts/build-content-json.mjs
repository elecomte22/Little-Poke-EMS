// Bundles /content into the JSON that private.import_content() expects.
// Usage: node scripts/build-content-json.mjs [emr|emt|aemt|paramedic] [modules|matching|media] > /tmp/content.json
// The cert defaults to paramedic, whose bundle also carries the shared media library.
// Then, in the Supabase SQL editor: select private.import_content('<paste json>'::jsonb);
// Re-running is safe: modules, sets, questions and media are matched on slug, key or URL.
import { channels, topics } from "../content/media.mjs";

const CERTS = ["emr", "emt", "aemt", "paramedic"];
const args = process.argv.slice(2);
const cert = CERTS.includes(args[0]) ? args.shift() : "paramedic";
const part = args[0]; // optional: emit one section
if (part && !["modules", "matching", "media"].includes(part)) throw new Error(`Unknown cert or section "${part}"`);

const { modules } = await import(`../content/${cert}/modules.mjs`);
const { matchingSets } = await import(`../content/${cert}/matching.mjs`);

// Domain names must match supabase/seed.sql exactly, or the importer leaves the domain empty.
const BLS = ["Scene Size-Up and Safety", "Primary Assessment", "Secondary Assessment", "Patient Treatment and Transport", "Operations"];
const ALS = ["Airway, Respiration and Ventilation", "Cardiology and Resuscitation", "Trauma", "Medical/OB/GYN", "EMS Operations", "Clinical Judgment"];
const domains = cert === "emr" || cert === "emt" ? BLS : ALS;

const seen = new Set();
const unique = (key) => {
  if (seen.has(key)) throw new Error(`Duplicate key ${key}`);
  seen.add(key);
};
for (const m of modules) {
  unique(m.slug);
  if (!domains.includes(m.domain)) throw new Error(`Unknown domain in ${m.slug}`);
  for (const item of m.questions) {
    unique(item.k);
    if (!(item.a >= 0 && item.a < item.c.length)) throw new Error(`Bad answer index in ${item.k}`);
    if (new Set(item.c).size !== item.c.length) throw new Error(`Repeated choice in ${item.k}`);
  }
}
for (const s of matchingSets) {
  unique(s.slug);
  if (!domains.includes(s.domain)) throw new Error(`Unknown domain in ${s.slug}`);
  if (!modules.some((m) => m.slug === s.module)) throw new Error(`Unknown module in ${s.slug}`);
  // Two identical answers in one game would make a right pick count as a mistake.
  if (new Set(s.pairs.map((p) => p[1])).size !== s.pairs.length) throw new Error(`Repeated match in ${s.slug}`);
}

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

const doc = { cert: cert.toUpperCase(), modules, matching: matchingSets };
if (cert === "paramedic") doc.media = { topics: mediaTopics, items };
if (part) for (const k of ["modules", "matching", "media"]) if (k !== part) delete doc[k];
console.log(JSON.stringify(doc));
