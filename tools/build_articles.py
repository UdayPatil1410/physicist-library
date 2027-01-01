"""Turns content/<slug>.md into data/articles/<slug>.json. Run: python3 tools/build_articles.py
Markup: "# " section, "## " heading, $$..$$ equation line, $..$ formula in text, [[Topic|label]], [[s:Scientist|label]], [@key] source, "| a | b |" table row, "# Lead" introduction, **bold**, "- " list, {fig:name} own drawing, {img:name} or {img:a,b} from content/images.json."""
import json, math, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent

def rays():
    """Light passing a black hole that does not spin: u'' + u = 1.5 u^2, in units of r_s (numbers, not a sketch)."""
    k, cx, cy, out = 34, 270, 190, []
    for b in (-4.6, -3.6, -2.9, -2.64, -2.2, -1.4, -.6, .6, 1.4, 2.2, 2.64, 2.9, 3.6, 4.6):
        x0, u, h = -7.8, 0, .002
        r, phi = math.hypot(x0, b), math.atan2(abs(b), x0)
        u = 1 / r; du = math.sqrt(max(0, 1 / b**2 - u * u * (1 - u))); pts, n, turn = [], 0, 0
        while n < 9000:
            if n % 12 == 0 or 1 / u < 1.02: pts.append((math.cos(phi) / u, math.copysign(math.sin(phi) / u, b) if 0 else (1 if b > 0 else -1) * math.sin(phi) / u))
            if u >= .985 or (n > 50 and (u < .09 or abs(pts[-1][0]) > 7.9 or abs(pts[-1][1]) > 5.5)): break
            f = lambda a: -a + 1.5 * a * a  # RK4, angle decreasing
            k1, l1 = du, f(u); k2, l2 = du + h/2*l1, f(u + h/2*k1); k3, l3 = du + h/2*l2, f(u + h/2*k2); k4, l4 = du + h*l3, f(u + h*k3)
            u += h/6*(k1 + 2*k2 + 2*k3 + k4); du += h/6*(l1 + 2*l2 + 2*l3 + l4); phi -= h; n += 1
        d = "M" + "L".join(f"{cx + k*x:.1f} {cy - k*y:.1f}" for x, y in pts)
        out.append(f'<path class="{"in" if abs(b) < 2.598 else "ray"}" d="{d}"/>')
    lab = lambda x, y, t, x2, y2: f'<path class="lead" d="M{x2} {y2}L{x} {y}"/><text x="{x+6}" y="{y+4}">{t}</text>'
    c = lambda r, cl: f'<circle class="{cl}" cx="{cx}" cy="{cy}" r="{k*r:.1f}"/>'
    a = lambda r, deg: (round(cx + k*r*math.cos(math.radians(deg)), 1), round(cy - k*r*math.sin(math.radians(deg)), 1))
    return (f'<svg viewBox="0 0 720 380" role="img"><clipPath id="rays-clip"><rect width="478" height="380"/></clipPath><g clip-path="url(#rays-clip)">{"".join(out)}</g>{c(1,"hole")}{c(1.5,"dash")}{c(3,"dot")}'
            + lab(484, 118, "Last stable orbit, 3 rₛ", *a(3, 20)) + lab(484, 190, "Photon sphere, 1.5 rₛ", *a(1.5, 0)) + lab(484, 262, "Event horizon, rₛ", *a(1, -25)) + "</svg>")

def ergo():
    """Side view of a black hole with 95 per cent of the largest spin (Kerr-Schild shape, units of GM/c^2)."""
    a, k, cx, cy = .95, 74, 250, 170
    def curve(r):
        p = []
        for i in range(181):
            th = math.pi * i / 90; q = r(th); p.append(f"{cx + k*math.sqrt(q*q + a*a)*math.sin(th):.1f} {cy - k*q*math.cos(th):.1f}")
        return "M" + "L".join(p) + "Z"
    return (f'<svg viewBox="0 0 620 340" role="img"><path class="ergo" d="{curve(lambda t: 1 + math.sqrt(1 - (a*math.cos(t))**2))}"/><path class="hole" d="{curve(lambda t: 1 + math.sqrt(1 - a*a))}"/>'
            f'<path class="lead" d="M{cx} 12L{cx} 328"/><text x="{cx+8}" y="22">Axis of rotation</text>'
            f'<path class="lead" d="M{cx+k*2.05:.0f} 150L460 110"/><text x="466" y="114">Ergosphere</text><path class="lead" d="M{cx+k*1.3:.0f} 200L460 236"/><text x="466" y="240">Event horizon</text></svg>')

