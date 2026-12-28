// Serves /scientist/Paul_Dirac: the ordinary page, with the title, description and
// introduction already written in. Search engines and link previews read this version,
// because they cannot load Wikipedia's data the way a visitor's browser does.
const SCIENCE = /scientist|physicist|chemist\b|mathematician|statistician|astronomer|cosmologist|naturalist|natural philosopher|polymath|geneticist|botanist|[a-z]+ologist|logician|agronomist|metallurgist|crystallographer|anatomist|geographer|psychiatrist|roboticist|cryptographer/i;
const NOT_SCIENCE = /scientologist|christian scientist|cosmetologist|ufologist|astrologist|numerologist|mixologist|musicologist|parapsychologist|theologist/i;
const PUBLIC_LIFE = /politician|prime minister|president of|chief minister|minister of|businessman|businesswoman|entrepreneur|actor|actress|singer|cricketer|footballer|athlete|criminal|terrorist/i;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const route = (title) => "/scientist/" + encodeURIComponent(title.replace(/ /g, "_")).replace(/%2C/g, ",");
const wait = (ms) => AbortSignal.timeout(ms);
const html = (body, cache) => new Response(body, {
  headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "public, max-age=0, must-revalidate",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Netlify-CDN-Cache-Control": cache ? "public, durable, s-maxage=86400, stale-while-revalidate=604800" : "no-store",
    "Netlify-Vary": "query=none"
  }
});

async function introduction(title) {
  const ask = new URLSearchParams({ action: "query", format: "json", formatversion: "2", redirects: "1", prop: "extracts|description|pageprops", ppprop: "disambiguation", exintro: "1", explaintext: "1", titles: title });
  const r = await fetch("https://en.wikipedia.org/w/api.php?" + ask, { headers: { "User-Agent": `PhysIndex/1.0 (${process.env.URL || "https://physindex.netlify.app"})` }, signal: wait(4000) });
  if (!r.ok) throw new Error("Wikipedia: " + r.status);
  const p = (await r.json()).query.pages[0];
  const about = p.description || "";
  if (p.missing || !p.extract || (p.pageprops && "disambiguation" in p.pageprops)) return null;
  if (!SCIENCE.test(about) || NOT_SCIENCE.test(about) || PUBLIC_LIFE.test(about)) return null;
  // Removing the pronunciation leaves gaps such as "( ; 8 August 1902": close them.
  const tidy = (t) => t.replace(/\s+/g, " ").replace(/\( [^();\d]{2,30};\s*/g, "(").replace(/\(\s*(?:[;,]\s*)+/g, "(").replace(/\s*\(\s*\)/g, "").replace(/\s+([,.;:)])/g, "$1").trim();
  // Formulas do not survive as plain text, so paragraphs that hold one are left to the full page.
  const text = p.extract.split(/\n+/).filter((t) => t.trim() && !/\\displaystyle|\\textstyle/.test(t)).map(tidy).filter((t) => t.length > 40).slice(0, 4);
  return text.length ? { title: p.title, name: p.title.replace(/ \([^)]*\)$/, ""), about, text } : null;
}

export default async (req) => {
  const url = new URL(req.url);
  const shell = await (await fetch(new URL("/index.html", url), { signal: wait(4000) })).text();
  let title = "";
  try { title = decodeURIComponent(url.pathname.slice("/scientist/".length)).replace(/_/g, " ").trim(); } catch { /* not a readable address */ }
  if (!title || title.length > 150 || /[|<>[\]{}#]/.test(title)) return html(shell, false);
  let x;
  try { x = await introduction(title); } catch (e) { console.log(title, e.message); return html(shell, false); }
  if (!x) return html(shell, true);

  const origin = (process.env.URL || url.origin).replace(/^http:\/\/(?!localhost)/, "https://"), link = origin + route(x.title);
  const heading = esc(`${x.name} · PhysIndex`), summary = esc(`${x.name}, ${x.about}: biography, key dates, awards, main work and papers with journal and arXiv links.`);
  const wiki = "https://en.wikipedia.org/wiki/" + encodeURIComponent(x.title.replace(/ /g, "_"));
  const body = `<div class="results" data-ready><h1>${esc(x.name)}</h1><p class="role">${esc(x.about)}</p><div class="bio">${x.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` +
    `<p class="source">Text from <a href="${esc(wiki)}" target="_blank" rel="noopener">the Wikipedia article</a>, CC BY-SA 4.0.</p></div>`;
  return html(shell
    .replace(/<title>[^<]*<\/title>/, () => `<title>${heading}</title>\n<link rel="canonical" href="${esc(link)}">`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + summary)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + heading)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + summary)
    .replace(/(<main id="main"[^>]*>)/, (_, a) => a + body), true);
};

export const config = { path: "/scientist/*" };
