// Serves /topic/black-holes with its text already written in, so search engines and link previews can read it.
import topics from "../../data/topics.json";
const SITE = "https://physindex.pages.dev";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function onRequestGet({ request, env, params }) {
  const url = new URL(request.url), t = topics.find((x) => x.slug === params.slug);
  const shell = await (await env.ASSETS.fetch(new URL("/", url))).text();
  const headers = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" };
  if (!t) return new Response(shell, { status: 404, headers });
  const heading = esc(`${t.title} · PhysIndex`), summary = esc(`${t.summary} Key scientists, landmark papers and sources.`);
  const body = `<article class="results topic" data-ready><h1>${esc(t.title)}</h1><p class="role">${esc(t.summary)}</p>` +
    t.sections.map((s) => `<h2>${esc(s.title)}</h2>` + s.text.map((p) => `<p>${esc(p.text)}</p>`).join("")).join("") +
    `<h2>Landmark papers</h2><ul>${t.papers.map((p) => `<li>${p.year}: <a href="/paper/${esc(p.doi)}">${esc(p.title)}</a>, ${esc(p.authors)}. ${esc(p.note)}</li>`).join("")}</ul>` +
    `<h2>Sources</h2><ol>${t.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join("")}</ol></article>`;
  return new Response(shell
    .replace(/<title>[^<]*<\/title>/, () => `<title>${heading}</title>\n<link rel="canonical" href="${SITE}/topic/${t.slug}">`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + summary)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + heading)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + summary)
    .replace(/(<main id="main"[^>]*>)/, (_, a) => a + body), { headers });
}
