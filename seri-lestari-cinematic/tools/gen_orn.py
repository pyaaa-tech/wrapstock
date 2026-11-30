import math, json, random, sys
OUT = sys.argv[1]
rnd = random.Random(1405)
GOLD, GOLD2, CHAMP = '#D9B878', '#B08A4E', '#EAD3A4'
WINE1, WINE2, WINE3, ROSE, DEEP = '#7A1E2E', '#5A1220', '#3A0814', '#9C3A48', '#1C0309'
f = lambda v: f'{v:.1f}'

def petal(r0, r, w):
    L = r - r0
    return (f'M{f(-w)} {f(-r0)} C {f(-w*1.35)} {f(-(r0+L*0.55))} {f(-w*0.35)} {f(-r*0.98)} 0 {f(-r)} '
            f'C {f(w*0.35)} {f(-r*0.98)} {f(w*1.35)} {f(-(r0+L*0.55))} {f(w)} {f(-r0)} Z')

def flowerA(r, n):
    s = []
    w = math.pi * r / n * 0.62
    fills = [WINE1, ROSE] if rnd.random() < 0.45 else ([WINE1, GOLD2] if rnd.random() < 0.6 else [WINE2, GOLD2])
    for i in range(n):
        a = 360 * i / n
        s.append(f'<path d="{petal(r*0.22, r, w)}" transform="rotate({f(a)})" fill="{fills[i%2]}" stroke="{DEEP}" stroke-width="4.5"/>')
        s.append(f'<path d="{petal(r*0.22, r, w)}" transform="rotate({f(a)})" fill="none" stroke="{GOLD}" stroke-width="1.6"/>')
        s.append(f'<path d="M0 {f(-r*0.32)} L0 {f(-r*0.86)}" transform="rotate({f(a)})" stroke="{CHAMP}" stroke-opacity="0.55" stroke-width="1"/>')
        s.append(f'<circle cx="0" cy="{f(-r*0.9)}" r="{f(max(1.4,r*0.025))}" transform="rotate({f(a)})" fill="{CHAMP}"/>')
    n2 = n
    w2 = math.pi * r * 0.6 / n2 * 0.66
    for i in range(n2):
        a = 360 * (i + 0.5) / n2
        s.append(f'<path d="{petal(r*0.16, r*0.62, w2)}" transform="rotate({f(a)})" fill="{WINE2}" stroke="{CHAMP}" stroke-width="1.3"/>')
    s.append(f'<circle r="{f(r*0.24)}" fill="{GOLD2}" stroke="{DEEP}" stroke-width="3"/>')
    s.append(f'<circle r="{f(r*0.24)}" fill="none" stroke="{CHAMP}" stroke-width="1.3"/>')
    s.append(f'<circle r="{f(r*0.1)}" fill="{WINE3}" stroke="{GOLD}" stroke-width="1"/>')
    for i in range(12):
        a = 2 * math.pi * i / 12
        s.append(f'<circle cx="{f(math.cos(a)*r*0.17)}" cy="{f(math.sin(a)*r*0.17)}" r="{f(max(1,r*0.018))}" fill="{CHAMP}"/>')
    return ''.join(s)

def flowerB(r):
    s = []
    fill = rnd.choice([CHAMP, GOLD2, ROSE])
    for i in range(6):
        a = 60 * i
        s.append(f'<ellipse cx="0" cy="{f(-r*0.55)}" rx="{f(r*0.32)}" ry="{f(r*0.48)}" transform="rotate({a})" fill="{fill}" stroke="{DEEP}" stroke-width="2"/>')
        s.append(f'<ellipse cx="0" cy="{f(-r*0.55)}" rx="{f(r*0.32)}" ry="{f(r*0.48)}" transform="rotate({a})" fill="none" stroke="{GOLD}" stroke-width="1"/>')
    s.append(f'<circle r="{f(r*0.26)}" fill="{WINE2}" stroke="{GOLD}" stroke-width="1"/>')
    return ''.join(s)

