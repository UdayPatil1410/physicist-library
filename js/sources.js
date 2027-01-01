/* Everything that talks to the outside sources lives in this file.
   Wikipedia, Wikidata, Commons, OpenAlex and INSPIRE-HEP are called directly
   from the visitor's browser. arXiv goes through /api/arxiv (Cloudflare). */
window.Sources = (() => {
  "use strict";
  const CFG = window.LIBRARY_CONFIG;
  const PAGE = 10;

  /* ---------- small helpers ---------- */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const uniq = (a) => [...new Set(a.filter(Boolean))];
  const cap = (s) => (s ? s.charAt(0).toLocaleUpperCase("en") + s.slice(1) : s);
  const norm = (s) => (s || "").replace(/[łŁ]/g, "l").replace(/[øØ]/g, "o").replace(/ß/g, "ss").replace(/[đĐ]/g, "d").replace(/ı/g, "i").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const bareName = (title) => title.replace(/\s*\([^)]*\)\s*$/, "");
  const chunk = (a, n) => a.length ? [a.slice(0, n), ...chunk(a.slice(n), n)] : [];

  class HttpError extends Error { constructor(status) { super("HTTP " + status); this.status = status; } }

  const cache = new Map();
  function get(url, as = "json") {
    if (!cache.has(url)) {
      const job = request(url, as);
      cache.set(url, job);
      job.catch(() => cache.delete(url));
    }
    return cache.get(url);
  }
  async function request(url, as) {
    for (let attempt = 0; ; attempt++) {
      let r;
      try {
        r = await fetch(url, { signal: AbortSignal.timeout ? AbortSignal.timeout(url.startsWith("/api/") ? 6000 : 25000) : undefined });
      } catch (e) {
        if (attempt < 1 && !url.startsWith("/api/")) { await sleep(800); continue; }
        throw e;
      }
      if (r.ok) return r[as]();
      const wait = Math.min(Number(r.headers.get("retry-after")) || 2 + attempt * 2, 8);
      if ([429, 502, 503].includes(r.status) && attempt < 3 && !url.startsWith("/api/")) { await sleep(wait * 1000); continue; }
      throw new HttpError(r.status);
    }
  }

  const query = (base, params) => base + "?" + new URLSearchParams(params);
  const WIKI = { format: "json", formatversion: "2", origin: "*" };
  const wiki = (p) => get(query("https://en.wikipedia.org/w/api.php", { ...WIKI, ...p }));
  const wikidata = (p) => get(query("https://www.wikidata.org/w/api.php", { ...WIKI, ...p }));
  const commons = (p) => get(query("https://commons.wikimedia.org/w/api.php", { ...WIKI, ...p }));
  const inspire = (kind, p) => get(query("https://inspirehep.net/api/" + kind, p));

  async function openalex(path, p) {
    const direct = CFG.OPENALEX_KEY ? { ...p, api_key: CFG.OPENALEX_KEY } : p;
    try {
      return await get(query("https://api.openalex.org/" + path, direct));
    } catch (e) {
      // The visitor's free allowance is used up: try the site's own key on Cloudflare.
      if (![401, 403, 409, 429].includes(e.status)) throw e;
      return get(query("/api/openalex", { path, ...p }));
    }
  }

  /* ---------- search ---------- */
  const NOT_SCIENCE = /scientologist|christian scientist|cosmetologist|ufologist|astrologist|numerologist|mixologist|musicologist|parapsychologist|theologist|(?:software|sound|audio|recording|mixing|mastering|race|racing|combat|flight|network|railway|locomotive) engineer|market researcher/gi;
  const STRONG = /scientist|physicist|chemist\b|mathematician|statistician|astronomer|cosmologist|naturalist|natural philosopher|polymath|geneticist|botanist|[a-z]+ologist|logician|agronomist|metallurgist|crystallographer|taxonomist|anatomist|geographer|geodesist|psychiatrist|roboticist|cryptographer|climatolog|biophysic/i;
  const WIDER = /engineer|inventor|economist|researcher|computer science|professor of (?:physics|chemistry|biology|mathematics|engineering|medicine)/i;
  const PUBLIC_LIFE = /politician|prime minister|president of|chief minister|minister of|businessman|businesswoman|businessperson|entrepreneur|actor|actress|singer|cricketer|footballer|athlete|criminal|terrorist/i;
  function isScience(text) {
    const t = (text || "").replace(NOT_SCIENCE, " ").replace(/political scientist/gi, "economist");
    if (/fictional|\bcharacter\b/i.test(t)) return false;
    return STRONG.test(t) || (WIDER.test(t) && !PUBLIC_LIFE.test(t));
  }
  // Occupations recorded in Wikidata, for people whose short description does not mention science.
  async function occupations(qid) {
    const d = await wikidata({ action: "wbgetclaims", entity: qid, property: "P106", props: "" });
    const ids = ((d.claims && d.claims.P106) || []).filter((c) => c.rank !== "deprecated" && c.mainsnak.datavalue).map((c) => c.mainsnak.datavalue.value.id);
    const L = await labels(ids);
    return ids.map((i) => (L.get(i) || {}).label).filter(Boolean);
  }
  const ENGINEER = /(aerospace|aeronautical|rocket|nuclear|chemical|electrical|electronics|biomedical|materials) engineer/i;
  const strongJob = (jobs) => jobs.some((j) => ENGINEER.test(j) || STRONG.test(j.replace(NOT_SCIENCE, " ").replace(/political scientist/gi, "")));

  const LISTING = { prop: "description|pageprops|pageimages", ppprop: "wikibase_item|disambiguation", piprop: "thumbnail", pithumbsize: "160", pilimit: "50" };
  const read = (d) => ((d.query && d.query.pages) || [])
    .filter((p) => p.pageprops && p.pageprops.wikibase_item && !("disambiguation" in p.pageprops))
    .sort((a, b) => a.index - b.index)
    .map((p) => ({ title: p.title, qid: p.pageprops.wikibase_item, description: cap(p.description || ""), thumb: p.thumbnail && p.thumbnail.source }));
  const PERSON = /\(\s*(?:born|died|c\.|fl\.|\d{3,4})|\bborn\b/i;

  const words = (q) => norm(q).split(" ").filter(Boolean).slice(0, 5);
  const byTitle = (q, mark) => {
    const w = words(q);
    if (!w.length) return Promise.resolve([]);
    const names = w.map((x, i) => "intitle:" + x + (mark === "~" ? (x.length > 3 ? "~" : "") : i === w.length - 1 ? "*" : "")).join(" ");
    const run = (extra) => wiki({ action: "query", generator: "search", gsrsearch: names + extra, gsrlimit: "20", ...LISTING }).then(read).catch(() => []);
    // While typing, one request is enough; the results page searches more widely.
    const box = run(' hastemplate:"Infobox scientist"');
    return mark === "*" ? box : Promise.all([box, run(" scientist")]).then((x) => x.flat());
  };
  const byPrefix = (q) => wiki({ action: "query", generator: "prefixsearch", gpssearch: q, gpslimit: "20", gpsprofile: "fuzzy", redirects: "1", ...LISTING }).then(read);
  const matches = (q, p) => { const t = norm(p.title).split(" "); return Math.max(...words(q).map((x) => (t.includes(x) ? 0 : t.some((y) => y.startsWith(x)) ? 1 : 2))); };
  function rank(q, list) {
    const seen = new Set();
    return list.filter((p) => !seen.has(p.title) && seen.add(p.title)).map((p, i) => ({ ...p, i, match: matches(q, p) })).sort((a, b) => a.match - b.match || a.i - b.i);
  }
  // Keeps scientists only. People described as something else are checked in Wikidata first.
  async function scientists(list, checks) {
    const others = list.filter((p) => !isScience(p.description) && (PERSON.test(p.description) || !p.description)).slice(0, checks);
    const passed = new Set();
    await Promise.all(others.map(async (p) => { if (strongJob(await occupations(p.qid).catch(() => []))) passed.add(p.title); }));
    return list.filter((p) => isScience(p.description) || passed.has(p.title));
  }
  async function suggest(q) {
    const [a, b] = await Promise.all([byPrefix(q), q.length > 2 ? byTitle(q, "*") : []]);
    let list = await scientists(rank(q, [...a, ...b]), 3);
    if (list.length < 2 && q.length > 4) list = await scientists(rank(q, [...list, ...await byTitle(q, "~")]), 0);
    return list.slice(0, 8);
  }
  async function search(q) {
    const [prefix, titled] = await Promise.all([byPrefix(q).catch(() => []), byTitle(q, "~")]);
    const all = rank(q, [...prefix, ...titled]);
    const people = await scientists(all, 6);
    // The name of a known person who is not a scientist.
    const exact = prefix.find((p) => norm(bareName(p.title)) === norm(q));
    const other = exact && !people.some((p) => p.title === exact.title) && (PERSON.test(exact.description) || (await occupations(exact.qid).catch(() => [])).length > 0);
    return { people, blocked: other ? exact.title : null, named: people.some((p) => p.match === 0) };
  }
  async function homePeople(names) {
    const d = await wiki({ action: "query", titles: names.slice(0, 50).join("|"), redirects: "1", ...LISTING, pithumbsize: "330" });
    const by = new Map(d.query.pages.map((p) => [p.title, p]));
    const moved = new Map([...(d.query.normalized || []), ...(d.query.redirects || [])].map((r) => [r.from, r.to]));
    return names.map((n) => {
      let t = n;
      for (let i = 0; i < 3 && moved.has(t); i++) t = moved.get(t);
      const p = by.get(t) || {};
      return { title: n, thumb: p.thumbnail && p.thumbnail.source };
    });
  }

  /* ---------- Wikipedia page ---------- */
  async function page(title) {
    const [info, parsed] = await Promise.all([
      wiki({ action: "query", titles: title, redirects: "1", prop: "pageprops|pageimages|description", ppprop: "wikibase_item|disambiguation", piprop: "thumbnail|name", pithumbsize: "640" }),
      wiki({ action: "parse", page: title, redirects: "1", section: "0", prop: "text", disableeditsection: "1", disabletoc: "1" }).catch(() => null)
    ]);
    const p = info.query && info.query.pages && info.query.pages[0];
    if (!p || p.missing || p.invalid) return null;
    const doc = new DOMParser().parseFromString((parsed && parsed.parse && parsed.parse.text) || "", "text/html");
    return {
      title: p.title,
      name: bareName(p.title),
      description: cap(p.description || ""),
      qid: p.pageprops && p.pageprops.wikibase_item,
      disambiguation: Boolean(p.pageprops && "disambiguation" in p.pageprops),
      image: p.pageimage, thumb: p.thumbnail && p.thumbnail.source, size: p.thumbnail && [p.thumbnail.width, p.thumbnail.height],
      doc, box: infobox(doc)
    };
  }

  const wikiTitle = (a) => {
    const m = a && (a.getAttribute("href") || "").match(/(?:^|wikipedia\.org)\/wiki\/([^#?]+)/);
    if (!m) return null;
    let t = m[1];
    try { t = decodeURIComponent(t); } catch { /* keep as is */ }
    t = t.replace(/_/g, " ");
    return /^(Help|File|Category|Wikipedia|Special|Template|Portal|Talk):/i.test(t) ? null : t;
  };

  // Turns the infobox into { "known for": [{ text, title, year }], ... }
  function infobox(doc) {
    const box = {};
    const table = doc.querySelector("table.infobox");
    if (!table) return box;
    table.querySelectorAll("style,script,sup.reference,sup.mw-ref,.noprint,.mw-ref").forEach((n) => n.remove());
    for (const row of table.querySelectorAll("tr")) {
      const th = row.querySelector("th"), td = row.querySelector("td");
      if (!th || !td) continue;
      const label = th.textContent.replace(/\s+/g, " ").trim().toLowerCase();
      let parts = [...td.querySelectorAll("li")].filter((li) => !li.querySelector("li"));
      if (!parts.length) {
        const html = td.innerHTML.split(/<br\s*\/?>/i);
        parts = html.map((h) => { const d = doc.createElement("div"); d.innerHTML = h; return d; });
      }
      box[label] = parts.map((el) => {
        const text = el.textContent.replace(/\s+/g, " ").trim();
        const year = (text.match(/\((?:[^()]*?\b)?((?:1[5-9]|20)\d\d)\b[^()]*\)/) || [])[1];
        const a = [...el.querySelectorAll("a")].find((x) => wikiTitle(x));
        return { text: text.replace(/\s*\([^()]*\)\s*$/, "").replace(/[,;]\s*$/, ""), title: wikiTitle(a), year: year ? Number(year) : null };
      }).filter((x) => x.text && x.text.length < 160);
    }
    return box;
  }
  const boxRows = (box, re) => Object.entries(box).filter(([k]) => re.test(k)).flatMap(([, v]) => v);

  /* ---------- photo ---------- */
  async function photo(pg, facts) {
    const own = CFG.MY_PHOTOS && (CFG.MY_PHOTOS[pg.title] || CFG.MY_PHOTOS[pg.name]);
    if (own) return { src: own.file, credit: own.credit || "" };
    // Wikipedia first, then Wikidata, then any Commons photo marked as showing this person.
    let file = pg.image || (facts && facts.image);
    if (!file && pg.qid) {
      const d = await commons({ action: "query", list: "search", srnamespace: "6", srlimit: "10", srsearch: `haswbstatement:P180=${pg.qid} filetype:bitmap` }).catch(() => null);
      const hit = d && d.query && d.query.search.find((x) => /\.(jpe?g|png|webp)$/i.test(x.title) && !/signature|grave|tomb|stamp|plaque|statue|bust|house/i.test(x.title));
      if (hit) file = hit.title.replace(/^File:/, "");
    }
    if (!file) return null;
    let src = pg.thumb, credit = "", link = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replace(/ /g, "_"));
    try {
      const d = await commons({ action: "query", titles: "File:" + file, prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "640", iiextmetadatafilter: "Artist|LicenseShortName" });
      const ii = d.query.pages[0].imageinfo[0], m = ii.extmetadata || {};
      src = src || ii.thumburl || ii.url;
      const plain = (h) => (new DOMParser().parseFromString(h || "", "text/html").body.textContent || "").replace(/\s+/g, " ").trim();
      const artist = plain(m.Artist && m.Artist.value);
      credit = [artist.length > 90 ? artist.slice(0, 88) + "…" : artist, plain(m.LicenseShortName && m.LicenseShortName.value)].filter(Boolean).join(", ");
      link = ii.descriptionurl || link;
    } catch { /* the photo is still usable; the link leads to its credit */ }
    return src ? { src, credit: credit || "Photo credit", link } : null;
  }

  /* ---------- Wikidata facts ---------- */
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function date(v) {
    const m = v && v.time && v.time.match(/^([+-])(\d+)-(\d\d)-(\d\d)/);
    if (!m) return null;
    const y = Number(m[2]), bc = m[1] === "-", p = v.precision;
    if (p < 7) return null;
    let text = y + (bc ? " BC" : "");
    if (p === 7) text = `${Math.ceil(y / 100)}th century` + (bc ? " BC" : "");
    if (p === 8) text = `${Math.floor(y / 10) * 10}s` + (bc ? " BC" : "");
    if (p === 10) text = `${MONTHS[m[3] - 1]} ${text}`;
    if (p >= 11) text = `${Number(m[4])} ${MONTHS[m[3] - 1]} ${text}`;
    if (p >= 11 && y > 1582 && /Q1985786$/.test(v.calendarmodel || "")) text += " (Julian calendar)";
    return { text, year: bc ? -y : y, month: p >= 10 ? Number(m[3]) : 0, day: p >= 11 ? Number(m[4]) : 0, exact: p >= 9 };
  }

  async function labels(ids) {
    const out = new Map();
    await Promise.all(chunk(uniq(ids), 50).map(async (c) => {
      const d = await wikidata({ action: "wbgetentities", ids: c.join("|"), props: "labels|descriptions|sitelinks", languages: "en", languagefallback: "1", sitefilter: "enwiki" });
      for (const [id, e] of Object.entries(d.entities || {})) {
        out.set(id, {
          qid: id,
          label: cap((e.labels && e.labels.en && e.labels.en.value) || ""),
          description: cap((e.descriptions && e.descriptions.en && e.descriptions.en.value) || ""),
          title: (e.sitelinks && e.sitelinks.enwiki && e.sitelinks.enwiki.title) || null
        });
      }
    }));
    return out;
  }

  // Follows redirects, so "Cambridge University" and "University of Cambridge" become one item.
  async function resolveTitles(titles) {
    const out = new Map();
    await Promise.all(chunk(uniq(titles), 50).map(async (c) => {
      const d = await wiki({ action: "query", titles: c.join("|"), redirects: "1", prop: "pageprops|description", ppprop: "wikibase_item" }).catch(() => null);
      if (!d || !d.query) return;
      const moved = new Map([...(d.query.normalized || []), ...(d.query.redirects || [])].map((r) => [r.from, r.to]));
      const toSection = new Set((d.query.redirects || []).filter((r) => r.tofragment).map((r) => r.from));
      const by = new Map((d.query.pages || []).map((p) => [p.title, p]));
      for (const t of c) {
        let to = t, section = false;
        for (let i = 0; i < 3 && moved.has(to); i++) { section = section || toSection.has(to); to = moved.get(to); }
        const p = by.get(to);
        // A redirect into one section of a longer article is a different subject from that article.
        if (p && !p.missing) out.set(t, section ? { title: t } : { title: p.title, qid: p.pageprops && p.pageprops.wikibase_item, description: cap(p.description || "") });
      }
    }));
    return out;
  }

  const nameKey = (s) => { const t = norm(s).split(" "); return t.length > 1 ? t[0] + " " + t[t.length - 1] : t[0]; };
  function merge(a, b, person) {
    const out = [];
    for (const x of [...a, ...b]) {
      if (!x.label) continue;
      const twin = out.find((y) => (x.qid && x.qid === y.qid) || (x.title && x.title === y.title) ||
        norm(x.label) === norm(y.label) || (person && (!x.qid || !y.qid) && nameKey(x.label) === nameKey(y.label)));
      if (!twin) out.push({ ...x });
      else for (const k of ["title", "description", "year", "start", "end", "degree"]) if (!twin[k] && x[k]) twin[k] = x[k];
    }
    return out;
  }

  // Shows present-day countries only: "India", not "British Raj" or "Dominion of India".
  const COLONIAL = /british raj|british india|dominion of|presidency|company rule/i;
  const FORMER = /empire|\breich\b|weimar|soviet|cisleithania|statelessness|confederation|czechoslovakia|yugoslavia|grand duchy|electorate|kingdom of (?!the netherlands$|denmark$)|republic of (venice|florence|genoa)|(east|west|nazi|occupied) germany|german democratic|second polish|austria-hungary|^prussia$/i;
  const RENAMED = { "United Kingdom of Great Britain and Ireland": "United Kingdom", "Kingdom of Great Britain": "United Kingdom", "French Third Republic": "France", "Second French Empire": "France" };
  function countries(raw, description) {
    const list = raw.map((x) => (RENAMED[x.label] ? { ...x, label: RENAMED[x.label] } : x));
    const free = list.filter((x) => !COLONIAL.test(x.label));
    const modern = free.filter((x) => !FORMER.test(x.label));
    if (modern.length) return modern;
    if (free.length) return free.filter((x) => x.label !== "Statelessness");
    return list.length && /\bindian\b/i.test(description) ? [{ label: "India", title: "India" }] : [];
  }

  async function facts(pg) {
    let ent = {};
    if (pg.qid) {
      const d = await wikidata({ action: "wbgetentities", ids: pg.qid, props: "claims|labels|aliases", languages: "en", languagefallback: "1" });
      ent = d.entities[pg.qid] || {};
    }
    const claims = ent.claims || {};
    const list = (p) => (claims[p] || []).filter((c) => c.rank !== "deprecated" && c.mainsnak && c.mainsnak.datavalue);
    const best = (p) => { const l = list(p), top = l.filter((c) => c.rank === "preferred"); return top.length ? top : l; };
    const value = (c) => c && c.mainsnak.datavalue.value;
    const first = (p) => value(best(p)[0]);
    const qual = (c, p) => { const q = c.qualifiers && c.qualifiers[p] && c.qualifiers[p][0]; return q && q.datavalue && q.datavalue.value; };
    const qy = (c, p) => { const d = date(qual(c, p)); return d && d.exact ? d.year : null; };

    const ITEMS = ["P19", "P20", "P27", "P69", "P101", "P106", "P108", "P166", "P184", "P185", "P734", "P800", "P802", "P1066"];
    const ids = ITEMS.flatMap((p) => list(p).map((c) => value(c).id));
    const degreeIds = list("P69").map((c) => (qual(c, "P512") || {}).id);

    const B = {
      known: boxRows(pg.box, /^known for/),
      advisor: boxRows(pg.box, /^doctoral advis[oe]r/),
      otherAdvisor: boxRows(pg.box, /^(other )?academic advis[oe]r/),
      students: boxRows(pg.box, /^doctoral student/),
      otherStudents: boxRows(pg.box, /notable student/),
      awards: boxRows(pg.box, /^(awards|honou?rs)/),
      places: boxRows(pg.box, /^(institution|workplace)/),
      fields: boxRows(pg.box, /^fields?$/),
      nation: boxRows(pg.box, /^(citizenship|nationality)/),
      education: boxRows(pg.box, /^(education|alma mater)/),
      thesis: boxRows(pg.box, /^thesis/)
    };
    const linked = ["known", "advisor", "otherAdvisor", "students", "otherStudents", "awards", "places", "fields"].flatMap((k) => B[k].map((x) => x.title));
    const [L, T] = await Promise.all([labels([...ids, ...degreeIds]), resolveTitles(linked)]);

    const wd = (p, extra) => list(p).map((c) => ({ ...(L.get(value(c).id) || {}), ...(extra && extra(c)) })).filter((x) => x.label);
    const short = (t) => /^[A-Z][A-Za-z]*[A-Z]$|^ForMem[A-Z]*$/.test(t); // "FRS", "ForMemRS"
    const wb = (k) => B[k].map((x) => { const r = (x.title && T.get(x.title)) || {}; return { label: short(x.text) && r.title && / /.test(r.title) ? r.title : cap(x.text), title: r.title || null, qid: r.qid, description: r.description || "", year: x.year }; });
    const one = (id) => (id && L.get(id)) || null;
    const minus = (a, b) => a.filter((x) => !b.some((y) => (x.qid && x.qid === y.qid) || nameKey(x.label) === nameKey(y.label)));
    const byYear = (a, b) => (a.year || a.start || a.end || 9999) - (b.year || b.start || b.end || 9999);

    const advisors = merge(wd("P184"), wb("advisor"), true);
    const students = merge(wd("P185"), wb("students"), true);
    const birth = date(first("P569")), death = date(first("P570"));
    const thesis = B.thesis[0] && B.thesis[0].text.length > 8 ? { title: B.thesis[0].text, year: B.thesis[0].year } : null;
    const family = (wd("P734").map((x) => x.label).find((n) => norm(pg.name).endsWith(norm(n)))) || pg.name.replace(/,?\s+(Jr\.?|Sr\.?|I{2,3})$/, "").split(" ").pop();
    const ext = (p) => list(p).map(value);

    return {
      scientist: isScience(pg.description) || strongJob(wd("P106").map((x) => x.label)) || (B.fields.length > 0 && (B.advisor.length > 0 || B.thesis.length > 0)),
      human: !claims.P31 || list("P31").some((c) => value(c).id === "Q5"),
      birth, death,
      birthPlace: one((first("P19") || {}).id), deathPlace: one((first("P20") || {}).id),
      nationality: merge(countries(wd("P27"), pg.description), wd("P27").length ? [] : countries(B.nation.map((x) => ({ label: cap(x.text) })), pg.description)),
      fields: merge(wd("P101"), wb("fields")),
      education: (() => {
        const w = wd("P69", (c) => ({ degree: (L.get((qual(c, "P512") || {}).id) || {}).label, start: qy(c, "P580"), end: qy(c, "P582") || qy(c, "P585") }));
        return (w.length ? merge(w, []) : B.education.map((x) => ({ label: cap(x.text), end: x.year }))).sort(byYear);
      })(),
      institutions: merge(wd("P108", (c) => ({ start: qy(c, "P580"), end: qy(c, "P582") })), wb("places")).sort(byYear),
      advisors, students,
      otherAdvisors: minus(merge(wd("P1066"), wb("otherAdvisor"), true), advisors),
      otherStudents: minus(merge(wd("P802"), wb("otherStudents"), true), students),
      awards: merge(wd("P166", (c) => ({ year: qy(c, "P585") })), wb("awards")).sort(byYear),
      work: merge(wb("known"), wd("P800")),
      thesis, family,
      families: uniq([family, ...wd("P734").map((x) => x.label)]),
      image: first("P18"),
      aliases: uniq([ent.labels && ent.labels.en && ent.labels.en.value, ...((ent.aliases && ent.aliases.en) || []).map((a) => a.value)]),
      ids: { bai: ext("P2930"), orcid: ext("P496")[0], openalex: ext("P10283").filter((x) => /^A5\d{9}$/.test(x)), mactutor: ext("P1563")[0], nobel: ext("P8024")[0], scholar: ext("P1960")[0], mgp: ext("P549")[0] }
    };
  }

  /* ---------- does this author name belong to this person? ---------- */
  const fold = (s) => norm(s).replace(/oe/g, "o").replace(/ue/g, "u").replace(/ae/g, "a");
  const TITLES = new Set(["sir", "dr", "prof", "professor", "jr", "sr", "ii", "iii", "lord", "baron", "von", "van", "der", "de", "la", "le"]);
  // strict: for author profiles found by name alone. "Abul Kalam" is then not enough for "A. P. J. Abdul Kalam".
  // "Perel'man" and "Perelman" are the same name, so names are also compared without apostrophes.
  const plain = (s) => (s || "").replace(/['’‘ʹʼ′`]/g, "");
  function sameName(raw, pg, f, strict) {
    return fitsName(raw, pg, f, strict) || (plain(raw) !== raw && fitsName(plain(raw), { name: plain(pg.name) }, { families: f.families.map(plain), aliases: f.aliases.map(plain) }, strict));
  }
  function fitsName(raw, pg, f, strict) {
    let t = fold(raw).split(" ").filter(Boolean);
    const family = f.families.map((x) => fold(x).split(" ").filter((w) => !TITLES.has(w))).find((w) => w.length && w.every((x) => t.includes(x)));
    if (!family) return false;
    t = t.filter((w) => !family.includes(w) && !TITLES.has(w));
    // Someone known by one name only, such as Harish-Chandra, has no first name to compare.
    if (!t.length) return !fold(pg.name).split(" ").some((w) => !family.includes(w) && !TITLES.has(w));
    const given = uniq([pg.name, ...f.aliases].flatMap((n) => fold(n).split(" "))).filter((w) => !family.includes(w) && !TITLES.has(w));
    const fits = (w) => given.some((g) => (w.length === 1 || g.length === 1 ? g[0] === w[0] : g === w || (w.length > 3 && (g.startsWith(w) || w.startsWith(g)))));
    const joined = given.join("");
    if (strict) {
      const main = fold(pg.name).split(" ").filter((w) => !family.includes(w) && !TITLES.has(w));
      const joinedMain = main.join("");
      const known = t.reduce((n, w) => n + (w.length > 5 && !main.includes(w) && joinedMain.includes(w) ? 2 : w.length <= 3 && !main.includes(w) && w.length > 1 ? w.length : 1), 0);
      if (known < Math.min(2, main.length)) return false;
    }
    return t.every((w) => fits(w) || (w.length <= 3 && [...w].every(fits)) || (w.length > 5 && joined.includes(w)));
  }
  const active = (f) => [f.birth ? f.birth.year + 14 : 1500, f.death ? f.death.year + 5 : new Date().getFullYear() + 1];
  const inYears = (y, f) => { const [a, b] = active(f); return !y || (Number(y) >= a && Number(y) <= b); };

  /* ---------- INSPIRE-HEP ---------- */
  async function findInspire(pg, f) {
    const values = uniq([...f.ids.bai, pg.title.replace(/ /g, "_"), f.ids.orcid]);
    const found = await Promise.allSettled(values.map(async (v) => {
      const d = await inspire("authors", { q: `ids.value:"${v}"`, size: "2", fields: "ids,name,control_number" });
      const hit = (d.hits.hits || []).find((h) => (h.metadata.ids || []).some((i) => i.value === v));
      const bai = hit && hit.metadata.ids.find((i) => i.schema === "INSPIRE BAI");
      return bai ? { q: "a " + bai.value, url: "https://inspirehep.net/authors/" + hit.metadata.control_number } : null;
    }));
    return (found.find((x) => x.value) || {}).value || null;
  }
  // No author record under the person's own identifiers: take papers already verified through
  // OpenAlex, and read which INSPIRE author profile they belong to.
  async function inspireFromPapers(pg, f, oa) {
    const top = await openalexWorks(oa, "cited", 1, pg, f).catch(() => ({ items: [] }));
    const found = new Set();
    await Promise.all(top.items.filter((w) => w.doi).slice(0, 8).map(async (w) => {
      const d = await inspire("literature", { q: "doi:" + w.doi, size: "1", fields: "authors.full_name,authors.ids" }).catch(() => null);
      const a = d && d.hits.hits[0] && (d.hits.hits[0].metadata.authors || []).find((x) => sameName(x.full_name, pg, f));
      const bai = a && (a.ids || []).find((i) => i.schema === "INSPIRE BAI");
      if (bai) found.add(bai.value);
    }));
    if (!found.size) return null;
    const q = [...found].slice(0, 4).map((b) => "a " + b).join(" or ");
    return { q: found.size > 1 ? `(${q})` : q, url: "https://inspirehep.net/literature?q=" + encodeURIComponent(q) };
  }
  const FIELDS = "titles,arxiv_eprints,citation_count,earliest_date,dois,publication_info,control_number,first_author.full_name,author_count,authors.full_name,abstracts";
  const trim = (t) => (t || "Untitled").replace(/[\s,;.]+$/, "");
  const flip = (n) => { const [a, b] = (n || "").split(/,\s*/); return b ? `${b} ${a}` : a; };
  /* ---------- abstracts ---------- */
  const tidy = (t) => {
    const x = (t || "").replace(/^\s*(<[^>]+>\s*)*(abstract|summary)\b[\s.:]*(<\/[^>]+>)?\s*/i, "").trim();
    return x.replace(/<[^>]+>/g, "").length > 60 ? x : undefined;
  };
  // INSPIRE-HEP allows reuse only of abstracts that came from arXiv or CERN. arXiv first: its formulas are written in TeX.
  const inspireAbstract = (m) => { const a = m.abstracts || [], from = (s) => a.find((x) => (x.source || "").toLowerCase() === s); return tidy((from("arxiv") || from("cern") || {}).value); };
  // OpenAlex stores an abstract as a list of words with their positions.
  function openalexAbstract(index) {
    if (!index) return undefined;
    const words = [];
    for (const [word, at] of Object.entries(index)) for (const i of at) words[i] = word;
    return tidy(words.join(" "));
  }
  // Publishers keep some abstracts out of OpenAlex. INSPIRE-HEP (physics) and Europe PMC (life sciences) often have them.
  async function addAbstracts(items) {
    const key = (d) => (d || "").toLowerCase(), missing = () => items.filter((w) => !w.abstract);
    const put = (test, text) => { if (text) for (const w of missing()) if (test(w)) w.abstract = text; };
    const need = missing(), dois = need.map((w) => w.doi).filter((d) => d && !/["\s]/.test(d));
    const asks = [...need.filter((w) => w.arxiv).map((w) => "arxiv:" + w.arxiv), ...need.filter((w) => !w.arxiv && dois.includes(w.doi)).map((w) => `doi:"${w.doi}"`)];
    const lookups = Promise.allSettled([
      asks.length && inspire("literature", { q: asks.join(" or "), size: "50", fields: "abstracts,dois,arxiv_eprints" }).then((d) => {
        for (const { metadata: m } of d.hits.hits) {
          const ids = new Set([...(m.dois || []), ...(m.arxiv_eprints || [])].map((x) => key(x.value)));
          put((w) => ids.has(key(w.doi)) || ids.has(key(w.arxiv)), inspireAbstract(m));
        }
      }),
      // Preprints that INSPIRE-HEP does not cover, mostly mathematics.
      need.some((w) => w.arxiv) && openalex("works", { filter: "doi:" + need.filter((w) => w.arxiv).slice(0, 40).map((w) => "10.48550/arxiv." + w.arxiv).join("|"), per_page: "50", select: "doi,locations,abstract_inverted_index" }).then((d) => {
        for (const x of d.results) {
          const ids = new Set((x.locations || []).map((l) => key(arxivId(l.landing_page_url))).filter(Boolean));
          put((w) => w.arxiv && ids.has(key(w.arxiv)), openalexAbstract(x.abstract_inverted_index));
        }
      }),
      dois.length > 0 && get(query("/api/abstracts", { dois: dois.slice(0, 30).join("|") })).then((d) => {
        for (const x of d) put((w) => key(w.doi) === key(x.doi), tidy(x.abstract));
      })
    ].filter(Boolean));
    await Promise.race([lookups, sleep(5000)]); // a slow source must not hold the list back
    for (const w of missing()) w.abstract = null;
    return items;
  }
  // Papers listed by INSPIRE-HEP do not say whether the full text is free: OpenAlex knows.
  async function addAccess(items) {
    const need = items.filter((w) => w.free === undefined && w.doi && !/[|,\s"]/.test(w.doi)).slice(0, 40);
    if (!need.length) return;
    const d = await openalex("works", { filter: "doi:" + need.map((w) => w.doi).join("|"), per_page: "50", select: "id,doi,open_access" });
    const by = new Map(d.results.map((x) => [(x.doi || "").replace("https://doi.org/", "").toLowerCase(), x]));
    for (const w of need) { const x = by.get(w.doi.toLowerCase()); if (x) Object.assign(w, { id: shortId(x.id) }, access(x)); }
  }
  const FILE = /\.(bib|ris|xml)$/i;
  const access = (w) => { const o = w.open_access || {}; return { free: !!o.is_oa, full: o.is_oa && o.oa_url && !FILE.test(o.oa_url) ? o.oa_url : null }; };
  // Details that may arrive late. The list is shown first and completed afterwards.
  const extras = (items) => Promise.allSettled([addAbstracts(items), addAccess(items)]);
  function fromInspire(h) {
    const m = h.metadata, pubs = (m.publication_info || []).filter((x) => x.journal_title), pub = pubs.find((x) => !/reprint|translation|erratum|addendum/.test(x.material || "")) || pubs[0] || {};
    const titles = (m.titles || []).map((t) => t.title);
    const first = flip(m.first_author && m.first_author.full_name);
    return {
      title: trim(titles.find((t) => t !== t.toUpperCase()) || titles[0]),
      year: String(pub.year || (m.earliest_date || "").slice(0, 4)),
      authors: first ? first + (m.author_count > 1 ? ` and ${m.author_count - 1} other${m.author_count > 2 ? "s" : ""}` : "") : "",
      venue: [pub.journal_title && pub.journal_title.replace(/\.(?=\S)/g, ". "), pub.journal_volume].filter(Boolean).join(" "),
      cited: m.citation_count, authorCount: m.author_count, names: (m.authors || []).map((a) => a.full_name),
      abstract: inspireAbstract(m), doi: m.dois && m.dois[0].value, arxiv: m.arxiv_eprints && m.arxiv_eprints[0].value,
      free: m.arxiv_eprints ? true : undefined, recid: m.control_number,
      links: [{ label: "INSPIRE", href: "https://inspirehep.net/literature/" + m.control_number }]
    };
  }
  const ISORT = { cited: "mostcited", newest: "mostrecent" };
  // Only papers with the person among the authors, written in the person's lifetime.
  const theirs = (list, pg, f, strict) => list.filter((w) => inYears(w.year, f) && w.names.some((n) => sameName(n, pg, f, strict)));
  async function inspireWorks(ref, sort, pageNo, pg, f) {
    const d = await inspire("literature", { q: ref.q, sort: ISORT[sort], size: String(PAGE), page: String(pageNo), fields: FIELDS });
    const items = theirs(d.hits.hits.map(fromInspire), pg, f);
    return { more: pageNo * PAGE < d.hits.total, items, extra: () => extras(items) };
  }

  /* ---------- OpenAlex ---------- */
  const shortId = (u) => (u || "").split("/").pop();
  async function findOpenAlex(pg, f, insp) {
    const ids = [...f.ids.openalex];
    // Strongest match: take the person's own papers on INSPIRE and see whom OpenAlex lists as author.
    if (insp) {
      const top = await inspireWorks(insp, "cited", 1, pg, f).catch(() => ({ items: [] }));
      const dois = top.items.filter((w) => w.doi && w.authorCount <= 12).slice(0, 4).map((w) => w.doi);
      const votes = {};
      await Promise.all(dois.map(async (doi) => {
        const w = await openalex("works/doi:" + doi, { select: "id,authorships" }).catch(() => null);
        const a = w && (w.authorships || []).find((x) => x.author.id && sameName(x.raw_author_name || x.author.display_name, pg, f));
        if (a) votes[shortId(a.author.id)] = (votes[shortId(a.author.id)] || 0) + 1;
      }));
      ids.push(...Object.keys(votes).sort((a, b) => votes[b] - votes[a]).slice(0, 2));
    }
    if (!ids.length && f.ids.orcid) {
      const a = await openalex("authors/orcid:" + f.ids.orcid, { select: "id" }).catch(() => null);
      if (a) ids.push(shortId(a.id));
    }
    if (ids.length) return ref(uniq(ids));

    // Name search. A profile with the same name is accepted only with a second sign that it is
    // the same person: a shared institution, or for historical people one clearly dominant profile.
    const d = await openalex("authors", { search: pg.name, per_page: "15", select: "id,display_name,display_name_alternatives,cited_by_count,affiliations" });
    const full = new Set([pg.name, ...f.aliases].map(norm).filter((n) => n.includes(" ")));
    const good = d.results.filter((a) => [a.display_name, ...(a.display_name_alternatives || [])].some((n) => full.has(norm(n))))
      .sort((a, b) => b.cited_by_count - a.cited_by_count);
    const GENERIC = /^(university|college|institute|institution|school|national|state|science|sciences|technology|academy|research|laboratory|laboratories|centre|center|association|society|department|hospital|medical|cultivation|advanced|study|studies|indian|american|royal|international)$/;
    const key = (n) => norm(n).split(" ").filter((w) => w.length > 3 && !GENERIC.test(w));
    const own = new Set([...f.institutions, ...f.education].flatMap((x) => key(x.label)));
    const shares = (a) => (a.affiliations || []).some((x) => x.institution && key(x.institution.display_name).some((w) => own.has(w)));
    const pick = good.find(shares) || (f.death && good[0] && good[0].cited_by_count >= 5 * ((good[1] && good[1].cited_by_count) || 1) ? good[0] : null);
    return pick ? { ...ref([shortId(pick.id)]), strict: true } : null;

    function ref(list) { return { ids: list, url: "https://openalex.org/authors/" + list[0] }; }
  }
  const OSORT = { cited: "cited_by_count:desc", newest: "publication_date:desc" };
  const arxivId = (u) => ((u || "").match(/arxiv\.org\/(?:abs|pdf)\/([^\s?#]+?)(?:v\d+)?(?:\.pdf)?$/i) || (u || "").match(/10\.48550\/arxiv\.([^\s?#]+)$/i) || [])[1];
  // "Physical review. D. Particles, fields/Physical review. D. Particles" names one journal twice.
  const venue = (n) => { const [a, b] = (n || "").split("/"); return b && norm(b).split(" ").slice(0, 2).join() === norm(a).split(" ").slice(0, 2).join() ? a : n || ""; };
  function fromOpenAlex(w) {
    const loc = w.primary_location || {}, oa = w.best_oa_location || {};
    const names = (w.authorships || []).map((a) => a.raw_author_name || a.author.display_name);
    const arx = arxivId(oa.landing_page_url) || arxivId(loc.landing_page_url) || arxivId(w.doi);
    return {
      id: shortId(w.id), ...access(w), title: trim(w.display_name), year: w.publication_year || "",
      authors: names.length > 3 ? `${names[0]} and ${names.length - 1} others` : names.join(", "),
      venue: venue(loc.source && loc.source.display_name),
      type: w.type, names, abstract: openalexAbstract(w.abstract_inverted_index), cited: w.cited_by_count, doi: arxivId(w.doi) ? null : (w.doi || "").replace("https://doi.org/", ""), arxiv: arx,
      pdf: oa.pdf_url && !/arxiv\.org/i.test(oa.pdf_url) && !FILE.test(oa.pdf_url) ? oa.pdf_url : null,
      links: [{ label: "OpenAlex", href: w.id }]
    };
  }
  const NOT_PAPERS = /peer-review|paratext|erratum|retraction|dataset/;
  const NOT_TITLES = /^(untitled|index|front matter|back matter|contents|discussion|errata?)$/i;
  const fromList = (d) => {
    const seen = new Set();
    return d.results.map(openalexPaper).filter((w) => !NOT_PAPERS.test(w.type || "") && !NOT_TITLES.test(w.title))
      .filter((w) => { const k = plainTitle(w.title); return !seen.has(k) && seen.add(k); });
  };
  const RESEARCH = "article|preprint|review|letter"; // not whole books, where many people wrote one chapter each
  // x: the choices made in the filter box.
  const choices = (x) => [x.field && "primary_topic.field.id:" + x.field, x.source && "primary_location.source.id:" + x.source,
    (x.type || x.coauthor) && "type:" + (x.type || RESEARCH), x.coauthor && "author.id:" + x.coauthor, x.free && "open_access.is_oa:true"].filter(Boolean);
  const mine = (ref, f, x = {}) => {
    const [a, b] = active(f);
    return [`author.id:${ref.ids.join("|")}`, `publication_year:${Math.max(a, x.from || a)}-${Math.min(b, x.to || b)}`, ...choices(x)].join(",");
  };
  async function openalexWorks(ref, sort, pageNo, pg, f, x) {
    const size = 25;
    if (x && x.from && x.to && Number(x.from) > Number(x.to)) return { items: [], more: false };
    const d = await openalex("works", { filter: mine(ref, f, x), sort: OSORT[sort], per_page: String(size), page: String(pageNo), select: OA_FIELDS });
    const own = d.results.filter((w) => (w.authorships || []).some((y) => ref.ids.includes(shortId(y.author.id)) && sameName(y.raw_author_name || y.author.display_name, pg, f, ref.strict)));
    const items = fromList({ results: own });
    return { more: pageNo * size < d.meta.count, items, extra: () => extras(items) };
  }

  /* ---------- timeline, filters and co-authors: counted by OpenAlex ---------- */
  const groups = async (filter, by) => (await openalex("works", { filter, group_by: by })).group_by
    .filter((g) => g.key && !/unknown|null/i.test(g.key)).map((g) => ({ id: shortId(String(g.key)), label: g.key_display_name, n: g.count }));
  async function timeline(ref, f) {
    const g = (await groups(mine(ref, f), "publication_year")).map((x) => ({ year: Number(x.id), n: x.n })).filter((x) => x.year).sort((a, b) => a.year - b.year);
    if (g.length < 2) return [];
    const first = g[0].year, last = g[g.length - 1].year, range = last - first + 1, step = range <= 36 ? 1 : range <= 80 ? 2 : 5, bins = [];
    for (let y = step === 1 ? first : first - (first % step); y <= last; y += step) bins.push({ from: y, to: y + step - 1, n: g.filter((x) => x.year >= y && x.year < y + step).reduce((a, x) => a + x.n, 0) });
    return bins;
  }
  // Papers with more than 20 authors are left out: a list of a whole laboratory says little about who worked together.
  async function coauthors(ref, pg, f) {
    const by = new Map();
    for (const g of await groups(mine(ref, f) + `,authors_count:<21,type:${RESEARCH}`, "authorships.author.id")) {
      if (ref.ids.includes(g.id) || !g.label || sameName(g.label, pg, f)) continue;
      const k = norm(g.label), x = by.get(k);
      if (x) { x.n += g.n; x.ids.push(g.id); } else by.set(k, { label: g.label, n: g.n, ids: [g.id] });
    }
    return [...by.values()].sort((a, b) => b.n - a.n).slice(0, 40).map((x) => ({ ...x, id: x.ids.join("|") }));
  }
  // A co-author is linked to a page only when the person is a known advisor or student, or when the name
  // leads to a scientist's Wikipedia article and one of the two articles links to the other.
  async function linkPeople(list, pg, f) {
    const top = list.slice(0, 40), key = (n) => { const t = fold(plain(n)).split(" "); return t[t.length - 1] + " " + t[0][0]; };
    const known = [...f.advisors, ...f.students, ...f.otherAdvisors, ...f.otherStudents].filter((x) => x.title);
    for (const x of top) { const k = known.filter((y) => key(y.label) === key(x.label)); if (k.length === 1) x.title = k[0].title; }
    const open = top.filter((x) => !x.title && /^[^|#<>[\]{}]+ [^|#<>[\]{}]+$/.test(x.label));
    if (!open.length) return;
    const d = await wiki({ action: "query", titles: open.map((x) => x.label).join("|"), redirects: "1", prop: "description|pageprops|links", ppprop: "disambiguation", pltitles: pg.title, pllimit: "500" });
    const moved = new Map([...(d.query.normalized || []), ...(d.query.redirects || [])].map((r) => [r.from, r.to])), by = new Map((d.query.pages || []).map((p) => [p.title, p]));
    for (const x of open) {
      let t = x.label;
      for (let i = 0; i < 3 && moved.has(t); i++) t = moved.get(t);
      const p = by.get(t);
      if (p && !p.missing && !(p.pageprops && "disambiguation" in p.pageprops) && isScience(p.description) && t !== pg.title) x.page = p;
    }
    const found = open.filter((x) => x.page), unsure = found.filter((x) => !x.page.links);
    const back = unsure.length ? await wiki({ action: "query", titles: pg.title, prop: "links", pltitles: unsure.map((x) => x.page.title).join("|"), pllimit: "500" }) : null;
    const mentioned = new Set(back ? (back.query.pages[0].links || []).map((l) => l.title) : []);
    for (const x of found) if (x.page.links || mentioned.has(x.page.title)) x.title = x.page.title;
  }
  const facets = async (ref, f) => {
    const [field, source, type] = await Promise.all(["primary_topic.field.id", "primary_location.source.id", "type"].map((g) => groups(mine(ref, f), g)));
    return { field, source: source.slice(0, 60).map((x) => ({ ...x, label: venue(x.label) })), type: type.filter((t) => !NOT_PAPERS.test(t.id)) };
  };

  /* ---------- one paper: who cites it, what it cites, what is close to it ---------- */
  async function paper(key) {
    const arx = (key.match(/^arxiv:(.+)$/i) || [])[1], doi = /^10\.\d/.test(key) ? key : arx ? "10.48550/arXiv." + arx : null;
    if (!doi && !/^W\d+$/.test(key)) return null;
    const read = (path) => openalex("works/" + path, { select: OA_FIELDS + ",referenced_works,primary_topic" });
    let raw = null, hep = null, failed = null;
    try { raw = await read(doi ? "doi:" + doi : key); } catch (e) { if (e.status !== 404) failed = e; }
    if (!raw && doi) {
      const d = await inspire("literature", { q: arx ? "arxiv:" + arx : `doi:"${doi}"`, size: "1", fields: FIELDS }).catch((e) => { failed = failed || e; return null; });
      hep = d && d.hits.hits[0] ? fromInspire(d.hits.hits[0]) : null;
      if (hep && arx && hep.doi) raw = await read("doi:" + hep.doi).catch(() => null);
    }
    if (!raw && !hep) { if (failed) throw failed; return null; }
    if (!raw) return { ...hep, refs: [], extra: () => extras([hep]).then(() => hep) };
    const w = openalexPaper(raw), t = raw.primary_topic;
    if (arx && !w.arxiv) w.arxiv = arx;
    Object.assign(w, { refs: (raw.referenced_works || []).map(shortId), topic: t && { id: shortId(t.id), label: t.display_name }, authorIds: (raw.authorships || []).map((a) => shortId(a.author.id)).filter(Boolean) });
    return { ...w, extra: () => extras([w]).then(() => w) };
  }
  const listed = (d, more) => { const items = fromList(d); return { items, more, extra: () => extras(items) }; };
  async function hepList(q, sort, pageNo) {
    const d = await inspire("literature", { q, sort: ISORT[sort], size: "25", page: String(pageNo), fields: FIELDS }), items = d.hits.hits.map(fromInspire);
    return { items, more: pageNo * 25 < d.hits.total, extra: () => extras(items) };
  }
  async function citing(w, sort, pageNo) {
    if (!w.id) return hepList("refersto:recid:" + w.recid, sort, pageNo);
    const d = await openalex("works", { filter: "cites:" + w.id, sort: OSORT[sort], per_page: "25", page: String(pageNo), select: OA_FIELDS });
    return listed(d, pageNo * 25 < d.meta.count);
  }
  async function references(w, sort, pageNo) {
    if (!w.id) return hepList("citedby:recid:" + w.recid, sort, pageNo);
    const ids = w.refs.slice((pageNo - 1) * 50, pageNo * 50);
    if (!ids.length) return { items: [], more: false };
    return listed(await openalex("works", { filter: "openalex:" + ids.join("|"), sort: OSORT.cited, per_page: "50", select: OA_FIELDS }), pageNo * 50 < w.refs.length);
  }
  // OpenAlex has its own "related works", but they are often unreviewed notes with a similar title.
  // Papers on the same topic that cite the same earlier work are a better sign.
  async function related(w) {
    if (!w.id || !w.topic) return { items: [], more: false };
    const topic = "primary_topic.id:" + w.topic.id, refs = new Set(w.refs), writers = new Set(w.authorIds.slice(0, 20));
    const ask = (filter) => openalex("works", { filter: filter + "," + topic, sort: OSORT.cited, per_page: "50", select: OA_FIELDS + ",referenced_works" }).then((d) => d.results).catch(() => []);
    const [a, b] = await Promise.all([refs.size ? ask("cites:" + [...refs].slice(0, 50).join("|")) : [], writers.size ? ask("author.id:" + [...writers].join("|")) : []]);
    const raw = [...new Map([...a, ...b].map((x) => [x.id, x])).values()].filter((x) => shortId(x.id) !== w.id);
    const score = raw.map((x) => {
      const theirRefs = x.referenced_works || [], shared = theirRefs.filter((y) => refs.has(shortId(y))).length;
      const author = (x.authorships || []).some((y) => writers.has(shortId(y.author.id)));
      return { x, shared, author, value: shared / Math.sqrt((theirRefs.length || 1) * (refs.size || 1)) * 10 + (author ? 1 : 0) + Math.log10(x.cited_by_count + 1) / 4 };
    }).sort((p, q) => q.value - p.value).slice(0, 20);
    const why = new Map(score.map((y) => [shortId(y.x.id), [y.shared && `${y.shared} reference${y.shared > 1 ? "s" : ""} in common`, y.author && "same author"].filter(Boolean).join(", ")]));
    const d = listed({ results: score.map((y) => y.x) }, false);
    d.items = d.items.filter((x) => plainTitle(x.title) !== plainTitle(w.title)).slice(0, 12);
    d.items.forEach((x) => { x.why = why.get(x.id); });
    return d;
  }

  // Paper search with the filter box. Author and journal are typed as names.
  async function findPapers(q, sort, pageNo, x) {
    let source = null;
    if (x.journal) {
      const d = await openalex("sources", { search: x.journal, per_page: "10", select: "id,display_name" });
      // "Physical Review D" is also kept as "Physical review. D. Particles, fields…". "Nature Communications" is not "Nature".
      const typed = norm(x.journal), exact = d.results.filter((y) => norm(y.display_name) === typed || y.display_name.split(/[.,:/(]/).some((_, i, a) => i > 0 && norm(a.slice(0, i).join(" ")) === typed));
      source = (exact.length ? exact : d.results).map((y) => shortId(y.id)).join("|");
      if (!source) return { items: [], more: false };
    }
    const now = new Date().getFullYear() + 1;
    const filter = [...choices({ ...x, source }), (x.from || x.to) && `publication_year:${x.from || 1500}-${x.to || now}`, x.author && "raw_author_name.search:" + norm(x.author), "title_and_abstract.search:" + plainTitle(q)].filter(Boolean).join(",");
    const d = await openalex("works", { filter, ...(sort === "relevance" ? {} : { sort: OSORT[sort] }), per_page: "25", page: String(pageNo), select: OA_FIELDS });
    return listed(d, pageNo * 25 < d.meta.count);
  }

  // Finds the person's own author profiles. Nothing is listed when they cannot be confirmed.
  // Some people publish under another first name: Grigori Perelman signs as Grisha. Wikidata lists papers
  // whose author is this very person, so those papers show the name and the author record to use.
  async function fromProvenPapers(pg, f, insp) {
    const d = pg.qid && await wikidata({ action: "query", list: "search", srnamespace: "0", srlimit: "20", srprop: "", srsearch: "haswbstatement:P50=" + pg.qid });
    const ids = d && d.query ? d.query.search.map((x) => x.title) : [];
    if (!ids.length) return {};
    const e = await wikidata({ action: "wbgetentities", ids: ids.join("|"), props: "claims" });
    const value = (x, p) => { const c = x.claims && x.claims[p] && x.claims[p][0]; return c && c.mainsnak.datavalue && c.mainsnak.datavalue.value; };
    const works = Object.values(e.entities || {}).map((x) => ({ doi: value(x, "P356"), arxiv: value(x, "P818") }));
    const arxiv = uniq(works.map((w) => w.arxiv)), dois = uniq([...works.map((w) => w.doi), ...arxiv.map((a) => "10.48550/arxiv." + a)]).filter((x) => !/[|,\s"]/.test(x));
    const family = f.families.map((x) => fold(plain(x)).split(" ").filter((w) => !TITLES.has(w))).filter((w) => w.length);
    const isFamily = (n) => { const t = fold(plain(n)).split(" "); return family.some((w) => w.every((y) => t.includes(y))); };
    // The family name must point to exactly one author of the paper.
    const only = (authors, name) => { const a = (authors || []).filter((x) => isFamily(name(x))); return a.length === 1 ? a[0] : null; };
    const names = [], count = (votes) => Object.keys(votes).sort((a, b) => votes[b] - votes[a]).slice(0, 2);
    const inOpenAlex = async () => {
      if (!dois.length) return null;
      const r = await openalex("works", { filter: "doi:" + dois.slice(0, 30).join("|"), per_page: "30", select: "id,authorships" }), votes = {};
      for (const w of r.results) {
        const a = only(w.authorships, (x) => x.raw_author_name || x.author.display_name);
        if (a && a.author.id) { votes[shortId(a.author.id)] = (votes[shortId(a.author.id)] || 0) + 1; names.push(a.raw_author_name, a.author.display_name); }
      }
      const list = count(votes);
      return list.length ? { ids: list, url: "https://openalex.org/authors/" + list[0] } : null;
    };
    const inInspire = async () => {
      const q = [...arxiv.map((a) => "arxiv:" + a), ...dois.filter((x) => !/^10\.48550\//i.test(x)).map((x) => `doi:"${x}"`)].slice(0, 20).join(" or ");
      if (insp || !q) return null;
      const r = await inspire("literature", { q, size: "20", fields: "authors.full_name,authors.ids" }), votes = {};
      for (const h of r.hits.hits) {
        const a = only(h.metadata.authors, (x) => x.full_name), bai = a && (a.ids || []).find((i) => i.schema === "INSPIRE BAI");
        if (bai) { votes[bai.value] = (votes[bai.value] || 0) + 1; names.push(a.full_name); }
      }
      const list = count(votes).map((b) => "a " + b).join(" or ");
      return list ? { q: list.includes(" or ") ? `(${list})` : list, url: "https://inspirehep.net/literature?q=" + encodeURIComponent(list) } : null;
    };
    const [oa, found] = await Promise.all([inOpenAlex().catch(() => null), inInspire().catch(() => null)]);
    // Initials are left out: a bare "G." would also let Galina in.
    f.aliases = uniq([...f.aliases, ...names.filter(Boolean).map((n) => n.split(/[\s,.]+/).filter((w) => w.length > 1).join(" "))]);
    return { oa, insp: found };
  }
  // The answer is remembered in this browser for up to two weeks, so a second visit skips about ten requests.
  const MEMORY = "who1:", DAY = 864e5;
  async function identify(pg, f) {
    const key = pg.qid && MEMORY + pg.qid;
    try {
      const x = JSON.parse(localStorage.getItem(key));
      if (x && Date.now() - x.t < (x.insp && x.oa ? 14 : 1) * DAY) { f.aliases = uniq([...f.aliases, ...x.aliases]); return { pg, facts: f, insp: x.insp, oa: x.oa }; }
    } catch { /* storage is closed or empty */ }
    const who = await lookUp(pg, f);
    if (key && (who.oa || who.insp)) try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), insp: who.insp, oa: who.oa, aliases: f.aliases })); } catch { /* full or closed */ }
    return who;
  }
  async function lookUp(pg, f) {
    let insp = await findInspire(pg, f).catch(() => null), failed = null;
    let oa = await findOpenAlex(pg, f, insp).catch((e) => { failed = e; return null; });
    if (!oa) {
      const more = await fromProvenPapers(pg, f, insp).catch(() => ({}));
      oa = more.oa || null; insp = insp || more.insp || null;
    }
    if (failed && !oa && !insp) throw failed;
    if (!insp && oa) insp = await inspireFromPapers(pg, f, oa).catch(() => null);
    return { pg, facts: f, insp, oa };
  }

  /* ---------- arXiv ---------- */
  function readAtom(xml) {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    const text = (e, t) => { const n = e.getElementsByTagName(t)[0]; return n ? n.textContent.replace(/\s+/g, " ").trim() : ""; };
    return [...doc.getElementsByTagName("entry")].map((e) => {
      const id = arxivId(text(e, "id")), names = [...e.getElementsByTagName("author")].map((a) => text(a, "name"));
      const cat = e.getElementsByTagName("category")[0];
      return {
        title: text(e, "title"), year: text(e, "published").slice(0, 4), arxiv: id,
        authors: names.length > 3 ? `${names[0]} and ${names.length - 1} others` : names.join(", "),
        venue: cat ? cat.getAttribute("term") : "", abstract: text(e, "summary"), doi: text(e, "arxiv:doi") || null, links: [],
        rawAuthors: names
      };
    }).filter((w) => w.arxiv);
  }
  const relay = async (p) => readAtom(await get(query("/api/arxiv", p), "text"));

  // Who wrote what is taken from INSPIRE or OpenAlex, because names alone mix up people.
  // The preprint details themselves then come live from arXiv.
  async function arxivWorks(state, pageNo) {
    const { pg, facts: f, insp, oa } = state;
    let items = [], more = false;
    const fromInspireHep = () => inspire("literature", { q: insp.q + " and arxiv_eprints.value:*", sort: "mostrecent", size: String(PAGE), page: String(pageNo), fields: FIELDS });
    const fromAlex = () => openalex("works", { filter: `author.id:${oa.ids.join("|")},locations.source.id:S4306400194`, sort: OSORT.newest, per_page: "25", page: String(pageNo), select: OA_FIELDS });
    let a = null, b = null;
    if (!state.arxivFrom) {
      // INSPIRE-HEP is the more exact list for physics, but it holds only a few papers of a mathematician or biologist.
      [a, b] = await Promise.all([insp && fromInspireHep().catch(() => null), oa && fromAlex().catch(() => null)]);
      if (!a && !b) throw new Error("No list of preprints");
      state.arxivFrom = b && b.meta.count > 1.5 * (a ? a.hits.total : 0) ? "openalex" : a ? "inspire" : "openalex";
    }
    if (state.arxivFrom === "inspire") {
      const d = a || await fromInspireHep();
      items = theirs(d.hits.hits.map(fromInspire), pg, f); more = pageNo * PAGE < d.hits.total;
    } else {
      const d = b || await fromAlex();
      items = theirs(d.results.map(openalexPaper), pg, f, oa.strict).filter((w) => w.arxiv); more = pageNo * 25 < d.meta.count;
    }
    const seen = new Set();
    items = items.filter((w) => !seen.has(w.arxiv) && seen.add(w.arxiv));
    items = items.map((w) => ({ ...w, links: [], cited: undefined }));
    return { items, more, extra: async () => {
      await extras(items);
      if (!items.length || items.some((w) => w.abstract)) return;
      const live = new Map((await relay({ ids: items.map((w) => w.arxiv).join(",") }).catch(() => [])).map((w) => [w.arxiv, w]));
      for (const w of items) { const x = live.get(w.arxiv); if (x) w.abstract = x.abstract; }
    } };
  }

  /* ---------- papers by title, arXiv number or DOI ---------- */
  const STOP = new Set(["the", "a", "an", "of", "and", "or", "in", "on", "for", "to", "by", "with", "from", "is", "at", "as", "not"]);
  const plainTitle = (t) => norm((t || "").replace(/<[^>]+>/g, " ").replace(/\\[a-z]+/gi, " ").replace(/[${}]/g, ""));
  const tokens = (t) => plainTitle(t).split(" ").filter((w) => w && !STOP.has(w));
  const lastName = (a) => norm((a || "").split(/ and \d+ other|,/)[0]).split(" ").pop();

  function closeness(q, title) {
    const a = new Set(tokens(q)), b = new Set(tokens(title));
    if (!a.size || !b.size) return { cover: 0, same: 0 };
    const both = [...a].filter((w) => b.has(w)).length;
    return { cover: both / a.size, same: both / (a.size + b.size - both) };
  }
  const inspireTitle = (q, wild) => {
    const w = plainTitle(q).split(" ").filter((x) => !["and", "or", "not"].includes(x)).slice(0, 14);
    return w.length ? "t " + w.join(" ") + (wild ? "*" : "") : "";
  };
  async function suggestPapers(q) {
    if (tokens(q).length < 2) return [];
    const d = await inspire("literature", { q: inspireTitle(q, true), sort: "mostcited", size: "4", fields: FIELDS });
    return d.hits.hits.map(fromInspire);
  }
  const openalexPaper = (w) => {
    const x = fromOpenAlex(w);
    x.arxiv = (w.locations || []).map((l) => arxivId(l.landing_page_url)).find(Boolean) || x.arxiv;
    x.free = x.free || !!x.arxiv;
    return x;
  };
  const OA_FIELDS = "id,doi,type,display_name,publication_year,cited_by_count,primary_location,best_oa_location,open_access,authorships,locations,abstract_inverted_index";

  async function papers(q) {
    const text = q.trim();
    const arx = (text.match(/^(?:arxiv:\s*|https?:\/\/(?:www\.)?arxiv\.org\/(?:abs|pdf)\/)?(\d{4}\.\d{4,5}|[a-z-]+(?:\.[a-z]{2})?\/\d{7})(?:v\d+)?(?:\.pdf)?$/i) || [])[1];
    const doi = !arx && (text.match(/10\.\d{4,9}\/[^\s?#]+/) || [])[0];
    const iq = arx ? "arxiv:" + arx : doi ? "doi:" + doi : inspireTitle(text);
    const jobs = [
      iq ? inspire("literature", { q: iq, sort: "mostcited", size: "10", fields: FIELDS }).then((d) => d.hits.hits.map(fromInspire)) : [],
      arx || doi ? openalex("works/doi:" + (doi || "10.48550/arXiv." + arx), { select: OA_FIELDS }).then((w) => [openalexPaper(w)]).catch(() => [])
        : openalex("works", { search: plainTitle(text), per_page: "15", select: OA_FIELDS }).then((d) => d.results.map(openalexPaper))
    ];
    const done = await Promise.allSettled(jobs);
    if (done.every((j) => j.status === "rejected")) throw done[0].reason;
    const all = done.flatMap((j) => j.value || []);

    const out = [];
    for (const w of all) {
      const twin = out.find((x) => (x.doi && w.doi && x.doi.toLowerCase() === w.doi.toLowerCase()) || (x.arxiv && x.arxiv === w.arxiv) ||
        (plainTitle(x.title) === plainTitle(w.title) && Math.abs(x.year - w.year) <= 4 && (!x.authors || !w.authors || lastName(x.authors) === lastName(w.authors))));
      if (!twin) { out.push({ ...w }); continue; }
      for (const k of ["id", "free", "full", "doi", "arxiv", "pdf", "venue", "authors", "abstract"]) if (!twin[k] && w[k]) twin[k] = w[k];
      twin.cited = Math.max(twin.cited || 0, w.cited || 0);
      twin.links = [...twin.links, ...w.links.filter((l) => !twin.links.some((m) => m.label === l.label))];
    }
    const scored = out.map((w) => {
      const c = arx || doi ? { cover: 1, same: 1 } : closeness(text, w.title);
      return { ...w, same: c.same, cover: c.cover, score: c.cover * 4 + c.same * 6 + Math.log10((w.cited || 0) + 1) * 0.7 };
    }).filter((w) => (tokens(text).length <= 3 ? w.cover === 1 && w.same >= 0.5 : w.cover >= 0.75)).sort((a, b) => b.score - a.score).slice(0, 12);

    const extra = async () => {
      // Still no arXiv version for the best match: ask arXiv itself.
      const top = scored[0];
      if (top && !top.arxiv && top.same >= 0.6 && Number(top.year) >= 1991) {
        const live = await relay({ title: plainTitle(top.title) }).catch(() => []);
        const hit = live.find((w) => plainTitle(w.title) === plainTitle(top.title) && Math.abs(w.year - top.year) <= 4);
        if (hit) { top.arxiv = hit.arxiv; top.free = true; top.abstract = top.abstract || hit.abstract; }
      }
      await extras(scored);
    };
    return { items: scored, extra };
  }

  /* ---------- pages made for this site ---------- */
  const own = async (url) => { const d = await get(url); if (d.error) { cache.delete(url); throw new Error(d.error); } return d; };
  const topics = () => get("/data/topics.json?v=4");
  const ownArticle = (slug) => get(`/data/articles/${slug}.json?v=5`);
  const news = (topic, about) => own("/api/news?topic=" + encodeURIComponent(topic) + (about ? "&about=" + encodeURIComponent(about) : ""));

  /* ---------- topics from every science ---------- */
  // data/catalog.json lists the topics by field. Any other science topic on Wikipedia can be opened as well.
  let book;
  // Asked for by several parts of the page at once, but prepared only once.
  let preparing = null;
  const catalog = () => preparing || (preparing = prepareCatalog().catch((e) => { preparing = null; throw e; }));
  async function prepareCatalog() {
    if (book) return book;
    const [d, guides] = await Promise.all([get("/data/catalog.json?v=3"), topics()]);
    const all = [], byTitle = new Map(), guide = new Map(guides.map((g) => [g.wiki, g]));
    for (const f of d.fields) for (const g of f.groups) g.topics = g.topics.map(([title, description, alias]) => {
      const t = { title, description, name: alias || bareName(title), alias, field: f, group: g.title, slug: (guide.get(title) || {}).slug };
      all.push(t); byTitle.set(title, t); return t;
    });
    return book = { own: d.own || {}, fields: d.fields, all, byTitle, guides, guide, yes: new RegExp(d.yes, "i"), no: new RegExp(d.no, "i") };
  }
  const topicPath = (title) => { const g = book && book.guide.get(title); return "/topic/" + (g ? g.slug : encodeURIComponent(title.replace(/ /g, "_")).replace(/%2C/g, ",").replace(/%2F/g, "/")); };
  const LIFE = /\(\s*(?:born|died|c\.|fl\.|\d{3,4}\s*[–-]|\d{3,4} BC)|\bborn \d/i;
  const isTopic = (p) => !!book && (book.byTitle.has(p.title) || (!/^(List|Lists|Outline|Index|Glossary|Timeline) of /.test(p.title) && !LIFE.test(p.description) && !book.no.test(p.description) && book.yes.test(p.description)));
  const stem = (x) => norm(x).replace(/\b(\w{3,}?)s\b/g, "$1");
  const topicItem = (p) => { const t = book.byTitle.get(p.title); return { title: p.title, name: t ? t.name : bareName(p.title), description: p.description || (t && t.description) || "", thumb: p.thumb, field: t && t.field }; };
  // Topics whose name fits the typed words: the list first, then Wikipedia's titles.
  function fromCatalog(q) {
    const w = stem(q).split(" ").filter(Boolean), whole = stem(q);
    if (!w.length) return [];
    return book.all.map((t) => {
      const names = [stem(t.name), stem(t.title)], hit = names.some((n) => { const x = n.split(" "); return w.every((y) => x.some((z) => z.startsWith(y))); });
      return hit ? { t, rank: names.includes(whole) ? 0 : names.some((n) => n.startsWith(whole)) ? 1 : 2, len: t.name.length } : null;
    }).filter(Boolean).sort((a, b) => a.rank - b.rank || a.len - b.len).map((x) => ({ ...topicItem(x.t), exact: x.rank === 0 }));
  }
  const distinct = (list) => { const seen = new Set(); return list.filter((t) => !seen.has(t.title) && seen.add(t.title)); };
  async function suggestTopics(q) {
    await catalog();
    const mine = fromCatalog(q), more = await byPrefix(q).catch(() => []);
    return distinct([...mine.slice(0, 5), ...more.filter(isTopic).map(topicItem)]).slice(0, 6);
  }
  // The one topic that has exactly this name, if there is one.
  async function exactTopic(q) {
    await catalog();
    const known = fromCatalog(q).filter((t) => t.exact);
    if (known.length) return known[0];
    if (/[|#<>[\]{}]/.test(q)) return null;
    const p = read(await wiki({ action: "query", titles: q, redirects: "1", ...LISTING }).then((d) => ({ query: { pages: ((d.query && d.query.pages) || []).filter((x) => !x.missing) } })))[0];
    return p && isTopic(p) ? topicItem(p) : null;
  }
  async function similarTopics(q) {
    await catalog();
    const [a, b] = await Promise.all([byPrefix(q).catch(() => []), wiki({ action: "query", generator: "search", gsrsearch: q, gsrlimit: "20", ...LISTING }).then(read).catch(() => [])]);
    const w = stem(q).split(" ").filter((x) => x.length > 2);
    const near = b.filter((p) => { const t = stem(p.title); return w.some((x) => t.includes(x)); });
    return distinct([...fromCatalog(q).slice(0, 8), ...a.filter(isTopic).map(topicItem), ...near.filter(isTopic).map(topicItem)]);
  }
  const opening = async (title) => { const d = await wiki({ action: "query", titles: title, redirects: "1", prop: "extracts", exintro: "1", explaintext: "1", exsentences: "3" }); return ((d.query.pages[0] || {}).extract || "").replace(/\s+/g, " ").trim(); };

  // The whole article, for the topic page.
  async function article(title) {
    await catalog();
    const [info, parsed] = await Promise.all([
      wiki({ action: "query", titles: title, redirects: "1", prop: "pageprops|pageimages|description|categories", ppprop: "wikibase_item|disambiguation", piprop: "thumbnail|name", pithumbsize: "500", clshow: "!hidden", cllimit: "50" }),
      wiki({ action: "parse", page: title, redirects: "1", prop: "text", disableeditsection: "1", disabletoc: "1" }).catch(() => null)
    ]);
    const p = info.query && info.query.pages && info.query.pages[0];
    if (!p || p.missing || p.invalid) return null;
    const description = cap(p.description || ""), cats = (p.categories || []).map((c) => c.title.replace(/^Category:/, "")).join("; ");
    const person = LIFE.test(description) || /\b\d{3,4}s? (births|deaths)\b|Living people/i.test(cats);
    const science = isTopic({ title: p.title, description }) || (!person && !book.no.test(description) && /physic|mathemat|chemi|biolog|astronom|cosmolog|geolog|medic|disease|comput|engineer|technolog|scien|quantum|genetic|ecolog|psycholog|neuro|climat|meteorolog|materials|econom/i.test(cats));
    if (!parsed) throw new Error("No text");
    return { title: p.title, name: (book.byTitle.get(p.title) || {}).name || bareName(p.title), description, person, science, disambiguation: Boolean(p.pageprops && "disambiguation" in p.pageprops),
      thumb: p.thumbnail && p.thumbnail.source, size: p.thumbnail && [p.thumbnail.width, p.thumbnail.height], image: p.pageimage, doc: new DOMParser().parseFromString(parsed.parse.text, "text/html"), entry: book.byTitle.get(p.title) };
  }
  // What each link of an article leads to: a scientist, a science topic or something else.
  async function linksOf(title) {
    await catalog();
    const kinds = new Map(), moved = new Map();
    let next = {};
    for (let i = 0; i < 5 && next; i++) {
      const d = await wiki({ action: "query", titles: title, generator: "links", gplnamespace: "0", gpllimit: "500", redirects: "1", prop: "description", ...next });
      for (const x of (d.query && d.query.redirects) || []) moved.set(x.from, x.to);
      for (const p of (d.query && d.query.pages) || []) if (!p.missing && p.description) {
        const description = cap(p.description), human = LIFE.test(description);
        const kind = human ? (isScience(description) ? "scientist" : null) : isTopic({ title: p.title, description }) ? "topic" : null;
        if (kind) kinds.set(p.title, { kind, title: p.title, description });
      }
      next = d.continue || null;
    }
    return (t) => kinds.get(moved.get(t) || t) || null;
  }
  // Papers with the topic's name in their title, inside the right field of science.
  async function topicPapers(t, sort, pageNo, x = {}) {
    const phrase = bareName(t.name || t.title).replace(/[–—-]/g, " ").replace(/[^\p{L}\p{N}' ]/gu, " ").replace(/\s+/g, " ").trim();
    const now = new Date().getFullYear() + 1, entry = t.entry || (book && book.byTitle.get(t.title)), fields = (entry && entry.field.openalex) || (t.field && t.field.openalex);
    const filter = [`display_name.search:"${phrase}"`, ...choices({ ...x, type: x.type || "article|review", field: x.field || fields }), (x.from || x.to) && `publication_year:${x.from || 1500}-${x.to || now}`].filter(Boolean).join(",");
    const d = await openalex("works", { filter, sort: OSORT[sort], per_page: "25", page: String(pageNo), select: OA_FIELDS });
    return listed(d, pageNo * 25 < d.meta.count);
  }
  const preprints = (field) => own("/api/preprints?field=" + encodeURIComponent(field));
  const channel = () => own("/api/videos").then((d) => d.items);

  /* ---------- references to copy ---------- */
  async function citation(w) {
    const names = (w.names || []).map((n) => { const [a, b] = n.split(/,\s+/); return b && !/^(jr|sr|ii|iii)\.?$/i.test(b) ? `${b} ${a}` : n; });
    const title = (w.title || "").replace(/<[^>]+>/g, ""), place = w.doi ? "https://doi.org/" + w.doi : w.arxiv ? "https://arxiv.org/abs/" + w.arxiv : "";
    const who = names.length > 10 ? names[0] + " et al." : names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0] || w.authors || "";
    const venue = w.venue && !/^arxiv/i.test(w.venue) ? ", " + w.venue : w.arxiv ? ", arXiv:" + w.arxiv : "";
    const text = `${who}, “${title}”${venue} (${w.year}).${place ? " " + place : ""}`;
    const q = w.arxiv ? "arxiv:" + w.arxiv : w.doi ? `doi:"${w.doi}"` : "";
    const good = (t) => (/^\s*@\w+\s*\{/.test(t || "") ? t.trim() : null);
    let bibtex = q && await get(query("https://inspirehep.net/api/literature", { q, size: "1", format: "bibtex" }), "text").then(good).catch(() => null);
    if (!bibtex && w.doi) bibtex = await get(`https://api.crossref.org/works/${encodeURIComponent(w.doi)}/transform/application/x-bibtex`, "text").then(good).catch(() => null);
    if (bibtex && !bibtex.includes("\n")) bibtex = bibtex.replace(/, (?=[a-zA-Z]+=)/g, ",\n  ").replace(/\s*\}$/, "\n}");
    if (!bibtex) {
      const key = (norm(names[0] || "paper").split(" ").pop() || "paper") + (w.year || "");
      const f = [["title", `{${title}}`], ["author", names.join(" and ")], ["year", w.year], ["journal", venue && !w.venue ? "" : /^arxiv/i.test(w.venue || "") ? "" : w.venue], ["doi", w.doi], ["eprint", w.arxiv], ["archivePrefix", w.arxiv && "arXiv"]].filter((x) => x[1]);
      bibtex = `@article{${key},\n${f.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}`;
    }
    return { text, bibtex };
  }

  return { V: 14, ownArticle, PAGE, isScience, papers, suggestPapers, wordCount: (q) => tokens(q).length, bareName, norm, wikiTitle, suggest, search, homePeople, page, facts, photo,
    identify, inspireWorks, openalexWorks, arxivWorks, timeline, coauthors, linkPeople, facets, paper, citing, references, related, findPapers, topics, news, preprints, channel, citation, catalog, topicPath, suggestTopics, exactTopic, similarTopics, opening, article, linksOf, topicPapers };
})();
