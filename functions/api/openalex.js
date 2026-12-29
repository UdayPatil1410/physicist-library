// Relay for OpenAlex, used only when a visitor's own free allowance is used up.
// It adds your key from the environment variable OPENALEX_KEY, so the key
// never appears in the public page. Without that variable it does nothing.

const PARAMS = ["search", "filter", "sort", "per_page", "page", "select", "group_by"];
const PATH = /^(?:authors(?:\/(?:A\d+|orcid:[\dX-]+))?|works(?:\/(?:W\d+|doi:10\.[^\s?#]+))?|sources)$/;

const reply = (body, status, headers = {}) =>
  new Response(body, { status, headers: { "Content-Type": "application/json", ...headers } });

export async function onRequestGet({ request, env }) {
  const key = env.OPENALEX_KEY;
  if (!key) return reply('{"error":"no key set"}', 501);

  // Only this site may spend the key's daily allowance.
  if (request.headers.get("sec-fetch-site") !== "same-origin")
    return reply('{"error":"not allowed"}', 403);

  const q = new URL(request.url).searchParams;
  const path = q.get("path") || "";
  if (!PATH.test(path)) return reply('{"error":"bad path"}', 400);

  const out = new URLSearchParams();
  for (const p of PARAMS) if (q.get(p)) out.set(p, q.get(p).slice(0, 3000));
  out.set("api_key", key);

  try {
    const r = await fetch(`https://api.openalex.org/${path}?${out}`, { signal: AbortSignal.timeout(9000) });
    if (!r.ok) return reply('{"error":"OpenAlex refused"}', r.status);
    return reply(await r.text(), 200, { "Cache-Control": "private, max-age=3600" });
  } catch {
    return reply('{"error":"OpenAlex did not answer"}', 504);
  }
}
