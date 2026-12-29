// Proves to Google Search Console that the site is yours. Do not delete this file.
// It is a function because Cloudflare would otherwise redirect the address, dropping ".html".
export const onRequestGet = () => new Response("google-site-verification: googlee7b655f327e71fc1.html", { headers: { "Content-Type": "text/html; charset=utf-8" } });
