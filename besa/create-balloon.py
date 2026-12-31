"""Paint a transparent, textured balloon illustration with Pillow and NumPy."""
from pathlib import Path
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

S = 3
W, H = 270 * S, 375 * S
rng = np.random.default_rng(23)
canvas = Image.new("RGBA", (W, H))
pen = ImageDraw.Draw(canvas)


def points(coords):
    return [((x - 45) * S, y * S) for x, y in coords]


def line(coords, color, width=1):
    pen.line(points(coords), fill=color, width=max(1, round(width * S)), joint="curve")


def curve(a, b, c, d, color, width=1):
    ts = np.linspace(0, 1, 45)
    line([((1-t)**3*a[0]+3*(1-t)**2*t*b[0]+3*(1-t)*t*t*c[0]+t**3*d[0],
           (1-t)**3*a[1]+3*(1-t)**2*t*b[1]+3*(1-t)*t*t*c[1]+t**3*d[1]) for t in ts], color, width)


# Suspension ropes sit behind the envelope.
for a, b in [((110, 220), (145, 320)), ((142, 246), (158, 319)),
             ((218, 246), (202, 319)), ((250, 220), (215, 320))]:
    line([a, b], "#805b3b", 1.8)
    line([(a[0]+.5, a[1]), (b[0]+.5, b[1])], "#d9ad70", .65)
line([(143, 310), (217, 310)], "#8d6241", 2)

# Layered pigment variation and paper grain.
yy, xx = np.mgrid[0:H, 0:W]
x = xx / S + 45
y = yy / S
t = np.clip((y - 12) / 244, 0, 1)
radius = 140 * np.sin(np.pi*t)**.52 * (1-.42*t) + 27*t**8
u = (x - 180) / np.maximum(radius, .1)
mask = (y >= 12) & (y <= 256) & (np.abs(u) <= 1)
theta = np.arcsin(np.clip(u, -1, 1))
panel = np.floor((theta / np.pi + .5) * 8 + .5).astype(int) % 2
gold = np.array([233., 174., 57.])
teal = np.array([93., 165., 151.])
rgb = np.where(panel[..., None] == 0, gold, teal)
noise = np.zeros((H, W))
for size, strength in [(11, 17), (35, 10), (100, 6), (300, 3)]:
    small = Image.fromarray(rng.integers(0, 256, (size, size), dtype=np.uint8))
    field = np.asarray(small.resize((W, H), Image.Resampling.BICUBIC), dtype=float)
    noise += (field - 128) / 75 * strength
noise += rng.normal(0, 3.2, (H, W))
light = 18 * np.exp(-((u+.32)/.43)**2) - 25*np.abs(u)**5 - 10*t
rgb = np.clip(rgb + (noise + light)[..., None], 0, 255).astype(np.uint8)
rgba = np.concatenate([rgb, (mask*255).astype(np.uint8)[..., None]], axis=2)
canvas.alpha_composite(Image.fromarray(rgba, "RGBA"))
pen = ImageDraw.Draw(canvas)

def edge(side):
    return [(180 + side * (140*math.sin(math.pi*q)**.52*(1-.42*q)+27*q**8), 12+244*q)
            for q in np.linspace(.001, 1, 160)]
line(edge(-1), "#9d7040", 1.3)
line(edge(1), "#9d7040", 1.3)
for angle in np.linspace(-math.pi/2, math.pi/2, 9)[1:-1]:
    coords = []
    for q in np.linspace(.002, 1, 140):
        r = 140*math.sin(math.pi*q)**.52*(1-.42*q)+27*q**8
        coords.append((180+r*math.sin(angle), 12+244*q))
    line(coords, (128, 88, 44, 170), .7)
for base in [133, 214]:
    coords = []
    q = (base-12)/244
    r = 140*math.sin(math.pi*q)**.52*(1-.42*q)+27*q**8
    for k in range(101):
        v = -1+2*k/100
        coords.append((180+r*v, base+7*(1-v*v)+2*math.sin(k*.28)))
    line(coords, "#986537", 1.7)
    for k in range(5):
        left = 180-r+2*r*k/5
        right = left+2*r/5
        curve((left, base), (left+3, base+13), (right-3, base+13), (right, base),
              "#b88a4a", .9)
line([(153, 256), (207, 256), (204, 263), (156, 263), (153, 256)], "#865433", 2)

# Woven basket, rim and a little heart on the rope.
basket = Image.new("RGBA", (W, H))
bp = ImageDraw.Draw(basket)
poly = points([(136, 316), (224, 316), (216, 358), (199, 363), (160, 363), (144, 358)])
bp.polygon(poly, fill="#bd8650")
weave = Image.new("RGBA", (W, H))
wp = ImageDraw.Draw(weave)
for row in range(13):
    y0 = 317 + row*3.4
    wp.line(points([(135, y0), (225, y0+1)]), fill="#85572e", width=2)
    for col in range(23):
        x0 = 134 + col*4 + (row%2)*2
        wp.line(points([(x0, y0), (x0+1.5, y0+3)]), fill="#e1ae6d", width=2)
weave.putalpha(Image.fromarray(np.minimum(np.asarray(weave.getchannel("A")), np.asarray(basket.getchannel("A")))))
basket.alpha_composite(weave)
canvas.alpha_composite(basket)
pen = ImageDraw.Draw(canvas)
curve((134, 316), (158, 321), (203, 321), (226, 316), "#795030", 4)
curve((135, 314), (158, 319), (203, 319), (225, 314), "#e0ae69", 1.3)
curve((180, 298), (166, 282), (158, 300), (180, 313), "#a76b43", 1.4)
curve((180, 298), (194, 282), (202, 300), (180, 313), "#a76b43", 1.4)
canvas.resize((540, 750), Image.Resampling.LANCZOS).save(Path(__file__).with_name("balloon.webp"), quality=92, method=6)
