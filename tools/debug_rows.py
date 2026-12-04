import numpy as np
from PIL import Image

im = Image.open(r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan.jpg").convert("RGB")
a = np.asarray(im).astype(int)
dark = (a.sum(axis=2) < 170)

def col(y0, y1, x):
    print(f"col x={x}: rows {y0}..{y1} dark =", "".join("#" if dark[y, x] else "." for y in range(y0, y1)))

def row(y, x0, x1):
    print(f"row y={y}: cols {x0}..{x1} dark =", "".join("#" if dark[y, x] else "." for x in range(x0, x1)))

col(400, 445, 350)
col(400, 445, 450)
col(400, 445, 480)
row(420, 240, 520)
row(425, 240, 520)
row(430, 240, 520)
row(341, 500, 940)
row(343, 500, 940)
row(338, 690, 830)
col(330, 355, 750)
col(330, 355, 800)
col(330, 355, 830)
col(330, 355, 900)
