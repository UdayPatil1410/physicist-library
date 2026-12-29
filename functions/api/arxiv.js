// Relay for the arXiv API.
// arXiv does not allow web pages to call its API directly, so the site asks
// this small server function, and the function asks arXiv.
//
//   /api/arxiv?ids=hep-th/9711200,2006.06872     papers by arXiv number
//   /api/arxiv?name=Philip W. Anderson           papers by author name
//   /api/arxiv?title=Black hole explosions       papers by title

const ID = /^(?:\d{4}\.\d{4,5}|[a-z-]+(?:\.[A-Z]{2})?\/\d{7})$/;

const reply = (body, status, type, cache) =>
  new Response(body, {
    status,
    headers: {
      "Content-Type": type,
      "Cache-Control": cache ? "public, max-age=3600" : "no-store",
    },
  });

export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams;
  const out = new URLSearchParams({ start: "0" });

  if (q.get("ids")) {
    const ids = q.get("ids").split(",");
    if (ids.length > 50 || !ids.every((id) => ID.test(id)))
      return reply("Bad arXiv number", 400, "text/plain");
    out.set("id_list", ids.join(","));
    out.set("max_results", String(ids.length));
  } else if (q.get("name")) {
    const name = q.get("name").trim();
    if (!/^[\p{L}\p{M}.'’ -]{3,80}$/u.test(name))
      return reply("Bad name", 400, "text/plain");
    out.set("search_query", `au:"${name}"`);
    out.set("sortBy", "submittedDate");
    out.set("sortOrder", "descending");
    out.set("max_results", "50");
  } else if (q.get("title")) {
    const words = q.get("title").toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    if (words.length < 2 || words.length > 40) return reply("Bad title", 400, "text/plain");
    out.set("search_query", `ti:"${words.join(" ")}"`);
    out.set("max_results", "5");
  } else {
    return reply("Give ids, name or title", 400, "text/plain");
  }

  try {
    const r = await fetch("https://export.arxiv.org/api/query?" + out, {
      headers: { "User-Agent": `PhysIndex/1.0 (https://physindex.pages.dev)` },
      signal: AbortSignal.timeout(8000),
      // Cloudflare keeps each good answer for a day: fewer calls to arXiv.
      cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 86400, "300-599": 0 } },
    });
    const text = await r.text();
    if (!r.ok || !text.includes("<feed"))
      return reply("arXiv is busy", 502, "text/plain");
    return reply(text, 200, "application/atom+xml; charset=utf-8", true);
  } catch {
    return reply("arXiv did not answer", 504, "text/plain");
  }
}
