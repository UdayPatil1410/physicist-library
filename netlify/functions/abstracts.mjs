// Europe PMC does not accept requests from browsers, so this relay asks it for abstracts.
// Use: /api/abstracts?dois=10.1126/science.1225829|10.1038/171737a0   (up to 30)
const reply = (status, body, cache) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cache ? "public, max-age=3600" : "no-store",
    ...(cache && { "Netlify-CDN-Cache-Control": "public, durable, s-maxage=604800", "Netlify-Vary": "query=dois" })
  }
});

export default async (req) => {
  const dois = (new URL(req.url).searchParams.get("dois") || "").split("|").filter(Boolean);
  if (!dois.length || dois.length > 30 || dois.some((d) => d.length > 200 || !/^10\.\d{4,9}\/[^\s"\\]+$/.test(d))) return reply(400, { error: "Send 1 to 30 DOIs" });
  const ask = new URLSearchParams({ query: dois.map((d) => `DOI:"${d}"`).join(" OR "), format: "json", resultType: "core", pageSize: "60" });
  try {
    const r = await fetch("https://www.ebi.ac.uk/europepmc/webservices/rest/search?" + ask, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) return reply(502, { error: "Europe PMC is busy" });
    const found = (await r.json()).resultList.result;
    return reply(200, found.filter((x) => x.doi && x.abstractText).map((x) => ({ doi: x.doi, abstract: x.abstractText })), true);
  } catch {
    return reply(504, { error: "Europe PMC did not answer" });
  }
};

export const config = { path: "/api/abstracts" };
