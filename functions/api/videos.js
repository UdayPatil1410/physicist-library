// The channel's newest videos (YouTube's own feed holds about 15).
// A link to a PhysIndex page in a video's description places the video on that page:
//   physindex.pages.dev/scientist/Stephen_Hawking   or   physindex.pages.dev/topic/black-holes
import { read, tag, plain, day, json } from "../_lib/rss.js";
const CHANNEL = "UC1rpB60OPVa85EafM9ueaQA";

export async function onRequestGet() {
  try {
    const xml = await read("https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL, 1800);
    const list = xml.split("<entry>").slice(1).map((x) => {
      const about = plain(tag(x, "media:description")), id = plain(tag(x, "yt:videoId"));
      const pages = [...about.matchAll(/physindex\.pages\.dev\/((?:scientist|topic)\/[^\s"<>?#]+)/gi)].map((m) => { const p = m[1].replace(/[.,;:!]+$/, ""); try { return decodeURIComponent(p).replace(/_/g, " "); } catch { return p; } });
      return { id, title: plain(tag(x, "title")).replace(/\s*\|\s*Relative Physics\s*$/i, "").replace(/\s*#[^\s#]+/g, "").trim(), date: day(tag(x, "published")), short: /youtube\.com\/shorts\//.test(x), pages };
    }).filter((x) => /^[\w-]{11}$/.test(x.id) && x.title);
    return json({ items: list }, 1800);
  } catch (e) { console.log(e.message); return json({ error: "YouTube did not answer" }, 0); }
}
