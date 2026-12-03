import sys
from PIL import Image, ImageDraw, ImageFont
def copri(nome, boxes, testo="••••••••"):
    p = f"img/{nome}.png"
    im = Image.open(p).convert("RGB")
    d = ImageDraw.Draw(im)
    for (x1, y1, x2, y2) in boxes:
        d.rounded_rectangle((x1+6, y1+6, x2-6, y2-6), radius=18, fill=(243, 244, 246), outline=(209, 213, 219), width=3)
        try:
            f = ImageFont.truetype("arial.ttf", 44)
        except Exception:
            f = None
        d.text((x1 + 40, (y1 + y2) // 2 - 24), testo, fill=(107, 114, 128), font=f)
    im.save(p)
    t = im.copy(); t.thumbnail((360, 800)); t.save(f"img/prev/{nome}.jpg", quality=70)
if __name__ == "__main__":
    copri("r10_password_1", [(84, 820, 1196, 964), (84, 1073, 1196, 1217), (84, 1326, 1196, 1470)])
