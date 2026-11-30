import json, sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
A = sys.argv[1]  # project assets dir
rng = np.random.default_rng(2026)

# ---------- 1. new logo: gold artwork with alpha (artwork pixels unchanged) ----------
C = np.asarray(Image.open(f'{A}/logo-baru.jpg').convert('RGB')).astype(float)
V = C.max(2); solid = V > 70
_, (iy, ix) = ndimage.distance_transform_edt(~solid, return_indices=True)
G = C[iy, ix]
alpha = np.clip(V / np.maximum(G.max(2), 1), 0, 1); alpha[solid] = 1; alpha[V < 3] = 0
rgb = np.where(solid[..., None], C, G)
ys, xs = np.where(alpha > 0)
x0, x1, y0, y1 = xs.min() - 16, xs.max() + 17, ys.min() - 16, ys.max() + 17
rgba = np.dstack([rgb, alpha * 255])[y0:y1, x0:x1]
Image.fromarray(np.round(rgba).astype(np.uint8), 'RGBA').save(f'{A}/logo-gold.png')
lw, lh = x1 - x0, y1 - y0
print('logo-gold.png', lw, lh, 'artwork px kept:', int(solid.sum()))

# ---------- 2. particle starts (old logo + card) and targets (new logo) ----------
N = 1400
# screen layout (must match compositions): old logo 480x480 at (300,530); card 600x700 at (240,470)
old = np.asarray(Image.open(f'{A}/logo-lama.png').convert('RGB')).astype(float)
mx, mn = old.max(2), old.min(2)
sat = (mx - mn) / np.maximum(mx, 1)
art = (sat > 0.22) | (mx < 170)
oy, ox = np.where(art)
pick = rng.choice(len(ox), 950, replace=False)
s_old = np.c_[300 + (ox[pick] + rng.random(950)) * 480 / 447, 530 + (oy[pick] + rng.random(950)) * 480 / 447]
c_old = old[oy[pick], ox[pick]]
n_card = N - 950
s_card = np.c_[240 + rng.random(n_card) * 600, 470 + rng.random(n_card) * 700]
c_card = np.tile([246, 238, 223], (n_card, 1))
starts = np.r_[s_old, s_card]; scol = np.r_[c_old, c_card]
# new logo targets: displayed at scale K, centre (540, 860)
K = 1.25
la = rgba[..., 3] / 255
ty, tx = np.where(la > 0.6)
tp = rng.choice(len(tx), N, replace=False)
targets = np.c_[540 + (tx[tp] + rng.random(N) - lw / 2) * K, 860 + (ty[tp] + rng.random(N) - lh / 2) * K]
tcol = rgba[ty[tp], tx[tp], :3]
perm = rng.permutation(N)
starts, scol = starts[perm], scol[perm]
data = {
    'K': K, 'logoW': int(lw), 'logoH': int(lh),
    's': np.round(starts, 1).ravel().tolist(), 't': np.round(targets, 1).ravel().tolist(),
    'sc': scol.astype(int).ravel().tolist(), 'tc': tcol.astype(int).ravel().tolist(),
    'seed': rng.random(N * 4).round(4).tolist(),
}
open(f'{A}/particles.js', 'w').write('window.__SL_PARTICLES = ' + json.dumps(data, separators=(',', ':')) + ';\n')
print('particles', N)

# ---------- 3. silk (base + gold-lit) with hidden damask ----------
W, H = 1240, 2200
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def smooth_noise(sig, amp):
    n = rng.standard_normal((H, W)).astype(np.float32)
    n = ndimage.gaussian_filter(n, sig)
    return n / n.std() * amp
wx, wy = smooth_noise(260, 110), smooth_noise(260, 110)
a = -0.72
u = (xx + wx) * np.cos(a) + (yy + wy) * np.sin(a)
v = -(xx + wx) * np.sin(a) + (yy + wy) * np.cos(a)
n1 = smooth_noise(320, 1.0); n2 = smooth_noise(180, 1.0)
# long silk drapes: smooth, mostly one direction, folds that swell and thin along their length
h = (0.75 * np.sin(u / 170 + 2.4 * n1 + 0.9 * np.sin(v / 640))
     + 0.30 * np.sin(u / 72 + 1.6 * n2 + 0.6 * np.sin(v / 380))
     + 0.08 * np.sin(u / 31 + 1.2 * n2))
