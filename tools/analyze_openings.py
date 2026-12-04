import numpy as np
from PIL import Image

im = Image.open(r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan.jpg").convert("RGB")
a = np.asarray(im).astype(int)
dark = (a.sum(axis=2) < 170)

def runs(v, minlen=1):
    res, s = [], None
    for i, val in enumerate(v):
        if val and s is None: s = i
        elif not val and s is not None:
            res.append((s, i - 1)); s = None
    if s is not None: res.append((s, len(v) - 1))
    return [r for r in res if r[1] - r[0] + 1 >= minlen]

def band_h(name, y0, y1, x0, x1, thr=0.55):
    """horizontal wall band: per-column dark ratio; gaps = openings"""
    ratio = dark[y0:y1, x0:x1].mean(axis=0)
    solid = ratio > thr
    gaps = runs(~solid, 6)
    print(f"{name}: y[{y0},{y1}] x[{x0},{x1}]  openings:", [(s + x0, e + x0, round((e - s + 1) * 0.01387, 2)) for s, e in gaps])

def band_v(name, x0, x1, y0, y1, thr=0.55):
    ratio = dark[y0:y1, x0:x1].mean(axis=1)
    solid = ratio > thr
    gaps = runs(~solid, 6)
    print(f"{name}: x[{x0},{x1}] y[{y0},{y1}]  openings:", [(s + y0, e + y0, round((e - s + 1) * 0.01387, 2)) for s, e in gaps])

band_h("TOP ext", 186, 201, 283, 940)
band_h("BOTTOM ext", 878, 893, 231, 1208)
band_v("LEFT ext", 232, 248, 414, 894)
band_v("RIGHT ext (bedA)", 1191, 1207, 645, 894)
band_v("V8 right (entrance/cloak)", 1085, 1100, 370, 662)
band_v("V6 kitchen right", 924, 939, 185, 387)
band_v("V2 bedC left", 284, 299, 185, 431)
band_h("H2 bathB/kitchen south", 338, 345, 505, 940)
band_h("H3 bedC south", 415, 430, 231, 514)
band_h("H4 entrance north", 371, 386, 923, 1101)
band_h("H5 cloak north", 493, 500, 947, 1101)
band_h("H6 cloak south", 607, 613, 947, 1101)
band_h("H7 bedA ext north", 646, 661, 1084, 1208)
band_h("H9 bathA south", 635, 642, 231, 400)
band_v("V3 bathA east", 392, 399, 423, 643)
band_v("V4 bedC/living", 506, 513, 185, 894)
band_v("V5 bathB/kitchen", 694, 701, 185, 346)
band_v("V7 living/cloak+bedA", 948, 955, 479, 894)
band_v("V10 stub", 1028, 1035, 479, 501)
