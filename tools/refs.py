"""Builds content/refs.json (key -> label, url) from content/refs.txt (key id), reading INSPIRE-HEP and Crossref. Run only when refs.txt changes."""
import json, pathlib, re, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
R = pathlib.Path(__file__).resolve().parent.parent / "content"
J = {"Phys.Rev.": "Physical Review", "Phys.Rev.Lett.": "Physical Review Letters", "Phys.Rev.D": "Physical Review D", "Phys.Rev.A": "Physical Review A", "Phys.Rev.X": "Physical Review X", "Phys.Lett.B": "Physics Letters B", "Nucl.Phys.B": "Nuclear Physics B", "Rev.Mod.Phys.": "Reviews of Modern Physics", "JHEP": "Journal of High Energy Physics", "JCAP": "Journal of Cosmology and Astroparticle Physics", "Astrophys.J.": "Astrophysical Journal", "Astrophys.J.Lett.": "Astrophysical Journal Letters", "Astrophys.J.Suppl.": "Astrophysical Journal Supplement", "Proc.Roy.Soc.Lond.A": "Proceedings of the Royal Society A", "Commun.Math.Phys.": "Communications in Mathematical Physics", "Z.Phys.": "Zeitschrift für Physik", "Annalen Phys.": "Annalen der Physik", "Gen.Rel.Grav.": "General Relativity and Gravitation", "Mon.Not.Roy.Astron.Soc.": "Monthly Notices of the Royal Astronomical Society", "Living Rev.Rel.": "Living Reviews in Relativity", "Class.Quant.Grav.": "Classical and Quantum Gravity", "J.Math.Phys.": "Journal of Mathematical Physics", "Annals Phys.": "Annals of Physics", "Proc.Nat.Acad.Sci.": "Proceedings of the National Academy of Sciences", "Prog.Theor.Phys.": "Progress of Theoretical Physics", "Ann.Rev.Astron.Astrophys.": "Annual Review of Astronomy and Astrophysics", "Nature Phys.": "Nature Physics", "Adv.Phys.": "Advances in Physics", "Am.J.Sci.": "American Journal of Science", "Phys.Dark Univ.": "Physics of the Dark Universe", "Ann. Math. (2)": "Annals of Mathematics", "Math.Proc.Cambridge Phil.Soc.": "Mathematical Proceedings of the Cambridge Philosophical Society", "Proc.Lond.Math.Soc.s": "Proceedings of the London Mathematical Society"}
get = lambda u: json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "PhysIndex/1.0 (https://physindex.pages.dev)"}), timeout=30))
name = lambda n: " ".join(reversed([x.strip() for x in n.split(",")][:2])) if "," in n else n
def one(line):
    key, i, *own = [x.strip() for x in line.split(" ", 2)]
    url = "https://doi.org/" + i[4:] if i.startswith("doi/") else "https://arxiv.org/abs/" + i[6:]
    if own: return key, {"label": own[0], "url": url}
    try:
        d = get(f"https://inspirehep.net/api/{i}?fields=titles,publication_info,authors.full_name,collaborations,author_count,preprint_date")["metadata"]; p = (d.get("publication_info") or [{}])[0]
        who = [name(a["full_name"]) for a in d.get("authors", [])]; col = [c["value"] for c in d.get("collaborations", [])]
        by = (", ".join(c for c in col) + (" Collaborations" if len(col) > 1 else " Collaboration")) if col and len(who) > 10 else ", ".join(who) if len(who) <= 4 else who[0] + " and others"
        t = re.sub(r"<[^>]+>", "", d["titles"][0]["title"]).rstrip("."); j = J.get(p.get("journal_title"), p.get("journal_title")); y = p.get("year") or (d.get("preprint_date") or "")[:4]
        pg = p.get("artid") or p.get("page_start"); src = f", {j} {p.get('journal_volume')}" + (f", {pg}" if pg else "") if j and p.get("journal_volume") else ""
        return key, {"label": f'{by}, "{t}"{src} ({y})', "url": url}
    except urllib.error.HTTPError:
        m = get("https://api.crossref.org/works/" + urllib.parse.quote(i[4:]))["message"]
        who = [(a.get("given", "") + " " + a["family"]).strip() for a in m["author"] if a.get("family")]; t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m["title"][0])).rstrip("*∗ .")
        return key, {"label": (", ".join(who) if len(who) <= 4 else who[0] + " and others") + f', "{t}", {m["container-title"][0].removeprefix("The ")} {m.get("volume")}, {(m.get("page") or m.get("article-number") or "").split("-")[0]} ({m["issued"]["date-parts"][0][0]})', "url": url}
old = json.loads((R / "refs.json").read_text()) if (R / "refs.json").exists() else {}
todo = [l for l in (R / "refs.txt").read_text().splitlines() if l.strip() and l.split()[0] not in old]
def safe(l):  # one unknown paper must not stop the others
    for n in range(4):
        try: return one(l)
        except Exception as e:
            err = e
            if getattr(e, "code", 0) not in (403, 429, 502, 503): break
            time.sleep(5 * (n + 1))
    print("NOT FOUND", l, err); return None
with ThreadPoolExecutor(3) as x: old.update(r for r in x.map(safe, todo) if r)
(R / "refs.json").write_text(json.dumps(old, ensure_ascii=False, indent=1)); print(len(old), "sources")
