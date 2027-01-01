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

def plot(curves, xr, yr, xt, yt, xl, yl, marks=(), w=720):
    """curves: (function or points, class, label, label offset); xt, yt: (value, text) ticks. Every curve is computed."""
    L, Rr, T, B = 76, w - 150, 34, 300; X = lambda x: L + (x - xr[0])/(xr[1] - xr[0])*(Rr - L); Y = lambda y: B - (y - yr[0])/(yr[1] - yr[0])*(B - T)
    o = f'<svg viewBox="0 0 {w} 360" role="img"><path d="M{L} {T-8}V{B}H{Rr}"/>'
    for v, t in yt: o += f'<path class="lead" d="M{L-6} {Y(v):.1f}H{L}"/><text text-anchor="end" x="{L-10}" y="{Y(v)+5:.1f}">{t}</text>'
    for v, t in xt: o += f'<path class="lead" d="M{X(v):.1f} {B}V{B+6}"/><text text-anchor="middle" x="{X(v):.1f}" y="{B+24}">{t}</text>'
    for f, cl, lab, dy in curves:
        pts = [(xr[0] + (xr[1]-xr[0])*i/300, None) for i in range(301)] if callable(f) else f
        pts = [(x, f(x) if y is None else y) for x, y in pts]; pts = [(x, y) for x, y in pts if y is not None and x <= xr[1] + 1e-9 and yr[0] - 1e-9 <= y <= yr[1] + 1e-9]
        o += f'<path class="{cl}" d="M' + "L".join(f"{X(x):.1f} {Y(y):.1f}" for x, y in pts) + '"/>'
        if lab: o += f'<text x="{X(pts[-1][0])+8:.0f}" y="{Y(pts[-1][1])+5+dy:.0f}">{lab}</text>'
    for x, y, t in marks: o += f'<text x="{X(x):.0f}" y="{Y(y):.0f}">{t}</text>'
    return o + f'<text text-anchor="middle" x="{(L+Rr)/2:.0f}" y="350">{xl}</text><text x="{L+6}" y="20">{yl}</text></svg>'

def focusing():
    o = '<svg viewBox="0 0 720 340" role="img">'
    for panel, shear in ((0, 0), (1, 1)):  # paths x(t) of free particles in a uniform collapsing cloud (cycloid solution)
        cx = 180 + 360*panel
        for k in range(-4, 5):
            p = []
            for i in range(121):
                e = math.pi*i/120; a = (1 + math.cos(e))/2; t = (e + math.sin(e))/math.pi
                p.append(f"{cx + k*34*a:.1f} {305 - 262*t:.1f}" if not panel else f"{cx + k*16*(1 + 1.1*t):.1f} {305 - 262*t:.1f}")
            o += f'<path class="in" d="M{"L".join(p)}"/>'
    return o + '<text text-anchor="middle" x="180" y="30">θ → −∞</text><text text-anchor="middle" x="180" y="332">Converging, θ &lt; 0</text><text text-anchor="middle" x="540" y="332">Diverging, θ &gt; 0</text><path class="lead" d="M30 305V60M30 60l-5 10M30 60l5 10"/><text x="10" y="50">Time</text></svg>'

def evaporation():
    return plot([(lambda t: (1-t)**(1/3), "in", "", 0), (lambda t: .2*(1-t)**(-1/3) if t < .9921 else None, "dash", "", 0)], (0, 1), (0, 1.02), ((0, "0"), (.5, "0.5"), (1, "1")), ((0, "0"), (.5, "0.5"), (1, "1")), "Time divided by lifetime", "Relative value", ((.35, .93, "Mass"), (.35, .36, "Temperature (scaled)")))

