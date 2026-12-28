/* Everything that talks to the outside sources lives in this file.
   Wikipedia, Wikidata, Commons, OpenAlex and INSPIRE-HEP are called directly
   from the visitor's browser. arXiv goes through /api/arxiv (Netlify). */
window.Sources = (() => {
  "use strict";
  const CFG = window.LIBRARY_CONFIG;
  const PAGE = 10;

  /* ---------- small helpers ---------- */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const uniq = (a) => [...new Set(a.filter(Boolean))];
  const cap = (s) => (s ? s.charAt(0).toLocaleUpperCase("en") + s.slice(1) : s);
  const norm = (s) => (s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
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
        r = await fetch(url, { signal: AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined });
      } catch (e) {
        if (attempt < 1) { await sleep(800); continue; }
        throw e;
      }
      if (r.ok) return r[as]();
      const wait = Math.min(Number(r.headers.get("retry-after")) || 2, 6);
      if ([429, 502, 503].includes(r.status) && attempt < 1) { await sleep(wait * 1000); continue; }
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
      // The visitor's free allowance is used up: try the site's own key on Netlify.
      if (![401, 403, 409, 429].includes(e.status)) throw e;
      return get(query("/api/openalex", { path, ...p }));
    }
  }

  /* ---------- search ---------- */
  const SCIENCE = /physic|astronom|cosmolog|mathematic|scientist|chemist|engineer|natural philosoph|polymath|inventor|crystallograph/i;
  const PERSON = /\(\s*(?:born|died|c\.|fl\.|\d{3,4})|\bborn\b|physicist|astronomer|cosmologist|mathematician|scientist|chemist|philosopher|polymath/i;

  function people(d) {
    const pages = ((d.query && d.query.pages) || [])
      .filter((p) => p.pageprops && p.pageprops.wikibase_item && !("disambiguation" in p.pageprops))
      .sort((a, b) => a.index - b.index)
      .map((p) => ({ title: p.title, description: cap(p.description || ""), thumb: p.thumbnail && p.thumbnail.source }))
      .filter((p) => PERSON.test(p.description));
    const science = pages.filter((p) => SCIENCE.test(p.description));
    return science.length ? science : pages;
  }
  const LISTING = { prop: "description|pageprops|pageimages", ppprop: "wikibase_item|disambiguation", piprop: "thumbnail", pithumbsize: "160", pilimit: "50" };

  // Family names count too: "schwin" finds Julian Schwinger, and "chandrasekar~" allows a misspelling.
  const words = (q) => norm(q).split(" ").filter(Boolean).slice(0, 5);
  const byTitle = (q, mark) => {
    const w = words(q);
    if (!w.length) return Promise.resolve([]);
    const text = w.map((x, i) => "intitle:" + x + (mark === "~" ? (x.length > 3 ? "~" : "") : i === w.length - 1 ? "*" : "")).join(" ") + " physicist";
    return wiki({ action: "query", generator: "search", gsrsearch: text, gsrlimit: "20", ...LISTING }).then(people);
  };
  function rank(q, lists) {
    const w = words(q), seen = new Set();
    const score = (p) => {
      const t = norm(p.title).split(" ");
      return Math.max(...w.map((x) => (t.includes(x) ? 0 : t.some((y) => y.startsWith(x)) ? 1 : 2)));
    };
    return lists.flat().filter((p) => !seen.has(p.title) && seen.add(p.title))
      .map((p, i) => ({ p, i, s: score(p) })).sort((a, b) => a.s - b.s || a.i - b.i).map((x) => x.p);
  }
  const byPrefix = (q) => wiki({ action: "query", generator: "prefixsearch", gpssearch: q, gpslimit: "20", gpsprofile: "fuzzy", redirects: "1", ...LISTING }).then(people);

  async function suggest(q) {
    const [a, b] = await Promise.all([byPrefix(q), q.length > 2 ? byTitle(q, "*").catch(() => []) : []]);
    let list = rank(q, [a, b]);
    if (list.length < 2 && q.length > 4) list = rank(q, [list, await byTitle(q, "~").catch(() => [])]);
    return list.slice(0, 8);
  }
  async function search(q) {
    return rank(q, await Promise.all([byPrefix(q).catch(() => []), byTitle(q, "~")]));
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
      image: p.pageimage, thumb: p.thumbnail && p.thumbnail.source,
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
  function countries(list, description) {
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
      human: !claims.P31 || list("P31").some((c) => value(c).id === "Q5"),
      physicist: SCIENCE.test(pg.description) || wd("P106").some((x) => SCIENCE.test(x.label)),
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
      image: first("P18"),
      aliases: uniq([ent.labels && ent.labels.en && ent.labels.en.value, ...((ent.aliases && ent.aliases.en) || []).map((a) => a.value)]),
      ids: { bai: ext("P2930"), orcid: ext("P496")[0], openalex: ext("P10283").filter((x) => /^A5\d{9}$/.test(x)), mactutor: ext("P1563")[0], nobel: ext("P8024")[0], scholar: ext("P1960")[0], mgp: ext("P549")[0] }
    };
  }

  /* ---------- INSPIRE-HEP ---------- */
  async function findInspire(pg, f) {
    const candidates = uniq([...f.ids.bai, pg.title.replace(/ /g, "_"), f.ids.orcid]);
    for (const v of candidates) {
      const d = await inspire("authors", { q: `ids.value:"${v}"`, size: "2", fields: "ids,name,control_number" });
      const hit = (d.hits.hits || []).find((h) => (h.metadata.ids || []).some((i) => i.value === v));
      if (!hit) continue;
      const bai = hit.metadata.ids.find((i) => i.schema === "INSPIRE BAI");
      if (bai) return { q: "a " + bai.value, exact: true, url: "https://inspirehep.net/authors/" + hit.metadata.control_number };
    }
    // No author record: match by name, limited to the person's working years.
    const given = pg.name.slice(0, pg.name.lastIndexOf(f.family)).trim();
    if (!given) return null;
    let q = `a ${f.family}, ${given}`;
    if (f.birth) q += ` and date > ${f.birth.year + 15}`;
    if (f.death) q += ` and date < ${f.death.year + 4}`;
    const d = await inspire("literature", { q, size: "1", fields: "control_number" });
    return d.hits.total ? { q, exact: false, url: "https://inspirehep.net/literature?q=" + encodeURIComponent(q) } : null;
  }
  const FIELDS = "titles,arxiv_eprints,citation_count,earliest_date,dois,publication_info,control_number,first_author.full_name,author_count";
  const trim = (t) => (t || "Untitled").replace(/[\s,;.]+$/, "");
  const flip = (n) => { const [a, b] = (n || "").split(/,\s*/); return b ? `${b} ${a}` : a; };
  function fromInspire(h) {
    const m = h.metadata, pubs = (m.publication_info || []).filter((x) => x.journal_title), pub = pubs.find((x) => !/reprint|translation|erratum|addendum/.test(x.material || "")) || pubs[0] || {};
    const titles = (m.titles || []).map((t) => t.title);
    const first = flip(m.first_author && m.first_author.full_name);
    return {
      title: trim(titles.find((t) => t !== t.toUpperCase()) || titles[0]),
      year: String(pub.year || (m.earliest_date || "").slice(0, 4)),
      authors: first ? first + (m.author_count > 1 ? ` and ${m.author_count - 1} other${m.author_count > 2 ? "s" : ""}` : "") : "",
      venue: [pub.journal_title && pub.journal_title.replace(/\.(?=\S)/g, ". "), pub.journal_volume].filter(Boolean).join(" "),
      cited: m.citation_count, authorCount: m.author_count,
      doi: m.dois && m.dois[0].value, arxiv: m.arxiv_eprints && m.arxiv_eprints[0].value,
      links: [{ label: "INSPIRE", href: "https://inspirehep.net/literature/" + m.control_number }]
    };
  }
  const ISORT = { cited: "mostcited", newest: "mostrecent" };
  async function inspireWorks(ref, sort, pageNo) {
    const d = await inspire("literature", { q: ref.q, sort: ISORT[sort], size: String(PAGE), page: String(pageNo), fields: FIELDS });
    return { total: d.hits.total, items: d.hits.hits.map(fromInspire) };
  }
  async function inspireStats(ref) {
    const d = await inspire("literature/facets", { q: ref.q, facet_name: "citation-summary" });
    const c = d.aggregations.citation_summary;
    return { citations: c.citations.buckets.all.citations_count.value, h: c["h-index"].value.all };
  }

  /* ---------- OpenAlex ---------- */
  const shortId = (u) => (u || "").split("/").pop();
  async function findOpenAlex(pg, f, insp) {
    const ids = [...f.ids.openalex];
    // Strongest match: take the person's own papers on INSPIRE and see whom OpenAlex lists as author.
    if (insp && insp.exact) {
      const top = await inspireWorks(insp, "cited", 1).catch(() => ({ items: [] }));
      const dois = top.items.filter((w) => w.doi && w.authorCount <= 12).slice(0, 4).map((w) => w.doi);
      const votes = {};
      await Promise.all(dois.map(async (doi) => {
        const w = await openalex("works/doi:" + doi, { select: "id,authorships" }).catch(() => null);
        const a = w && (w.authorships || []).find((x) => norm(x.author.display_name).split(" ").includes(norm(f.family).split(" ").pop()));
        if (a) votes[shortId(a.author.id)] = (votes[shortId(a.author.id)] || 0) + 1;
      }));
      ids.push(...Object.keys(votes).sort((a, b) => votes[b] - votes[a]).slice(0, 2));
    }
    if (!ids.length && f.ids.orcid) {
      const a = await openalex("authors/orcid:" + f.ids.orcid, { select: "id" }).catch(() => null);
      if (a) ids.push(shortId(a.id));
    }
    if (ids.length) return ref(uniq(ids), true);

    const d = await openalex("authors", { search: pg.name, per_page: "15", select: "id,display_name,display_name_alternatives,cited_by_count" });
    const full = new Set([pg.name, ...f.aliases].map(norm).filter((n) => n.includes(" ")));
    const good = d.results.filter((a) => [a.display_name, ...(a.display_name_alternatives || [])].some((n) => full.has(norm(n))))
      .sort((a, b) => b.cited_by_count - a.cited_by_count);
    return good.length ? ref([shortId(good[0].id)], false) : null;

    function ref(list, exact) { return { ids: list, exact, url: "https://openalex.org/authors/" + list[0] }; }
  }
  const OSORT = { cited: "cited_by_count:desc", newest: "publication_date:desc" };
  const arxivId = (u) => ((u || "").match(/arxiv\.org\/(?:abs|pdf)\/([^\s?#]+?)(?:v\d+)?(?:\.pdf)?$/i) || (u || "").match(/10\.48550\/arxiv\.([^\s?#]+)$/i) || [])[1];
  function fromOpenAlex(w) {
    const loc = w.primary_location || {}, oa = w.best_oa_location || {};
    const names = (w.authorships || []).map((a) => a.author.display_name);
    const arx = arxivId(oa.landing_page_url) || arxivId(loc.landing_page_url) || arxivId(w.doi);
    return {
      title: trim(w.display_name), year: w.publication_year || "",
      authors: names.length > 3 ? `${names[0]} and ${names.length - 1} others` : names.join(", "),
      venue: (loc.source && loc.source.display_name) || "",
      cited: w.cited_by_count, doi: arxivId(w.doi) ? null : (w.doi || "").replace("https://doi.org/", ""), arxiv: arx,
      pdf: oa.pdf_url && !/arxiv\.org/.test(oa.pdf_url) ? oa.pdf_url : null,
      links: [{ label: "OpenAlex", href: w.id }]
    };
  }
  async function openalexWorks(ref, sort, pageNo) {
    const d = await openalex("works", { filter: "author.id:" + ref.ids.join("|"), sort: OSORT[sort], per_page: String(PAGE), page: String(pageNo), select: "id,doi,display_name,publication_year,cited_by_count,primary_location,best_oa_location,authorships" });
    const seen = new Set();
    return { total: d.meta.count, items: d.results.map(fromOpenAlex).filter((w) => { const k = norm(w.title) + w.year; return !seen.has(k) && seen.add(k); }) };
  }
  async function openalexStats(ref) {
    const list = await Promise.all(ref.ids.map((id) => openalex("authors/" + id, { select: "id,cited_by_count,summary_stats" }).catch(() => null)));
    const ok = list.filter(Boolean);
    return { citations: ok.reduce((s, a) => s + a.cited_by_count, 0), h: ok.length === 1 ? ok[0].summary_stats.h_index : null };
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
    let found = null, via = "";
    const fromInsp = async () => {
      const d = await inspire("literature", { q: insp.q + " and arxiv_eprints.value:*", sort: "mostrecent", size: String(PAGE), page: String(pageNo), fields: FIELDS });
      if (d.hits.total) { found = { total: d.hits.total, items: d.hits.hits.map(fromInspire) }; via = "INSPIRE-HEP"; }
    };
    if (insp && insp.exact) await fromInsp();
    if (!found && oa) {
      const d = await openalex("works", { filter: `author.id:${oa.ids.join("|")},locations.source.id:S4306400194`, sort: OSORT.newest, per_page: String(PAGE), page: String(pageNo), select: "id,doi,display_name,publication_year,cited_by_count,primary_location,best_oa_location,authorships,locations" });
      const items = d.results.map((w) => ({ ...fromOpenAlex(w), arxiv: (w.locations || []).map((l) => arxivId(l.landing_page_url)).find(Boolean) })).filter((w) => w.arxiv);
      if (d.meta.count) { found = { total: d.meta.count, items }; via = "OpenAlex"; }
    }
    if (!found && insp && !insp.exact) await fromInsp();
    if (found) {
      const exact = via === "INSPIRE-HEP" ? insp.exact : oa.exact;
      // Matched by name only: leave out papers dated long after the person's death.
      if (!exact && f.death) {
        const all = found.items.length;
        found.items = found.items.filter((w) => !w.year || Number(w.year) <= f.death.year + 5);
        found.total -= all - found.items.length;
      }
      const strip = (w) => ({ ...w, links: [], cited: undefined });
      try {
        const live = new Map((await relay({ ids: found.items.map((w) => w.arxiv).join(",") })).map((w) => [w.arxiv, w]));
        return { total: found.total, exact, live: true, via, items: found.items.map((w) => live.get(w.arxiv) || strip(w)) };
      } catch {
        return { total: found.total, exact, live: false, via, items: found.items.map(strip) };
      }
    }
    if (f.death && f.death.year < 1991) return { total: 0, items: [], early: true };
    const all = (await relay({ name: pg.name })).filter((w) => w.rawAuthors.some((n) => nameKey(n) === nameKey(pg.name)));
    return { total: all.length, exact: false, live: true, items: all.slice((pageNo - 1) * PAGE, pageNo * PAGE) };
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
  const openalexPaper = (w) => ({ ...fromOpenAlex(w), arxiv: (w.locations || []).map((l) => arxivId(l.landing_page_url)).find(Boolean) || fromOpenAlex(w).arxiv });
  const OA_FIELDS = "id,doi,display_name,publication_year,cited_by_count,primary_location,best_oa_location,authorships,locations";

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
      for (const k of ["doi", "arxiv", "pdf", "venue", "authors"]) if (!twin[k] && w[k]) twin[k] = w[k];
      twin.cited = Math.max(twin.cited || 0, w.cited || 0);
      twin.links = [...twin.links, ...w.links.filter((l) => !twin.links.some((m) => m.label === l.label))];
    }
    const scored = out.map((w) => {
      const c = arx || doi ? { cover: 1, same: 1 } : closeness(text, w.title);
      return { ...w, same: c.same, cover: c.cover, score: c.cover * 4 + c.same * 6 + Math.log10((w.cited || 0) + 1) * 0.7 };
    }).filter((w) => w.cover >= 0.6).sort((a, b) => b.score - a.score).slice(0, 12);

    // Still no arXiv version for the best match: ask arXiv itself.
    const top = scored[0];
    if (top && !top.arxiv && top.same >= 0.6 && Number(top.year) >= 1991) {
      const live = await relay({ title: plainTitle(top.title) }).catch(() => []);
      const hit = live.find((w) => plainTitle(w.title) === plainTitle(top.title) && Math.abs(w.year - top.year) <= 4);
      if (hit) top.arxiv = hit.arxiv;
    }
    return scored;
  }

  return { PAGE, papers, suggestPapers, wordCount: (q) => tokens(q).length, bareName, norm, wikiTitle, suggest, search, homePeople, page, facts, photo,
    findInspire, inspireWorks, inspireStats, findOpenAlex, openalexWorks, openalexStats, arxivWorks };
})();
