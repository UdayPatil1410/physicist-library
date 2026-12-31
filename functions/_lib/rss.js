// Reads news feeds (RSS). Only the headline, the summary offered by the feed, the date and the link are used.
export const UA = "PhysIndex/1.0 (+https://physindex.pages.dev)";
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…" };
export const decode = (s) => s.replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi, (m, d, x, n) => {
  if (n) return NAMED[n.toLowerCase()] || m;
  const c = d ? Number(d) : parseInt(x, 16);
  return c > 0 && c <= 0x10ffff ? String.fromCodePoint(c) : "";
});
export const plain = (s) => decode(decode((s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
export const tag = (x, name) => (x.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i")) || [])[1] || "";

export async function read(url, seconds) {
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/rss+xml, application/xml, text/xml" }, signal: AbortSignal.timeout(7000), cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": seconds, "300-599": 0 } } });
  if (!r.ok) throw new Error(url + " " + r.status);
  return r.text();
}
export const items = (xml) => xml.split(/<item[\s>]/i).slice(1);
export function day(text) {
  const d = new Date(plain(text));
  return isNaN(d) ? "" : d.toISOString();
}
export const json = (body, seconds) => new Response(JSON.stringify(body), {
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": seconds ? `public, max-age=${seconds}` : "no-store" }
});
