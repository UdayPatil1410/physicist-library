// Research news. Use: /api/news?topic=physics (or another name in FEEDS), or the name of a guide such as black-holes.
// With &about=entropy only stories that name this subject are returned.
import topics from "../../data/topics.json";
import { read, items, tag, plain, day, json } from "../_lib/rss.js";

const PHYS = (x) => ({ source: "Phys.org", host: "phys.org", url: `https://phys.org/rss-feed/${x}/` });
const DAILY = (x) => ({ source: "ScienceDaily", host: "www.sciencedaily.com", url: `https://www.sciencedaily.com/rss/${x}.xml` });
const NASA = { source: "NASA", host: "science.nasa.gov", url: "https://science.nasa.gov/feed/", titleOnly: true };
const FEEDS = {
  physics: [PHYS("physics-news"), DAILY("matter_energy/physics")],
  space: [PHYS("space-news"), DAILY("space_time"), NASA],
  math: [PHYS("science-news/mathematics"), DAILY("computers_math/mathematics")],
  chemistry: [PHYS("chemistry-news"), DAILY("matter_energy/chemistry")],
  biology: [PHYS("biology-news"), DAILY("plants_animals/biology")],
  health: [DAILY("health_medicine")],
  mind: [DAILY("mind_brain")],
  earth: [PHYS("earth-news"), DAILY("earth_climate")],
  technology: [DAILY("matter_energy/engineering"), DAILY("computers_math/computer_science"), PHYS("nanotech-news")],
  society: [DAILY("science_society")],
  science: [DAILY("top/science"), PHYS("physics-news"), PHYS("biology-news")]
};
// The fields of data/catalog.json that have another name here.
const SAME = { astronomy: "space", mathematics: "math", medicine: "health", computing: "technology", engineering: "technology" };

async function load(feed) {
  return items(await read(feed.url, 1800)).map((x) => ({
    title: plain(tag(x, "title")), link: plain(tag(x, "link")), date: day(tag(x, "pubDate")),
    text: feed.titleOnly ? "" : plain(tag(x, "description")), source: feed.source
  })).filter((x) => { try { const u = new URL(x.link); return x.title && u.protocol === "https:" && (u.host === feed.host || u.host === "www." + feed.host); } catch { return false; } });
}

export async function onRequestGet({ request }) {
  const ask = new URL(request.url).searchParams, asked = ask.get("topic") || "physics", name = Object.hasOwn(SAME, asked) ? SAME[asked] : asked;
  const about = (ask.get("about") || "").slice(0, 80).trim();
  const topic = topics.find((t) => t.slug === name);
  if (!topic && !Object.hasOwn(FEEDS, name)) return new Response('{"error":"unknown topic"}', { status: 400, headers: { "Content-Type": "application/json" } });
  const feeds = !topic ? FEEDS[name] : [topic.feed === "phys" ? DAILY("matter_energy/physics") : DAILY(topic.feed), PHYS("physics-news"), PHYS("space-news")];
  const done = await Promise.allSettled(feeds.map(load));
  if (done.every((d) => d.status === "rejected")) { console.log(done.map((d) => String(d.reason)).join("; ")); return json({ error: "No source answered" }, 0); }
  const words = topic ? new RegExp(topic.words, "i") : about ? new RegExp("\\b" + about.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/s$/i, "") + "(s|es)?\\b", "i") : null, seen = new Set();
  const list = done.flatMap((d) => d.value || []).filter((x) => !words || words.test(x.title + " " + x.text))
    .filter((x) => { const k = x.title.toLowerCase().replace(/\W+/g, ""); return !seen.has(k) && seen.add(k); })
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, words ? 5 : 24);
  return json({ items: list, missing: feeds.filter((f, i) => done[i].status === "rejected").map((f) => f.source) }, done.some((d) => d.status === "rejected") ? 120 : 900);
}
