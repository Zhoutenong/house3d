import numpy as np
from PIL import Image

im = Image.open(r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan.jpg").convert("RGB")
a = np.asarray(im).astype(int)
H, W, _ = a.shape
dark = (a.sum(axis=2) < 150)

# house region only (exclude compass and dimension lines)
X0, X1, Y0, Y1 = 200, 1260, 170, 915
m = np.zeros_like(dark)
m[Y0:Y1, X0:X1] = dark[Y0:Y1, X0:X1]
ys, xs = np.nonzero(m)
print("house bbox x", xs.min(), xs.max(), "y", ys.min(), ys.max())

def runs(v, minlen=1):
    res, s = [], None
    for i, val in enumerate(v):
        if val and s is None: s = i
        elif not val and s is not None:
            res.append((s, i - 1)); s = None
    if s is not None: res.append((s, len(v) - 1))
    return [r for r in res if r[1] - r[0] + 1 >= minlen]

# horizontal wall bands: rows where a long dark run exists
MIN_RUN = 22
rects = []
# horizontal: scan rows, gather runs
hrows = []
for y in range(Y0, Y1):
    for (s, e) in runs(m[y, X0:X1], MIN_RUN):
        hrows.append((y, s + X0, e + X0))
# cluster vertically
used = [False] * len(hrows)
hrows.sort()
clusters = []
for i, (y, s, e) in enumerate(hrows):
    if used[i]: continue
    cur = [(y, s, e)]
    used[i] = True
    changed = True
    while changed:
        changed = False
        for j, (y2, s2, e2) in enumerate(hrows):
            if used[j]: continue
            ly, ls, le = cur[-1]
            if abs(y2 - ly) <= 1 and not (e2 < ls - 2 or s2 > le + 2):
                cur.append((y2, s2, e2)); used[j] = True; changed = True
    ys_c = [c[0] for c in cur]
    if len(ys_c) >= 5:
        clusters.append((min(ys_c), max(ys_c), min(c[1] for c in cur), max(c[2] for c in cur)))
print("--- horizontal wall rects (y0,y1,x0,x1) ---")
for c in sorted(clusters): print(c, "thick", c[1]-c[0]+1)

# vertical
vcols = []
for x in range(X0, X1):
    for (s, e) in runs(m[Y0:Y1, x], MIN_RUN):
        vcols.append((x, s + Y0, e + Y0))
vcols.sort()
used = [False] * len(vcols)
clusters = []
for i, (x, s, e) in enumerate(vcols):
    if used[i]: continue
    cur = [(x, s, e)]; used[i] = True
    changed = True
    while changed:
        changed = False
        for j, (x2, s2, e2) in enumerate(vcols):
            if used[j]: continue
            lx, ls, le = cur[-1]
            if abs(x2 - lx) <= 1 and not (e2 < ls - 2 or s2 > le + 2):
                cur.append((x2, s2, e2)); used[j] = True; changed = True
    xs_c = [c[0] for c in cur]
    if len(xs_c) >= 5:
        clusters.append((min(xs_c), max(xs_c), min(c[1] for c in cur), max(c[2] for c in cur)))
print("--- vertical wall rects (x0,x1,y0,y1) ---")
for c in sorted(clusters): print(c, "thick", c[1]-c[0]+1)
