import numpy as np
from PIL import Image, ImageDraw, ImageFont

SRC = r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan.jpg"
OUT = r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan_grid.png"
im = Image.open(SRC).convert("RGB")
X0, Y0, X1, Y1 = 221, 175, 1218, 904
crop = im.crop((X0, Y0, X1, Y1))
S = 2
big = crop.resize((crop.width * S, crop.height * S), Image.LANCZOS)
d = ImageDraw.Draw(big)
try:
    font = ImageFont.truetype("arial.ttf", 13)
except Exception:
    font = ImageFont.load_default()
for x in range(X0 - (X0 % 50) + 50, X1, 50):
    px = (x - X0) * S
    major = (x % 100 == 0)
    d.line([(px, 0), (px, big.height)], fill=(255, 0, 0) if major else (255, 170, 170), width=1)
    if major:
        d.text((px + 2, 2), str(x), fill=(220, 0, 0), font=font)
for y in range(Y0 - (Y0 % 50) + 50, Y1, 50):
    py = (y - Y0) * S
    major = (y % 100 == 0)
    d.line([(0, py), (big.width, py)], fill=(0, 0, 255) if major else (170, 170, 255), width=1)
    if major:
        d.text((2, py + 2), str(y), fill=(0, 0, 220), font=font)
big.save(OUT)
print("saved", OUT, big.size)
