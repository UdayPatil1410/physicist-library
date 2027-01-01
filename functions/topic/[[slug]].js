// Serves /topic/black-holes and /topic/Entropy with its text already written in, so search engines and link previews can read it.
import topics from "../../data/topics.json";
import catalog from "../../data/catalog.json";
const SITE = "https://physindex.pages.dev";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const YES = new RegExp(catalog.yes, "i"), NO = new RegExp(catalog.no, "i"), LIFE = /\((?:born|died|c\.|\d{3,4}\s*[–-])/i;
const listed = new Set(catalog.fields.flatMap((f) => f.groups.flatMap((g) => g.topics.map((t) => t[0]))));
const headers = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" };
const route = (title) => "/topic/" + encodeURIComponent(title.replace(/ /g, "_")).replace(/%2C/g, ",").replace(/%2F/g, "/");

function page(shell, { title, summary, link, body }) {
  const heading = esc(`${title} · PhysIndex`), text = esc(summary);
  return new Response(shell
    .replace(/<title>[^<]*<\/title>/, () => `<title>${heading}</title>\n<link rel="canonical" href="${esc(SITE + link)}">`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + text)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + heading)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + text)
    .replace(/(<main id="main"[^>]*>)/, (_, a) => a + body), { headers });
}

const lead = (d) => d.lead ? d.lead[0].p.split(/(?<=\.) /).slice(0, 2).join(" ").replace(/\*\*|\[\[(?:s:)?(?:[^|\]]+\|)?|\]\]/g, "") : d.summary;
// One of our own articles as plain HTML, for search engines and for the first moments of a visit.
function written(t, d) {
  const text = (x) => esc(x).replace(/\[\[(s:)?([^|\]]+)\|?([^\]]*)\]\]/g, (_, who, to, label) => `<a href="${who ? "/scientist/" + encodeURIComponent(to.replace(/ /g, "_")) : route(to)}">${label || to}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(?<!\*)\*([A-Z][^*$]+)\*/g, "<i>$1</i>").replace(/\s*\[(\d+)\]/g, (_, n) => `<sup><a href="${esc(d.sources[n - 1].url)}">[${n}]</a></sup>`).replace(/\$([^$]+)\$/g, "<i>$1</i>");
  const block = (b) => b.p ? `<p>${text(b.p)}</p>` : b.h ? `<h3>${esc(b.h)}</h3>` : b.ol ? `<ol start="${b.start}">${b.ol.map((x) => `<li>${text(x)}</li>`).join("")}</ol>` : b.ul ? `<ul>${b.ul.map((x) => `<li>${text(x)}</li>`).join("")}</ul>` : b.eq ? `<p class="tex">${esc(b.eq)}</p>` : b.table ? `<table>${b.table.map((r) => `<tr>${r.map((x) => `<td>${text(x)}</td>`).join("")}</tr>`).join("")}</table>` : b.img ? b.img.map((i) => `<p>${esc(i.cap)} Image: ${esc(i.by)}, ${esc(i.lic[0])}.</p>`).join("") : `<p>${esc(b.cap)}</p>`;
  return `<article class="results topic" data-ready><h1>${esc(t.title)}</h1><p class="role">${esc(d.summary)}</p>` + (d.lead || []).map(block).join("") + d.sections.map((s) => `<h2>${esc(s.title)}</h2>` + s.body.map(block).join("")).join("") +
    `<h2>Sources</h2><ol>${d.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join("")}</ol></article>`;
}

async function introduction(title) {
  const ask = new URLSearchParams({ action: "query", format: "json", formatversion: "2", redirects: "1", prop: "extracts|description|pageprops", ppprop: "disambiguation", exintro: "1", explaintext: "1", titles: title });
  const r = await fetch("https://en.wikipedia.org/w/api.php?" + ask, { headers: { "User-Agent": `PhysIndex/1.0 (${SITE})` }, signal: AbortSignal.timeout(3000), cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 86400, "300-599": 0 } } });
  if (!r.ok) throw new Error("Wikipedia: " + r.status);
  const p = (await r.json()).query.pages[0], about = p.description || "";
  if (p.missing || !p.extract || (p.pageprops && "disambiguation" in p.pageprops)) return null;
  if (!listed.has(p.title) && (LIFE.test(about) || NO.test(about) || !YES.test(about))) return null;
  const text = p.extract.split(/\n+/).filter((t) => t.trim() && !/\\displaystyle|\\textstyle/.test(t)).map((t) => t.replace(/\s+/g, " ").replace(/\(\s*(?:[;,]\s*)*\)/g, "").trim()).filter((t) => t.length > 40).slice(0, 5);
  return text.length ? { title: p.title, about: about.charAt(0).toUpperCase() + about.slice(1), text } : null;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url), loading = env.ASSETS.fetch(new URL("/", url)).then((r) => r.text()), plain = async () => new Response(await loading, { headers });
  let name = "";
  try { name = decodeURIComponent(url.pathname.slice("/topic/".length)).replace(/_/g, " ").replace(/\/$/, "").trim(); } catch { /* not a readable address */ }
  if (!name || name.length > 200 || /[|<>[\]{}#]/.test(name)) return plain();
  const t = topics.find((x) => x.slug === name || x.wiki === name);
  if (t) {
    if (t.article) {
      const d = await env.ASSETS.fetch(new URL(`/data/articles/${t.slug}.json`, url)).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (d) return page(await loading, { title: t.title, summary: lead(d), link: "/topic/" + t.slug, body: written(t, d) });
    }
    const body = `<article class="results topic" data-ready><h1>${esc(t.title)}</h1><p class="role">${esc(t.summary)}</p>` +
      t.sections.map((s) => `<h2>${esc(s.title)}</h2>` + s.text.map((p) => `<p>${esc(p.text)}</p>`).join("")).join("") +
      `<h2>Landmark papers</h2><ul>${t.papers.map((p) => `<li>${p.year}: <a href="/paper/${esc(p.doi)}">${esc(p.title)}</a>, ${esc(p.authors)}. ${esc(p.note)}</li>`).join("")}</ul>` +
      `<h2>Sources</h2><ol>${t.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join("")}</ol></article>`;
    return page(await loading, { title: t.title, summary: `${t.summary} A full explanation with key scientists, landmark papers and sources.`, link: "/topic/" + t.slug, body });
  }
  if (Object.hasOwn(catalog.own || {}, name)) {
    const d = await env.ASSETS.fetch(new URL(`/data/articles/${catalog.own[name]}.json`, url)).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (d) { const title = name.replace(/ \([^)]*\)$/, ""); return page(await loading, { title, summary: lead(d), link: route(name), body: written({ title }, d) }); }
  }
  let x;
  try { x = await introduction(name); } catch (e) { console.log(name, e.message); return plain(); }
  if (!x) return plain();
  const short = x.title.replace(/ \([^)]*\)$/, "");
  const body = `<div class="results" data-ready><h1>${esc(short)}</h1><p class="role">${esc(x.about)}</p><div class="bio">${x.text.map((p) => `<p>${esc(p)}</p>`).join("")}</div>` +
    `<p class="source">Text from <a href="https://en.wikipedia.org/wiki/${esc(encodeURIComponent(x.title.replace(/ /g, "_")))}" target="_blank" rel="noopener">the Wikipedia article</a>, CC BY-SA 4.0.</p></div>`;
  return page(await loading, { title: short, summary: `${short}${x.about ? ": " + x.about : ""}. A full explanation with key scientists and papers.`, link: route(x.title), body });
}
