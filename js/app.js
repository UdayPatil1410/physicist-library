/* What the visitor sees: routing, search box, home page and physicist page. */
(() => {
  "use strict";
  const CFG = window.LIBRARY_CONFIG, S = window.Sources;
  const main = document.getElementById("main");
  let visit = 0; // increases on every navigation, so late answers for an old page are ignored

  /* ---------- building blocks ---------- */
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "class") n.className = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    n.append(...kids.flat(Infinity).filter((k) => k !== null && k !== undefined && k !== false && k !== ""));
    return n;
  }
  const safe = (u) => (/^https?:\/\//i.test(u || "") ? u : null);
  const out = (href, label, cls) => el("a", { href: safe(href), class: cls, target: "_blank", rel: "noopener" }, label);
  const route = (title) => "#/" + encodeURIComponent(title.replace(/ /g, "_")).replace(/%2C/g, ",");
  const wikiUrl = (title) => "https://en.wikipedia.org/wiki/" + encodeURIComponent(title.replace(/ /g, "_"));
  const count = (n) => Number(n || 0).toLocaleString("en");
  const loading = (text) => el("p", { class: "status", role: "status" }, text);
  const problem = (text, retry) => el("p", { class: "status", role: "alert" }, text, " ",
    retry && el("button", { type: "button", class: "text-button", onclick: retry }, "Try again"));

  /* ---------- mathematics and markup in titles ---------- */
  function mathInto(node, tex, display) {
    try { window.katex.render(tex, node, { throwOnError: true, displayMode: !!display, strict: "ignore" }); }
    catch { node.textContent = tex; }
    return node;
  }
  function textWithMath(text) {
    const parts = text.split(/(\$\$?[^$]+\$\$?|\\\([^)]*\\\))/);
    return parts.map((p) => {
      const m = p.match(/^\$\$?([^$]+)\$\$?$/) || p.match(/^\\\(([^)]*)\\\)$/);
      return m ? mathInto(el("span"), m[1]) : p;
    });
  }
  const MATHML = "http://www.w3.org/1998/Math/MathML";
  const M_OK = /^(math|m(row|i|o|n|sub|sup|subsup|over|under|underover|frac|sqrt|root|text|space|style|padded|multiscripts|prescripts))$/;
  const T_OK = /^(i|em|b|strong|sub|sup)$/;
  function rich(str) {
    if (!/<[a-z/]/i.test(str) && !/&[a-z#0-9]+;/i.test(str)) return textWithMath(str);
    const walk = (n) => {
      if (n.nodeType === 3) return textWithMath(n.nodeValue);
      if (n.nodeType !== 1) return [];
      const name = n.localName.toLowerCase().replace(/^mml:/, "");
      if (/^(script|style|annotation|annotation-xml)$/.test(name)) return [];
      const kids = [...n.childNodes].flatMap(walk);
      if (M_OK.test(name)) { const m = document.createElementNS(MATHML, name); m.append(...kids); return [m]; }
      if (T_OK.test(name)) return [el(name, null, kids)];
      return kids;
    };
    return [...new DOMParser().parseFromString(str.replace(/<(\/?)mml:/gi, "<$1"), "text/html").body.childNodes].flatMap(walk);
  }

  /* ---------- biography: rebuilt from Wikipedia's text with a short list of allowed tags ---------- */
  const DROP = "sup.reference,sup.mw-ref,.mw-ref,style,script,link,.noprint,.IPA,.ext-phonos,.metadata,.Inline-Template,audio,video,img,.mw-editsection,.mw-empty-elt";
  function cleanNode(n) {
    if (n.nodeType === 3) return [document.createTextNode(n.nodeValue)];
    if (n.nodeType !== 1) return [];
    if (n.matches(".mwe-math-element, math")) {
      const a = n.querySelector("annotation");
      const tex = (a ? a.textContent : n.textContent).trim().replace(/^\{\\(?:displaystyle|textstyle)\s*([\s\S]*)\}$/, "$1");
      return [mathInto(el("span"), tex)];
    }
    if (n.matches(DROP)) return [];
    if (n.localName === "a" && /^(Help|File):/i.test(n.getAttribute("title") || "")) return [];
    const kids = [...n.childNodes].flatMap(cleanNode);
    if (n.localName === "a") {
      const t = S.wikiTitle(n);
      return t ? [out(wikiUrl(t), kids)] : kids;
    }
    return T_OK.test(n.localName) ? [el(n.localName, null, kids)] : kids;
  }
  function tidyText(p) {
    // Removing the pronunciation leaves gaps such as "( ; 8 August 1902": close them.
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) if (!w.currentNode.parentElement.closest(".katex")) nodes.push(w.currentNode);
    let prev = null;
    for (const t of nodes) {
      let s = t.nodeValue.replace(/\s+/g, " ").replace(/\(\s*(?:[;,]\s*)+/g, "(").replace(/\s*\(\s*\)/g, "").replace(/\s+([,.;:)])/g, "$1").replace(/;(\s*;)+/g, ";");
      if (prev && /[\s(]$/.test(prev.nodeValue)) s = s.replace(/^\s*[;,]\s*/, (m) => (/\($/.test(prev.nodeValue.trim()) ? "" : m.trim() + " ")).replace(/^\s+/, "");
      t.nodeValue = s;
      if (s) prev = t;
    }
    return p;
  }
  function biography(pg) {
    return [...pg.doc.querySelectorAll("p")]
      .filter((p) => !p.closest("table,figure,blockquote,.infobox,.navbox,.sidebar,.hatnote") && p.textContent.trim().length > 1)
      .map((p) => tidyText(el("p", null, [...p.childNodes].flatMap(cleanNode))))
      .filter((p) => p.textContent.trim());
  }

  /* ---------- search box with suggestions ---------- */
  function searchBox(form, input, list) {
    let items = [], active = -1, timer, turn = 0;
    const close = () => { list.hidden = true; active = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };
    const go = (hash) => { close(); clearTimeout(timer); turn++; input.blur(); if (location.hash === hash) render(); else location.hash = hash; };
    const mark = (i) => {
      active = i;
      [...list.children].forEach((li, k) => li.setAttribute("aria-selected", String(k === i)));
      if (i >= 0) { input.setAttribute("aria-activedescendant", list.children[i].id); list.children[i].scrollIntoView({ block: "nearest" }); }
      else input.removeAttribute("aria-activedescendant");
    };
    const update = async () => {
      const q = input.value.trim(), mine = ++turn;
      if (q.length < 2) return close();
      let found;
      try { found = await S.suggest(q); } catch { return; }
      if (mine !== turn || document.activeElement !== input) return;
      items = found; active = -1;
      list.replaceChildren(...items.map((p, i) => el("li", { role: "option", id: list.id + "-" + i, "aria-selected": "false",
        onpointerdown: (e) => { e.preventDefault(); go(route(p.title)); } },
        portrait(p, "mini"), el("span", { class: "s-text" }, el("span", { class: "s-name" }, p.title), el("span", { class: "s-desc" }, p.description)))));
      list.hidden = !items.length;
      input.setAttribute("aria-expanded", String(!!items.length));
    };
    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 180); });
    input.addEventListener("focus", () => { if (input.value.trim().length > 1) update(); });
    input.addEventListener("blur", close);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { close(); return; }
      if (list.hidden || !items.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); mark((active + 1) % items.length); }
      if (e.key === "ArrowUp") { e.preventDefault(); mark((active - 1 + items.length) % items.length); }
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      if (active >= 0) return go(route(items[active].title));
      const exact = items.find((p) => S.norm(S.bareName(p.title)) === S.norm(q));
      go(exact ? route(exact.title) : "#/search/" + encodeURIComponent(q));
    });
  }

  const initials = (name) => S.bareName(name).split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("");
  function portrait(p, cls) {
    const own = CFG.MY_PHOTOS && CFG.MY_PHOTOS[p.title];
    const src = own ? own.file : safe(p.thumb);
    const empty = () => el("span", { class: `portrait empty ${cls}`, "aria-hidden": "true" }, initials(p.title));
    if (!src) return empty();
    const img = el("img", { class: `portrait ${cls}`, src, alt: "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", () => img.replaceWith(empty()), { once: true });
    return img;
  }

  /* ---------- home ---------- */
  function home(id) {
    document.title = "Physicist Library · Relative Physics";
    const input = el("input", { id: "q-home", type: "search", placeholder: "Type a name, for example Paul Dirac", autocomplete: "off", spellcheck: "false", role: "combobox", "aria-expanded": "false", "aria-autocomplete": "list", "aria-controls": "list-home" });
    const list = el("ul", { class: "suggest", id: "list-home", role: "listbox", "aria-label": "Suggestions", hidden: true });
    const form = el("form", { class: "search search-large", role: "search" }, el("label", { class: "visually-hidden", for: "q-home" }, "Search a physicist"), input, el("button", { type: "submit" }, "Search"), list);
    searchBox(form, input, list);

    const grid = el("ul", { class: "people" });
    const draw = (people) => grid.replaceChildren(...people.map((p) => el("li", null, el("a", { href: route(p.title) }, portrait(p, "tile"), el("span", null, S.bareName(p.title))))));
    draw(CFG.HOME_PEOPLE.map((title) => ({ title })));
    main.replaceChildren(
      el("section", { class: "home-head" }, el("h1", null, "Physicist Library"), el("p", null, "The life, work and papers of any physicist, in one place."), form),
      el("section", { class: "home-people" }, el("h2", null, "Physicists to start with"), grid));
    S.homePeople(CFG.HOME_PEOPLE).then((p) => { if (id === visit) draw(p); }).catch(() => {});
  }

  /* ---------- search results ---------- */
  async function results(q, id, note) {
    document.title = `${q} · Physicist Library`;
    const box = el("div", null, loading("Searching Wikipedia…"));
    main.replaceChildren(el("section", { class: "results" }, el("h1", null, `Results for “${q}”`), note && el("p", { class: "muted" }, note), box));
    try {
      const found = await S.search(q);
      if (id !== visit) return;
      if (!found.length) return box.replaceChildren(el("p", { class: "status" }, "No physicist with this name was found on the English Wikipedia. Check the spelling, or try the family name alone."));
      box.replaceChildren(el("ul", { class: "result-list" }, found.map((p) => el("li", null, el("a", { href: route(p.title) }, portrait(p, "small"), el("span", { class: "s-text" }, el("span", { class: "s-name" }, p.title), el("span", { class: "s-desc" }, p.description)))))));
    } catch {
      if (id === visit) box.replaceChildren(problem("Wikipedia did not answer.", () => results(q, id, note)));
    }
  }

  /* ---------- physicist page ---------- */
  const person = (x) => (x.title ? el("a", { href: route(x.title) }, x.label) : x.label);
  const topic = (x) => (x.title ? out(wikiUrl(x.title), x.label) : x.label);
  const span = (x) => (x.start || x.end ? (x.start && x.end ? (x.start === x.end ? `${x.start}` : `${x.start}–${x.end}`) : x.start ? `From ${x.start}` : `Until ${x.end}`) : x.year ? String(x.year) : "");

  function shortList(items, limit, make, cls) {
    const ul = el("ul", { class: cls }, items.slice(0, limit).map(make));
    if (items.length <= limit) return [ul];
    const b = el("button", { type: "button", class: "text-button", onclick: () => { const at = ul.children.length; ul.append(...items.slice(limit).map(make)); b.remove(); const a = ul.children[at].querySelector("a"); if (a) a.focus(); } }, `Show all ${items.length}`);
    return [ul, b];
  }
  const block = (title, ...body) => el("section", { class: "block" }, el("h2", null, title), body);
  const fact = (title, items, make, limit = 8) => (items.length ? el("section", { class: "fact" }, el("h2", null, title), shortList(items, limit, make, "facts")) : null);
  const dated = (inner) => (x) => el("li", null, inner(x), span(x) && el("span", { class: "when" }, span(x)));

  function keyDates(f) {
    const rows = [], place = (p) => p && p.label;
    if (f.birth) rows.push([f.birth.text, "Born" + (place(f.birthPlace) ? ` in ${place(f.birthPlace)}` : ""), f.birth.year]);
    f.education.forEach((e) => { if (e.end) rows.push([String(e.end), e.degree ? `${e.degree}, ${e.label}` : `Completed studies at ${e.label}`, e.end + 0.1]); });
    if (f.thesis && f.thesis.year) rows.push([String(f.thesis.year), el("span", null, "Doctoral thesis: ", el("i", null, f.thesis.title)), f.thesis.year + 0.2]);
    f.institutions.forEach((i) => { if (i.start) rows.push([String(i.start), `Joined ${i.label}`, i.start + 0.3]); });
    f.awards.forEach((a) => { if (a.year && /nobel prize/i.test(a.label)) rows.push([String(a.year), `Received the ${a.label}`, a.year + 0.5]); });
    if (f.death) {
      let age = "";
      if (f.birth && f.birth.day && f.death.day) {
        const before = f.death.month < f.birth.month || (f.death.month === f.birth.month && f.death.day < f.birth.day);
        age = `, aged ${f.death.year - f.birth.year - (before ? 1 : 0)}`;
      }
      rows.push([f.death.text, "Died" + (place(f.deathPlace) ? ` in ${place(f.deathPlace)}` : "") + age, f.death.year + 0.9]);
    }
    rows.sort((a, b) => a[2] - b[2]);
    return rows.length ? block("Key dates", el("dl", { class: "dates" }, rows.map(([d, t]) => el("div", null, el("dt", null, d), el("dd", null, t))))) : null;
  }

  function lineage(pg, f) {
    const top = f.advisors.length ? f.advisors : f.otherAdvisors, below = f.students.length ? f.students : f.otherStudents;
    if (!top.length && !below.length) return null;
    const node = (x) => el("li", null, person(x));
    const tree = el("div", { class: "tree" },
      top.length ? [el("p", { class: "tree-label" }, (f.advisors.length ? "Doctoral advisor" : "Academic advisor") + (top.length > 1 ? "s" : "")), el("ul", { class: "nodes" }, top.map(node)), el("div", { class: "stem", "aria-hidden": "true" })] : null,
      el("p", { class: "tree-self" }, pg.name),
      below.length ? [el("div", { class: "stem", "aria-hidden": "true" }), el("p", { class: "tree-label" }, (f.students.length ? "Doctoral student" : "Notable student") + (below.length > 1 ? "s" : "")), shortList(below, 18, node, "nodes")] : null);
    const others = f.advisors.length ? f.otherAdvisors : [];
    const inline = (label, a) => a.length ? el("p", { class: "also" }, label + ": ", a.flatMap((x, i) => [i ? ", " : "", person(x)]), ".") : null;
    return block("Advisor and students", tree, inline("Also studied under", others), inline("Other notable students", f.students.length ? f.otherStudents : []));
  }

  function links(pg, f) {
    const name = encodeURIComponent(pg.name), nobel = f.awards.find((a) => /nobel prize in (physics|chemistry)/i.test(a.label) && a.year);
    const row = [
      ["Wikipedia", wikiUrl(pg.title)],
      f.ids.mactutor && ["MacTutor", `https://mathshistory.st-andrews.ac.uk/Biographies/${encodeURIComponent(f.ids.mactutor)}/`],
      f.ids.nobel ? ["Nobel Prize", `https://www.nobelprize.org/laureate/${encodeURIComponent(f.ids.nobel)}`]
        : nobel && ["Nobel Prize", `https://www.nobelprize.org/prizes/${/chem/i.test(nobel.label) ? "chemistry" : "physics"}/${nobel.year}/summary/`],
      ["Google Scholar", f.ids.scholar ? `https://scholar.google.com/citations?user=${encodeURIComponent(f.ids.scholar)}` : `https://scholar.google.com/scholar?q=author%3A%22${name}%22`],
      f.ids.mgp && ["Mathematics Genealogy", `https://www.mathgenealogy.org/id.php?id=${encodeURIComponent(f.ids.mgp)}`],
      pg.qid && ["Wikidata", `https://www.wikidata.org/wiki/${pg.qid}`]
    ].filter(Boolean);
    return el("ul", { class: "links", "aria-label": "Pages about this person on other sites" }, row.map(([l, h]) => el("li", null, out(h, l))));
  }

  async function show(title, id) {
    const name = S.bareName(title.replace(/_/g, " "));
    document.title = `${name} · Physicist Library`;
    main.replaceChildren(el("article", { class: "person" }, el("h1", { class: "loading-name" }, name), loading("Reading Wikipedia…")));
    let pg;
    try { pg = await S.page(title.replace(/_/g, " ")); }
    catch { if (id === visit) main.replaceChildren(el("article", { class: "person" }, el("h1", null, name), problem("Wikipedia did not answer.", () => show(title, id)))); return; }
    if (id !== visit) return;
    if (!pg) return results(name, id, "There is no Wikipedia article with exactly this title.");
    if (pg.disambiguation) return results(name, id, "Several people share this name.");
    document.title = `${pg.name} · Physicist Library`;

    const head = el("div", { class: "head-text" }, el("h1", null, pg.name), pg.description && el("p", { class: "role" }, pg.description));
    const frame = el("figure", { class: "photo" }, el("div", { class: "frame" }));
    const bio = biography(pg), more = bio.splice(3);
    const bioBox = el("div", { class: "bio" }, bio);
    if (more.length) { const b = el("button", { type: "button", class: "text-button", onclick: () => { b.replaceWith(...more); } }, "Read more"); bioBox.append(b); }
    const bioBlock = block("Biography", bio.length ? bioBox : el("p", { class: "status" }, "Wikipedia has no introduction for this article."),
      el("p", { class: "source" }, "Text from ", out(wikiUrl(pg.title), "the Wikipedia article"), ", CC BY-SA 4.0."));
    const factsBox = el("div", { class: "facts-slot" }), side = el("div", { class: "side-col" }, loading("Reading Wikidata…"));
    const papers = el("div", { class: "papers-slot" });
    main.replaceChildren(el("article", { class: "person" },
      el("header", { class: "head" }, frame, head),
      el("div", { class: "columns" }, el("div", { class: "main-col" }, bioBlock, factsBox), side), papers));

    const loadFacts = async () => {
      let f;
      try { f = await S.facts(pg); }
      catch {
        if (id === visit) side.replaceChildren(problem("Wikidata did not answer.", () => { side.replaceChildren(loading("Reading Wikidata…")); loadFacts(); }));
        setPhoto(pg, frame, null, id);
        return;
      }
      if (id !== visit) return;
      if (!f.human) return results(pg.name, id, `“${pg.title}” is an article about something other than a person. These people match your search.`);
      if (!f.physicist) head.append(el("p", { class: "muted" }, "Wikidata does not list this person as a physicist, so some sections may be empty."));
      head.append(links(pg, f));
      setPhoto(pg, frame, f, id);
      const work = f.work.length ? block("Main work", shortList(f.work, 10, (x) => el("li", null, topic(x), x.description && el("span", { class: "s-desc" }, x.description)), "work")) : null;
      const left = [work, lineage(pg, f)].filter(Boolean);
      const right = [
        keyDates(f),
        fact(f.nationality.length > 1 ? "Nationalities" : "Nationality", f.nationality, dated((x) => x.label)),
        fact("Fields", f.fields, (x) => el("li", null, topic(x))),
        fact("Institutions", f.institutions, dated(topic)),
        fact("Education", f.education, (x) => el("li", null, topic(x), (x.degree || span(x)) && el("span", { class: "when" }, [x.degree, span(x)].filter(Boolean).join(", ")))),
        fact("Awards", f.awards, dated(topic), 10)
      ].filter(Boolean);
      factsBox.replaceChildren(...left);
      side.replaceChildren(...right);
      papersSection(papers, pg, f, id);
    };
    loadFacts();
  }

  async function setPhoto(pg, frame, f, id) {
    const box = frame.querySelector(".frame"), blank = () => el("span", { class: "no-photo" }, el("span", { "aria-hidden": "true" }, initials(pg.name)), el("small", null, "No free photo available"));
    const p = await S.photo(pg, f).catch(() => null);
    if (id !== visit) return;
    if (!p) return box.replaceChildren(blank());
    const img = el("img", { src: p.src, alt: `Portrait of ${pg.name}` });
    img.addEventListener("error", () => { box.replaceChildren(blank()); const c = frame.querySelector("figcaption"); if (c) c.remove(); }, { once: true });
    box.replaceChildren(img);
    if (p.credit) frame.append(el("figcaption", null, p.link ? out(p.link, p.credit) : p.credit));
  }

  /* ---------- papers ---------- */
  function paper(w) {
    const url = w.doi ? "https://doi.org/" + w.doi : w.arxiv ? "https://arxiv.org/abs/" + w.arxiv : w.links[0] && w.links[0].href;
    const extra = [
      w.arxiv && ["arXiv:" + w.arxiv, "https://arxiv.org/abs/" + w.arxiv],
      w.arxiv && ["PDF", "https://arxiv.org/pdf/" + w.arxiv],
      !w.arxiv && w.pdf && ["PDF", w.pdf],
      w.doi && ["DOI", "https://doi.org/" + w.doi],
      ...w.links.map((l) => [l.label, l.href])
    ].filter(Boolean);
    return el("li", null,
      el("span", { class: "p-year" }, w.year || ""),
      el("div", { class: "p-body" },
        el("h3", null, url ? out(url, rich(w.title)) : rich(w.title)),
        el("p", { class: "p-meta" }, [w.authors, w.venue].filter(Boolean).map((x, i) => [i ? ". " : "", x])),
        w.abstract && el("details", null, el("summary", null, "Abstract"), el("p", null, textWithMath(w.abstract))),
        el("p", { class: "p-links" }, extra.map(([l, h]) => out(h, l)))),
      w.cited !== undefined && el("span", { class: "p-cited" }, el("b", null, count(w.cited)), w.cited === 1 ? " citation" : " citations"));
  }

  function papersSection(slot, pg, f, id) {
    const state = { pg, facts: f, insp: undefined, oa: undefined };
    let inspJob, oaJob;
    const findInsp = () => (inspJob = inspJob || S.findInspire(pg, f).then((r) => (state.insp = r)).catch((e) => { inspJob = null; throw e; }));
    const findOa = () => (oaJob = oaJob || findInsp().catch(() => null).then((i) => S.findOpenAlex(pg, f, i)).then((r) => (state.oa = r)).catch((e) => { oaJob = null; throw e; }));
    const guess = "These papers were matched by name only, so papers by someone with the same name may appear.";

    const TABS = [
      { key: "oa", label: "OpenAlex", sorts: true, ref: findOa, works: S.openalexWorks, stats: S.openalexStats, none: "OpenAlex has no author with this name.",
        note: (r) => (r.exact ? "Author and citation data in OpenAlex are assembled automatically and can contain mistakes." : guess) },
      { key: "insp", label: "INSPIRE-HEP", sorts: true, ref: findInsp, works: S.inspireWorks, stats: S.inspireStats, none: "INSPIRE-HEP has no papers by this person. It covers high-energy physics, gravitation and related fields.",
        note: (r) => (r.exact ? "" : guess) },
      { key: "arx", label: "arXiv preprints", sorts: false, ref: async () => { await findInsp().catch(() => null); await findOa().catch(() => null); return { url: `https://arxiv.org/search/?searchtype=author&query=${encodeURIComponent(pg.name)}` }; },
        works: (r, s, n) => S.arxivWorks(state, n), none: "No arXiv preprints were found for this person." }
    ];
    const tabs = el("div", { class: "tabs", role: "tablist", "aria-label": "Source of papers" });
    const panels = TABS.map((t, i) => {
      const panel = el("div", { role: "tabpanel", id: "panel-" + t.key, "aria-labelledby": "tab-" + t.key, hidden: true });
      const tab = el("button", { type: "button", role: "tab", id: "tab-" + t.key, "aria-controls": panel.id, "aria-selected": "false", tabindex: "-1", onclick: () => pick(i) }, t.label);
      tabs.append(tab);
      return { ...t, panel, tab, started: false };
    });
    tabs.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const i = (panels.findIndex((p) => p.tab === document.activeElement) + d + panels.length) % panels.length;
      pick(i); panels[i].tab.focus();
    });
    function pick(i) {
      panels.forEach((p, k) => { p.panel.hidden = k !== i; p.tab.setAttribute("aria-selected", String(k === i)); p.tab.tabIndex = k === i ? 0 : -1; });
      if (!panels[i].started) { panels[i].started = true; start(panels[i], "cited"); }
    }
    async function start(t, sort) {
      const again = () => start(t, sort);
      t.panel.replaceChildren(loading(`Reading ${t.key === "arx" ? "arXiv" : t.label}…`));
      let ref, firstPage;
      try {
        ref = await t.ref();
        if (id !== visit) return;
        if (!ref) return t.panel.replaceChildren(el("p", { class: "status" }, t.none));
        firstPage = await t.works(ref, sort, 1);
      } catch (e) {
        if (id !== visit) return;
        const spent = t.key === "oa" && e.status === 429;
        if (t.key === "arx") return t.panel.replaceChildren(problem("arXiv could not be reached from this site.", again), el("p", null, out(ref ? ref.url : "https://arxiv.org/", "Search this author on arXiv")));
        return t.panel.replaceChildren(problem(spent ? "The free daily limit of OpenAlex is used up on this connection. It resets at midnight UTC." : `${t.label} did not answer.`, again));
      }
      if (id !== visit) return;
      if (firstPage.early) return t.panel.replaceChildren(el("p", { class: "status" }, `arXiv opened in 1991, after ${pg.name} died, so there are no preprints to list.`));
      if (!firstPage.items.length) return t.panel.replaceChildren(el("p", { class: "status" }, t.none), t.key === "arx" ? el("p", null, out(ref.url, "Search this author on arXiv")) : "");

      const stats = el("p", { class: "stats" }, `${count(firstPage.total)} ${t.key === "arx" ? "preprint" : "paper"}${firstPage.total === 1 ? "" : "s"}`);
      if (t.stats) t.stats(ref).then((s) => { stats.append(` · ${count(s.citations)} citations`, s.h ? ` · h-index ${s.h}` : ""); }).catch(() => {});
      const sorter = t.sorts && el("label", { class: "sort" }, "Sort by ", el("select", { onchange: (e) => start(t, e.target.value).then(() => { const s = t.panel.querySelector("select"); if (s) s.focus(); }) },
        el("option", { value: "cited", selected: sort === "cited" }, "Most cited"), el("option", { value: "newest", selected: sort === "newest" }, "Newest")));
      const noteText = t.key === "arx"
        ? (firstPage.via ? (firstPage.live ? (firstPage.exact ? `Newest first. The author was identified through ${firstPage.via}.` : `Newest first. Listed through ${firstPage.via}.`) : `Newest first. Listed through ${firstPage.via}, because arXiv itself could not be reached.`) + (firstPage.exact ? "" : " " + guess) : guess)
        : t.note(ref);
      const list = el("ol", { class: "papers" }, firstPage.items.map(paper));
      const foot = el("div", { class: "more" });
      let pageNo = 1;
      const moreButton = () => (pageNo * S.PAGE < Math.min(firstPage.total, 10000) ? el("button", { type: "button", class: "button", onclick: next }, "Show more papers") : "");
      async function next() {
        foot.replaceChildren(loading("Loading…"));
        try {
          const d = await t.works(ref, sort, pageNo + 1);
          pageNo++;
          const fresh = d.items.map(paper);
          list.append(...fresh);
          foot.replaceChildren(moreButton());
          const a = fresh[0] && fresh[0].querySelector("a"); if (a) a.focus({ preventScroll: true });
        } catch { foot.replaceChildren(problem("The next papers could not be loaded.", next)); }
      }
      foot.append(moreButton());
      t.panel.replaceChildren(el("div", { class: "bar" }, stats, sorter || ""), noteText ? el("p", { class: "muted small" }, noteText) : "", list, foot,
        el("p", { class: "source" }, out(ref.url, t.key === "arx" ? "Search this author on arXiv" : `See this author on ${t.label}`)));
    }
    slot.replaceChildren(block("Papers", tabs, panels.map((p) => p.panel)));
    pick(0);
  }

  /* ---------- routing ---------- */
  const topSearch = document.getElementById("search-top"), topInput = document.getElementById("q-top");
  function render(event) {
    const id = ++visit;
    let path = location.hash.replace(/^#\/?/, "");
    try { path = decodeURIComponent(path); } catch { /* use the address as written */ }
    topSearch.hidden = !path;
    topInput.value = "";
    if (event) window.scrollTo(0, 0);
    if (!path) home(id);
    else if (path.startsWith("search/")) { topInput.value = path.slice(7); results(path.slice(7), id); }
    else show(path, id);
    if (event) main.focus({ preventScroll: true });
  }
  document.querySelector(".skip").addEventListener("click", (e) => { e.preventDefault(); main.focus(); });
  searchBox(topSearch, topInput, document.getElementById("list-top"));
  if (CFG.LOGO) { const l = document.getElementById("logo"); l.src = CFG.LOGO; l.hidden = false; }
  document.getElementById("channel").append(...[["YouTube", CFG.YOUTUBE_URL], ["Instagram", CFG.INSTAGRAM_URL]].filter((x) => safe(x[1])).map(([l, h]) => out(h, l)));
  window.addEventListener("hashchange", render);
  render();
})();