def rings():
    """Ring of free particles at five moments of a passing wave, for both polarisations (amplitude enlarged)."""
    o = ['<svg viewBox="0 0 720 300" role="img">']
    for row, (name, rot) in enumerate((("h₊", 0), ("h×", 45))):
        y = 80 + row * 135; o.append(f'<text x="14" y="{y + 5}">{name}</text>')
        for i, ph in enumerate((0, .5, 1, 1.5, 2)):
            e = .36 * math.sin(math.pi * ph); x = 110 + i * 135; rx, ry = 44 * (1 + e), 44 * (1 - e)
            o.append(f'<circle class="dash" cx="{x}" cy="{y}" r="44"/><g transform="rotate({-rot} {x} {y})"><ellipse class="in" cx="{x}" cy="{y}" rx="{rx:.1f}" ry="{ry:.1f}"/>'
                     + "".join(f'<circle class="dotp" cx="{x + rx*math.cos(k*math.pi/6):.1f}" cy="{y + ry*math.sin(k*math.pi/6):.1f}" r="3"/>' for k in range(12)) + "</g>")
    for i, t in enumerate(("0", "T/4", "T/2", "3T/4", "T")): o.append(f'<text text-anchor="middle" x="{110 + i*135}" y="292">{t}</text>')
    return "".join(o) + "</svg>"

def rotation():
    """Model rotation curve: exponential disc (exact formula) and a halo whose density falls as 1/r^2 outside its core."""
    def bes(f, n, x, m=400):  # I and K Bessel functions from their integrals
        if f == "I": return sum(math.exp(x*math.cos(t)) * math.cos(n*t) for t in ((k + .5)*math.pi/m for k in range(m))) / m
        return sum(math.exp(-x*math.cosh(t)) * math.cosh(n*t) * 10/m for t in ((k + .5)*10/m for k in range(m)) if x*math.cosh(t) < 700)
    def disc(r, rd=3.0, a=1.43e5):  # km/s, peak near 200 * .8
        y = r / (2*rd); return math.sqrt(max(0, a * y*y * (bes("I",0,y)*bes("K",0,y) - bes("I",1,y)*bes("K",1,y))))
    halo = lambda r, v=185, c=4.5: v * math.sqrt(1 - c/r*math.atan(r/c))
    R = [.3 + .5*i for i in range(60)]; X = lambda r: 70 + r*16.5; Y = lambda v: 300 - v*1.05
    line = lambda f, cl: f'<path class="{cl}" d="M' + "L".join(f"{X(r):.1f} {Y(f(r)):.1f}" for r in R) + '"/>'
    tot = lambda r: math.hypot(disc(r), halo(r)); e = R[-1]
    o = f'<svg viewBox="0 0 720 360" role="img"><path d="M70 30V300H575"/>' + line(tot, "in") + line(disc, "dash") + line(halo, "ray")
    for v in (0, 100, 200): o += f'<path class="lead" d="M64 {Y(v)}H70"/><text text-anchor="end" x="58" y="{Y(v)+5}">{v}</text>'
    for r in (0, 10, 20, 30): o += f'<path class="lead" d="M{X(r)} 300V306"/><text text-anchor="middle" x="{X(r)}" y="324">{r}</text>'
    o += f'<text text-anchor="middle" x="320" y="350">Distance from the centre (kpc)</text><text x="76" y="24">Velocity (km/s)</text>'
    for f, t, d in ((tot, "Total", -4), (halo, "Dark halo", 8), (disc, "Visible disc", 5)): o += f'<text x="{X(e)+8:.0f}" y="{Y(f(e))+d:.0f}">{t}</text>'
    return o + "</svg>"

