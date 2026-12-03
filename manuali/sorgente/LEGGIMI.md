# Sorgente dei manuali

Rigenera i due file Word con Node.js (da questa cartella):

1. `npm install docx` (solo la prima volta)
2. `node completo.js` → `Manuale_completo_Root_e_App.docx`
3. `node cliente.js` → `Guida_ristorante_utente.docx`

- `doc/`: schermate (già ridotte, con password, token, email e UID coperti) e schemi.
- `schemi.py`: disegna gli schemi (Pillow).
- `adbui.py`, `redact.py`: fotografano l'emulatore via adb e coprono i dati sensibili.

I .docx vengono scritti in questa cartella: spostali in `documentazione/manuali/`.
