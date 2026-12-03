"""Schemi del manuale (PNG) disegnati con Pillow."""
from PIL import Image, ImageDraw, ImageFont
import math

F = r"C:\Windows\Fonts\segoeui.ttf"
FB = r"C:\Windows\Fonts\segoeuib.ttf"
def font(s, b=False):
    return ImageFont.truetype(FB if b else F, s)

BLU = (21, 101, 192); VERDE = (46, 125, 50); ARANCIO = (230, 81, 0); GRIGIO = (69, 90, 100)
VIOLA = (106, 27, 154); ROSSO = (198, 40, 40)

def box(d, x, y, w, h, titolo, righe, col, fill=None):
    fill = fill or tuple(int(c + (255 - c) * 0.9) for c in col)
    d.rounded_rectangle((x, y, x + w, y + h), radius=22, fill=fill, outline=col, width=4)
    d.rounded_rectangle((x, y, x + w, y + 62), radius=22, fill=col)
    d.rectangle((x, y + 40, x + w, y + 62), fill=col)
    d.text((x + w / 2, y + 31), titolo, fill="white", font=font(30, True), anchor="mm")
    yy = y + 80
    for r in righe:
        d.text((x + 20, yy), r, fill=(31, 41, 55), font=font(24))
        yy += 34
    return (x, y, w, h)

def freccia(d, p1, p2, col=(55, 65, 81), testo=None, off=(0, -22), doppia=False, w=4):
    d.line([p1, p2], fill=col, width=w)
    def punta(a, b):
        ang = math.atan2(b[1] - a[1], b[0] - a[0]); L = 22
        pts = [b, (b[0] - L * math.cos(ang - 0.4), b[1] - L * math.sin(ang - 0.4)),
               (b[0] - L * math.cos(ang + 0.4), b[1] - L * math.sin(ang + 0.4))]
        d.polygon(pts, fill=col)
    punta(p1, p2)
    if doppia: punta(p2, p1)
    if testo:
        mx, my = (p1[0] + p2[0]) / 2 + off[0], (p1[1] + p2[1]) / 2 + off[1]
        f = font(22, True)
        bb = d.textbbox((mx, my), testo, font=f, anchor="mm")
        d.rectangle((bb[0] - 8, bb[1] - 4, bb[2] + 8, bb[3] + 4), fill="white")
        d.text((mx, my), testo, fill=col, font=f, anchor="mm")

def titolo(d, W, t, s):
    d.text((W / 2, 40), t, fill=(17, 24, 39), font=font(40, True), anchor="mm")
    d.text((W / 2, 88), s, fill=(75, 85, 99), font=font(24), anchor="mm")

# ---------- 1. Architettura ----------
W, H = 2000, 1500
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
titolo(d, W, "Come sono collegati i pezzi", "Ogni freccia è un collegamento che le app fanno da sole: tu usi solo la Root e il sito di GitHub")
box(d, 60, 150, 560, 260, "TU · app Root", ["Sul tuo telefono", "Entri con email e password", "Gestisci tutti i clienti", "Avvii le build degli APK"], VIOLA)
box(d, 60, 560, 560, 260, "Firebase ROOT", ["Progetto mia-console-root-ristoranti", "Elenco clienti (JSON, logo, ID)", "Token GitHub", "Password tecnica dei clienti"], ARANCIO)
box(d, 1380, 150, 560, 300, "Firebase CLIENTE", ["Un progetto per ogni ristorante", "Menu, tavoli, cassa, report", "Impostazioni e password ruoli", "Licenza, telefoni registrati", "Account tecnico della Root"], ARANCIO)
box(d, 1380, 1090, 560, 300, "Telefoni del ristorante", ["App con il nome del locale", "Titolare · Comanda · Preparazione", "Lavorano su Firebase cliente", "Si aggiornano da soli (OTA)", "Stampano in rete o Bluetooth"], VERDE)
box(d, 700, 520, 600, 250, "GitHub · RistoranteApp_V2", ["Codice dell'app ristorante (privato)", "Workflow build_apk_clienti.yml", "Segreti: chiave di firma, GH_PAT"], GRIGIO)
box(d, 700, 830, 600, 210, "GitHub · ristorante-config-rilascio", ["PRIVATO · una cartella per cliente", "config_cliente.properties,", "google-services.json, logo_app.png"], GRIGIO)
box(d, 700, 1100, 600, 250, "GitHub · ristorante-apk-rilascio", ["PUBBLICO · solo i file da scaricare", "APK_<id>.apk, versione_<id>.json", "RistoranteRootApp.apk,", "versione_root.json"], GRIGIO)
box(d, 60, 960, 560, 260, "GitHub · RistoranteRootApp_V2", ["Codice della Root (privato)", "Workflow build_apk_root.yml", "Avviato da Sistema e log", "→ Compila su GitHub"], GRIGIO)
freccia(d, (620, 1150), (700, 1200), GRIGIO, "pubblica la Root", (-20, 40))
freccia(d, (340, 410), (340, 560), VIOLA, "dati Root", (70, 0), True)
freccia(d, (620, 230), (1380, 230), VIOLA, "account tecnico", (0, -30), True)
freccia(d, (620, 360), (700, 600), VIOLA, "AVVIA BUILD", (40, -40))
freccia(d, (620, 400), (700, 900), VIOLA, "salva cartella", (-70, 70))
freccia(d, (1000, 770), (1000, 830), GRIGIO, "legge", (60, 0))
freccia(d, (1300, 700), (1310, 1160), GRIGIO, "pubblica", (60, 0))
freccia(d, (1300, 1300), (1380, 1300), VERDE, "scarica", (0, -30))
freccia(d, (1660, 450), (1660, 1090), VERDE, "tempo reale", (80, 0), True)
im.save("doc/schema_architettura.png")

