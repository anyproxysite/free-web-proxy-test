"""Contact sheet of one proxy's screenshots for human review.
Usage: python3 sheet.py results/2026-11 anyproxy  -> results/2026-11/_sheet-anyproxy.jpg
"""
import sys, glob, os
from PIL import Image, ImageDraw

d, proxy = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(os.path.join(d, f"{proxy}-*.png")))
W, H, cols = 640, 400, 2
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (W * cols, (H + 24) * rows), "white")
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    x, y = (i % cols) * W, (i // cols) * (H + 24)
    sheet.paste(Image.open(f).convert("RGB").resize((W, H)), (x, y + 24))
    draw.text((x + 6, y + 5), os.path.basename(f), fill="black")
out = os.path.join(d, f"_sheet-{proxy}.jpg")
sheet.save(out, quality=70)
print(out)