def leaf(L):
    s = [f'<path d="M0 0 C {f(0.36*L)} {f(-0.22*L)} {f(0.3*L)} {f(-0.72*L)} 0 {f(-L)} C {f(-0.3*L)} {f(-0.72*L)} {f(-0.36*L)} {f(-0.22*L)} 0 0 Z" fill="{WINE2}" stroke="{DEEP}" stroke-width="4"/>',
         f'<path d="M0 0 C {f(0.36*L)} {f(-0.22*L)} {f(0.3*L)} {f(-0.72*L)} 0 {f(-L)} C {f(-0.3*L)} {f(-0.72*L)} {f(-0.36*L)} {f(-0.22*L)} 0 0 Z" fill="none" stroke="{GOLD}" stroke-width="1.5"/>',
         f'<path d="M0 {f(-0.04*L)} L0 {f(-0.94*L)}" stroke="{GOLD}" stroke-width="1.1"/>']
    for k in range(1, 9):
        y = k / 9 * L * 0.9
        w = 0.27 * L * math.sin(math.pi * y / L) ** 0.8
        col = CHAMP if k % 2 else GOLD2
        s.append(f'<path d="M0 {f(-y)} L{f(w*0.82)} {f(-y-0.07*L)} M0 {f(-y)} L{f(-w*0.82)} {f(-y-0.07*L)}" stroke="{col}" stroke-width="1.1" stroke-opacity="0.85"/>')
    return ''.join(s)

def boteh(L):
    d = (f'M0 0 C {f(-0.5*L)} {f(-0.02*L)} {f(-0.52*L)} {f(-0.62*L)} {f(-0.12*L)} {f(-0.86*L)} '
         f'C {f(0.06*L)} {f(-0.97*L)} {f(0.3*L)} {f(-0.95*L)} {f(0.27*L)} {f(-0.78*L)} '
         f'C {f(0.25*L)} {f(-0.68*L)} {f(0.12*L)} {f(-0.66*L)} {f(0.14*L)} {f(-0.74*L)} '
         f'C {f(0.42*L)} {f(-0.5*L)} {f(0.42*L)} {f(-0.02*L)} 0 0 Z')
    s = [f'<path d="{d}" fill="{rnd.choice([WINE1, ROSE, WINE2])}" stroke="{DEEP}" stroke-width="4.5"/>',
         f'<path d="{d}" fill="none" stroke="{GOLD}" stroke-width="1.6"/>',
         f'<path d="{d}" transform="translate(0 {f(-0.12*L)}) scale(0.68)" fill="{WINE3}" stroke="{CHAMP}" stroke-width="1.2"/>']
    for k in range(7):
        t = k / 6
        s.append(f'<circle cx="{f(-0.04*L + 0.02*L*math.sin(t*6))}" cy="{f(-0.18*L - t*0.5*L)}" r="{f(1.8 + 1.2*math.sin(t*3.1))}" fill="{GOLD}"/>')
    return ''.join(s)

def spiral(R, turns, cw=1):
    pts = []
    N = 70
    for i in range(N + 1):
        t = i / N
        a = cw * t * turns * 2 * math.pi
        rr = R * (1 - t) ** 1.15 + 2
        pts.append((rr * math.cos(a), rr * math.sin(a)))
    return 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts)

def tendril(L, curl, cw):
    # awan larat: a long S-scroll ending in a spiral
    pts = []
    N = 60
    for i in range(N + 1):
        t = i / N
        pts.append((t * L, math.sin(t * math.pi * 1.2) * curl))
    ex, ey = pts[-1]
    sp = []
    for i in range(1, 50):
        t = i / 49
        a = -math.pi / 2 * cw + cw * t * 1.7 * 2 * math.pi
        rr = curl * 0.55 * (1 - t) ** 1.2 + 1.5
        sp.append((ex + curl * 0.55 * math.cos(-math.pi/2*cw) * 0 + rr * math.sin(a) * cw, ey - curl*0.55*cw + rr * math.cos(a) * cw))
    pts += sp
    return 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts)

def star(r):
    p = []
    for i in range(10):
        a = math.pi / 5 * i - math.pi / 2
        rr = r if i % 2 == 0 else r * 0.4
        p.append(f'{f(rr*math.cos(a))} {f(rr*math.sin(a))}')
    return f'<path d="M{" L".join(p)} Z" fill="{GOLD}"/>'

els, svg = [], []
CX, CY = 540, 860
def add(kind, x, y, rot, sc, inner, side, layer, extra=None):
    i = len(els)
    a = -0.85 + (y / 1920) * 1.7 + (abs(x - (0 if side == 'L' else 1080)) / 260) * 0.4 + rnd.random() * 0.22 + (0.2 if side == 'R' else 0)
    d = math.hypot(x - CX, y - CY)
    e = dict(id=f'or{i}', k=kind, sd=side, x=round(x, 1), y=round(y, 1), r=round(rot, 1), s=round(sc, 3), a=round(a, 3),
             b=round(12.025 + d / 1500 * 0.75, 3), c=round(17.95 + y / 1920 * 0.55, 3),
             amp=round(rnd.uniform(1.5, 4.5) * (1.6 if kind in ('sw', 'td') else 1), 2),
             P=round(rnd.uniform(4.5, 8), 2), ph=round(rnd.uniform(0, 6.28), 2), spin=round(rnd.uniform(-0.9, 0.9) if kind == 'fa' else 0, 2))
    if extra: e.update(extra)
    els.append(e)
    svg.append((layer, f'<g id="{e["id"]}" transform="translate({f(x)} {f(y)}) rotate({f(rot)}) scale({sc:.3f})">{inner}</g>'))