def kruskal():
    k, cx, cy = 62, 330, 190; P = lambda X, T: f"{cx + k*X:.1f} {cy - k*T:.1f}"; o = '<svg viewBox="0 0 660 380" role="img">'
    c = lambda r: (r - 1)*math.exp(r)  # X^2 - T^2, r in units of r_s
    U = [i*.05 for i in range(-36, 37)]
    for r in (1.5, 1.8):
        q = math.sqrt(c(r)); pts = [(q*math.cosh(u), q*math.sinh(u)) for u in U]; pts = [(x, y) for x, y in pts if x < 2.9]
        for s in (1, -1): o += '<path class="lead" d="M' + "L".join(P(s*x, y) for x, y in pts) + '"/>'
    for r, cl in ((0, "sing"),):
        q = math.sqrt(-c(r)); pts = [(q*math.sinh(u), q*math.cosh(u)) for u in U]; pts = [(x, y) for x, y in pts if abs(x) < 2.5]
        for s in (1, -1): o += f'<path class="{cl}" d="M' + "L".join(P(x, s*y) for x, y in pts) + '"/>'
    o += f'<path class="in" d="M{P(-2.7,-2.7)}L{P(2.7,2.7)}M{P(-2.7,2.7)}L{P(2.7,-2.7)}"/>'
    for X, T, t in ((.72, -.07, "Exterior"), (0, .68, "Black hole"), (-.75, .07, "Second"), (-.75, -.22, "exterior"), (0, -.86, "White hole"), (0, 1.75, "Singularity, r = 0")): o += f'<text text-anchor="middle" x="{cx+k*X:.0f}" y="{cy-k*T:.0f}">{t}</text>'
    return o + f'<text x="{cx+k*2.8:.0f}" y="{cy-k*2.65:.0f}">Horizon, r = rₛ</text></svg>'

def oscillation():
    def P(L, E=4e-3):  # electron antineutrino survival, three flavours, vacuum
        s13, s12 = math.sin(math.radians(8.5))**2, .309; d = lambda m: math.sin(1.267*m*L/E)**2
        return 1 - (1-s13)**2*4*s12*(1-s12)*d(7.5e-5) - 4*s13*(1-s13)*d(2.5e-3)
    return plot([([(x/5, P(x/5)) for x in range(1, 901)], "in", "", 0)], (0, 180), (0, 1.02), ((0, "0"), (50, "50"), (100, "100"), (150, "150")), ((0, "0"), (.5, "0.5"), (1, "1")), "Distance from the reactor (km)", "Probability of remaining an electron antineutrino, energy 4 MeV")

def lightcone():
    return ('<svg viewBox="0 0 620 340" role="img"><path class="in" d="M130 20L450 320M450 20L130 320"/>'
            '<path class="lead" d="M290 330V8M285 18l5-10l5 10M90 170H500M490 165l10 5l-10 5"/><circle class="dotp" cx="290" cy="170" r="4.5"/>'
            '<text x="298" y="16">Time</text><text x="506" y="175">Space</text><text x="300" y="86">Future</text><text x="300" y="268">Past</text><text x="360" y="160">Elsewhere</text><text text-anchor="end" x="220" y="160">Elsewhere</text><text x="456" y="28">Light</text></svg>')

def kerr_orbits():
    def isco(a):
        z = 1 + (1-a*a)**(1/3)*((1+a)**(1/3) + (1-a)**(1/3)); y = math.sqrt(3*a*a + z*z); return 3 + y - math.sqrt(max(0, (3-z)*(3+z+2*y)))
    return plot([(isco, "in", "", 0), (lambda a: 2*(1 + math.cos(2/3*math.acos(-a))), "ray", "", 0), (lambda a: 1 + math.sqrt(1-a*a), "dash", "", 0)], (0, 1), (0, 6.2), ((0, "0"), (.5, "0.5"), (1, "1")), ((0, "0"), (2, "2"), (4, "4"), (6, "6")), "Spin χ", "Radius in units of GM/c²", ((.42, 4.75, "Last stable orbit"), (.3, 2.85, "Photon orbit"), (.3, 1.45, "Horizon")))

