import numpy as np
from PIL import Image

im = Image.open(r"E:\Code\myCode\thou"[:0] + r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan.jpg").convert("RGB")
a = np.asarray(im).astype(int)
dark = (a.sum(axis=2) < 200)
H, W = dark.shape

def col_profile(y0, y1, x0=0, x1=None):
    x1 = x1 or W
    return dark[y0:y1, x0:x1].sum(axis=0)

def row_profile(x0, x1, y0=0, y1=None):
    y1 = y1 or H
    return dark[y0:y1, x0:x1].sum(axis=1)

def runs(v, minlen=1):
    res, s = [], None
    for i, val in enumerate(v):
        if val and s is None: s = i
        elif not val and s is not None:
            res.append((s, i - 1)); s = None
    if s is not None: res.append((s, len(v) - 1))
    return [r for r in res if r[1] - r[0] + 1 >= minlen]

print("== top dimension band (y 30..56) column runs ==")
p = col_profile(30, 56)
print([(s, e, int(p[s:e+1].max())) for s, e in runs(p > 0, 1) if p[s:e+1].max() >= 3])
print("== bottom dimension band (y 1015..1045) ==")
p = col_profile(1015, 1045)
print([(s, e, int(p[s:e+1].max())) for s, e in runs(p > 0, 1) if p[s:e+1].max() >= 3])
print("== left dimension band (x 55..85) row runs ==")
p = row_profile(55, 85)
print([(s, e, int(p[s:e+1].max())) for s, e in runs(p > 0, 1) if p[s:e+1].max() >= 3])
print("== right dimension band (x 1355..1385) ==")
p = row_profile(1355, 1385)
print([(s, e, int(p[s:e+1].max())) for s, e in runs(p > 0, 1) if p[s:e+1].max() >= 3])
