from PIL import Image
im = Image.open(r"E:\Code\myCode\thoughts\workspace\house3d\tools\plan.jpg").convert("RGB")
regions = {
    "kitchen_south": (690, 320, 945, 365, 4),
    "cloak_door": (930, 465, 1110, 625, 4),
    "corner_bathA": (225, 400, 330, 450, 5),
}
for name, (x0, y0, x1, y1, s) in regions.items():
    c = im.crop((x0, y0, x1, y1))
    c = c.resize((c.width * s, c.height * s), Image.NEAREST)
    c.save(rf"E:\Code\myCode\thoughts\workspace\house3d\tools\zoom_{name}.png")
    print(name, c.size)
