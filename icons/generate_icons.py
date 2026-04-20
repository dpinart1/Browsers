#!/usr/bin/env python3
"""
Generate PNG icons for PS Sales Cockpit Extension.
Uses only stdlib (zlib + struct) — no Pillow required.
"""
import struct, zlib, os

OUT_DIR = os.path.dirname(os.path.abspath(__file__))

# Colors
BG        = (17, 24, 39, 255)       # dark slate (header color)
ACCENT    = (11, 94, 215, 255)      # enterprise blue
ACCENT_2  = (14, 165, 164, 255)     # teal accent
WHITE     = (255, 255, 255, 255)
SHADOW    = (0, 0, 0, 60)

def blend(dst, src):
    """Alpha-blend src over dst (both RGBA tuples)."""
    sr, sg, sb, sa = src
    dr, dg, db, da = dst
    a = sa / 255.0
    out_r = int(sr * a + dr * (1 - a))
    out_g = int(sg * a + dg * (1 - a))
    out_b = int(sb * a + db * (1 - a))
    out_a = 255
    return (out_r, out_g, out_b, out_a)

def make_canvas(size):
    return [[(0, 0, 0, 0) for _ in range(size)] for _ in range(size)]

def fill_rect_rounded(canvas, x0, y0, x1, y1, radius, color):
    size = len(canvas)
    for y in range(max(0, y0), min(size, y1)):
        for x in range(max(0, x0), min(size, x1)):
            # rounded corners
            cx, cy = x, y
            in_corner = False
            if cx < x0 + radius and cy < y0 + radius:
                dx, dy = cx - (x0 + radius - 1), cy - (y0 + radius - 1)
                if dx * dx + dy * dy > radius * radius:
                    in_corner = True
            elif cx >= x1 - radius and cy < y0 + radius:
                dx, dy = cx - (x1 - radius), cy - (y0 + radius - 1)
                if dx * dx + dy * dy > radius * radius:
                    in_corner = True
            elif cx < x0 + radius and cy >= y1 - radius:
                dx, dy = cx - (x0 + radius - 1), cy - (y1 - radius)
                if dx * dx + dy * dy > radius * radius:
                    in_corner = True
            elif cx >= x1 - radius and cy >= y1 - radius:
                dx, dy = cx - (x1 - radius), cy - (y1 - radius)
                if dx * dx + dy * dy > radius * radius:
                    in_corner = True
            if not in_corner:
                canvas[y][x] = blend(canvas[y][x], color)

def fill_triangle(canvas, pts, color):
    """Fill a triangle given 3 (x,y) tuples with simple rasterization."""
    size = len(canvas)
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    minx, maxx = max(0, min(xs)), min(size - 1, max(xs))
    miny, maxy = max(0, min(ys)), min(size - 1, max(ys))

    def sign(p1, p2, p3):
        return (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1])

    for y in range(miny, maxy + 1):
        for x in range(minx, maxx + 1):
            p = (x + 0.5, y + 0.5)
            d1 = sign(p, pts[0], pts[1])
            d2 = sign(p, pts[1], pts[2])
            d3 = sign(p, pts[2], pts[0])
            neg = (d1 < 0) or (d2 < 0) or (d3 < 0)
            pos = (d1 > 0) or (d2 > 0) or (d3 > 0)
            if not (neg and pos):
                canvas[y][x] = blend(canvas[y][x], color)

def draw_icon(size):
    c = make_canvas(size)

    # Background rounded square (full bleed)
    fill_rect_rounded(c, 0, 0, size, size, max(4, size // 6), BG)

    # Accent side bar (vertical, left)
    bar_w = max(2, size // 16)
    fill_rect_rounded(c, 0, int(size * 0.22), bar_w, int(size * 0.78),
                      max(1, bar_w // 2), ACCENT)

    # "Bar chart" glyph — three bars of increasing height (right side)
    base_y = int(size * 0.78)
    gap    = max(1, size // 24)
    bar_width = int(size * 0.16)
    start_x = int(size * 0.26)

    heights = [0.34, 0.50, 0.66]  # percentage of size
    colors  = [ACCENT, ACCENT, ACCENT_2]

    for i, h in enumerate(heights):
        x0 = start_x + i * (bar_width + gap)
        x1 = x0 + bar_width
        top_y = base_y - int(size * h)
        fill_rect_rounded(c, x0, top_y, x1, base_y, max(1, bar_width // 4), colors[i])

    # "Arrow up" glyph on top right — growth indicator
    # Triangle pointing up-right
    tip_x = int(size * 0.82)
    tip_y = int(size * 0.22)
    size_tri = int(size * 0.12)
    pts = [
        (tip_x, tip_y),
        (tip_x - size_tri, tip_y + int(size_tri * 0.4)),
        (tip_x - int(size_tri * 0.4), tip_y + size_tri)
    ]
    fill_triangle(c, pts, ACCENT_2)

    return c

def canvas_to_png(canvas, path):
    size = len(canvas)
    raw = bytearray()
    for y in range(size):
        raw.append(0)  # filter type: none
        for x in range(size):
            r, g, b, a = canvas[y][x]
            raw.extend([r, g, b, a])

    def chunk(tag, data):
        return (struct.pack(">I", len(data))
                + tag + data
                + struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff))

    sig = b"\x89PNG\r\n\x1a\n"
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)  # RGBA, 8-bit
    idat = zlib.compress(bytes(raw), 9)

    png = sig + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)

def main():
    for s in (16, 32, 48, 128):
        canvas = draw_icon(s)
        out = os.path.join(OUT_DIR, f"icon{s}.png")
        canvas_to_png(canvas, out)
        print(f"wrote {out}")

if __name__ == "__main__":
    main()