def side(sd):
    X = (lambda x: x) if sd == 'L' else (lambda x: 1080 - x)
    R = (lambda a: a) if sd == 'L' else (lambda a: 180 - a)
    y = rnd.uniform(-90, -20)
    while y < 2010:
        r = rnd.uniform(90, 128)
        add('fa', X(rnd.uniform(-25, 55)), y, rnd.uniform(0, 40), 1, flowerA(r, rnd.choice([9, 10, 11, 12])), sd, 2)
        # striped leaves and boteh fanning inward behind it
        for k in range(2):
            ang = rnd.uniform(35, 145)
            L = rnd.uniform(110, 165)
            ox = X(rnd.uniform(20, 95)); oy = y + rnd.uniform(-60, 120)
            if rnd.random() < 0.55:
                add('lf', ox, oy, R(ang), 1, leaf(L), sd, 1)
            else:
                add('bo', ox, oy, R(ang), 1, boteh(L), sd, 1)
        # medium flower
        add('fa', X(rnd.uniform(120, 165)), y + rnd.uniform(60, 150), rnd.uniform(0, 40), 1, flowerA(rnd.uniform(38, 56), rnd.choice([8, 9, 10])), sd, 3)
        # small flowers
        for k in range(rnd.choice([1, 2])):
            add('fb', X(rnd.uniform(140, 190)), y + rnd.uniform(-40, 200), rnd.uniform(0, 60), 1, flowerB(rnd.uniform(12, 20)), sd, 4)
        # awan larat tendril with spiral end
        L = rnd.uniform(70, 110); curl = rnd.uniform(22, 34); cw = rnd.choice([1, -1])
        tx, ty = X(rnd.uniform(95, 140)), y + rnd.uniform(-90, 90)
        ang = R(rnd.uniform(-35, 35))
        add('td', tx, ty, ang, 1, f'<path class="draw" d="{tendril(L, curl, cw)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="{CHAMP}" stroke-width="2" stroke-linecap="round"/>', sd, 4)
        # small spiral curl
        add('sw', X(rnd.uniform(150, 190)), y + rnd.uniform(-110, 130), rnd.uniform(0, 360), 1,
            f'<path class="draw" d="{spiral(rnd.uniform(14, 22), 1.6, rnd.choice([1,-1]))}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="{GOLD}" stroke-width="1.6" stroke-linecap="round"/>', sd, 4)
        # dotted trail with a star at its end
        n = rnd.randint(7, 11); ang0 = rnd.uniform(-30, 30); bend = rnd.uniform(-0.6, 0.6)
        dots = []
        for k in range(n):
            t = k / (n - 1)
            dx = t * 62; dy = math.sin(t * 2.2) * 28 * bend * 2
            dots.append(f'<circle class="dot" cx="{f(dx)}" cy="{f(dy)}" r="{f(2.6 - 1.4*t)}" fill="{GOLD}"/>')
        dots.append(f'<g class="dot" transform="translate({f(72)} {f(math.sin(2.2)*28*bend*2)})">{star(6.5)}</g>')
        add('dt', X(rnd.uniform(150, 178)), y + rnd.uniform(-60, 160), R(ang0), 1, ''.join(dots), sd, 5)
        # scattered dots
        for k in range(3):
            add('dd', X(rnd.uniform(130, 200)), y + rnd.uniform(-100, 200), 0, 1, f'<circle r="{f(rnd.uniform(2,3.6))}" fill="{rnd.choice([GOLD, CHAMP, ROSE])}"/>', sd, 5)
        y += rnd.uniform(205, 250)

side('L'); side('R')
svg.sort(key=lambda t: t[0])
body = '\n'.join(s for _, s in svg)
print(len(els), 'elements', len(body) // 1024, 'KB')

html = open(__import__('os').path.join(__import__('os').path.dirname(__file__), 'orn.html.tpl')).read().replace('%%SVG%%', body).replace('%%ELS%%', json.dumps(els, separators=(',', ':')))
open(OUT, 'w').write(html)
