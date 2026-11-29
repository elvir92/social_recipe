"""Remove the plain white studio background from an official packshot.
Flood-fills near-white pixels connected to the image border, then feathers the edge.
The product itself is never altered (pixels inside the outline keep their values).
Usage: python3 scripts/cutout.py in.jpg out.png [tolerance=18] [--hull] [--erode=N]
--hull: for convex products (jars) whose white label touches the outline: the mask is
the convex hull of all non-white pixels instead of a border flood fill.
"""
import sys
from collections import deque
from PIL import Image, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
args = [a for a in sys.argv[3:] if not a.startswith("--")]
tol = int(args[0]) if args else 18
hull_mode = "--hull" in sys.argv
erode = next((int(a.split("=")[1]) for a in sys.argv if a.startswith("--erode=")), 1)
im = Image.open(src).convert("RGB")
w, h = im.size
px = im.load()
bg = [[False] * w for _ in range(h)]
def near_white(p): return all(c >= 255 - tol for c in p)
q = deque()
for x in range(w):
    q.append((x, 0)); q.append((x, h - 1))
for y in range(h):
    q.append((0, y)); q.append((w - 1, y))
while q:
    x, y = q.popleft()
    if bg[y][x] or not near_white(px[x, y]):
        continue
    bg[y][x] = True
    for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if 0 <= nx < w and 0 <= ny < h and not bg[ny][nx]:
            q.append((nx, ny))
mask = Image.new("L", (w, h), 0)
if hull_mode:
    from PIL import ImageDraw
    pts = [(x, y) for y in range(0, h, 2) for x in range(0, w, 2) if not bg[y][x]]
    def cross(o, a, b): return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
    pts = sorted(set(pts)); lower, upper = [], []
    for pt in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], pt) <= 0: lower.pop()
        lower.append(pt)
    for pt in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], pt) <= 0: upper.pop()
        upper.append(pt)
    ImageDraw.Draw(mask).polygon(lower[:-1] + upper[:-1], fill=255)
else:
    m = mask.load()
    for y in range(h):
        for x in range(w):
            m[x, y] = 0 if bg[y][x] else 255
mask = mask.filter(ImageFilter.MinFilter(2 * erode + 1)).filter(ImageFilter.GaussianBlur(1.2))
out = im.convert("RGBA"); out.putalpha(mask)
out = out.crop(mask.getbbox())
out.save(dst)
print(dst, out.size)