# ---------- 2. Rilascio ----------
W, H = 2000, 760
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
titolo(d, W, "Come arriva una versione nuova sui telefoni", "Dal codice sul PC all'aggiornamento automatico, senza disinstallare")
passi = [("1 · PC", ["Modifica il codice", "Alza la versione", "(VersioneAppConfig)"], GRIGIO),
         ("2 · Git", ["commit e push", "unione su master", "(la build usa master)"], GRIGIO),
         ("3 · Root", ["Cloud APK", "spunta i clienti", "AVVIA BUILD"], VIOLA),
         ("4 · GitHub", ["Actions compila,", "firma e controlla", "la versione"], GRIGIO),
         ("5 · Pubblica", ["APK_<id>.apk", "versione_<id>.json", "ristorante-apk-rilascio"], GRIGIO),
         ("6 · Telefono", ["«Aggiornamento", "disponibile»", "→ AGGIORNA"], VERDE)]
x = 40
for i, (t, r, c) in enumerate(passi):
    box(d, x, 180, 290, 300, t, r, c)
    if i < len(passi) - 1:
        freccia(d, (x + 290, 330), (x + 330, 330), (55, 65, 81))
    x += 330
d.text((W / 2, 560), "La firma deve essere sempre la stessa (ristorante-release.jks): con una chiave diversa i telefoni rifiutano l'aggiornamento.", fill=ROSSO, font=font(26, True), anchor="mm")
d.text((W / 2, 610), "Versione uguale o più vecchia di quella pubblicata = i telefoni non vedono nulla (il workflow avvisa o blocca).", fill=(75, 85, 99), font=font(24), anchor="mm")
d.text((W / 2, 660), "La Root si aggiorna allo stesso modo: Sistema e log → Compila su GitHub → versione_root.json.", fill=(75, 85, 99), font=font(24), anchor="mm")
im.save("doc/schema_rilascio.png")

# ---------- 3. Comanda ----------
W, H = 2000, 1000
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
titolo(d, W, "Il viaggio di una comanda", "Dal cameriere ai reparti e alla cassa: tutto passa dal database del ristorante, in tempo reale")
box(d, 40, 200, 420, 300, "Cameriere · Comanda", ["Apre il tavolo e i coperti", "Sceglie piatti e varianti", "Priorità P1…P6", "INVIA (ordine o aggiornamento)"], BLU)
box(d, 790, 200, 420, 300, "Firebase cliente", ["Il tavolo aperto", "Una riga = un piatto", "Smista ai reparti", "secondo la configurazione"], ARANCIO)
box(d, 1540, 140, 420, 230, "Schermi reparto", ["Cucina · Griglia · Pizza", "Per tavolo · Produzione", "SEGNA FATTI · Storico"], VERDE)
box(d, 1540, 420, 420, 230, "Stampanti reparto", ["Comanda per reparto", "58 o 80 mm", "Errore → Riprova / Altra"], VERDE)
box(d, 790, 640, 420, 300, "Cassa", ["Conto e scontrino", "Alla romana / Per consumi", "CHIUDI CONTO", "→ storico + report"], BLU)
box(d, 40, 640, 420, 300, "Chiamata dalla sala", ["Chiama portata o piatti", "1° 2° 3° chiamata", "Lampeggia sugli schermi", "Stampa (se attiva)"], BLU)
freccia(d, (460, 350), (790, 350), BLU, "INVIA")
freccia(d, (1210, 300), (1540, 255), VERDE, "subito")
freccia(d, (1210, 400), (1540, 535), VERDE, "se attive")
freccia(d, (1000, 500), (1000, 640), BLU, "conto", (60, 0))
freccia(d, (460, 790), (790, 430), BLU, "chiamata", (-30, 0))
im.save("doc/schema_comanda.png")
print("ok")
