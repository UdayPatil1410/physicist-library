// Research news. Use: /api/news?topic=physics | space | math, or the name of a topic page such as black-holes.
import topics from "../../data/topics.json";
import { read, items, tag, plain, day, json } from "../_lib/rss.js";

const PHYS = (x) => ({ source: "Phys.org", host: "phys.org", url: `https://phys.org/rss-feed/${x}/` });
const DAILY = (x) => ({ source: "ScienceDaily", host: "www.sciencedaily.com", url: `https://www.sciencedaily.com/rss/${x}.xml` });
const NASA = { source: "NASA", host: "science.nasa.gov", url: "https://science.nasa.gov/feed/", titleOnly: true };
const FEEDS = {
  physics: [PHYS("physics-news"), DAILY("matter_energy/physics")],
  space: [PHYS("space-news"), DAILY("space_time"), NASA],
  math: [PHYS("science-news/mathematics"), DAILY("computers_math/mathematics")]
};

async function load(feed) {
  return items(await read(feed.url, 1800)).map((x) => ({
    title: plain(tag(x, "title")), link: plain(tag(x, "link")), date: day(tag(x, "pubDate")),
    text: feed.titleOnly ? "" : plain(tag(x, "description")), source: feed.source
  })).filter((x) => { try { const u = new URL(x.link); return x.title && u.protocol === "https:" && (u.host === feed.host || u.host === "www." + feed.host); } catch { return false; } });
}

export async function onRequestGet({ request }) {
  const name = new URL(request.url).searchParams.get("topic") || "physics";
  const topic = topics.find((t) => t.slug === name);
  if (!topic && !Object.hasOwn(FEEDS, name)) return new Response('{"error":"unknown topic"}', { status: 400, headers: { "Content-Type": "application/json" } });
  const feeds = !topic ? FEEDS[name] : [topic.feed === "phys" ? DAILY("matter_energy/physics") : DAILY(topic.feed), PHYS("physics-news"), PHYS("space-news")];
  const done = await Promise.allSettled(feeds.map(load));
  if (done.every((d) => d.status === "rejected")) { console.log(done.map((d) => String(d.reason)).join("; ")); return json({ error: "No source answered" }, 0); }
  const words = topic && new RegExp(topic.words, "i"), seen = new Set();
  const list = done.flatMap((d) => d.value || []).filter((x) => !words || words.test(x.title + " " + x.text))
    .filter((x) => { const k = x.title.toLowerCase().replace(/\W+/g, ""); return !seen.has(k) && seen.add(k); })
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, topic ? 5 : 24);
  return json({ items: list, missing: feeds.filter((f, i) => done[i].status === "rejected").map((f) => f.source) }, done.some((d) => d.status === "rejected") ? 120 : 900);
}