FIG = {"rings": (rings, "Effect of a gravitational wave travelling perpendicular to the page on a ring of free particles during one period T, for the two polarisations. The amplitude is greatly exaggerated."),
       "rotation": (rotation, "Model rotation curve of a spiral galaxy. The visible disc alone would give a falling curve. Together with a dark halo the velocity remains nearly constant, as observed."),
       "rays": (rays, "Light rays incident from the left on a non-rotating black hole, obtained by integrating the orbit equation. Rays with impact parameter below 2.6 rₛ (blue) are captured."),
       "ergo": (ergo, "Meridional section of a Kerr black hole with 95 per cent of the maximum angular momentum, in Kerr–Schild coordinates.")}

IMG = json.loads((R / "content/images.json").read_text())

def build(f):
    parts = re.split(r"^# (.+)\n", f.read_text(), flags=re.M)[1:]
    sec = dict(zip(parts[::2], parts[1::2])); d = {"summary": sec.pop("Summary").strip()}
    rows = [[x.strip() for x in l.split(" | ")] for l in (sec.pop("References", None) or sec.pop("Sources")).strip().splitlines()]
    src, order = {k: {"label": l, "url": u} for k, l, u in rows}, []
    def num(m):  # [@key,key] becomes [1] [2], numbered by first use
        for k in m[1].split(","):
            if k.strip() not in order: src[k.strip()]; order.append(k.strip())
        return " ".join(f"[{order.index(k.strip()) + 1}]" for k in m[1].split(","))
    for t in sec: sec[t] = re.sub(r"\[@([^\]]+)\]", num, sec[t])
    assert set(order) == set(src), (f.name, "unused sources", set(src) - set(order))
    d["sources"] = [src[k] for k in order]
    d["related"] = [x.strip() for x in sec.pop("Related").split(";")]
    d["sections"] = []
    for title, body in sec.items():
        b = []
        for line in (x.strip() for x in body.strip().splitlines()):
            if not line: continue
            if line.startswith("$$"): b.append({"eq": line.strip("$")})
            elif line.startswith("## "): b.append({"h": line[3:]})
            elif line.startswith("- "): b[-1]["ul"].append(line[2:]) if b and "ul" in b[-1] else b.append({"ul": [line[2:]]})
            elif (o := re.match(r"(\d+)\. (.+)", line)):
                b[-1]["ol"].append(o[2]) if b and "ol" in b[-1] else b.append({"ol": [o[2]], "start": int(o[1])})
            elif line.startswith("| "):
                row = [x.strip() for x in line.strip()[1:-1].split("|")]
                b[-1]["table"].append(row) if b and "table" in b[-1] else b.append({"table": [row]})
            elif line.startswith("{fig:"): fn, cap = FIG[line[5:-1]]; b.append({"svg": fn(), "cap": cap})
            elif line.startswith("{img:"): b.append({"img": [IMG[k.strip()] for k in line[5:-1].split(",")]})  # free pictures, with author and licence
            else: b.append({"p": line})
        for i in range(len(b)):  # a single photo moves up to the heading it belongs to, so that it stands beside its own text
            if "img" in b[i] and len(b[i]["img"]) == 1:
                j = i
                while j > 0 and "h" not in b[j - 1] and "img" not in b[j - 1]: j -= 1
                b.insert(j, b.pop(i))
        if title == "Lead": d["lead"] = b
        else: d["sections"].append({"title": title, "body": b})
    (R / "data/articles" / (f.stem + ".json")).write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
    print(f.stem, len(re.findall(r"\w+", " ".join(sec.values()))), "words,", len(d["sources"]), "sources")
    return f.stem
done = sorted(build(f) for f in (R / "content").glob("*.md"))
T = json.loads((R / "data/topics.json").read_text())
for t in T: t["article"] = t["slug"] in done
(R / "data/topics.json").write_text(json.dumps(T, ensure_ascii=False, indent=1))