def scale():
    H = 1/14.51; OL, Om = .685, .315; lcdm = lambda t: (Om/OL)**(1/3)*math.sinh(1.5*math.sqrt(OL)*H*t)**(2/3) if t > 0 else 0
    t0 = 2/(3*H*math.sqrt(OL))*math.asinh(math.sqrt(OL/Om)); td = 2/(3*H)
    Ok = 3.0; A = Ok/(Ok-1); th = math.acos(2/Ok - 1); tc = lambda e: A/(2*H*math.sqrt(Ok-1))*(e - math.sin(e)); shift = tc(th)
    return plot([(lambda x: lcdm(x + t0) if x + t0 >= 0 else None, "in", "Matter and Λ", -2), (lambda x: ((x + td)/td)**(2/3) if x + td >= 0 else None, "ray", "Matter only, flat", 0), ([(tc(e) - shift, A/2*(1 - math.cos(e))) for e in (i*2*math.pi/300 for i in range(301))], "dash", "", 0)],
                (-14.5, 20), (0, 3.4), ((-10, "−10"), (0, "Today"), (10, "+10"), (20, "+20")), ((0, "0"), (1, "1"), (2, "2"), (3, "3")), "Time in billions of years", "Scale factor a", ((7, .95, "Closed, Ωₘ = 3"),))

def blackbody():
    h, k, c, T = 6.62607e-34, 1.380649e-23, 2.99792458e8, 2.72548
    return plot([(lambda g: 2*h*(g*1e9)**3/c**2/(math.exp(h*g*1e9/(k*T)) - 1)*1e20 if g > 1 else 0, "in", "", 0)], (0, 650), (0, 420), ((0, "0"), (160, "160"), (300, "300"), (450, "450"), (600, "600")), ((0, "0"), (100, "100"), (200, "200"), (300, "300"), (400, "400")), "Frequency (GHz)", "Brightness (MJy/sr), T = 2.725 K")

def higgs_potential():
    return plot([(lambda x: 4*(-x*x/2 + x**4/4) + 1, "in", "", 0)], (-1.62, 1.62), (-.35, 2.2), ((-1, "−v"), (0, "0"), (1, "+v")), (), "Value of the Higgs field", "Potential energy V", ((-.28, 1.12, "Unstable"), (.5, -.2, "State of lowest energy")))

def bell():
    return plot([(lambda d: -math.cos(math.radians(d)), "in", "", 0), (lambda d: -1 + d/90, "dash", "", 0)], (0, 180), (-1.02, 1.02), ((0, "0°"), (45, "45°"), (90, "90°"), (135, "135°"), (180, "180°")), ((-1, "−1"), (0, "0"), (1, "+1")), "Angle between the two directions", "Correlation E", ((60, .72, "Quantum mechanics"), (124, .08, "Local hidden variables")))

def packets():
    g = lambda s, x: math.exp(-x*x/(2*s*s))/(s*math.sqrt(2*math.pi)); o = '<svg viewBox="0 0 720 320" role="img">'
    for col, t in ((0, "Position x"), (1, "Momentum p")):
        for row, s in ((0, .28), (1, 1.1)):
            sg = s if col == 0 else .5/s*.62; x0, y0 = 30 + 360*col, 130 + 145*row; pts = [(x0 + 150 + 48*u, y0 - 74*g(sg, u)*min(1, 1)) for u in (i*.05 for i in range(-60, 61))]
            o += f'<path class="lead" d="M{x0} {y0}H{x0+300}"/><path class="in" d="M' + "L".join(f"{x:.1f} {max(y, y0-112):.1f}" for x, y in pts) + '"/>'
        o += f'<text text-anchor="middle" x="{180+360*col}" y="306">{t}</text>'
    return o + "</svg>"

