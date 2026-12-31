// The newest papers announced by arXiv. Use: /api/preprints?field=relativity
import { read, items, tag, plain, day, json } from "../_lib/rss.js";
const FIELDS = { relativity: "gr-qc", particles: "hep-th+hep-ph", cosmology: "astro-ph.CO", quantum: "quant-ph", mathematics: "math-ph+math.DG" };

export async function onRequestGet({ request }) {
  const field = new URL(request.url).searchParams.get("field") || "relativity";
  if (!Object.hasOwn(FIELDS, field)) return new Response('{"error":"unknown field"}', { status: 400, headers: { "Content-Type": "application/json" } });
  try {
    const list = items(await read("https://rss.arxiv.org/rss/" + FIELDS[field], 3600)).map((x) => {
      const about = plain(tag(x, "description")), id = (plain(tag(x, "link")).match(/arxiv\.org\/abs\/([\w.\/-]+?)(?:v\d+)?$/) || [])[1];
      const names = plain(tag(x, "dc:creator")).split(/,\s*/).filter(Boolean);
      return { id, title: plain(tag(x, "title")).replace(/(\w)--(?=\w)/g, "$1–"), date: day(tag(x, "pubDate")), isNew: /Announce Type:\s*new\b/i.test(about), names,
        abstract: about.replace(/^[\s\S]*?Abstract:\s*/i, "") };
    }).filter((x) => x.id && x.title && x.isNew).slice(0, 30).map(({ isNew, names, ...x }) => ({ ...x, authors: names.length > 3 ? `${names[0]} and ${names.length - 1} others` : names.join(", ") }));
    return json({ items: list }, 1800);
  } catch (e) { console.log(e.message); return json({ error: "arXiv did not answer" }, 0); }
}