h = ndimage.gaussian_filter(h, 3.0)
# damask: 8-point star lattice, drawn at 2x then reduced
T = 180; S2 = 2
tile = Image.new('L', (T * S2, T * S2), 0); d = ImageDraw.Draw(tile)
c = T * S2 / 2; r = 52 * S2
sq1 = [(c - r, c - r), (c + r, c - r), (c + r, c + r), (c - r, c + r)]
rr = r * 1.4142
sq2 = [(c, c - rr), (c + rr, c), (c, c + rr), (c - rr, c)]
d.polygon(sq1, outline=255, width=1 * S2); d.polygon(sq2, outline=255, width=1 * S2)
d.ellipse([c - 18 * S2, c - 18 * S2, c + 18 * S2, c + 18 * S2], outline=255, width=1 * S2)
for k in (0, T * S2):
    for m in (0, T * S2):
        d.ellipse([k - 10 * S2, m - 10 * S2, k + 10 * S2, m + 10 * S2], outline=255, width=1 * S2)
d.line([(0, c), (T * S2 * 0.12, c)], fill=255, width=1 * S2); d.line([(T * S2 * 0.88, c), (T * S2, c)], fill=255, width=1 * S2)
d.line([(c, 0), (c, T * S2 * 0.12)], fill=255, width=1 * S2); d.line([(c, T * S2 * 0.88), (c, T * S2)], fill=255, width=1 * S2)
tile = np.asarray(tile.resize((T, T), Image.LANCZOS)).astype(np.float32) / 255
P = np.tile(tile, (H // T + 1, W // T + 1))[:H, :W]
# fold the damask into the silk so it bends with it
P = ndimage.map_coordinates(P, [yy + wy * 0.4, xx + wx * 0.4], order=1, mode='wrap')
h = h + 0.010 * P
gy, gx = np.gradient(h)
bump = 34.0
N3 = np.dstack([-gx * bump, -gy * bump, np.ones_like(h)]); N3 /= np.linalg.norm(N3, axis=2, keepdims=True)
L = np.array([-0.35, -0.55, 0.76]); L /= np.linalg.norm(L)
Hh = L + np.array([0, 0, 1.0]); Hh /= np.linalg.norm(Hh)
diff = np.clip((N3 * L).sum(2), 0, 1); spec = np.clip((N3 * Hh).sum(2), 0, 1)
def lerp3(c1, c2, t): return np.array(c1) * (1 - t[..., None]) + np.array(c2) * t[..., None]
shadow, mid, hi = (12, 2, 5), (40, 6, 14), (74, 14, 26)
t = diff ** 1.6
base = np.where(t[..., None] < 0.5, lerp3(shadow, mid, np.clip(t * 2, 0, 1)), lerp3(mid, hi, np.clip(t * 2 - 1, 0, 1)))
base = base + (spec ** 16)[..., None] * np.array([96, 34, 36]) * 0.40
base = base * (1 - 0.012 * P[..., None])
Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).save(f'{A}/silk-base.jpg', quality=93)
champ = np.array([255, 226, 176])
q1, q2 = np.percentile(spec, 70), np.percentile(spec, 99.5)
crest = np.clip((spec - q1) / (q2 - q1), 0, 1) ** 1.8
lit = (base * 1.45
       + crest[..., None] * champ * 0.62
       + (P * (0.015 + 0.35 * crest))[..., None] * champ * 0.22)
Image.fromarray(np.clip(lit, 0, 255).astype(np.uint8)).save(f'{A}/silk-lit.jpg', quality=93)
print('silk', W, H)

# ---------- 4. grain tile ----------
g = rng.normal(128, 52, (384, 384)).clip(0, 255).astype(np.uint8)
Image.fromarray(g, 'L').save(f'{A}/grain.png')
