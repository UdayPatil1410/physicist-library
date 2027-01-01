/* What the visitor sees: routing, search box, home page and scientist page. */
(() => {
  "use strict";
  window.APP_V = 14; // the same number as in index.html and sources.js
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
  const route = (title) => "/scientist/" + encodeURIComponent(title.replace(/ /g, "_")).replace(/%2C/g, ",");
  // The address of a paper's own page: OpenAlex number, DOI or arXiv number.
  const paperKey = (w) => w.id || w.doi || (w.arxiv ? "arXiv:" + w.arxiv : null);
  const paperRoute = (w) => { const k = paperKey(w); return k ? "/paper/" + encodeURIComponent(k).replace(/%2F/g, "/").replace(/%3A/g, ":") : null; };
  const searchRoute = (q) => "/search?q=" + encodeURIComponent(q);
  const here = () => location.pathname + location.search;
  function navigate(path) { if (path !== here()) history.pushState(null, "", path); render(true); }
  // Title, description and address of the current page, for browser tabs and search engines.
  function describe(title, { path, text, hidden } = {}) {
    document.title = title;
    const tag = (find, make, set) => { let n = document.head.querySelector(find); if (!n) { n = make(); document.head.append(n); } set(n); };
    document.head.querySelectorAll('link[rel="canonical"], meta[name="robots"]').forEach((n) => n.remove());
    if (path) document.head.append(el("link", { rel: "canonical", href: location.origin + path }));
    if (hidden) document.head.append(el("meta", { name: "robots", content: "noindex" }));
    tag('meta[name="description"]', () => el("meta", { name: "description" }), (n) => n.setAttribute("content", text || CFG.DESCRIPTION));
  }
  const wikiUrl = (title) => "https://en.wikipedia.org/wiki/" + encodeURIComponent(title.replace(/ /g, "_"));
  const count = (n) => Number(n || 0).toLocaleString("en");
  const loading = (text) => el("p", { class: "status", role: "status" }, text);
  const problem = (text, retry) => el("p", { class: "status", role: "alert" }, text, " ",
    retry && el("button", { type: "button", class: "text-button", onclick: retry }, "Try again"));

  /* ---------- mathematics and markup in titles ---------- */
  // KaTeX is large, so it is loaded only when a page really has a formula.
  let katexJob;
  function loadKatex() {
    return katexJob = katexJob || new Promise((done, fail) => {
      document.head.append(el("link", { rel: "stylesheet", href: "/vendor/katex/katex.min.css" }), el("script", { src: "/vendor/katex/katex.min.js", onload: done, onerror: fail }));
    });
  }
  function mathInto(node, tex, display) {
    node.classList.add("math");
    const draw = () => { try { window.katex.render(tex, node, { throwOnError: true, strict: "ignore", displayMode: !!display }); } catch { node.textContent = tex; } };
    if (window.katex) draw();
    else { node.textContent = tex; loadKatex().then(draw).catch(() => {}); }
    return node;
  }
  function textWithMath(text) {
    const parts = text.split(/(\$\$?[^$]+\$\$?|\\\([\s\S]*?\\\))/);
    return parts.map((p) => {
      const m = p.match(/^\$\$?([^$]+)\$\$?$/) || p.match(/^\\\(([\s\S]*)\\\)$/);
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
      return [mathInto(el("span"), tex, /-display\b/.test(n.innerHTML) || n.closest(".mwe-math-block"))];
    }
    if (n.matches(DROP)) return [];
    if (n.localName === "a" && /^(Help|File):/i.test(n.getAttribute("title") || "")) return [];
    const kids = [...n.childNodes].flatMap(cleanNode);
    if (n.localName === "a") {
      const t = S.wikiTitle(n);
      if (!t) return kids;
      const a = out(wikiUrl(t), kids);
      a.dataset.w = t;
      return [a];
    }
    return T_OK.test(n.localName) ? [el(n.localName, null, kids)] : kids;
  }
  function tidyText(p) {
    // Removing the pronunciation leaves gaps such as "( ; 8 August 1902": close them.
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) if (!w.currentNode.parentElement.closest(".math")) nodes.push(w.currentNode);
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
    let items = [], options = [], active = -1, timer, turn = 0;
    const close = () => { list.hidden = true; active = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };
    const go = (hash) => { close(); clearTimeout(timer); turn++; input.blur(); navigate(hash); };
    const mark = (i) => {
      active = i;
      options.forEach((li, k) => li.setAttribute("aria-selected", String(k === i)));
      if (i >= 0) { input.setAttribute("aria-activedescendant", options[i].id); options[i].scrollIntoView({ block: "nearest" }); }
      else input.removeAttribute("aria-activedescendant");
    };
    const option = (i, hash, ...kids) => el("li", { role: "option", id: list.id + "-" + i, "aria-selected": "false",
      onpointerdown: (e) => { e.preventDefault(); go(hash); } }, kids);
    const text = (name, about) => el("span", { class: "s-text" }, el("span", { class: "s-name" }, name), el("span", { class: "s-desc" }, about));
    const draw = ({ topics, people, papers }) => {
      const kept = active >= 0 && items[active] ? items[active].hash : null;
      const groups = [
        ["Topics", topics.map((t) => ({ hash: S.topicPath(t.title), names: [t.name, t.title], row: [text(t.name, t.description)] }))],
        ["Scientists", people.map((p) => ({ hash: route(p.title), names: [p.title], row: [portrait(p, "mini"), text(p.title, p.description)] }))],
        ["Papers", papers.map((w) => ({ hash: paperRoute(w) || searchRoute(w.title.replace(/\$/g, "")), names: [], row: [text(rich(w.title), [w.authors, w.year].filter(Boolean).join(", "))] }))]
      ].filter((g) => g[1].length);
      // The group with an exact match comes first.
      const q = S.norm(input.value), exact = (g) => g[1].some((x) => x.names.some((n) => S.norm(S.bareName(n)) === q));
      groups.sort((x, y) => exact(y) - exact(x));
      items = groups.flatMap((g) => g[1]);
      let i = 0; options = [];
      list.replaceChildren(...groups.flatMap(([title, rows]) => [el("li", { class: "s-head", role: "presentation" }, title), ...rows.map((x) => { const o = option(i++, x.hash, x.row); options.push(o); return o; })]));
      list.hidden = !items.length;
      input.setAttribute("aria-expanded", String(!!items.length));
      mark(kept ? items.findIndex((x) => x.hash === kept) : -1);
    };
    const update = async () => {
      const q = input.value.trim(), mine = ++turn, live = () => mine === turn && document.activeElement === input;
      if (q.length < 2) return close();
      const found = { topics: [], people: [], papers: [] }, take = (k) => (x) => { found[k] = x; if (live()) draw(found); };
      await Promise.allSettled([
        S.suggestTopics(q).then(take("topics")), S.suggest(q).then((x) => x.slice(0, 5)).then(take("people")),
        q.length > 6 && S.wordCount(q) > 1 ? S.suggestPapers(q).then(take("papers")) : null
      ]);
    };
    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 320); });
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
      if (active >= 0) return go(items[active].hash);
      go(searchRoute(q));
    });
  }

  const SVG = "http://www.w3.org/2000/svg";
  function silhouette() {
    const s = document.createElementNS(SVG, "svg"), p = document.createElementNS(SVG, "path");
    s.setAttribute("viewBox", "0 0 48 48"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", "M24 25a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 4c-9.5 0-17 5-17 12v7h34v-7c0-7-7.5-12-17-12Z");
    s.append(p);
    return s;
  }
  function portrait(p, cls) {
    const own = CFG.MY_PHOTOS && CFG.MY_PHOTOS[p.title];
    const src = own ? own.file : safe(p.thumb);
    const empty = () => el("span", { class: `portrait empty ${cls}` }, silhouette());
    if (!src) return empty();
    const img = el("img", { class: `portrait ${cls}`, src, alt: "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", () => img.replaceWith(empty()), { once: true });
    return img;
  }

  /* ---------- home ---------- */
  function home(id) {
    describe(CFG.HOME_TITLE, { path: "/" });
    const input = el("input", { id: "q-home", type: "search", placeholder: "Search a topic, scientist or paper", autocomplete: "off", spellcheck: "false", role: "combobox", "aria-expanded": "false", "aria-autocomplete": "list", "aria-controls": "list-home" });
    const list = el("ul", { class: "suggest", id: "list-home", role: "listbox", "aria-label": "Suggestions", hidden: true });
    const form = el("form", { class: "search search-large", role: "search" }, el("label", { class: "visually-hidden", for: "q-home" }, "Search a topic, a scientist or a paper"), input, el("button", { type: "submit" }, "Search"), list);
    searchBox(form, input, list);

    const grid = el("ul", { class: "people" });
    const draw = (people) => grid.replaceChildren(...people.map((p) => el("li", null, el("a", { href: route(p.title) }, portrait(p, "tile"), el("span", null, S.bareName(p.title))))));
    const example = (text, hash) => el("a", { href: hash }, text);
    const topicsBox = el("section", { class: "home-topics" }), newsBox = el("section", { class: "home-more" }), videoBox = el("section", { class: "home-more" });
    main.replaceChildren(el("div", { class: "home" },
      el("section", { class: "home-head" }, el("h1", null, "Science topics, scientists and papers"), form,
        el("p", { class: "examples" }, "Try ", example("Black hole", searchRoute("Black hole")), ", ", example("Marie Curie", route("Marie Curie")), " or the paper ", example("Particle creation by black holes", searchRoute("Particle creation by black holes")), ".")),
      topicsBox, el("section", { class: "home-people" }, el("h2", null, "Scientists"), grid), newsBox, videoBox));
    S.catalog().then((c) => { if (id === visit) topicsBox.replaceChildren(el("div", { class: "head-row" }, el("h2", null, "Topics"), el("a", { href: "/topics" }, "All topics")), el("ul", { class: "chips" }, c.fields.map((f) => el("li", null, el("a", { href: "/topics/" + f.slug }, f.title))))); }).catch(() => {});
    const row = (title, href, label) => el("div", { class: "head-row" }, el("h2", null, title), el("a", { href }, label));
    S.news("physics").then((d) => { if (id === visit && d.items.length) newsBox.replaceChildren(row("Latest research news", "/news", "All news"), newsList(d.items.slice(0, 3))); }).catch(() => {});
    S.channel().then((d) => { const v = d.filter((x) => !x.short).slice(0, 3); if (id === visit && v.length) videoBox.replaceChildren(row("Latest videos", "/videos", "All videos"), videoGrid(v)); }).catch(() => {});
    const stored = CFG.HOME_PHOTOS || {};
    draw(CFG.HOME_PEOPLE.map((title) => ({ title, thumb: stored[title] })));
    if (CFG.HOME_PEOPLE.some((t) => !(t in stored))) S.homePeople(CFG.HOME_PEOPLE).then((p) => { if (id === visit) draw(p); }).catch(() => {});
  }

  /* ---------- how a paper is shown ---------- */
  function access(w, settled) {
    if (w.free) return el("span", { class: "access free" }, "Free full text");
    if (!settled && (w.free === undefined || !w.abstract)) return null;
    return el("span", { class: "access" }, w.abstract ? "Abstract only" : "Details only");
  }
  function abstractOf(w, open) {
    return w.abstract ? el("details", open ? { open: "" } : null, el("summary", null, "Abstract"), el("p", null, rich(w.abstract))) : null;
  }
  const outside = (w) => (w.doi ? "https://doi.org/" + w.doi : w.arxiv ? "https://arxiv.org/abs/" + w.arxiv : w.links[0] && w.links[0].href);
  const titleOf = (w) => { const to = paperRoute(w); return to ? el("a", { href: to }, rich(w.title)) : outside(w) ? out(outside(w), rich(w.title)) : rich(w.title); };
  // A ready-made reference. BibTeX comes from INSPIRE-HEP or the publisher's own record (Crossref).
  function citeBox(w) {
    const box = el("div", { class: "cite-box", hidden: true });
    let asked = false;
    const copy = (label, text) => {
      const b = el("button", { type: "button", class: "button small-button", onclick: async () => {
        try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch { b.textContent = "Select the text to copy it"; }
        setTimeout(() => { b.textContent = "Copy"; }, 2000);
      } }, "Copy");
      return el("div", { class: "cite-part" }, el("div", { class: "cite-top" }, el("span", null, label), b), el("pre", null, text));
    };
    const button = el("button", { type: "button", class: "text-button cite", "aria-expanded": "false", onclick: async () => {
      box.hidden = !box.hidden; button.setAttribute("aria-expanded", String(!box.hidden));
      if (asked || box.hidden) return;
      asked = true; box.replaceChildren(loading("Preparing the reference…"));
      const c = await S.citation(w);
      box.replaceChildren(copy("Reference", c.text), copy("BibTeX, for LaTeX", c.bibtex));
    } }, "Cite");
    return { button, box };
  }
  // Draws a list now, and again when late details such as abstracts arrive.
  function lateRows(d, make, id) {
    const rows = d.items.map((w, i) => make(w, false, i));
    if (d.extra) d.extra().finally(() => {
      if (id !== visit) return;
      d.items.forEach((w, i) => { const old = rows[i]; if (!old.isConnected || old.contains(document.activeElement) || old.querySelector(".cite-box:not([hidden])") || old.querySelector("details[open]:not([data-open])")) return; old.replaceWith(make(w, true, i)); });
    });
    return rows;
  }

  /* ---------- search results: papers and scientists ---------- */
  function paperCard(w, best, settled) {
    const journal = w.doi && !/^10\.48550\//i.test(w.doi) ? "https://doi.org/" + w.doi : null;
    const row = (label, value) => el("div", null, el("dt", null, label), el("dd", null, value));
    const abstract = abstractOf(w, best), cite = citeBox(w);
    if (best && abstract) abstract.dataset.open = "";
    return el("article", { class: best ? "paper-card best" : "paper-card" },
      el("h3", null, titleOf(w)),
      el("p", { class: "s-desc" }, [w.authors, w.year].filter(Boolean).join(", "), w.cited ? ` · ${count(w.cited)} citations` : "", " ", access(w, settled)),
      el("dl", { class: "versions" },
        row("Journal", journal ? out(journal, w.venue || "Read at the publisher") : el("span", { class: "muted" }, "No journal version found")),
        row("arXiv", w.arxiv ? [out("https://arxiv.org/abs/" + w.arxiv, "arXiv:" + w.arxiv), " ", out("https://arxiv.org/pdf/" + w.arxiv, "PDF", "pdf")]
          : el("span", { class: "muted" }, Number(w.year) < 1991 ? "Published before arXiv opened in 1991" : "No arXiv version found")),
        !w.arxiv && freeCopy(w) ? row("Free copy", out(freeCopy(w), w.pdf ? "Open the PDF" : "Read the full text")) : null),
      abstract, el("div", { class: "p-cite" }, cite.button), cite.box);
  }
  const freeCopy = (w) => w.pdf || (w.full && w.full !== outside(w) ? w.full : null);

  // The box of filters. The choices live in "state"; "changed" runs after each new choice.
  const field = (label, control) => el("label", { class: "f-field" }, el("span", null, label), control);
  const YEAR = { type: "number", min: "1500", max: "2100", inputmode: "numeric" };
  const FIELD_NAMES = [["31", "Physics and Astronomy"], ["26", "Mathematics"], ["16", "Chemistry"], ["13", "Biochemistry, Genetics and Molecular Biology"], ["11", "Agricultural and Biological Sciences"], ["27", "Medicine"], ["28", "Neuroscience"], ["24", "Immunology and Microbiology"], ["30", "Pharmacology"], ["17", "Computer Science"], ["22", "Engineering"], ["15", "Chemical Engineering"], ["25", "Materials Science"], ["21", "Energy"], ["19", "Earth and Planetary Sciences"], ["23", "Environmental Science"], ["32", "Psychology"], ["33", "Social Sciences"], ["20", "Economics"], ["18", "Decision Sciences"], ["14", "Business"], ["12", "Arts and Humanities"], ["36", "Health Professions"], ["29", "Nursing"], ["35", "Dentistry"], ["34", "Veterinary"]];
  const TYPES = { article: "Journal article", "book-chapter": "Book chapter", book: "Book", preprint: "Preprint", review: "Review article", dissertation: "Thesis", letter: "Letter", editorial: "Editorial", report: "Report", other: "Other" };
  const typeName = (t) => TYPES[t] || t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, " ");
  function choose(options, value) {
    const s = el("select", null, el("option", { value: "" }, "Any"), options.map(([v, l]) => el("option", { value: v }, l)));
    s.value = value || "";
    return s;
  }

  async function searchPapersBox(box, q, id, first, note) {
    // first: the papers already found for the words that were typed.
    const list = el("div"), state = {}, form = el("form", { class: "filters", hidden: true });
    const toggle = el("button", { type: "button", class: "button small-button", "aria-expanded": "false", onclick: () => { form.hidden = !form.hidden; toggle.setAttribute("aria-expanded", String(!form.hidden)); } }, "Filters");
    const add = (key, label, control) => { control.name = key; return field(label, control); };
    form.append(
      add("from", "From year", el("input", YEAR)), add("to", "To year", el("input", YEAR)),
      add("field", "Subject", choose(FIELD_NAMES)), add("type", "Type", choose(["article", "preprint", "review", "book-chapter", "book", "dissertation"].map((t) => [t, typeName(t)]))),
      add("author", "Author", el("input", { type: "text", autocomplete: "off", placeholder: "For example Hawking" })), add("journal", "Journal", el("input", { type: "text", autocomplete: "off", placeholder: "For example Nature" })),
      add("sort", "Sort by", el("select", null, el("option", { value: "relevance" }, "Best match"), el("option", { value: "cited" }, "Most cited"), el("option", { value: "newest" }, "Newest"))),
      el("label", { class: "f-check" }, el("input", { type: "checkbox", name: "free" }), " Free full text only"),
      el("div", { class: "f-end" }, el("button", { type: "submit", class: "button" }, "Show papers"), el("button", { type: "reset", class: "text-button" }, "Clear")));
    const cards = (d, best) => lateRows(d, (w, settled, i) => paperCard(w, best && i === 0, settled), id);
    const start = () => list.replaceChildren(first.items.length ? el("div", { class: "paper-list" }, cards(first, first.best)) : el("p", { class: "status" }, "No paper with this title was found."));
    let turn = 0;
    async function run(e) {
      e.preventDefault();
      const x = Object.fromEntries(new FormData(form)), mine = ++turn; let pageNo = 1;
      const holder = el("div", { class: "paper-list" }), foot = el("div", { class: "more" });
      list.replaceChildren(loading("Searching papers…"));
      const next = async () => {
        foot.replaceChildren(loading("Loading…"));
        try {
          const d = await S.findPapers(q, x.sort, pageNo, x);
          if (id !== visit || mine !== turn) return;
          if (pageNo++ === 1) list.replaceChildren(d.items.length ? holder : el("p", { class: "status" }, "No papers match these filters."), foot);
          holder.append(...cards(d));
          foot.replaceChildren(d.more ? el("button", { type: "button", class: "button", onclick: next }, "Show more papers") : "");
        } catch (err) { if (id === visit && mine === turn) { if (pageNo === 1) list.replaceChildren(foot); foot.replaceChildren(problem(sorry(err), next)); } }
      };
      next();
    }
    form.addEventListener("submit", run);
    form.addEventListener("reset", () => { turn++; start(); });
    box.replaceChildren(el("div", { class: "head-row" }, el("h2", null, "Papers"), toggle), form, note ? el("p", { class: "muted small near-note" }, note) : "", list);
    start();
  }
  const sorry = (e) => (e && e.status === 429 ? "The free daily limit of OpenAlex is used up on this connection. It resets at midnight UTC." : "The paper databases did not answer.");

  const topicRow = (t) => el("li", null, el("a", { href: S.topicPath(t.title) }, el("span", { class: "s-text" }, el("span", { class: "s-name" }, t.name), el("span", { class: "s-desc" }, t.description))));
  const personRow = (p) => el("li", null, el("a", { href: route(p.title) }, portrait(p, "small"), el("span", { class: "s-text" }, el("span", { class: "s-name" }, p.title), el("span", { class: "s-desc" }, p.description))));
  // Topics, scientists and papers each keep their own section. What was typed decides which comes first.
  async function results(q, id, note) {
    describe(`${q} · ${CFG.SITE_NAME}`, { hidden: true });
    const body = el("div", null, loading("Searching…")), tabs = el("div", { class: "tabs", role: "group", "aria-label": "Show", hidden: true });
    main.replaceChildren(el("div", { class: "results wide" }, el("h1", null, "Search results"), el("p", { class: "muted" }, note || `For “${q}”`), tabs, body));
    const live = () => id === visit, sections = [];
    function show(k) {
      for (const s of sections) s.box.hidden = k !== "All" && s.name !== k;
      for (const b of tabs.children) b.setAttribute("aria-pressed", String(b.dataset.k === k));
    }
    function lay(list) {
      sections.splice(0, sections.length, ...list);
      tabs.hidden = list.length < 2;
      tabs.replaceChildren(...["All", ...list.map((s) => s.name)].map((k) => el("button", { type: "button", "data-k": k, onclick: () => show(k) }, k)));
      body.replaceChildren(...list.map((s) => s.box));
      show("All");
    }
    const [t, w, like] = await Promise.allSettled([S.exactTopic(q), S.search(q), S.similarTopics(q)]);
    if (!live()) return;
    const topic = t.value || null, who = w.value || { people: [], named: false, blocked: null };
    if (who.blocked && !topic) return body.replaceChildren(notScientist(who.blocked));
    const rest = (like.value || []).filter((x) => !topic || x.title !== topic.title), same = topic ? rest.filter((x) => S.norm(S.bareName(x.title)) === S.norm(S.bareName(topic.title))) : [], others = rest.filter((x) => !same.includes(x)), named = who.people.filter((p) => p.match === 0);
    const section = (name, ...kids) => ({ name, box: el("section", null, kids) });
    const topicList = (title, list) => [el("h2", null, title), el("ul", { class: "result-list topics-found" }, list.map(topicRow))];

    if (topic) {
      const text = el("p", null, topic.description), people = el("div"), papersBox = el("div", null, el("h2", null, "Papers"), loading("Searching papers…"));
      const list = [
        section("Topics", el("h2", null, "Topic"), el("article", { class: "paper-card best" }, el("h3", null, el("a", { href: S.topicPath(topic.title) }, topic.name)), text, el("p", { class: "p-cite" }, el("a", { href: S.topicPath(topic.title) }, "Read the full page"))),
          same.length > 0 && el("div", { class: "near" }, el("h3", null, `Other meanings of “${topic.name}”`), el("ul", { class: "result-list topics-found" }, same.slice(0, 5).map((x) => topicRow({ ...x, name: x.title })))),
          others.length > 0 && el("div", { class: "near" }, el("h3", null, "Similar topics"), el("ul", { class: "chips" }, others.slice(0, 10).map((x) => el("li", null, el("a", { href: S.topicPath(x.title) }, x.name)))))),
        section("Scientists", people), section("Papers", papersBox)];
      lay(list);
      S.opening(topic.title).then((x) => { if (x && live()) text.textContent = x; }).catch(() => {});
      people.append(el("h2", null, "Scientists"), loading("Finding the scientists behind this topic…"));
      topicPeople(topic.title).then((found) => {
        if (!live()) return;
        const all = found.slice(0, 12), called = named.filter((p) => !all.some((x) => x.title === p.title)).slice(0, 6);
        if (all.length || called.length) {
          people.replaceChildren(...(all.length ? [el("h2", null, "Scientists linked to this topic"), el("ul", { class: "result-list two-col" }, all.map(personRow))] : []),
            ...(called.length ? [el("h2", null, `Scientists named ${topic.name}`), el("ul", { class: "result-list two-col" }, called.map(personRow))] : []));
          return;
        }
        lay(sections.filter((s) => s.name !== "Scientists"));
      }).catch(() => { if (live()) lay(sections.filter((s) => s.name !== "Scientists")); });
      const load = () => S.topicPapers(topic, "cited", 1).then((d) => {
        if (!live()) return;
        if (d.items.length) return searchPapersBox(papersBox, q, id, { items: d.items.slice(0, 10), extra: () => d.extra() }, `Most cited papers with “${topic.name}” in the title.`);
        return S.papers(q).then((x) => { if (live()) searchPapersBox(papersBox, q, id, x); });
      }).catch((e) => { if (live()) papersBox.replaceChildren(el("h2", null, "Papers"), problem(sorry(e), load)); });
      load();
      return;
    }

    const peopleSection = who.people.length ? section("Scientists", el("h2", null, "Scientists"), el("ul", { class: "result-list" }, (named.length ? named : who.people).slice(0, 12).map(personRow))) : null;
    const topicSection = others.length ? section("Topics", topicList("Topics", others.slice(0, 8))) : null;
    if (named.length && S.wordCount(q) < 4) return lay([peopleSection, topicSection].filter(Boolean));

    const papersBox = el("div", null, el("h2", null, "Papers"), loading("Searching papers…"));
    lay([section("Papers", papersBox), topicSection, named.length ? peopleSection : null].filter(Boolean));
    const load = async () => {
      try {
        const d = await S.papers(q), found = d.items;
        if (!live()) return;
        if (!found.length && (topicSection || peopleSection)) return lay([topicSection, peopleSection].filter(Boolean));
        const best = found.length > 0 && (found[0].same >= 0.6 && S.wordCount(q) > 1 || /\d{4}/.test(q) && found[0].same === 1);
        searchPapersBox(papersBox, q, id, { ...d, best });
        if (!best && topicSection) lay([topicSection, ...sections.filter((s) => s !== topicSection)]);
      } catch (e) { if (live()) papersBox.replaceChildren(el("h2", null, "Papers"), problem(sorry(e), load)); }
    };
    load();
  }
  function notScientist(name) {
    return el("div", { class: "notice" }, el("h2", null, `${name} is not listed as a scientist`),
      el("p", null, `${CFG.SITE_NAME} covers science topics, scientists from every field and their papers. It has no pages for other people.`),
      el("p", null, el("a", { href: "/" }, "Go to the home page")));
  }

  /* ---------- scientist page ---------- */
  const person = (x) => (x.title ? el("a", { href: route(x.title) }, x.label) : x.label);
  const topic = (x) => { if (!x.title) return x.label; const a = out(wikiUrl(x.title), x.label); a.dataset.w = x.title; return a; };
  // Links that lead to a scientist or a science topic open inside the site.
  function relink(root, kindOf) {
    for (const a of root.querySelectorAll("a[data-w]")) {
      const k = kindOf(a.dataset.w);
      if (!k) continue;
      a.href = k.kind === "scientist" ? route(k.title) : S.topicPath(k.title);
      a.removeAttribute("target"); a.removeAttribute("rel"); delete a.dataset.w;
    }
  }
  const span = (x) => (x.start || x.end ? (x.start && x.end ? (x.start === x.end ? `${x.start}` : `${x.start}–${x.end}`) : x.start ? `From ${x.start}` : `Until ${x.end}`) : x.year ? String(x.year) : "");

  function shortList(items, limit, make, cls) {
    const ul = el("ul", { class: cls }, items.slice(0, limit).map(make));
    if (items.length <= limit) return [ul];
    const b = el("button", { type: "button", class: "text-button", onclick: () => { const at = ul.children.length; ul.append(...items.slice(limit).map(make)); b.remove(); const a = ul.children[at].querySelector("a"); if (a) a.focus(); } }, `Show all ${items.length}`);
    return [ul, b];
  }
  const block = (title, ...body) => el("section", { class: "block", "data-title": title }, el("h2", null, title), body);
  const dated = (inner) => (x) => el("li", null, inner(x), span(x) && el("span", { class: "when" }, ` (${span(x)})`));

  // The channel's own videos. YouTube is contacted only after a click.
  function videos(title, more = []) {
    const own = (CFG.VIDEOS && CFG.VIDEOS[title]) || [], list = [...own, ...more.filter((v) => !own.some((x) => x.id === v.id))];
    if (!list.length) return null;
    return block(list.length > 1 ? "Videos" : "Video", list.map((v) => {
      const play = el("button", { type: "button", class: "video-play" },
        el("span", { class: "video-icon", "aria-hidden": "true" }), el("span", null, el("span", { class: "video-title" }, v.title), el("span", { class: "s-desc" }, "Play the video by Relative Physics")));
      const box = el("div", { class: "video" }, play);
      play.addEventListener("click", () => {
        const player = el("iframe", { src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0`, title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: true });
        box.classList.add("playing"); box.replaceChildren(player); player.focus();
      });
      return el("div", null, box, el("p", { class: "source" }, out("https://www.youtube.com/watch?v=" + encodeURIComponent(v.id), "Watch on YouTube")));
    }));
  }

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
    return rows.length ? block("Key dates", el("table", { class: "wikitable" }, el("thead", null, el("tr", null, el("th", { scope: "col" }, "Date"), el("th", { scope: "col" }, "Event"))), el("tbody", null, rows.map(([d, t]) => el("tr", null, el("td", { class: "nowrap" }, d), el("td", null, t)))))) : null;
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
    return block("External links", el("ul", { class: "links" }, row.map(([l, h]) => el("li", null, out(h, l)))));
  }

  async function show(title, id) {
    const name = S.bareName(title.replace(/_/g, " "));
    // The server may have sent the introduction already: keep it until the full page is ready.
    const ready = main.querySelector("[data-ready]");
    if (ready) ready.removeAttribute("data-ready");
    else {
      describe(`${name} · ${CFG.SITE_NAME}`);
      main.replaceChildren(el("div", { class: "results" }, el("h1", null, name), loading("Reading Wikipedia…")));
    }
    let pg;
    try { pg = await S.page(title.replace(/_/g, " ")); }
    catch {
      if (id !== visit) return;
      const again = problem(ready ? "The rest of this page could not be loaded." : "Wikipedia did not answer.", () => show(title, id));
      if (ready) ready.append(again);
      else main.replaceChildren(el("div", { class: "results" }, el("h1", null, name), again));
      return;
    }
    if (id !== visit) return;
    if (!pg) return results(name, id, "There is no Wikipedia article with exactly this title.");
    if (pg.disambiguation) return results(name, id, "Several people share this name.");
    describe(`${pg.name} · ${CFG.SITE_NAME}`, { path: route(pg.title), text: `${pg.name}${pg.description ? ", " + pg.description : ""}: biography, key dates, awards, main work and papers with journal and arXiv links.` });

    // Scientists only. When the short description does not settle it, the facts are read first.
    if (!S.isScience(pg.description)) {
      let f;
      try { f = await S.facts(pg); } catch { if (id === visit) main.replaceChildren(el("div", { class: "results" }, el("h1", null, pg.name), problem("Wikidata did not answer.", () => show(title, id)))); return; }
      if (id !== visit) return;
      if (!f.human) return results(pg.name, id, `“${pg.title}” is an article about something other than a person. These results match your search.`);
      if (!f.scientist) describe(`${pg.name} · ${CFG.SITE_NAME}`, { hidden: true });
      if (!f.scientist) return main.replaceChildren(el("div", { class: "results" }, notScientist(pg.name)));
    }
    const bio = biography(pg), more = bio.splice(4);
    const bioBox = el("div", { class: "bio" }, bio.length ? bio : el("p", { class: "status" }, "Wikipedia has no introduction for this article."));
    if (more.length) { const b = el("button", { type: "button", class: "text-button", onclick: () => { b.replaceWith(...more); } }, "Read more"); bioBox.append(b); }
    const info = el("aside", { class: "infobox", "aria-label": `Facts about ${pg.name}` });
    const figure = el("figure", null, el("div", { class: "frame" }));
    info.append(el("p", { class: "info-name" }, pg.name), figure, loading("Reading Wikidata…"));
    const factsBox = el("div"), papers = el("div", { class: "papers-slot" }), end = el("div"), toc = el("nav", { class: "toc", "aria-label": "Contents" });
    main.replaceChildren(el("div", { class: "page" }, toc, el("article", { class: "person" },
      el("h1", null, pg.name), pg.description && el("p", { class: "role" }, pg.description), info, bioBox,
      el("p", { class: "source" }, "Text from ", out(wikiUrl(pg.title), "the Wikipedia article"), ", CC BY-SA 4.0."),
      factsBox, papers, end)));

    // Wikipedia already named the photo: no need to wait for Wikidata.
    const early = Boolean(pg.image && pg.thumb);
    if (early) setPhoto(pg, figure, null, id);
    const contents = () => {
      const heads = [...main.querySelectorAll(".person .block")];
      const jump = (label, target) => el("li", null, el("button", { type: "button", onclick: () => target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }) }, label));
      toc.replaceChildren(el("h2", null, "Contents"), el("ul", null, jump("Biography", main.querySelector(".person h1")), heads.map((h) => jump(h.dataset.title, h))));
    };
    const loadFacts = async () => {
      let f;
      try { f = await S.facts(pg); }
      catch {
        if (id !== visit) return;
        info.replaceChildren(info.firstChild, figure, problem("Wikidata did not answer.", () => { info.lastChild.replaceWith(loading("Reading Wikidata…")); loadFacts(); }));
        if (!early) setPhoto(pg, figure, null, id);
        return;
      }
      if (id !== visit) return;
      if (!f.human) return results(pg.name, id, `“${pg.title}” is an article about something other than a person. These results match your search.`);
      infoTable(info, figure, f);
      S.catalog().then((c) => { if (id === visit) relink(main, (t) => (c.byTitle.has(t) ? { kind: "topic", title: t } : null)); }).catch(() => {});
      if (!early) setPhoto(pg, figure, f, id);
      factsBox.replaceChildren(...[
        f.work.length && block("Main work", shortList(f.work, 10, (x) => el("li", null, topic(x), x.description && el("span", { class: "s-desc" }, ": " + x.description)), "bullets")),
        el("div", { class: "video-slot" }, videos(pg.title)), lineage(pg, f), keyDates(f),
        f.awards.length && block("Awards", shortList(f.awards, 12, dated(topic), "bullets two"))
      ].filter(Boolean));
      S.channel().then((all) => {
        const mine = all.filter((v) => v.pages.some((p) => S.norm(p) === S.norm("scientist/" + pg.title))), slot = factsBox.querySelector(".video-slot"), b = mine.length && videos(pg.title, mine);
        if (id === visit && slot && b) { slot.replaceChildren(b); contents(); }
      }).catch(() => {});
      papersSection(papers, pg, f, id, contents);
      end.replaceChildren(links(pg, f));
      contents();
    };
    loadFacts();
  }

  function infoTable(info, figure, f) {
    const list = (items, make, limit = 6) => items.length ? shortList(items, limit, make, "plain") : null;
    const at = (d, p) => d && [d.text, p && p.label ? [el("br"), p.label] : ""];
    const rows = [
      ["Born", at(f.birth, f.birthPlace)], ["Died", at(f.death, f.deathPlace)],
      ["Nationality", list(f.nationality, (x) => el("li", null, x.label))],
      ["Fields", list(f.fields, (x) => el("li", null, topic(x)))],
      ["Institutions", list(f.institutions, dated(topic))],
      ["Education", list(f.education, (x) => el("li", null, topic(x), (x.degree || span(x)) && el("span", { class: "when" }, ` (${[x.degree, span(x)].filter(Boolean).join(", ")})`)))],
      [f.advisors.length > 1 ? "Doctoral advisors" : "Doctoral advisor", list(f.advisors, (x) => el("li", null, person(x)))],
      ["Thesis", f.thesis && [el("i", null, f.thesis.title), f.thesis.year ? ` (${f.thesis.year})` : ""]]
    ].filter((r) => r[1]);
    info.replaceChildren(info.firstChild, figure, el("table", null, el("tbody", null, rows.map(([k, v]) => el("tr", null, el("th", { scope: "row" }, k), el("td", null, v))))));
  }

  async function setPhoto(pg, frame, f, id) {
    const link = CFG.PHOTO_LINKS && CFG.PHOTO_LINKS[pg.title], box = frame.querySelector(".frame"), blank = () => el("span", { class: "no-photo" }, silhouette(), el("small", null, "No free photo available"), link && el("small", null, out(link, "See a photo on Wikipedia")));
    const portraitOf = (src) => el("img", { src, alt: `Portrait of ${pg.name}`, width: pg.size && src === pg.thumb ? pg.size[0] : null, height: pg.size && src === pg.thumb ? pg.size[1] : null });
    const own = CFG.MY_PHOTOS && CFG.MY_PHOTOS[pg.title];
    const ready = !own && !f && pg.thumb ? portraitOf(pg.thumb) : null;
    if (ready) box.replaceChildren(ready);
    const p = await S.photo(pg, f).catch(() => null);
    if (id !== visit) return;
    if (!p) return box.replaceChildren(blank());
    const img = ready && p.src === pg.thumb ? ready : portraitOf(p.src);
    img.addEventListener("error", () => { box.replaceChildren(blank()); const c = frame.querySelector("figcaption"); if (c) c.remove(); }, { once: true });
    if (img !== ready) box.replaceChildren(img);
    if (p.credit) frame.append(el("figcaption", null, p.link ? out(p.link, p.credit) : p.credit));
  }

  /* ---------- papers ---------- */
  function paperRow(w, settled) {
    const extra = [
      w.doi && ["Journal", "https://doi.org/" + w.doi],
      w.arxiv && ["arXiv:" + w.arxiv, "https://arxiv.org/abs/" + w.arxiv],
      w.arxiv && ["PDF", "https://arxiv.org/pdf/" + w.arxiv],
      !w.arxiv && freeCopy(w) && [w.pdf ? "PDF" : "Free copy", freeCopy(w)],
      ...w.links.map((l) => [l.label, l.href])
    ].filter(Boolean);
    const cite = citeBox(w);
    return el("li", null,
      el("span", { class: "p-year" }, w.year || ""),
      el("div", { class: "p-body" },
        el("h3", null, titleOf(w)),
        el("p", { class: "p-meta" }, [w.authors, w.venue].filter(Boolean).map((x, i) => [i ? ". " : "", x])),
        w.why && el("p", { class: "p-meta" }, w.why.charAt(0).toUpperCase() + w.why.slice(1)),
        abstractOf(w),
        el("p", { class: "p-links" }, access(w, settled), extra.map(([l, h]) => out(h, l)), cite.button), cite.box),
      w.cited !== undefined && el("span", { class: "p-cited" }, el("b", null, count(w.cited)), w.cited === 1 ? " citation" : " citations"));
  }

  // Tabs that each hold one list of papers: { label, note, works(sort, page, filters), sorts, facets, url, urlText, empty }.
  function paperTabs(TABS, label, id) {
    const tabs = el("div", { class: "tabs", role: "tablist", "aria-label": label });
    const panels = TABS.map((t, i) => {
      const panel = el("div", { role: "tabpanel", id: "panel-" + i, "aria-labelledby": "tab-" + i, hidden: true });
      const tab = el("button", { type: "button", role: "tab", id: "tab-" + i, "aria-controls": panel.id, "aria-selected": "false", tabindex: "-1", onclick: () => pick(i) }, t.label);
      tabs.append(tab);
      return { ...t, panel, tab, sort: "cited", filters: {}, turn: 0 };
    });
    tabs.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const i = (panels.findIndex((p) => p.tab === document.activeElement) + d + panels.length) % panels.length;
      pick(i); panels[i].tab.focus();
    });
    function pick(i) {
      panels.forEach((p, k) => { p.panel.hidden = k !== i; p.tab.setAttribute("aria-selected", String(k === i)); p.tab.tabIndex = k === i ? 0 : -1; });
      if (!panels[i].turn) load(panels[i]);
    }
    function build(t) {
      t.list = el("div");
      const sorter = t.sorts && el("label", { class: "sort" }, "Sort by ", el("select", { onchange: (e) => { t.sort = e.target.value; load(t); } }, el("option", { value: "cited" }, "Most cited"), el("option", { value: "newest" }, "Newest")));
      if (t.facets) t.box = filterBox(t, () => load(t));
      t.bar = el("div", { class: "bar", hidden: true }, el("p", { class: "muted small" }, t.note || ""), el("div", { class: "bar-tools" }, t.box && t.box.toggle, sorter));
      t.panel.replaceChildren(t.bar, t.box ? t.box.form : "", t.list, t.url ? el("p", { class: "source" }, out(t.url, t.urlText)) : "");
    }
    async function load(t) {
      if (!t.list) build(t);
      const mine = ++t.turn, live = () => id === visit && mine === t.turn;
      let pageNo = 1, first;
      if (t.box) t.box.show();
      t.list.replaceChildren(loading("Loading papers…"));
      const list = el("ol", { class: "papers" }), foot = el("div", { class: "more" });
      // Some pages hold no confirmed paper: read on until one does.
      const nextPage = async () => { let d; do { d = await t.works(t.sort, pageNo++, t.filters); } while (!d.items.length && d.more && pageNo < 6); return d; };
      const moreButton = (d) => (d.more ? el("button", { type: "button", class: "button", onclick: next }, "Show more papers") : "");
      async function next() {
        foot.replaceChildren(loading("Loading…"));
        const at = pageNo;
        try {
          const d = await nextPage();
          if (!live()) return;
          const fresh = lateRows(d, paperRow, id);
          list.append(...fresh); foot.replaceChildren(moreButton(d));
          const a = fresh[0] && fresh[0].querySelector("a"); if (a) a.focus({ preventScroll: true });
        } catch { if (live()) { pageNo = at; foot.replaceChildren(problem("The next papers could not be loaded.", next)); } }
      }
      try { first = await nextPage(); }
      catch (e) { if (live()) t.list.replaceChildren(problem(sorry(e), () => load(t))); return; }
      if (!live()) return;
      const filtered = Object.values(t.filters).some(Boolean);
      if (first.items.length) t.bar.hidden = false;
      if (!first.items.length) return t.list.replaceChildren(el("p", { class: "status" }, filtered ? "No papers match these filters. " : t.empty || "No confirmed papers were found here.", filtered && el("button", { type: "button", class: "text-button", onclick: () => { t.filters = {}; load(t); } }, "Clear filters")));
      list.append(...lateRows(first, paperRow, id)); foot.append(moreButton(first));
      t.list.replaceChildren(list, foot);
    }
    return { nodes: [tabs, ...panels.map((p) => p.panel)], pick,
      // Used by the timeline and the co-author list: show only these papers.
      filter: (x) => { const t = panels[0]; t.filters = x; pick(0); load(t); if (t.box) t.box.open(); (t.panel.closest(".block") || t.panel).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } };
  }

  // Filters of the paper list on a scientist page. The choices come from the person's own papers.
  function filterBox(t, changed) {
    const form = el("form", { class: "filters", hidden: true, onsubmit: (e) => e.preventDefault() }), controls = {};
    let asked = false;
    const toggle = el("button", { type: "button", class: "button small-button", "aria-expanded": "false", onclick: () => (form.hidden ? open() : close()) });
    const set = (key, control, label) => { controls[key] = control; control.addEventListener("change", () => { t.filters = { ...t.filters, [key]: control.type === "checkbox" ? control.checked : control.value }; changed(); }); return field(label, control); };
    const show = () => {
      const n = Object.values(t.filters).filter(Boolean).length - (t.filters.from && t.filters.to ? 1 : 0);
      toggle.textContent = n ? `Filters (${n})` : "Filters";
      for (const [k, c] of Object.entries(controls)) if (c.type === "checkbox") c.checked = !!t.filters[k]; else if (c !== document.activeElement) c.value = t.filters[k] || "";
    };
    const close = () => { form.hidden = true; toggle.setAttribute("aria-expanded", "false"); };
    function open() {
      form.hidden = false; toggle.setAttribute("aria-expanded", "true"); t.bar.hidden = false;
      if (asked) return;
      asked = true;
      form.replaceChildren(loading("Loading filters…"));
      t.facets().then((x) => {
        const list = (a, name = (g) => g.label) => choose(a.map((g) => [g.id, `${name(g)} (${g.n})`]));
        form.replaceChildren(set("from", el("input", YEAR), "From year"), set("to", el("input", YEAR), "To year"),
          set("field", list(x.field), "Subject"), set("source", list(x.source), "Journal"), set("type", list(x.type, (g) => typeName(g.id)), "Type"), set("coauthor", list(x.coauthor), "Co-author"),
          el("label", { class: "f-check" }, (() => { const c = el("input", { type: "checkbox" }); set("free", c, ""); return c; })(), " Free full text only"),
          el("div", { class: "f-end" }, el("button", { type: "button", class: "text-button", onclick: () => { t.filters = {}; changed(); } }, "Clear")));
        show();
      }).catch((e) => { asked = false; form.replaceChildren(problem(sorry(e), open)); });
    }
    show();
    return { form, toggle, show, open };
  }

  function timelineBlock(bins, best, tabs) {
    const top = Math.max(...bins.map((b) => b.n)), every = Math.ceil(bins.length / 8);
    const name = (b) => (b.from === b.to ? String(b.from) : `${b.from}–${b.to}`);
    const chart = el("div", { class: "chart" }, bins.map((b, i) => {
      const text = `${name(b)}: ${b.n} paper${b.n === 1 ? "" : "s"}`;
      return el("button", { type: "button", class: "col", title: text, "aria-label": text, disabled: !b.n, onclick: () => tabs.filter({ from: b.from, to: b.to }) },
        el("span", { class: "col-bar", style: `height:${b.n ? Math.max(4, Math.round((b.n / top) * 90)) : 0}px` }), el("span", { class: "col-year" }, i % every === 0 ? b.from : ""));
    }));
    const steps = [...best].sort((a, b) => a.year - b.year);
    return block("Research timeline", el("p", { class: "muted small" }, "Papers in each period, as counted by OpenAlex. Select a bar to see them."), chart,
      steps.length > 0 && [el("p", { class: "sub" }, "Most cited papers, in the order they appeared"), el("ol", { class: "steps" }, steps.map((w) => el("li", null, el("span", { class: "p-year" }, w.year), el("span", null, titleOf(w), el("span", { class: "s-desc" }, ` · ${count(w.cited)} citations`)))))]);
  }
  function coauthorBlock(people, tabs) {
    return block("Co-authors", shortList(people, 12, (x) => el("li", null, x.title ? el("a", { href: route(x.title) }, x.label) : x.label, " ",
      el("button", { type: "button", class: "text-button count", "aria-label": `Show ${x.n === 1 ? "the paper" : x.n + " papers"} with ${x.label}`, onclick: () => tabs.filter({ coauthor: x.id }) }, `${x.n} paper${x.n === 1 ? "" : "s"}`)), "coauthors"));
  }

  async function papersSection(slot, pg, f, id, contents) {
    const body = el("div", null, loading("Confirming which papers belong to this person…")), explore = el("div");
    slot.replaceChildren(explore, block("Papers", body));
    const scholar = () => out(f.ids.scholar ? `https://scholar.google.com/citations?user=${encodeURIComponent(f.ids.scholar)}` : `https://scholar.google.com/scholar?q=author%3A%22${encodeURIComponent(pg.name)}%22`, "Search Google Scholar");
    let who;
    try { who = await S.identify(pg, f); }
    catch (e) { if (id === visit) body.replaceChildren(problem(sorry(e), () => papersSection(slot, pg, f, id, contents))); return; }
    if (id !== visit) return;
    const { oa, insp } = who, people = oa ? S.coauthors(oa, pg, f).catch(() => []) : Promise.resolve([]);
    const note = `Only papers with ${pg.name} as an author.`, urlText = "See the author's profile at the source";
    const TABS = [
      oa && { label: "All papers", sorts: true, note, url: oa.url, urlText, works: (sort, n, x) => S.openalexWorks(oa, sort, n, pg, f, x), facets: async () => ({ ...await S.facets(oa, f), coauthor: await people }) },
      insp && { label: "INSPIRE-HEP", sorts: true, note, url: insp.url, urlText, works: (sort, n) => S.inspireWorks(insp, sort, n, pg, f) },
      !(f.death && f.death.year < 1991) && (oa || insp) && { label: "arXiv preprints", note: "Newest first.", empty: "No arXiv preprints by this person were found.", url: `https://arxiv.org/search/?searchtype=author&query=${encodeURIComponent(pg.name)}`, urlText: "Search this author on arXiv", works: (sort, n) => S.arxivWorks(who, n) }
    ].filter(Boolean);
    if (!TABS.length) return body.replaceChildren(el("p", null, `No papers are listed, because none could be confirmed as written by ${pg.name}. `, scholar(), "."));
    const tabs = paperTabs(TABS, "Source of papers", id);
    body.replaceChildren(...tabs.nodes);
    tabs.pick(0);
    if (!oa) return;

    const [bins, best, partners] = await Promise.all([S.timeline(oa, f).catch(() => []), S.openalexWorks(oa, "cited", 1, pg, f, {}).then((d) => d.items.filter((w) => w.cited > 0 && w.year).slice(0, 8)).catch(() => []), people]);
    if (id !== visit) return;
    const draw = () => { explore.replaceChildren(...[bins.length > 1 && timelineBlock(bins, best, tabs), partners.length > 0 && coauthorBlock(partners, tabs)].filter(Boolean)); contents(); };
    draw();
    S.linkPeople(partners, pg, f).then(() => { if (id === visit && partners.some((x) => x.title)) { const old = explore.querySelector('[data-title="Co-authors"]'); if (old) old.replaceWith(coauthorBlock(partners, tabs)); contents(); } }).catch(() => {});
  }

  /* ---------- a paper's own page ---------- */
  async function showPaper(key, id) {
    describe(`Paper · ${CFG.SITE_NAME}`, { hidden: true });
    main.replaceChildren(el("div", { class: "results" }, loading("Loading the paper…")));
    let w;
    try { w = await S.paper(key); }
    catch (e) { if (id === visit) main.replaceChildren(el("div", { class: "results" }, problem(sorry(e), () => showPaper(key, id)))); return; }
    if (id !== visit) return;
    if (!w) return main.replaceChildren(el("div", { class: "results" }, el("div", { class: "notice" }, el("h2", null, "This paper was not found"), el("p", null, el("a", { href: "/" }, "Go to the home page")))));
    const plain = w.title.replace(/<[^>]+>/g, "");
    describe(`${plain} · ${CFG.SITE_NAME}`, { hidden: true });
    const names = w.names.map((n) => { const [a, b] = n.split(/,\s+/); return b && !/^(jr|sr|ii|iii)\.?$/i.test(b) ? `${b} ${a}` : n; });
    const cite = citeBox(w);
    const head = (x, settled) => {
      const go = [x.arxiv && ["Read the PDF", "https://arxiv.org/pdf/" + x.arxiv], !x.arxiv && freeCopy(x) && [x.pdf ? "Read the PDF" : "Read the full text", freeCopy(x)], x.doi && ["Journal", "https://doi.org/" + x.doi], x.arxiv && ["arXiv:" + x.arxiv, "https://arxiv.org/abs/" + x.arxiv], ...x.links.map((l) => [l.label, l.href])].filter(Boolean);
      return el("div", { class: "paper-head" }, el("p", { class: "p-links" }, access(x, settled), go.map(([l, h]) => out(h, l)), cite.button), cite.box,
        x.abstract ? [el("h2", null, "Abstract"), el("p", { class: "abstract" }, rich(x.abstract))] : null);
    };
    let top = head(w, false);
    const tabs = paperTabs([
      { label: "Cited by", sorts: true, note: "Papers that cite this one. A citation does not always mean that a paper builds on it.", empty: "No later papers that cite this one are recorded.", works: (sort, n) => S.citing(w, sort, n) },
      { label: "References", note: "Papers that this one cites. Lists for older papers are often incomplete.", empty: "No references are recorded for this paper.", works: (sort, n) => S.references(w, sort, n) },
      w.id && { label: "Related papers", note: "Papers on the same topic that share references or an author with this one.", empty: "No related papers were found.", works: () => S.related(w) }
    ].filter(Boolean), "Connections of this paper", id);
    main.replaceChildren(el("article", { class: "results paper-page" }, el("h1", null, rich(w.title)),
      el("p", { class: "p-by" }, names.slice(0, 12).join(", ") + (names.length > 12 ? ` and ${names.length - 12} others` : "")),
      el("p", { class: "muted" }, [w.venue, w.year].filter(Boolean).join(", "), w.cited ? ` · ${count(w.cited)} citation${w.cited === 1 ? "" : "s"}` : "", w.topic ? ` · ${w.topic.label}` : ""),
      top, el("div", { class: "paper-lists" }, tabs.nodes)));
    tabs.pick(0);
    w.extra().then((x) => { if (id === visit) { const now = head(x || w, true); top.replaceWith(now); top = now; } }).catch(() => {});
  }

  /* ---------- news, videos, topics, papers and scientists pages ---------- */
  const when = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");
  function newsList(items) {
    return el("ul", { class: "news" }, items.map((x) => el("li", null, el("h3", null, out(x.link, x.title)), x.text && el("p", null, x.text), el("p", { class: "s-desc" }, [x.source, when(x.date)].filter(Boolean).join(" · ")))));
  }
  function videoGrid(items) {
    return el("ul", { class: "videos" }, items.map((v) => el("li", null, el("a", { href: "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id), target: "_blank", rel: "noopener" },
      el("img", { src: `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg`, alt: "", width: "320", height: "180", loading: "lazy", referrerpolicy: "no-referrer" }), el("span", null, v.title)))));
  }
  const pageHead = (title, text) => [el("h1", null, title), text && el("p", { class: "muted" }, text)];
  const standard = (path, title, text) => describe(`${title} · ${CFG.SITE_NAME}`, { path, text });

  function newsPage(id) {
    standard("/news", "Research news", "New research from every science, from Phys.org, ScienceDaily and NASA, and the newest papers on arXiv.");
    const TABS = [["physics", "Physics"], ["space", "Space"], ["math", "Mathematics"], ["chemistry", "Chemistry"], ["biology", "Biology"], ["health", "Health"], ["earth", "Earth"], ["technology", "Technology"], ["arxiv", "New papers"]], box = el("div");
    let turn = 0;
    const choices = el("div", { class: "tabs many", role: "group", "aria-label": "Kind of news" }, TABS.map(([k, l]) => el("button", { type: "button", "data-k": k, "aria-pressed": "false", onclick: () => pick(k) }, l)));
    const live = (mine) => id === visit && mine === turn;
    async function pick(k) {
      const mine = ++turn;
      for (const b of choices.children) b.setAttribute("aria-pressed", String(b.dataset.k === k));
      if (k === "arxiv") return preprints(mine, "relativity");
      box.replaceChildren(loading("Loading news…"));
      try {
        const d = await S.news(k);
        if (live(mine)) box.replaceChildren(d.items.length ? newsList(d.items) : el("p", { class: "status" }, "There is no news here right now."), el("p", { class: "source" }, "Headlines and summaries belong to the sites named under them. Each link opens the full article there."));
      } catch { if (live(mine)) box.replaceChildren(problem("The news sites did not answer.", () => pick(k))); }
    }
    async function preprints(mine, field) {
      const list = el("div", null, loading("Loading new papers…"));
      const select = el("select", { onchange: (e) => preprints(++turn, e.target.value) }, [["relativity", "Relativity and gravity"], ["cosmology", "Cosmology"], ["particles", "Particles and strings"], ["quantum", "Quantum physics"], ["mathematics", "Mathematical physics and geometry"]].map(([v, l]) => el("option", { value: v, selected: v === field }, l)));
      box.replaceChildren(el("div", { class: "bar" }, el("p", { class: "muted small" }, "Preprints from arXiv, not yet peer reviewed."), el("label", { class: "sort" }, "Field ", select)), list);
      try {
        const d = await S.preprints(field);
        if (!live(mine)) return;
        list.replaceChildren(d.items.length ? el("ul", { class: "news" }, d.items.map((x) => el("li", null, el("h3", null, out("https://arxiv.org/abs/" + x.id, rich(x.title.replace(/</g, "&lt;")))), el("p", { class: "s-desc" }, [x.authors, when(x.date)].filter(Boolean).join(" · ")),
          el("details", null, el("summary", null, "Abstract"), el("p", null, rich(x.abstract.replace(/</g, "&lt;")))), el("p", { class: "p-links" }, out("https://arxiv.org/abs/" + x.id, "arXiv:" + x.id), out("https://arxiv.org/pdf/" + x.id, "PDF"))))) : el("p", { class: "status" }, "arXiv announced no new papers today. It does not announce papers on Saturdays, Sundays and some holidays."));
      } catch { if (live(mine)) list.replaceChildren(problem("arXiv did not answer.", () => preprints(++turn, field))); }
    }
    main.replaceChildren(el("div", { class: "results wide" }, pageHead("Research news", "New research from trusted sources, updated through the day."), choices, box));
    pick("physics");
  }

  async function videosPage(id) {
    standard("/videos", "Videos", "Physics videos by Relative Physics.");
    const box = el("div", null, loading("Loading videos…"));
    main.replaceChildren(el("div", { class: "results wide" }, pageHead("Videos", "By Relative Physics. Each one opens on YouTube."), box));
    const feed = await S.channel().catch(() => []);
    if (id !== visit) return;
    const older = Object.values(CFG.VIDEOS || {}).flat().filter((v) => !feed.some((x) => x.id === v.id));
    const long = [...feed.filter((v) => !v.short), ...older], short = feed.filter((v) => v.short);
    box.replaceChildren(...[long.length > 0 && el("section", null, el("h2", null, "Videos"), videoGrid(long)), short.length > 0 && el("section", null, el("h2", null, "Shorts"), videoGrid(short)), safe(CFG.YOUTUBE_URL) && el("p", { class: "source" }, out(CFG.YOUTUBE_URL, "See all videos on YouTube"))].filter(Boolean));
  }

  const paperLink = (p) => "/paper/" + encodeURIComponent(p.doi).replace(/%2F/g, "/");
  const landmark = (p) => el("li", null, el("span", { class: "p-year" }, p.year), el("div", null, el("h3", null, el("a", { href: paperLink(p) }, p.title)), el("p", { class: "p-meta" }, p.authors), el("p", null, p.note)));
  const failed = (again) => main.replaceChildren(el("div", { class: "results" }, problem("This page could not be loaded.", again)));

  const topicChips = (list) => el("ul", { class: "chips" }, list.map((t) => el("li", null, el("a", { href: S.topicPath(t.title), title: t.description || null }, t.name))));
  const isField = (c, slug) => c.fields.find((f) => f.slug === slug);
  // Typing narrows the whole list of topics at once.
  function topicFinder(c, rest) {
    const found = el("div", { hidden: true }), input = el("input", { type: "search", id: "topic-filter", placeholder: "Find a topic, for example entropy", autocomplete: "off", spellcheck: "false" });
    input.addEventListener("input", () => {
      const q = S.norm(input.value).split(" ").filter(Boolean);
      found.hidden = !q.length; rest.hidden = !!q.length;
      if (!q.length) return;
      const hits = c.all.filter((t) => { const x = S.norm(t.name + " " + t.title); return q.every((w) => x.includes(w)); });
      found.replaceChildren(...c.fields.map((f) => [f, hits.filter((t) => t.field === f)]).filter((x) => x[1].length).map(([f, l]) => el("section", null, el("h2", null, f.title), topicChips(l))),
        el("p", { class: "status" }, hits.length ? "Not what you need? " : "This topic is not in the list. ", el("a", { href: searchRoute(input.value.trim()) }, `Search all of science for “${input.value.trim()}”`)));
    });
    return [el("div", { class: "topic-filter" }, el("label", { class: "visually-hidden", for: "topic-filter" }, "Find a topic"), input), found, rest];
  }
  async function topicsPage(id, slug) {
    let c; try { c = await S.catalog(); } catch { if (id === visit) failed(() => topicsPage(id, slug)); return; }
    if (id !== visit) return;
    const f = slug && isField(c, slug);
    if (slug && !f) return navigate("/topics");
    if (!f) {
      standard("/topics", "Topics", "Topics from every science, each with a full explanation, key scientists and papers.");
      const rest = el("div", null, el("ul", { class: "cards" }, c.fields.map((x) => el("li", null, el("a", { href: "/topics/" + x.slug }, el("span", { class: "s-name" }, x.title), el("span", { class: "s-desc" }, x.groups.map((g) => g.title).slice(0, 4).join(", ")))))),
        el("section", null, el("h2", null, "Start here"), el("p", { class: "muted small" }, "Guides with landmark papers and sources."), topicChips(c.guides.map((g) => c.byTitle.get(g.wiki) || { title: g.wiki, name: g.title }))));
      return main.replaceChildren(el("div", { class: "results wide" }, pageHead("Topics", "Choose a field of science, or type the name of a topic."), topicFinder(c, rest)));
    }
    standard("/topics/" + f.slug, f.title, `Topics in ${f.title.toLowerCase()}, each with a full explanation, key scientists and papers.`);
    main.replaceChildren(el("div", { class: "results wide" }, el("p", { class: "crumb" }, el("a", { href: "/topics" }, "Topics")), pageHead(f.title), topicFinder(c, el("div", null, f.groups.map((g) => el("section", null, el("h2", null, g.title), topicChips(g.topics))),
      el("section", null, el("h2", null, "Other fields"), el("ul", { class: "chips" }, c.fields.filter((x) => x !== f).map((x) => el("li", null, el("a", { href: "/topics/" + x.slug }, x.title)))))))));
  }

  /* ---------- a topic's full page ---------- */
  const SKIP_PART = /^(see also|references|notes|footnotes|citations|sources|bibliography|further reading|external links|notes and references|references and notes|explanatory notes|general references|cited sources|works cited|general and cited references|literature|primary sources|secondary sources|academic journals and conferences|magazines?|journals?)$/i;
  const SKIP_BLOCK = ".hatnote,.navbox,.sidebar,.infobox,.metadata,.toc,.ambox,.mw-empty-elt,.noprint,.reflist,.refbegin,.portalbox,.sistersitebox,.side-box,.shortdescription,.quotebox,.gallery,.navigation-not-searchable,style,script,link,meta,audio,video,.thumb.tmulti,.locmap,.vertical-navbox";
  function articlePicture(n) {
    const img = n.querySelector("img"), src = img && (img.getAttribute("src") || "").replace(/^\/\//, "https://"), w = img && Number(img.getAttribute("width")), h = img && Number(img.getAttribute("height"));
    // Pictures stored on the English Wikipedia itself are often not free, so only Wikimedia Commons is used.
    if (!src || !/^https:\/\/[a-z]+\.wikimedia\.org\/wikipedia\/commons\//.test(src) || w < 90) return null;
    const file = (n.querySelector("a[href*='File:']") || { getAttribute: () => "" }).getAttribute("href").match(/File:([^?#]+)/), cap = n.querySelector("figcaption, .thumbcaption");
    const words = cap ? [...cap.childNodes].flatMap(cleanNode) : [];
    return el("figure", { class: "art-fig" }, el("img", { src, width: w, height: h || null, alt: (cap && cap.textContent.trim().slice(0, 160)) || "", loading: "lazy", decoding: "async" }),
      el("figcaption", null, words, " ", file && out("https://commons.wikimedia.org/wiki/File:" + file[1], "Picture credit")));
  }
  function articleList(n) {
    return el(n.localName, null, [...n.children].filter((li) => li.localName === "li").map((li) => el("li", null, [...li.childNodes].flatMap((k) => (k.nodeType === 1 && /^(ul|ol|dl)$/.test(k.localName) ? [k.localName === "dl" ? articleIndent(k) : articleList(k)] : cleanNode(k))))));
  }
  const articleIndent = (n) => el("div", { class: "indent" }, [...n.children].flatMap((d) => (d.localName === "dt" ? [el("p", null, el("b", null, [...d.childNodes].flatMap(cleanNode)))] : [...d.childNodes].some((k) => k.nodeType === 1 && /^(ul|ol|dl|p|div|figure)$/.test(k.localName)) ? articleBlocks(d) : [el("p", null, [...d.childNodes].flatMap(cleanNode))])));
  function articleTable(n) {
    const rows = [...n.querySelectorAll("tr")].filter((x) => x.closest("table") === n);
    if (!rows.length || rows.length > 80 || n.querySelector("table")) return null;
    const cap = n.querySelector("caption");
    return el("div", { class: "table-wrap", tabindex: "0" }, el("table", { class: "wikitable" }, cap && el("caption", null, [...cap.childNodes].flatMap(cleanNode)), el("tbody", null, rows.map((x) => el("tr", null, [...x.children].filter((c) => /^t[hd]$/.test(c.localName)).map((c) => el(c.localName, { colspan: c.getAttribute("colspan"), rowspan: c.getAttribute("rowspan") }, [...c.childNodes].flatMap((k) => (k.nodeType === 1 && /^(ul|ol)$/.test(k.localName) ? [articleList(k)] : cleanNode(k))))))))));
  }
  function articleBlocks(root) {
    const made = [];
    let loose = [];
    const flush = () => { const p = el("p", null, loose.flatMap(cleanNode)); loose = []; if (p.textContent.trim()) made.push(tidyText(p)); };
    for (const n of root.childNodes) {
      if (n.nodeType === 3 || (n.nodeType === 1 && (T_OK.test(n.localName) || /^(a|span|br|code|small)$/.test(n.localName)))) { if (n.nodeType === 1 && n.matches(SKIP_BLOCK)) continue; loose.push(n); continue; }
      if (n.nodeType !== 1) continue;
      flush();
      if (n.matches(SKIP_BLOCK)) continue;
      const tag = n.localName, head = /^h[3-6]$/.test(tag) ? n : n.matches(".mw-heading") ? n.querySelector("h3,h4,h5,h6") : null;
      if (head) { made.push(el(head.localName === "h3" ? "h3" : "h4", null, head.textContent.trim())); continue; }
      if (tag === "p") { const p = tidyText(el("p", null, [...n.childNodes].flatMap(cleanNode))); if (p.textContent.trim()) made.push(p); }
      else if (/^(ul|ol)$/.test(tag)) made.push(articleList(n));
      else if (tag === "dl") made.push(articleIndent(n));
      else if (tag === "figure" || n.matches(".thumb")) { const f = articlePicture(n); if (f) made.push(f); }
      else if (tag === "blockquote") made.push(el("blockquote", null, articleBlocks(n)));
      else if (tag === "table") { const t = n.matches(".wikitable") && articleTable(n); if (t) made.push(t); }
      else if (tag === "pre" || n.matches(".mw-highlight")) made.push(el("pre", { class: "code" }, n.textContent.trim()));
      else if (/^(div|section|center)$/.test(tag)) made.push(...articleBlocks(n));
    }
    flush();
    return made;
  }
  // The article cut at its main headings: [{ title, blocks }]. "See also" is returned apart.
  function articleParts(doc) {
    const root = doc.querySelector(".mw-parser-output") || doc.body, parts = [{ title: "", box: doc.createElement("div") }];
    const also = [];
    for (const n of [...root.childNodes]) {
      const h = n.nodeType === 1 ? (n.localName === "h2" ? n : n.matches(".mw-heading") ? n.querySelector("h2") : null) : null;
      if (h) parts.push({ title: h.textContent.replace(/\[edit\]/, "").trim(), box: doc.createElement("div") });
      else parts[parts.length - 1].box.append(n);
    }
    const see = parts.find((p) => /^see also$/i.test(p.title));
    if (see) for (const a of see.box.querySelectorAll("li > a:first-of-type, li > i > a")) { const t = S.wikiTitle(a); if (t) also.push(t); }
    return { lead: articleBlocks(parts[0].box), parts: parts.slice(1).filter((p) => p.title && !SKIP_PART.test(p.title)).map((p) => ({ title: p.title, blocks: articleBlocks(p.box) })).filter((p) => p.blocks.some((b) => !/^h[34]$/.test(b.localName))), also };
  }
  // Scientists named in the article, most often mentioned first.
  const mentions = (doc, kindOf) => {
    const text = " " + S.norm(doc.body.textContent) + " ", seen = new Map();
    let at = 0;
    for (const a of doc.querySelectorAll("a[href]")) {
      if (a.closest(".navbox,.reflist,.sidebar,.refbegin,.reference,.metadata")) continue;
      const t = S.wikiTitle(a), k = t && kindOf(t);
      if (k && k.kind === "scientist" && !seen.has(k.title)) { const last = S.norm(S.bareName(k.title)).split(" ").pop(); seen.set(k.title, { ...k, at: at++, n: text.split(" " + last + " ").length }); }
    }
    return [...seen.values()].sort((a, b) => b.n - a.n || a.at - b.at);
  };
  async function topicPeople(title) {
    const [pg, kindOf] = await Promise.all([S.article(title), S.linksOf(title)]);
    const list = pg ? mentions(pg.doc, kindOf).slice(0, 12) : [];
    const photos = list.length ? await S.homePeople(list.map((p) => p.title)).catch(() => []) : [];
    return list.map((p, i) => ({ ...p, thumb: photos[i] && photos[i].thumb }));
  }

  // Our own articles (content/*.md, built into data/articles): formulas, links and source numbers inside the text.
  function ownText(text, sources) {
    return text.split(/(\*\*[^*]+\*\*|\*[A-Z][^*$[\]]+\*|\$[^$]+\$|\[\[[^\]]+\]\]|\s*\[\d+\])/).map((t) => {
      let m;
      if ((m = t.match(/^\$([^$]+)\$$/))) return mathInto(el("span"), m[1]);
      if ((m = t.match(/^\*([^*]+)\*$/))) return el("i", null, m[1]);
      if ((m = t.match(/^\*\*(.+)\*\*$/))) return el("b", null, ownText(m[1], sources));
      if ((m = t.match(/^\s*\[(\d+)\]$/))) return el("sup", null, out(sources[m[1] - 1].url, `[${m[1]}]`));
      if ((m = t.match(/^\[\[(s:)?([^|\]]+)\|?([^\]]*)\]\]$/))) return el("a", { href: m[1] ? route(m[2]) : S.topicPath(m[2]) }, m[3] || m[2]);
      return t;
    });
  }
  function ownBlocks(body, sources) {
    const t = (x) => ownText(x, sources);
    return body.map((b) => {
      if (b.p) return el("p", null, t(b.p));
      if (b.h) return el("h3", null, b.h);
      if (b.eq) return el("div", { class: "own-eq" }, mathInto(el("div"), b.eq, true));
      if (b.ol) return el("ol", { class: "own-ol", start: b.start }, b.ol.map((x) => el("li", null, t(x))));
      if (b.ul) return el("ul", null, b.ul.map((x) => el("li", null, t(x))));
      if (b.table) return el("div", { class: "table-wrap" }, el("table", { class: "wikitable" }, el("thead", null, el("tr", null, b.table[0].map((x) => el("th", { scope: "col" }, t(x))))), el("tbody", null, b.table.slice(1).map((r) => el("tr", null, r.map((x) => el("td", null, t(x))))))));
      if (b.img) return el("div", { class: b.img.length > 1 ? "own-pair" : null }, b.img.map((i) => el("figure", { class: "own-fig own-photo" + (i.h / i.w > .9 ? " square" : "") }, el("img", { src: i.src, width: i.w, height: i.h, alt: i.cap, loading: "lazy", decoding: "async", class: i.white ? "white" : null }),
        el("figcaption", null, i.cap, el("span", { class: "credit" }, "Image: " + i.by + ", ", i.lic[1] ? out(i.lic[1], i.lic[0]) : i.lic[0].toLowerCase(), ", ", out("https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(i.file.replace(/ /g, "_")), "Wikimedia Commons"))))));
      const pic = document.importNode(new DOMParser().parseFromString(b.svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '), "image/svg+xml").documentElement, true);
      pic.setAttribute("aria-label", b.cap);
      return el("figure", { class: "own-fig" }, pic, el("figcaption", null, b.cap));
    });
  }

  async function topicPage(slug, id) {
    const again = () => topicPage(slug, id), notice = (head, ...kids) => { describe(`${head} · ${CFG.SITE_NAME}`, { hidden: true }); main.replaceChildren(el("div", { class: "results" }, el("div", { class: "notice" }, el("h2", null, head), kids))); };
    if (!main.querySelector("[data-ready]")) main.replaceChildren(el("div", { class: "results" }, loading("Loading the topic…")));
    let c; try { c = await S.catalog(); } catch { if (id === visit) failed(again); return; }
    if (id !== visit) return;
    const guide = c.guides.find((g) => g.slug === slug) || c.guide.get(slug.replace(/_/g, " ")), title = guide ? guide.wiki : slug.replace(/_/g, " ");
    let pg = null, lost = null, own = null;
    const ownSlug = guide ? guide.article && guide.slug : c.own[title];
    if (ownSlug) own = await S.ownArticle(ownSlug).catch(() => null);
    if (!own) try { pg = await S.article(title); } catch (e) { lost = e; }
    if (id !== visit) return;
    if (lost && !guide) {
      const ready = main.querySelector("[data-ready]"); // the introduction the server wrote stays readable
      if (!ready) return failed(again);
      ready.querySelectorAll(".status").forEach((n) => n.remove());
      return ready.append(problem("The rest of this page could not be loaded.", again));
    }
    if (!pg && !guide && !own) return notice("There is no topic with this name", el("p", null, el("a", { href: searchRoute(title) }, `Search for “${title}”`), " or ", el("a", { href: "/topics" }, "see all topics"), "."));
    if (pg && pg.person) return navigate(route(pg.title));
    if (pg && !guide && pg.disambiguation) return navigate(searchRoute(S.bareName(pg.title)));
    if (pg && !guide && !pg.science) return notice(`“${pg.title}” is not a science topic`, el("p", null, `${CFG.SITE_NAME} covers science only. `, el("a", { href: "/topics" }, "See all topics"), "."));

    const name = guide ? guide.title : own ? S.bareName(own.title) : pg.name, path = S.topicPath(pg ? pg.title : title), about = own ? own.summary : guide ? guide.summary : pg.description, entry = (pg && pg.entry) || c.byTitle.get(title), field = entry && entry.field;
    const parts = pg ? articleParts(pg.doc) : { lead: [], parts: [], also: [] };
    describe(`${name} · ${CFG.SITE_NAME}`, { path, text: `${name}${about ? ": " + about : ""}. A full explanation with key scientists and papers.`.replace(/\.\./g, ".") });
    const mark = (n) => el("sup", null, out(guide.sources[n - 1].url, `[${n}]`));
    const block2 = (head, ...kids) => el("section", { class: "block", "data-title": head }, el("h2", null, head), kids);
    const wide = false; // every section starts closed, the introduction is always visible
    const long = (p) => el("details", { class: "block part", "data-title": p.title, open: wide }, el("summary", null, el("h2", null, p.title)), el("div", { class: "part-in" }, p.blocks));
    const source = pg && el("p", { class: "source" }, "Text from ", out(wikiUrl(pg.title), "the Wikipedia article"), ", CC BY-SA 4.0.");
    const videoBox = el("div"), peopleBox = el("div"), paperBox = el("div"), newsBox = el("div"), alsoBox = el("div"), toc = el("nav", { class: "toc", "aria-label": "Contents" });
    const picture = pg && pg.thumb && /\/wikipedia\/commons\//.test(pg.thumb) ? el("figure", { class: "art-fig lead-fig" }, el("img", { src: pg.thumb, width: pg.size[0], height: pg.size[1], alt: "" }), el("figcaption", null, out("https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(pg.image), "Picture credit"))) : null;
    const allParts = (open) => el("button", { type: "button", class: "text-button", onclick: (e) => { const all = [...main.querySelectorAll("details.part")], now = all.some((d) => !d.open); all.forEach((d) => { d.open = now; }); e.target.textContent = now ? "Close all sections" : "Open all sections"; } }, open ? "Close all sections" : "Open all sections");
    const buttons = parts.parts.length > 2 && el("p", { class: "all-parts" }, allParts(wide));
    main.replaceChildren(el("div", { class: "page" }, toc, el("article", { class: "person topic" },
      field && el("p", { class: "crumb" }, el("a", { href: "/topics" }, "Topics"), " / ", el("a", { href: "/topics/" + field.slug }, field.title)),
      el("h1", null, name), about && el("p", { class: "role" }, about),
      own && own.lead && el("div", { class: "own own-lead" }, ownBlocks(own.lead, own.sources)),
      own && el("p", { class: "all-parts" }, allParts(false)),
      own && own.sections.map((s) => el("details", { class: "block part own-part", "data-title": s.title }, el("summary", null, el("h2", null, s.title)), el("div", { class: "part-in own" }, ownBlocks(s.body, own.sources)))),
      guide && !own && guide.sections.map((s) => block2(s.title, s.text.map((p) => el("p", null, p.text, p.refs.map(mark))))),
      parts.lead.length > 0 && (guide ? block2("Overview", picture, parts.lead) : el("div", { class: "art-lead" }, picture, parts.lead)),
      buttons, parts.parts.map(long), source, videoBox, peopleBox, paperBox, newsBox, alsoBox,
      (guide || own) && block2("Sources", el("ol", { class: "sources" }, (own || guide).sources.map((s) => el("li", null, out(s.url, s.label))))))));
    const contents = () => {
      if (id !== visit) return;
      const to = (label, target) => el("li", null, el("button", { type: "button", onclick: () => { if (target.localName === "details") target.open = true; target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } }, label));
      toc.replaceChildren(el("h2", null, "Contents"), el("ul", null, to("Top", main.querySelector("h1")), [...main.querySelectorAll("article > .block, article > div > .block")].map((b) => to(b.dataset.title, b))));
    };
    contents();

    const known = Object.values(CFG.VIDEOS || {}).flat(), mine = ["topic/" + S.norm(slug), "topic/" + S.norm(pg ? pg.title : title)];
    S.channel().catch(() => []).then((feed) => {
      const v = [...feed, ...known.filter((x) => !feed.some((y) => y.id === x.id))].filter((x) => (guide && guide.videos.includes(x.id)) || (x.pages || []).some((p) => mine.includes("topic/" + S.norm(p.replace(/^topic\//, "")))));
      if (id === visit && v.length) { videoBox.replaceChildren(block2(v.length > 1 ? "Videos" : "Video", videoGrid(v))); contents(); }
    });
    const setPeople = (list) => { if (list.length) { peopleBox.replaceChildren(block2("Key scientists", el("ul", { class: "nodes start" }, list.map((n) => el("li", null, el("a", { href: route(n) }, S.bareName(n))))))); contents(); } };
    if (guide || own) setPeople(guide ? guide.people : own.people);
    const t = { title: pg ? pg.title : title, name: entry ? entry.name : pg ? pg.name : name, entry };
    const papers = paperTabs([{ label: "Papers on this topic", sorts: true, note: `Papers with “${t.name}” in the title.`, empty: "No papers with this name in the title were found.", works: (sort, n) => S.topicPapers(t, sort, n) }], "Papers", id);
    paperBox.replaceChildren(...[guide && block2("Landmark papers", el("p", { class: "muted small" }, "In the order they were written, so you can follow how the idea grew."), el("ol", { class: "papers landmarks" }, guide.papers.map(landmark))), block2("Papers", papers.nodes)].filter(Boolean));
    papers.pick(0); contents();
    S.news(guide ? guide.slug : field ? field.slug : "science", guide ? "" : t.name).then((d) => { if (id === visit && d.items.length) { newsBox.replaceChildren(block2("Latest news", newsList(d.items))); contents(); } }).catch(() => {});
    if (own) { alsoBox.replaceChildren(block2("Related topics", topicChips(own.related.map((x) => ({ title: x, name: (c.byTitle.get(x) || {}).name || S.bareName(x) }))))); contents(); }
    if (!pg) return;
    S.linksOf(pg.title).then((kindOf) => {
      if (id !== visit) return;
      if (!guide) setPeople(mentions(pg.doc, kindOf).slice(0, 12).map((k) => k.title));
      relink(main, kindOf);
      const also = [...new Set(parts.also.map((x) => kindOf(x)).filter((k) => k && k.kind === "topic").map((k) => k.title))].slice(0, 16);
      const near = also.length ? also.map((x) => ({ title: x, name: (c.byTitle.get(x) || {}).name || S.bareName(x) })) : entry ? entry.field.groups.find((g) => g.title === entry.group).topics.filter((x) => x !== entry).slice(0, 12) : [];
      if (near.length) { alsoBox.replaceChildren(block2("Related topics", topicChips(near))); contents(); }
    }).catch(() => {});
  }
  async function papersPage(id) {
    standard("/papers", "Papers", "Search any paper, or start with the landmark papers of modern physics.");
    let all; try { all = await S.topics(); } catch { if (id === visit) failed(() => papersPage(id)); return; }
    if (id !== visit) return;
    main.replaceChildren(el("div", { class: "results wide" }, pageHead("Papers", "Type a title in the search box above to find any paper, or start with these landmark papers."),
      all.map((t) => el("section", null, el("h2", null, el("a", { href: "/topic/" + t.slug }, t.title)), el("ol", { class: "papers landmarks" }, t.papers.map(landmark))))));
  }
  async function scientistsPage(id) {
    standard("/scientists", "Scientists", "Scientists by topic. Search any other name from any field of science.");
    let all; try { all = await S.topics(); } catch { if (id === visit) failed(() => scientistsPage(id)); return; }
    if (id !== visit) return;
    const names = (a) => el("ul", { class: "nodes start" }, a.map((n) => el("li", null, el("a", { href: route(n) }, S.bareName(n)))));
    const used = new Set(all.flatMap((t) => t.people)), rest = CFG.HOME_PEOPLE.filter((n) => !used.has(n));
    main.replaceChildren(el("div", { class: "results wide" }, pageHead("Scientists", "Use the search box above to find any scientist, from any field. These are a good place to start."),
      all.map((t) => el("section", null, el("h2", null, t.title), names(t.people))), rest.length > 0 && el("section", null, el("h2", null, "More scientists"), names(rest))));
  }
  const PAGES = { "/news": newsPage, "/videos": videosPage, "/topics": topicsPage, "/papers": papersPage, "/scientists": scientistsPage };

  /* ---------- menu ---------- */
  const menu = document.getElementById("menu"), menuButton = document.getElementById("menu-button");
  menuButton.addEventListener("click", () => { menu.showModal(); menuButton.setAttribute("aria-expanded", "true"); });
  const arrow = document.getElementById("menu-topics"), fieldsList = document.getElementById("menu-fields");
  arrow.addEventListener("click", () => { fieldsList.hidden = !fieldsList.hidden; arrow.setAttribute("aria-expanded", String(!fieldsList.hidden)); });
  menu.addEventListener("close", () => menuButton.setAttribute("aria-expanded", "false"));
  menu.addEventListener("click", (e) => { if (e.target === menu || e.target.closest("a, [data-close]")) menu.close(); });

  /* ---------- routing ---------- */
  const topSearch = document.getElementById("search-top"), topInput = document.getElementById("q-top");
  function render(event) {
    const id = ++visit;
    // Older links look like #/Paul_Dirac.
    const old = location.hash.match(/^#\/(search\/)?(.*)$/);
    const read = (x) => { try { return decodeURIComponent(x); } catch { return x; } };
    if (old) history.replaceState(null, "", !old[2] ? "/" : old[1] ? searchRoute(read(old[2])) : route(read(old[2])));
    const q = location.pathname === "/search" ? (new URLSearchParams(location.search).get("q") || "").trim() : "";
    const title = location.pathname.startsWith("/scientist/") ? read(location.pathname.slice(11)) : "";
    const key = location.pathname.startsWith("/paper/") ? read(location.pathname.slice(7)) : "";
    const path = location.pathname.replace(/(.)\/$/, "$1"), extra = PAGES[path], slug = path.startsWith("/topic/") ? read(path.slice(7)) : "", fieldSlug = path.startsWith("/topics/") ? read(path.slice(8)) : "";
    topSearch.hidden = !q && !title && !key && !extra && !slug && !fieldSlug;
    topInput.value = "";
    if (event) window.scrollTo(0, 0);
    if (q) { topInput.value = q; results(q, id); }
    else if (title) show(title, id);
    else if (key) showPaper(key, id);
    else if (slug) topicPage(slug, id);
    else if (fieldSlug) topicsPage(id, fieldSlug);
    else if (extra) extra(id);
    else home(id);
    if (event) main.focus({ preventScroll: true });
  }
  document.querySelector(".skip").addEventListener("click", (e) => { e.preventDefault(); main.focus(); });
  searchBox(topSearch, topInput, document.getElementById("list-top"));
  document.getElementById("site-line").textContent = CFG.SITE_LINE || "";
  const themeButton = document.getElementById("theme"), root = document.documentElement;
  const showTheme = () => { themeButton.textContent = root.dataset.theme === "dark" ? "Light theme" : "Dark theme"; };
  themeButton.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch { /* the choice lasts for this visit */ }
    showTheme();
  });
  showTheme();
  document.getElementById("channel").append(...[["YouTube", CFG.YOUTUBE_URL], ["Instagram", CFG.INSTAGRAM_URL], ["Support", CFG.SUPPORT_URL]].filter((x) => safe(x[1])).map(([l, h]) => out(h, l)));
  if (safe(CFG.SUPPORT_URL)) document.querySelector(".site-footer .bar-in").prepend(el("p", null, "PhysIndex is free to use. You can ", out(CFG.SUPPORT_URL, "support Relative Physics on Buy Me a Coffee"), "."));
  window.addEventListener("popstate", () => render(true));
  // Links inside the site change the page without loading everything again.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target || a.origin !== location.origin || a.classList.contains("skip") || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.pathname !== "/" && a.pathname !== "/search" && !/^\/(scientist|paper|topic|topics)\//.test(a.pathname) && !PAGES[a.pathname]) return;
    e.preventDefault();
    navigate(a.pathname + a.search);
  });
  render();
})();
