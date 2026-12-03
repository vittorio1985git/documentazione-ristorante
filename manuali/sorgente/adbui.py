"""Piccolo pilota adb per le schermate del manuale (emulator-5554, Pixel 10 Pro)."""
import subprocess, sys, time, re, os
import xml.etree.ElementTree as ET

ADB = r"C:\Users\pvittorio\AppData\Local\Android\Sdk\platform-tools\adb.exe"
DEV = os.environ.get("DEV", "emulator-5554")
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "img")
os.makedirs(IMG, exist_ok=True)


def adb(*args, binary=False, timeout=60):
    r = subprocess.run([ADB, "-s", DEV] + list(args), capture_output=True, timeout=timeout)
    return r.stdout if binary else r.stdout.decode("utf-8", "replace")


def sh(cmd):
    return adb("shell", cmd)


def sveglia():
    sh("input keyevent KEYCODE_WAKEUP")
    sh("wm dismiss-keyguard")


def nodi():
    for _ in range(3):
        out = sh("uiautomator dump /sdcard/u.xml >/dev/null 2>&1; cat /sdcard/u.xml")
        i = out.find("<?xml")
        if i >= 0:
            try:
                root = ET.fromstring(out[i:].strip())
                break
            except ET.ParseError:
                pass
        time.sleep(1)
    else:
        return []
    res = []
    for n in root.iter("node"):
        b = re.findall(r"\d+", n.get("bounds", ""))
        if len(b) != 4:
            continue
        x1, y1, x2, y2 = map(int, b)
        res.append({"t": n.get("text", ""), "d": n.get("content-desc", ""), "id": n.get("resource-id", ""),
                    "x": (x1 + x2) // 2, "y": (y1 + y2) // 2, "b": (x1, y1, x2, y2),
                    "click": n.get("clickable") == "true", "chk": n.get("checked") == "true"})
    return res


def trova(testo, esatto=False, idx=0, rid=None):
    ns = nodi()
    cand = []
    for n in ns:
        if rid and not n["id"].endswith(rid):
            continue
        s = n["t"] or n["d"]
        if rid and not testo:
            cand.append(n); continue
        if not s:
            continue
        if (s == testo) if esatto else (testo.lower() in s.lower()):
            cand.append(n)
    return cand[idx] if len(cand) > idx else None


def tocca(testo=None, esatto=False, idx=0, rid=None, attesa=1.5, obbl=True):
    n = trova(testo, esatto, idx, rid)
    if not n:
        if obbl:
            print("NON TROVATO:", testo, rid)
        return False
    sh(f"input tap {n['x']} {n['y']}")
    time.sleep(attesa)
    return True


def tap(x, y, attesa=1.2):
    sh(f"input tap {x} {y}")
    time.sleep(attesa)


def scrivi(testo):
    sh("input text " + testo.replace(" ", "%s"))


def scorri(su=False, dy=1300, attesa=1.0):
    if su:
        sh(f"input swipe 640 900 640 {900 + dy} 400")
    else:
        sh(f"input swipe 640 {900 + dy} 640 900 400")
    time.sleep(attesa)


def scorri_fino(testo, max_giri=12):
    for _ in range(max_giri):
        if trova(testo):
            return True
        scorri()
    return trova(testo) is not None


def indietro(attesa=1.2):
    sh("input keyevent KEYCODE_BACK")
    time.sleep(attesa)


def foto(nome, attesa=1.0):
    time.sleep(attesa)
    data = adb("exec-out", "screencap -p", binary=True)
    p = os.path.join(IMG, nome + ".png")
    with open(p, "wb") as f:
        f.write(data)
    try:
        from PIL import Image
        os.makedirs(os.path.join(IMG, "prev"), exist_ok=True)
        im = Image.open(p)
        im.thumbnail((360, 800))
        im.convert("RGB").save(os.path.join(IMG, "prev", nome + ".jpg"), quality=70)
    except Exception as e:
        print("prev", e)
    return p


def testi():
    return [(n["t"] or n["d"]) for n in nodi() if (n["t"] or n["d"])]


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "testi":
        for t in testi():
            print(t)
    elif cmd == "foto":
        print(foto(sys.argv[2]))
    elif cmd == "tocca":
        print(tocca(sys.argv[2]))
    elif cmd == "nodi":
        for n in nodi():
            if n["t"] or n["d"] or n["click"]:
                print(n["t"] or n["d"] or "-", n["id"].split("/")[-1], n["b"], "C" if n["click"] else "", "X" if n["chk"] else "")


def foto_testi(nome, attesa=1.0):
    p = foto(nome, attesa)
    os.makedirs(os.path.join(IMG, "txt"), exist_ok=True)
    with open(os.path.join(IMG, "txt", nome + ".txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(testi()))
    return p


def foto_scorrendo(prefisso, max_pag=8, dy=1500):
    """Foto della pagina, scorrendo finché il contenuto cambia."""
    prec = None
    for i in range(1, max_pag + 1):
        foto_testi(f"{prefisso}_{i}")
        t = testi()
        if t == prec:
            os.remove(os.path.join(IMG, f"{prefisso}_{i}.png"))
            break
        prec = t
        scorri(dy=dy)