FIG = {"focusing": (focusing, "Left: free particles in a uniform collapsing cloud meet after a finite time. Right: a family of diverging paths. Attraction lowers the expansion θ with time, whereas rotation and repulsive energy act in the opposite direction."),
       "evaporation": (evaporation, "Decrease of the mass and rise of the temperature of an isolated black hole, calculated from the evaporation law for a black body."),
       "kruskal": (kruskal, "Complete Schwarzschild spacetime in Kruskal coordinates. Light travels at 45 degrees. Thin curves are spheres of constant r."),
       "oscillation": (oscillation, "Survival probability of electron antineutrinos from a reactor as a function of distance, calculated with the measured oscillation parameters."),
       "lightcone": (lightcone, "Light cone of an event. Only events in the future cone can be influenced by it, and only events in the past cone can influence it."),
       "kerr-orbits": (kerr_orbits, "Radii of characteristic equatorial orbits in the direction of rotation, as functions of the spin."),
       "scale-factor": (scale, "Solutions of the Friedmann equations with the same present rate of expansion, H₀ = 67.4 km/s/Mpc."),
       "blackbody": (blackbody, "Spectrum of the cosmic microwave background calculated from Planck's law."),
       "higgs-potential": (higgs_potential, "Section through the potential of the Higgs field. The symmetric state at zero is unstable, and the field takes the value v."),
       "bell": (bell, "Correlation of the spins of two particles in the state Ψ⁻, and that of a simple local model that agrees with it at 0, 90 and 180 degrees."),
       "packets": (packets, "Probability distributions of position (left) and momentum (right) for two Gaussian states. A narrow distribution of one quantity implies a wide distribution of the other."),
       "rings": (rings, "Effect of a gravitational wave travelling perpendicular to the page on a ring of free particles during one period T, for the two polarisations. The amplitude is greatly exaggerated."),
       "rotation": (rotation, "Model rotation curve of a spiral galaxy. The visible disc alone would give a falling curve. Together with a dark halo the velocity remains nearly constant, as observed."),
       "rays": (rays, "Light rays incident from the left on a non-rotating black hole, obtained by integrating the orbit equation. Rays with impact parameter below 2.6 rₛ (blue) are captured."),
       "ergo": (ergo, "Meridional section of a Kerr black hole with 95 per cent of the maximum angular momentum, in Kerr–Schild coordinates.")}

IMG = json.loads((R / "content/images.json").read_text())

REFS = json.loads((R / "content/refs.json").read_text()); OWN = {}
for short, stem in dict(bh="black-holes", gr="general-relativity", gw="gravitational-waves", bb="big-bang", dm="dark-matter", de="dark-energy", sm="standard-model", qm="quantum-mechanics", st="string-theory").items():
    t = (R / f"content/{stem}.md").read_text()  # "bh.pen65" means the source pen65 of the black hole article
    for l in re.split(r"^# (?:References|Sources)\n", t, flags=re.M)[1].split("\n# ")[0].strip().splitlines():
        k, a, u = [x.strip() for x in l.split(" | ")]; REFS[f"{short}.{k}"] = {"label": a, "url": u}

def build(f):
    parts = re.split(r"^# (.+)\n", f.read_text(), flags=re.M)[1:]
    sec = dict(zip(parts[::2], parts[1::2])); d = {"summary": sec.pop("Summary").strip()}
    if "References" in sec or "Sources" in sec: src = {k: {"label": l, "url": u} for k, l, u in ([x.strip() for x in l.split(" | ")] for l in (sec.pop("References", None) or sec.pop("Sources")).strip().splitlines())}; strict = True
    else: src, strict = REFS, False  # shared list, see tools/refs.py
    order = []
    def num(m):  # [@key,key] becomes [1] [2], numbered by first use
        for k in m[1].split(","):
            if k.strip() not in order: src[k.strip()]; order.append(k.strip())
        return " ".join(f"[{order.index(k.strip()) + 1}]" for k in m[1].split(","))
    for t in sec: sec[t] = re.sub(r"\[@([^\]]+)\]", num, sec[t])
    assert not strict or set(order) == set(src), (f.name, "unused sources", set(src) - set(order))
    d["sources"] = [src[k] for k in order]
    title = sec.pop("Title", "").strip()
    if title:
        d["title"] = title; names = re.findall(r"\[\[s:([^|\]]+)", " ".join(sec.values())); d["people"] = list(dict.fromkeys(names))[:12]; OWN[title] = f.stem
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
C = json.loads((R / "data/catalog.json").read_text())
C["own"] = dict(sorted(OWN.items()))  # topics without a guide that have an article of ours
assert set(OWN) <= {t[0] for f in C["fields"] for g in f["groups"] for t in g["topics"]}
(R / "data/catalog.json").write_text(json.dumps(C, ensure_ascii=False, separators=(",", ":")))
