# Piano di test completo — App Ristorante e Console Root

Questo documento contiene **tutte** le prove da fare per poter dire che l'app del ristorante e la Console Root funzionano senza errori, **in tutte le configurazioni che la Root permette di scegliere**.

Contiene anche, riordinate, **tutte le prove che ti avevo già chiesto e che non hai ancora fatto**:
- Tappa 1, prove 1.1–1.22;
- Blocchi 4, 5.1–5.6, 6.3 e 7 di `operazioni_manuali.md`.

Nessuna è stata tolta: in fondo (Sezione E) c'è la tabella "vecchio numero → nuovo codice".

> Scritto il 21/11/2026 e riscritto passo passo il 24/11/2026, sul codice del branch `sviluppo-004`, con la Fase 10 compresa: app 1.1.0, Root 1.1.0. Etichette dei pulsanti ricontrollate sul codice e sulle schermate il 24/11/2026.

---

## Come usare questo documento

### Che cosa ti serve

**Dispositivi.** Ti servono **almeno 2 dispositivi** (un telefono vero + l'emulatore sul PC). Con 3 o 4 è più comodo.

| Dispositivo | A cosa serve |
|---|---|
| **Telefono A** | Cameriere (ruolo **Comanda**) e poi Titolare (ruolo **Titolare**) |
| **Telefono B** | Schermo di reparto **Cucina**, **Griglia** o **Pizza** (ruolo **Preparazione**) e **Cassa** (ruolo **Titolare**) |
| **Telefono C / tablet** (facoltativo) | Secondo schermo di reparto, per le prove con 3 reparti |
| **Emulatore** (Pixel 10 Pro su Android Studio, procedura **P1**) | Secondo cameriere per le prove "due telefoni sullo stesso tavolo"; può fare anche da Root |
| **Telefono Root** | Dove è installata la Console Root (icona **Gestione ristoranti**). Può essere lo stesso Telefono A |

**Se hai solo un telefono vero + l'emulatore:**
- **Telefono A = emulatore** (cameriere, Titolare e Root);
- **Telefono B = il telefono vero** (reparto, Cassa e tutte le prove di stampa e Bluetooth);
- quando una prova chiede un **Telefono C**, segnala la prova come **N/A** (non applicabile) e scrivi nelle note "manca il terzo telefono".

**Cosa NON si può provare sull'emulatore** (in queste prove usa il telefono vero):
- Bluetooth: l'emulatore non ce l'ha;
- **Cerca stampanti in rete**: l'emulatore vive in una rete finta;
- stampa reale su carta;
- installazione dell'aggiornamento automatico: si prova meglio su un telefono vero.

Tutto il resto (tavoli, menu, cassa, schermi, report, Root) va bene anche sull'emulatore.

**Cliente di prova**: usa **sempre** il ristorante **Ristorante Test** (codice `testVittorio000`, progetto Firebase `ristorante-test-1`). **Mai** `fraBitonti001` finché non arrivi alla Sezione C, gruppo OTA-05.

**Carta e penna**: ti servono per annotare le password (Sezione 0.2) e l'ora dei KO. Le password **non** vanno mai scritte in chat né in questo file.

### Ordine dei lavori, passo passo

1. Leggi una volta le **procedure di base P1…P12** qui sotto: nei casi di test troverai scritto "procedura **P6**" ecc. invece di ripetere ogni volta tutti i tocchi.
2. Fai la **Sezione 0 — Preparazione**, dall'inizio alla fine, nell'ordine 0.1 → 0.2 → 0.3 → 0.4 → 0.5. Si fa **una volta sola**. Tempo: circa **1 ora e mezza** (di più se devi inserire tutto il menu a mano).
3. Profilo **C1** (Sezione B): è la configurazione che hai appena impostato in 0.3. Esegui **tutti** i casi della **Sezione C**, gruppo per gruppo, nell'ordine in cui sono scritti. È il giro più lungo: conta **2–3 giornate** di lavoro, puoi dividerlo in più sessioni (annota fin dove sei arrivato).
4. Profili **C2 … C20** (Sezione B), uno alla volta, nell'ordine. Per ognuno:
   1. imposti la configurazione nella Root seguendo i passi della scheda del profilo;
   2. esegui **solo** i casi elencati nella scheda (sono quelli che quella configurazione può rompere);
   3. alla fine rimetti la configurazione di partenza con la procedura **P12**, salvo quando la scheda del profilo successivo dice di partire da quella attuale (succede per C10 e C11, che partono da C9).

   Ogni profilo richiede da **15 a 45 minuti**; C1 escluso, tutti i profili insieme sono circa **1 giornata e mezza**.
5. **Sezione C, gruppi OTA, SIC, REG**: aggiornamento automatico, regole di sicurezza e regressione finale (circa mezza giornata).
6. **Sezione D**: criteri finali e modulo riepilogo da compilare e mandarmi.

**Perché non si provano tutte le combinazioni.** Le opzioni della Root sono più di 40: tutte le combinazioni sarebbero milioni. Si usa il metodo "a coppie" (pairwise), come nei collaudi professionali. Ogni opzione viene provata accesa e spenta, e ogni coppia di opzioni che si influenzano a vicenda (per esempio reparti e stampanti, bambini e saletta, ingredienti e rimozione) compare insieme in almeno un profilo. Con 21 profili (C1…C20, con C5 diviso in C5a e C5b) si copre tutto quello che può davvero rompersi.

### Come segnare OK / KO / N/A

- Ogni caso ha un codice (es. `COM-07`) e in fondo la riga `- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______`.
- Apri questo file con il **Blocco note** del PC e, al posto di `[ ]`, scrivi `[x]` nella casella giusta:
  - **OK** = è successo tutto quello che c'è scritto sotto ✅ **Deve succedere**;
  - **KO** = anche una sola cosa è diversa;
  - **N/A** = la prova non si può fare in quel profilo o con i dispositivi che hai (scrivi il motivo in **Note**).
- Quando ripeti un caso dentro un profilo diverso da C1, scrivi il risultato accanto al codice del caso nella scheda del profilo, con il formato `COM-07 @C6 = OK` (codice del caso, chiocciola, profilo, risultato).
- Salva il file (**File → Salva**) alla fine di ogni sessione.

### Come mandarmi un KO

Quando un caso va **KO**:
1. **Subito**, senza toccare altro: fai uno screenshot della schermata con la procedura **P10** (o una foto della stampa, se il problema è sulla carta).
2. Guarda l'ora sull'orologio del telefono e scrivila su carta (es. "15:42").
3. Scrivi nelle **Note** del caso, nel file:
   - codice del caso e profilo (es. `CAS-12 @C9`);
   - cosa hai fatto, in 2–3 righe, e cosa ti aspettavi;
   - cosa è successo invece;
   - l'ora approssimativa (serve per cercare nei log della Root: **Sistema e log** → sorgente del ristorante).
4. Mandami il testo delle note e lo screenshot (dal telefono vero: Galleria → Screenshot; dall'emulatore: il file è sul Desktop del PC).
5. Se il caso dice ❌ **Se non succede: fermati**, non andare avanti con i casi successivi di quel gruppo finché non ti rispondo. Altrimenti esegui il passo **Alla fine** del caso (per rimettere le cose a posto) e passa al caso successivo.

### Parole usate

- **Titolare**: accesso con il ruolo **Titolare** (password del Titolare). In alto a sinistra compare **Online · Titolare (Admin)**.
- **Comanda**: accesso con il ruolo **Comanda** (cameriere). In alto a sinistra: **Online · Comanda**.
- **Preparazione**: accesso con il ruolo **Preparazione** (stessa password per Cucina, Griglia e Pizza). In alto a sinistra: **Online · Preparazione**.
- **Root** o **Console Root**: l'app **Gestione ristoranti**, quella con cui configuri il ristorante.
- **Interruttore acceso / spento**: le opzioni della Root e dell'app sono interruttori; toccandoli cambiano stato. "Acceso" = attivo (colorato), "spento" = disattivato (grigio).
- **SALVA MODULI**: pulsante verde in fondo alla pagina Root → **Impostazioni app** → **Moduli**. Dopo averlo toccato compare la finestra **Salva Moduli · Ristorante Test**: tocca **SÌ, SALVA ORA**.
- **Riapri l'app**: chiudila dalle app recenti e riaprila (procedura **P11**). Le impostazioni arrivano comunque in tempo reale, ma riaprire elimina i dubbi.

### Emulatore o telefono vero?

Ogni caso ha una riga **Dove** che lo dice:
- 🖥️ **emulatore**: si fa tutto sul telefono virtuale del PC (Pixel 10 Pro su Android Studio, procedura **P1**).
- 🖥️🖨️ **emulatore + stampante vera**: l'app va bene sull'emulatore, ma per guardare il foglio stampato serve una stampante collegata alla rete del PC.
- 📱 **telefono vero**: sull'emulatore non si può fare (manca il Bluetooth, la rete è finta, oppure serve l'app ufficiale).

**Quando servono due dispositivi** (Telefono A e Telefono B) puoi usare **due emulatori** insieme: il **Pixel 10 Pro** e il **Pixel 10**. Per accendere il secondo: procedura **P1**, ma al passo 3 tocca ▶ accanto a **Pixel 10**; poi installa le app sul Pixel 10 con la procedura **P2** (se dice "il pacchetto è in conflitto", disinstalla prima l'app vecchia). Il PC rallenta un po': chiudi gli altri programmi.

| Si fanno solo con un telefono vero (📱) | Serve anche una stampante vera (🖨️) |
|---|---|
| STA-04 (ricerca stampanti in rete), STA-BT (Bluetooth), STA-09 (presso il ristorante), NET-03 (cambio di rete), OTA-01…OTA-05 (aggiornamento con l'app ufficiale; possibile anche sull'emulatore **Pixel 10** con l'app di `APK_PROVA`) | STA-05, STA-06, STA-07, STA-10, STA-12, STA-13, STA-15, STA-16, STA-18, STA-19, STA-20, STA-22, CAS-08, CAS-09, CAS-10, COM-33 |

**Tutti gli altri casi si fanno sull'emulatore.**

### Procedure di base (P1…P12)

Queste sono le operazioni che si ripetono in quasi tutte le prove. Le prove dicono per esempio "procedura **P6**: tavolo **12**, **2** adulti": tu esegui i passi di P6 con quei dati. Tienile a portata di mano (stampa questa pagina).

**P1 — Accendere il telefono virtuale (emulatore)**
1. Sul PC apri **Android Studio**.
2. In alto a destra tocca l'icona **Device Manager** (un telefono con il robottino Android). Se non la trovi: menu **View** → **Tool Windows** → **Device Manager**.
3. Nell'elenco, accanto a **Pixel 10 Pro**, tocca il triangolo ▶.
4. Si apre una finestra con il telefono. Aspetta 1–2 minuti, finché vedi la schermata Home con le icone.
- ✅ Il telefono virtuale è acceso e si usa con il mouse: un clic = un tocco; trascinare = scorrere.

**P2 — Installare o aggiornare un APK**
- **Sull'emulatore**:
  1. Apri Esplora file del PC nella cartella `C:\Users\pvittorio\Documents\app personali\APK_PROVA`.
  2. Trascina il file `.apk` sopra la finestra dell'emulatore e rilascia.
  3. Aspetta 10–30 secondi: l'app è installata (l'icona compare tra le app; scorri dal basso verso l'alto nella Home per vederle tutte).
- **Su un telefono vero**:
  1. Collega il telefono al PC con il cavo USB → sul telefono tocca la notifica USB → scegli **Trasferimento file**.
  2. Sul PC copia il file `.apk` nella cartella **Download** del telefono (in alternativa caricalo su Google Drive e scaricalo dal telefono).
  3. Sul telefono apri l'app **File** (o **Files by Google**) → **Download** → tocca il file.
  4. Se compare "Per motivi di sicurezza non è consentito installare app da questa fonte": tocca **Impostazioni** → attiva **Consenti da questa fonte** → tasto indietro → **Installa**.
  5. Se compare l'avviso di **Play Protect** ("App non verificata"): **Altri dettagli** → **Installa comunque**.
- **Se Android dice "App non installata" o "il pacchetto è in conflitto"**: sul telefono c'è la stessa app firmata con un'altra chiave. Tieni premuta l'icona dell'app → **Disinstalla** → **OK**, poi ripeti l'installazione. Rifarai solo il login: i dati sono su Firebase.

**P3 — Entrare nell'app del ristorante con un ruolo**
1. Tocca l'icona **Ristorante Test**.
2. Se vedi già la Home, guarda la scritta piccola in alto a sinistra: **Online · Titolare (Admin)**, **Online · Comanda** oppure **Online · Preparazione**.
   - Se è il ruolo che ti serve, hai finito.
   - Se è un altro ruolo: tocca **Esci** (in alto a destra) → nella finestra tocca **ESCI**.
3. Nella schermata di accesso tocca il ruolo: **Titolare**, **Comanda** o **Preparazione**.
4. Tocca il campo **Inserisci password...** e scrivi la password di quel ruolo (quella annotata su carta; l'occhio a destra mostra cosa hai scritto).
5. Lascia spenta **Ricorda l'accesso su questo telefono**, salvo che la prova dica altro.
6. Tocca **ENTRA**.
7. Solo la prima volta su quel telefono compare **Registrazione operatore**: scrivi un nome (es. "Telefono A") → **SALVA E CONTINUA**.
- ✅ In alto a sinistra c'è **Online · <ruolo>**. Se c'è scritto **Offline**, controlla la connessione del telefono.

**P4 — Aprire la Root sul ristorante di prova**
1. Tocca l'icona **Gestione ristoranti**.
2. Se compare la schermata **Console Root** con **Email amministratore** e **Password**: scrivi email e password della Root → (facoltativo) spunta **Rimani connesso** → tocca **ENTRA**.
3. Nella Home della Root tocca **Ristoranti clienti**.
4. Tocca il campo sotto **Scegli il ristorante** → nella finestra tocca **Ristorante Test** (sotto c'è scritto `testVittorio000`).
5. Aspetta la scritta verde **Connesso (accesso sicuro) a Ristorante Test**.
6. Tocca **Entra nel ristorante ›**.
- ✅ In alto c'è **Ristorante Test** e ci sono 4 card: **Licenza e APK**, **Impostazioni app**, **Menu completo**, **Importa da file**.
- ⚠️ Lavora **sempre** su **Ristorante Test**, mai su **Gestione St James** (è un cliente vero), salvo quando una prova lo chiede esplicitamente.

**P5 — Cambiare un'opzione dei Moduli**
1. Procedura **P4**.
2. Tocca **Impostazioni app** → **Moduli**.
3. Tocca il titolo della sezione indicata dalla prova (es. **Reparti e smistamento**): si apre.
4. Cambia l'opzione indicata (interruttore acceso/spento o scelta).
5. Scorri fino in fondo e tocca **SALVA MODULI** (pulsante verde).
6. Nella finestra di conferma controlla che nel titolo ci sia **Ristorante Test**, poi tocca **SÌ, SALVA ORA**.
7. Aspetta il messaggio **✅ Configurazione salvata sul Firebase di Ristorante Test!**
8. Sui telefoni del ristorante: procedura **P11** (chiudi e riapri l'app). Le impostazioni arrivano anche da sole in pochi secondi, ma così sei sicuro.

**P6 — Aprire un tavolo**
1. Procedura **P3** come **Titolare** o **Comanda** (lo dice la prova).
2. Titolare: tocca **Gestione** → **Comanda**. Comanda: tocca **Comanda**.
3. In alto, a sinistra dei numeri dei tavoli aperti, tocca **+**.
4. Nel campo **Numero del tavolo da aprire** scrivi il numero indicato dalla prova.
5. Nei campi **Coperti adulti**, **Coperti bambini** e **di cui in saletta** scrivi i numeri indicati (bambini e saletta compaiono solo se attivi; se la prova non li cita, lascia 0).
6. Tocca **APRI TAVOLO**.
- ✅ Sotto i numeri dei tavoli compare **Tavolo N aperto · in preparazione** e il numero del tavolo è evidenziato.
- Se compare un messaggio sulle fasce orarie, sei fuori orario: vedi la prova TAV relativa o cambia le fasce (Root → Moduli → **Funzioni, prenotazioni e carni**).

**P7 — Aggiungere piatti e inviare**
1. Nel tavolo aperto tocca la sezione (es. **Primi**). Le pillole con la freccia **›** sono gruppi: dentro trovi le sotto-schede (es. **Antipasti ›** → Antipasti, Angolo gastr., Crudi).
2. Tocca **+** accanto al piatto, una volta per ogni porzione.
3. Se la prova lo chiede, nella riga in basso (**DA AGGIUNGERE ALLA COMANDA**) tocca **+ Ingrediente**, **− Ingrediente**, **Nota**, oppure cambia la priorità con **−** e **+** accanto a **P1…P6**.
4. Tocca **CONFERMA N PIATTI** (in basso a destra).
5. Ripeti dal passo 1 per le altre sezioni.
6. Tocca **INVIA N PIATTI** (in basso a destra).
- ✅ Il riquadro **Da inviare** diventa **Ordine iniziale · inviato hh:mm** (oppure **Aggiornamento N** dal secondo invio in poi).

**P8 — Aprire uno schermo di reparto**
1. Sul telefono del reparto: procedura **P3** come **Preparazione** → tocca **Cucina**, **Griglia** o **Pizza** (compaiono solo gli schermi attivi nella Root).
2. In alternativa, come **Titolare**: **Gestione** → tocca la card del reparto.
- ✅ In alto c'è il nome del reparto e ci sono le schede **Per tavolo**, **Produzione**, **Storico**.

**P9 — Chiudere il conto di un tavolo**
1. Procedura **P3** come **Titolare** → **Gestione** → **Cassa**.
2. Scheda **Conto** → tocca **Seleziona un tavolo** → tocca **Tavolo N**.
3. Tocca la scheda **Scontrino**.
4. In basso tocca **CHIUDI CONTO**.
5. Nella finestra **Chiusura Conto · Tavolo N** tocca **CHIUDI CONTO**.
- ✅ Il tavolo sparisce dalla scheda **Aperti** della Cassa e dai numeri in alto della Comanda.

**P10 — Fare uno screenshot**
- **Telefono vero**: tieni premuti insieme **Accensione** e **Volume giù** per 1 secondo. La foto finisce in **Galleria** (o **Foto**) → **Screenshot**.
- **Emulatore**: nella barra stretta a destra della finestra dell'emulatore tocca l'icona della **macchina fotografica**. La foto finisce sul **Desktop** del PC.

**P11 — Chiudere davvero l'app e riaprirla**
1. Apri le app recenti: tocca il pulsante quadrato in basso, oppure scorri dal bordo in basso verso l'alto e fermati a metà schermo.
2. Trascina verso l'alto la finestra dell'app finché sparisce.
3. Riapri l'app dalla sua icona.

**P12 — Rimettere la configurazione di partenza (profilo C1)**
1. Apri `piano_test_completo.md`, **Sezione 0.3**.
2. Con la procedura **P5** imposta **tutte** le voci elencate lì, sezione per sezione.
3. Tocca **SALVA MODULI** → **SÌ, SALVA ORA** e aspetta il messaggio **✅ Configurazione salvata sul Firebase di Ristorante Test!**


---

### Numeri dei tavoli

Ogni prova indica il numero del tavolo da usare. Prima di aprirlo, guarda i numeri in alto nella **Comanda**: se quel numero è già aperto (per esempio rimasto da una prova precedente), chiudilo con la procedura **P9**, oppure usa un numero libero e annotalo accanto all'esito.

---

## Sezione 0 — Preparazione (una sola volta)

Fai le voci **nell'ordine**: la 0.4 (menu) ha bisogno delle opzioni accese nella 0.3.

### 0.1 App e versioni

- **Telefoni e ruoli**: Telefono A, Telefono B, emulatore, Telefono Root, PC.
- **Prima di iniziare**: sul PC, nella cartella `C:\Users\pvittorio\Documents\app personali\APK_PROVA` ci sono i due file `APK_testVittorio000_1.1.0.apk` (app del ristorante) e `RistoranteRootApp_1.1.0.apk` (Root).
- **Passi**:
  1. Emulatore: procedura **P1** per accenderlo.
  2. Telefono A: procedura **P2** con il file `APK_testVittorio000_1.1.0.apk`.
  3. Telefono B: procedura **P2** con lo stesso file `APK_testVittorio000_1.1.0.apk`.
  4. Emulatore: procedura **P2** con lo stesso file `APK_testVittorio000_1.1.0.apk`.
  5. Telefono Root: procedura **P2** con il file `RistoranteRootApp_1.1.0.apk`.
  6. Telefono A: tocca l'icona **Ristorante Test**. Se vedi la schermata **Chi sta usando questo telefono?**, guarda in fondo. Se invece vedi la Home, tocca **Esci** (in alto a destra) → **ESCI** per tornare alla schermata di accesso.
  7. Ripeti il passo 6 sul Telefono B e sull'emulatore.
  8. Telefono Root: tocca l'icona **Gestione ristoranti** → se chiede l'accesso, scrivi email e password della Root (come nel Blocco 2.1 di `operazioni_manuali.md`) → **Accedi**.
  9. Telefono Root: nella Home della Root tocca **Sistema e log** → guarda la card **Versione Console Root** → tocca **INDIETRO**.
- ✅ **Deve succedere**:
  - [ ] passi 2–5: l'installazione finisce senza errori su tutti e 4 i dispositivi;
  - [ ] passi 6–7: in fondo alla schermata di accesso dell'app c'è la scritta **Versione 1.1.0** su Telefono A, Telefono B ed emulatore;
  - [ ] passo 8: la Root entra con **email e password** di Firebase (Blocco 2.1) e mostra la Home con **Ristoranti clienti**, **Cloud APK e rilascio**, **Sistema e log**;
  - [ ] passo 9: nella card **Versione Console Root** c'è scritto **v1.1.0**.
- ❌ **Se non succede**: screenshot (P10) del messaggio di errore o della versione sbagliata. **Fermati**: senza le versioni giuste le prove non valgono.

### 0.2 Password e ruoli

- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: carta e penna.
- **Passi**:
  1. Telefono Root: procedura **P4** (entra nel **Ristorante Test**).
  2. Tocca la card **Impostazioni app**.
  3. Tocca **Password ruoli** (sotto il titolo **SICUREZZA E PERSONALE**).
  4. Si apre la pagina **Password dei ruoli** con 3 campi: **Titolare (Admin e Cassa)**, **Preparazione (Cucina/Griglia/Pizza)**, **Comanda (Camerieri)**.
  5. Copia **su carta** le 3 password, una per ruolo. **Non** modificarle: cambiare una password disconnette i telefoni di quel ruolo.
  6. Tocca **INDIETRO** fino a tornare alle 4 card del ristorante.
- ✅ **Deve succedere**:
  - [ ] Root → **Ristoranti clienti** → `Ristorante Test` → **Entra nel ristorante ›** → **Impostazioni app** → **Password ruoli**: i 3 campi sono pieni.
  - [ ] Hai annotato su carta, mai in chat, le 3 password: **Titolare (Admin e Cassa)**, **Preparazione (Cucina/Griglia/Pizza)**, **Comanda (Camerieri)**. Nel resto del documento le chiamiamo "la password del Titolare", "la password di Preparazione", "la password di Comanda".
  - [ ] Se una è ancora quella iniziale (una parola semplice tipo "admin" seguita da numeri), lasciala per ora: la cambi nel caso `LOG-06`.
- ❌ **Se non succede**: se un campo è vuoto, screenshot (P10) e mandamelo prima di andare avanti.

### 0.3 Configurazione di partenza (profilo C1 = "di fabbrica")

Questa è la configurazione da cui partono tutte le prove. La procedura **P12** consiste nel rifare esattamente questa voce.

- **Telefoni e ruoli**: Telefono Root; per la verifica finale Telefono A come **Titolare**.
- **Prima di iniziare**: nessun tavolo deve essere aperto (se ce ne sono, chiudili con **P9**).
- **Passi** (tutti sul Telefono Root):
  1. Procedura **P4** → card **Impostazioni app** → **Moduli** (sotto **APP DEL RISTORANTE**). Si apre **Moduli attivi · Ristorante Test** con le sezioni chiuse una sotto l'altra.

  **Reparti e smistamento**
  2. Tocca il titolo **🍳 Reparti e smistamento** per aprire la sezione.
  3. Tocca **Cucina + griglia**. Attenzione: ogni volta che tocchi una delle 4 scelte (**Solo cucina**, **Solo griglia**, **Cucina + griglia**, **Solo pizza**) la Root rimette gli interruttori di quel reparto ai valori proposti (schermi spenti, stampanti accese). Per questo la scelta del reparto si fa **sempre per prima**, e gli interruttori subito dopo.
  4. **+ Reparto Pizza**: deve essere **spento** (se è acceso, toccalo per spegnerlo). Le righe **Pizza** e **Smistamento con la Pizza** spariscono.
  5. Sotto il titolo **Cucina**: **Schermo cucina** → **acceso**; **Stampante cucina** → **accesa**; **Raggruppa piatti uguali** → **acceso**.
  6. Sotto il titolo **Griglia**: **Schermo griglia** → **acceso**; **Stampante griglia** → **accesa**; **Raggruppa piatti uguali** → **acceso**.
  7. Sotto **Smistamento ordini (una sola scelta)**: tocca **Tutto a entrambi i reparti** (gli altri 3, **Cucina e griglia unificate**, **Gli extra seguono il piatto**, **Solo al reparto di competenza**, si spengono da soli).
  8. Sotto **📣 Chiamata piatti dalla sala**: **Chiamata sugli schermi** → **accesa**; **Chiamata in stampa** → **spenta** (sono i valori di fabbrica).
  9. Tocca di nuovo il titolo **🍳 Reparti e smistamento** per chiudere la sezione.

  **Cassa**
  10. Tocca **💶 Cassa** → **Stampante cassa** → **accesa** → tocca di nuovo **💶 Cassa** per chiudere.

  **Funzioni, prenotazioni e carni**
  11. Tocca **🛠 Funzioni, prenotazioni e carni**.
  12. **Coperto bambini** → **acceso**; **Saletta baby sitter** → **accesa**.
  13. **Fasce orarie dei servizi**: sotto **Pranzo** tocca il primo orario e scrivi `10:00`, tocca il secondo e scrivi `17:00`; sotto **Cena** il primo orario si aggiorna da solo (`17:01`), tocca il secondo e scrivi `04:00`. Sotto deve comparire, su sfondo verde: **Pranzo 10:00-17:00 · Cena 17:01-04:00** e **Tavoli bloccati: 04:01-09:59**.
  14. **Ingredienti del piatto** → **acceso**; **Rimozione ingredienti** → **acceso**; **Sconto per rimozione** → **acceso**.
  15. **Grammatura carni** → **acceso**; **Peso carni da Comanda** → **acceso**.
  16. **Consigliati** → **acceso**.
  17. **Prenotazioni** → **acceso**; sotto **Tipo di agenda** tocca **Semplice**.
  18. **Carica CSV / XLS** → **acceso**.
  19. Tocca di nuovo **🛠 Funzioni, prenotazioni e carni** per chiudere.

  **Scontrino, logo e QR**
  20. Tocca **🧾 Scontrino, logo e QR** → **Logo delle notifiche** → **spento**; **Personalizza scontrino** → **spento** (lo provi nel profilo C17) → chiudi la sezione.

  **Sezioni del menu**
  21. Tocca **🗂 Sezioni del menu** → tutte le 19 sezioni (da **Antipasti ANT** a **Piatto del giorno PGIO**) **accese**.
  22. Sotto **Gruppi di sezioni**: **🥤 Bevande**, **🥟 Antipasti**, **🥩 Secondi** tutti **spenti** → chiudi la sezione.

  **Ordine delle sezioni**
  23. Tocca **↕ Ordine delle sezioni** → scorri in fondo all'elenco → tocca **Ripristina ordine standard** → compare il messaggio **🔄 Ordine standard ripristinato (premi SALVA MODULI per confermare).** → chiudi la sezione.

  **Formato comande**
  24. Tocca **📋 Formato comande** → sotto **Stile di stampa e schermo Cucina / Griglia** tocca **Normale** → chiudi la sezione.

  **Report e grafici**
  25. Tocca **📊 Report e grafici** → **Report presenze e ricavi** → **acceso**; **Grafici nei report** → **acceso** → chiudi la sezione.

  **Salvataggio**
  26. Scorri in fondo alla pagina e tocca **SALVA MODULI** → nella finestra **Salva Moduli · Ristorante Test** tocca **SÌ, SALVA ORA**.
  27. Telefono A: procedura **P11** (chiudi e riapri l'app) → procedura **P3** come **Titolare** → tocca **Gestione**.
- ✅ **Deve succedere**:
  - [ ] **Reparti e smistamento** impostato come ai passi 2–9: **Cucina + griglia**; **+ Reparto Pizza** spento; Cucina: Schermo cucina **acceso**, Stampante cucina **accesa**, Raggruppa piatti uguali **acceso**; Griglia: Schermo griglia **acceso**, Stampante griglia **accesa**, Raggruppa piatti uguali **acceso**; Smistamento: **Tutto a entrambi i reparti** (gli altri 3 spenti); Chiamata sugli schermi accesa, Chiamata in stampa spenta.
  - [ ] **Cassa**: Stampante cassa **accesa**.
  - [ ] **Funzioni, prenotazioni e carni** impostato come ai passi 11–19: Coperto bambini e Saletta baby sitter **accesi**; fasce Pranzo 10:00–17:00 e Cena fino alle 04:00; Ingredienti del piatto, Rimozione ingredienti, Sconto per rimozione **accesi**; Grammatura carni e Peso carni da Comanda **accesi**; Consigliati **acceso**; Prenotazioni **accese**, tipo **Semplice**; Carica CSV / XLS **acceso**.
  - [ ] **Scontrino, logo e QR**: tutto spento.
  - [ ] **Sezioni del menu**: tutte accese; **Gruppi di sezioni** tutti spenti.
  - [ ] **Ordine delle sezioni**: ordine standard ripristinato (1 Antipasti, 2 Angolo gastronomico, 3 Crudi, 4 Primi piatti … 19 Piatto del giorno).
  - [ ] **Formato comande**: **Normale**.
  - [ ] **Report e grafici**: Report presenze e ricavi **acceso**, Grafici nei report **acceso**.
  - [ ] Passo 26: compare il messaggio **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  - [ ] Passo 27: nella pagina **Gestione** del Telefono A ci sono le card **Comanda**, **Cassa**, **Cucina**, **Griglia**, **Consigliati**, **Prenotazioni** (niente **Pizza**).
- ❌ **Se non succede**: screenshot (P10) della sezione che non si salva o del messaggio d'errore. Se compare **⛔ Fasce orarie non valide**, ricontrolla gli orari scritti al passo 13 (formato `HH:MM`, con i due punti). **Fermati** se il messaggio verde non compare.

> In un cliente nuovo, mai configurato, le impostazioni sono quelle della tabella in Sezione A (colonna "Default"). Il profilo C1 sopra accende alcune funzioni in più (schermi, ingredienti, carni, consigliati, prenotazioni, CSV, report), così il primo giro prova più cose.

### 0.4 Menu di prova minimo

Crea **almeno** le voci della tabella qui sotto. Usa **esattamente** questi nomi, perché i casi di test li citano. Puoi crearle dall'app del Titolare (consigliato, passi qui sotto) oppure dalla Root (**Menu completo**, campi **Nome piatto o ingrediente**, **Prezzo €**, **Detrazione −€**, interruttori **Invia alla Griglia** / **Va al reparto pizza**, pulsante **Salva voce**).

**Il menu da creare**

| Sezione (pillola nell'app) | Voce | Prezzo | Reparti: interruttori da lasciare accesi | Altro |
|---|---|---|---|---|
| Ingredienti | **Mozzarella** | Prezzo aggiunta 1,50 / Sconto se tolto 0,50 | **Va in cucina** | lo "sconto se tolto" (prezzo meno) è la detrazione per rimozione |
| Ingredienti | **Pancetta** | 2,00 / 1,00 | **Va alla griglia** | |
| Ingredienti | **Rucola** | 1,00 | **Va in cucina** | senza prezzo meno (lascia vuoto **Sconto se tolto (− €)**) |
| Antipasti | **Bruschetta** (n° 1) | 5,00 | **Va in cucina** | ingredienti: Rucola |
| Angolo gastr. | **Tagliere** (n° 2) | 12,00 | **Va in cucina** | |
| Crudi | **Carpaccio** (n° 3) | 14,00 | **Va in cucina** | |
| Primi | **Carbonara** (n° 10) | 11,00 | **Va in cucina** (Invia in Cucina) | ingredienti: Pancetta |
| Primi | **Amatriciana** (n° 11) | 10,00 | **Va in cucina** | |
| Pizze | **Margherita** (n° 20) | 7,00 | **Va in cucina** | ingredienti: Mozzarella |
| Pizze | **Diavola** (n° 21) | 8,50 | **Va in cucina** | |
| Secondi | **Tagliata** (n° 30) | 18,00 | **Va alla griglia** (Invia alla Griglia) | |
| Carni a peso | **Costata** (n° 31) | 6,00 /etto | **Va alla griglia** | il prezzo è "per etto" |
| Panini | **Hamburger** (n° 40) | 9,00 | **Va alla griglia** | |
| Contorni | **Patate al forno** (n° 50) | 4,00 | **Va in cucina** | |
| Piatti vegani | **Bowl vegana** | 10,00 | **Va in cucina** | |
| Baby (Menu baby) | **Pasta al pomodoro baby** | 6,00 | **Va in cucina** | |
| Bibite | **Acqua naturale** | 2,00 | nessuno (tutti spenti) | non da preparare |
| Bibite | **Coca Cola** | 3,00 | nessuno | |
| Birre | **Birra media** | 5,00 | nessuno | |
| Vini | **Calice rosso** | 6,00 | nessuno | |
| Liquori | **Amaro** | 4,00 | nessuno | |
| Dolci | **Tiramisù** (n° 60) | 6,00 | **Va in cucina** | |
| Menu fisso | **Menu pranzo** | 15,00 | **Va in cucina** | |
| Coperto | **Coperto Adulti** | 2,00 | — | riga fissa |
| Coperto | **Coperto Bambini** | 1,00 | — | riga fissa (Fase 10) |
| Saletta | **Saletta bambini** | 5,00 | — | riga fissa (Fase 10) |

Le pizze per ora vanno in cucina: il Reparto Pizza in C1 è spento. Le sposterai in pizzeria nei profili C6–C9 (casi `MEN-04` e `ROOT-MOD-06`).

**A. Aprire Menu e prezzi**
- [ ] 1. Telefono A: procedura **P3** come **Titolare**.
- [ ] 2. Nella Home tocca **⚙️ Configurazione** → tocca **📖 Menu e prezzi**.
- [ ] 3. In alto c'è la barra delle sezioni: pillole come **Antipasti 2**, **Angolo gastr. 1**, **Primi 1**… (il numero è quante voci ci sono). Scorri la barra con il dito verso sinistra per vedere le altre. In fondo alla barra ci sono **Ingredienti**, **Coperto**, **Saletta**, **Sconti**.

**B. Creare un ingrediente (prima gli ingredienti, poi i piatti che li usano)**
- [ ] 1. Scorri la barra delle sezioni fino in fondo e tocca la pillola **Ingredienti**.
- [ ] 2. Tocca **+ NUOVO INGREDIENTE** (in basso). Si apre la pagina **Nuovo ingrediente**.
- [ ] 3. Tocca **Nome dell'ingrediente** e scrivi `Mozzarella`.
- [ ] 4. Tocca **Prezzo aggiunta (€)** e scrivi `1,50`.
- [ ] 5. Tocca **Sconto se tolto (− €)** e scrivi `0,50`. (Questo campo compare solo se nella Root è acceso **Sconto per rimozione**, come in 0.3.)
- [ ] 6. **Nome breve per stampa e cucina (opzionale)**: lascialo vuoto.
- [ ] 7. Interruttori dei reparti: **Va in cucina** → **acceso**; **Va alla griglia** → **spento**. **Disponibile oggi** → **acceso**; **Usabile come aggiunta extra** → **acceso**.
- [ ] 8. Tocca **SALVA** (in basso a destra). In alto compare **Aggiunto 'Mozzarella' al menu!** e torni all'elenco.
- [ ] 9. Ripeti i passi 2–8 per **Pancetta** (2,00 / 1,00; solo **Va alla griglia** acceso) e **Rucola** (1,00; **Sconto se tolto** vuoto; solo **Va in cucina** acceso).

**C. Creare un piatto**
- [ ] 1. Tocca la pillola della sezione (es. **Primi**).
- [ ] 2. Tocca **+ NUOVO PIATTO** (nelle sezioni Bibite, Birre, Vini, Liquori il pulsante si chiama **+ NUOVA VOCE**). Si apre la pagina **Nuovo piatto** con il nome della sezione sotto il titolo.
- [ ] 3. **N°**: tocca e scrivi il numero della tabella (es. `10`). Se la tabella non dà un numero, lascia quello proposto.
- [ ] 4. **Nome del piatto**: scrivi il nome (es. `Carbonara`). Nelle altre sezioni l'etichetta cambia: **Taglio di carne a peso** (Carni a peso), **Nome del dolce** (Dolci), **Nome della bibita** / **Nome della birra** / **Nome del vino** / **Nome del liquore / amaro** (bevande), **Titolo Menu Fisso** (Menu fisso).
- [ ] 5. **Prezzo (€)**: scrivi il prezzo (es. `11,00`). Per **Costata** il campo si chiama **Prezzo per etto / 100g (€)**: scrivi `6,00`.
- [ ] 6. **Nome breve per stampa e cucina (opzionale)** e **Descrizione (opzionale)**: lasciali vuoti.
- [ ] 7. **Ingredienti** (solo se la tabella ne indica): tocca **Scegli** → nella finestra **🥗 Scegli gli Ingredienti del piatto** metti la spunta all'ingrediente (es. **Pancetta**) → tocca **CONFERMA**. Sotto **Ingredienti** compare il nome scelto. (Il riquadro **Ingredienti** non c'è nei Dolci e nelle bevande, e compare solo se nella Root è acceso **Ingredienti del piatto**.)
- [ ] 8. **Reparti del piatto**: imposta gli interruttori come nella colonna "Reparti" della tabella:
  - **Va in cucina** = il piatto arriva sullo schermo e sulla stampante della Cucina;
  - **Va alla griglia** = arriva alla Griglia;
  - **Va al reparto pizza** = arriva alla Pizza (questo interruttore compare **solo** quando nella Root è acceso il Reparto Pizza: in C1 non c'è);
  - per **Carbonara**: **Va in cucina** acceso, **Va alla griglia** spento. Per **Tagliata**: **Va in cucina** spento, **Va alla griglia** acceso. Per le bevande lasciali tutti spenti (l'app li propone già spenti).
- [ ] 9. **Disponibile oggi** → **acceso**.
- [ ] 10. Tocca **SALVA**. In alto compare **Aggiunto 'Carbonara' al menu!**; nell'elenco della sezione c'è la riga **#10 Carbonara** con il prezzo.
- [ ] 11. Ripeti i passi 1–10 per tutte le voci della tabella.
- Se compare **⚠️ Numero #N Già Utilizzato!**: un'altra voce (vecchia) ha già quel numero. Se la voce vecchia non ti serve tocca **🗑️ Elimina Vecchio '…' e Usa #N**; altrimenti tocca **Usa #…** (il numero libero proposto) e annota il numero nuovo.
- Se una voce con lo stesso nome esiste già: toccala nell'elenco → si apre **Modifica piatto** → correggi prezzo e interruttori → tocca **SALVA PIATTO** (per gli ingredienti **SALVA INGREDIENTE**).

**D. Coperti e saletta (righe fisse)**
- [ ] 1. Tocca la pillola **Coperto**. Qui non c'è il pulsante "+": le righe sono fisse.
- [ ] 2. Se c'è la riga **👨 Coperto adulti** con **⚠️ non impostato · tocca**: toccala. Se c'è già **Coperto Adulti** con un prezzo: tocca quella riga.
- [ ] 3. Nel campo **Costo (€)** scrivi `2,00` → tocca **SALVA** (o **SALVA COPERTO** se stavi modificando una riga esistente).
- [ ] 4. Ripeti per **Coperto Bambini** (riga **👶 Coperto bambini**) con `1,00`.
- [ ] 5. Tocca la pillola **Saletta** → tocca la riga **🧸 Saletta bambini** (o la riga esistente) → **Costo (€)** `5,00` → tocca **SALVA** (o **SALVA SALETTA**). Il nome proposto dall'app (**Quota Sala Bambini (Baby Sitter)**) va bene: lascialo.

**E. Disponibilità del Tiramisù**
- [ ] Sul **Tiramisù**, dal suo modulo di modifica (pillola **Dolci** → tocca **Tiramisù** → interruttore **Disponibile oggi** spento → **SALVA PIATTO**), metti "Non disponibile oggi" **solo** durante il caso `MEN-06`; altrimenti lascialo disponibile (**Disponibile oggi** acceso).

**F. File CSV per gli import** (serve ai casi `MEN-08` e `ROOT-MENU-04`)
- [ ] 1. Telefono Root: procedura **P4** → card **Importa da file** → sotto **1 Scarica il modello** tocca **CSV**. Compare il messaggio **📥 Salvato in …Modello_Menu_Ristorante.csv**: il file è nella cartella **Download** del Telefono Root.
- [ ] 2. Copia il file sul PC (cavo USB in modalità "Trasferimento file", oppure Google Drive), nella cartella `C:\Users\pvittorio\Documents\app personali\APK_PROVA`.
- [ ] 3. Sul PC: tasto destro sul file → **Apri con** → **Blocco note** (non usare Excel: cambia i separatori).
- [ ] 4. La prima riga sono i titoli delle colonne, separati da `;`: `SEZIONE;NUMERO_MENU;NOME;ABBREVIAZIONE_STAMPA;DESCRIZIONE;INGREDIENTI_BASE;PREZZO;DETRAZIONE_MENO;USABILE_AGGIUNTA;INVIA_CUCINA;INVIA_GRIGLIA;DISPONIBILE;CONSIGLIATO;PRIORITA_CONSIGLIATO;INVIA_PIZZA`. **Lasciala com'è.**
- [ ] 5. Cancella tutte le righe di esempio sotto la prima (Patate Mbacchiuse, Antipasto della Casa, Coperto Adulti… ) e al loro posto scrivi queste 5 righe (voci nuove, che non esistono nel menu):
  ```
  ANTIPASTO;70;Olive ascolane;Olive asc.;;;6.00;;SI;SI;NO;SI;NO;;NO
  PRIMO;71;Gricia;Gricia;;;10.50;;SI;SI;NO;SI;NO;;NO
  SECONDO;72;Salsiccia;Salsiccia;;;9.00;;SI;NO;SI;SI;NO;;NO
  CONTORNO;73;Insalata mista;Insalata;;;4.00;;SI;SI;NO;SI;NO;;NO
  BEVANDA;74;Aranciata;Aranciata;;;3.00;;SI;NO;NO;SI;NO;;NO
  ```
- [ ] 6. **File → Salva con nome** → nome `menu_prova_5_voci.csv` → **Codifica: UTF-8** → **Salva**.
- [ ] 7. Copia `menu_prova_5_voci.csv` nella cartella **Download** del Telefono Root e del Telefono A (servirà per l'import dalla Root e dall'app). **Non** importarlo adesso: lo farai nei casi `MEN-08` e `ROOT-MENU-04`.

- ✅ **Deve succedere** (alla fine della 0.4):
  - [ ] in **Menu e prezzi** ogni pillola mostra il numero giusto di voci (es. **Primi 2** se prima era vuota);
  - [ ] la pillola **Ingredienti** contiene Mozzarella (€ 1,50, − € 0,50), Pancetta (€ 2,00, − € 1,00), Rucola (€ 1,00);
  - [ ] **Coperto** contiene Coperto Adulti € 2,00 e Coperto Bambini € 1,00; **Saletta** contiene una riga a € 5,00;
  - [ ] il file `menu_prova_5_voci.csv` è nella cartella **Download** del Telefono Root e del Telefono A.
- ❌ **Se non succede**: screenshot (P10) della pillola sbagliata o del messaggio d'errore (es. **Compila almeno Nome e Prezzo!**).

### 0.5 Stampanti

- **Telefoni e ruoli**: Telefono B come **Titolare** (telefono vero, nella stessa rete Wi-Fi della stampante).
- **Prima di iniziare**: la stampante termica di rete ha un IP fisso (Blocco 7 di `operazioni_manuali.md`); annota l'IP su carta (es. `192.168.1.200`).
- **Passi**:
  - [ ] 1. Almeno **una stampante termica di rete** (IP fisso, Blocco 7) accesa, con la carta, collegata alla rete.
  - [ ] 2. Telefono B: procedura **P3** come **Titolare** → **⚙️ Configurazione** → **Stampanti** (la card compare solo se nella Root è accesa almeno una stampante, come in 0.3).
  - [ ] 3. Card **Cucina** → **Modifica** → **Tipo di stampante**: **Termica (58/80mm)** → **Formato carta termica**: quello della tua carta (**58 mm (32 col.)** o **80 mm (48 col.)**) → **Indirizzo IP Wi-Fi / LAN e Porta**: scrivi l'IP della stampante, porta `9100` → tocca **SALVA TUTTE**.
  - [ ] 4. Ripeti il passo 3 per le card **Griglia** e **Cassa**, con lo stesso IP. Se hai una sola stampante, usala per Cucina e Cassa (e anche per Griglia); per Griglia e Pizza usa un IP inesistente (es. `192.168.1.250`) **solo** quando la prova richiede una stampante "rotta", e alla fine della prova rimetti l'IP vero.
  - [ ] 5. Sulle card **Cucina**, **Griglia**, **Cassa** tocca **Stampa di prova**: esce un foglietto per ognuna.
  - [ ] 6. (Facoltativo) una stampante **Bluetooth** per il gruppo `STA-BT`: per ora basta che sia carica e accesa; la colleghi nei casi `STA-BT`.
- ✅ **Deve succedere**: tre stampe di prova escono dalla stampante; le card non mostrano più **DA CONFIGURARE**.
- ❌ **Se non succede**: foto della stampante e screenshot (P10) della card. Ricontrolla IP e rete con il Blocco 7. Puoi andare avanti con le prove che non usano la stampa.

---

## Sezione A — Matrice delle configurazioni

Le opzioni impostabili dalla **Root** (pagina Moduli e altre pagine) e dal **Titolare** nell'app. Questa sezione è un **riferimento**: non c'è niente da eseguire. La usi per capire cosa fa un'opzione e dove si trova.
- **Default** = valore quando il cliente è nuovo e nessuno ha mai salvato.
- **Test** = codici dei casi (Sezione C) che verificano l'effetto. I profili (Sezione B) indicano quando ripeterli.
- Per cambiare un'opzione dei Moduli usa sempre la procedura **P5**.

### A.1 Reparti e smistamento (Root → Moduli → Reparti e smistamento)

Dove si trova: Root → **Ristoranti clienti** → **Ristorante Test** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli** → **🍳 Reparti e smistamento** (procedura **P5**).

| Opzione (scritta nella Root) | Campo nel database | Valori | Default | Cosa cambia nell'app | Test |
|---|---|---|---|---|---|
| Modalità reparti: **Solo cucina / Solo griglia / Cucina + griglia / Solo pizza** | `modalitaReparto` | SOLO_CUCINA, SOLO_GRIGLIA, ENTRAMBI, SOLO_PIZZA | ENTRAMBI | Quali schermi compaiono nella Home (Cucina, Griglia, Pizza), quali stampanti di reparto si usano, dove va ogni piatto. Toccando una modalità la Root rimette gli interruttori di quel reparto ai valori proposti (schermo spento, stampante accesa, raggruppa acceso) | REP-01…05, COM-20…24, STA-01 |
| **+ Reparto Pizza** | `previstoRepartoPizza` | sì/no (con Solo pizza è sempre sì e bloccato) | no | Aggiunge schermo e stampante Pizza e l'interruttore "Va al reparto pizza" sulle voci | REP-04, COM-23, MEN-04 |
| **Schermo cucina** | `schermoCucina` | sì/no | no | Card **Cucina** (Monitor comande) nella Home per il ruolo Preparazione | REP-01 |
| **Stampante cucina** | `utilizzoStampanteCucina` | sì/no | sì | Stampa della comanda in cucina all'**INVIA** | STA-10 |
| **Raggruppa piatti uguali** (cucina) | `raggruppaStampaCucina` | sì/no | sì | Sulla stampa «2 × carbonara» invece di 2 righe | STA-12 |
| **Schermo griglia** | `utilizzoSchermoGriglia` | sì/no | no | Card **Griglia** (Monitor cotture) | REP-02 |
| **Stampante griglia** | `utilizzoStampanteGriglia` | sì/no | sì | Stampa in griglia | STA-10 |
| **Raggruppa piatti uguali** (griglia) | `raggruppaStampaGriglia` | sì/no | sì | Come sopra, per la griglia | STA-12 |
| **Schermo pizza** | `schermoPizza` | sì/no | no | Card **Pizza** (Monitor pizzeria) | REP-04 |
| **Stampante pizza** | `utilizzoStampantePizza` | sì/no | no (all'accensione del reparto la Root la propone accesa) | Stampa in pizzeria | STA-10 |
| **Raggruppa piatti uguali** (pizza) | `raggruppaStampaPizza` | sì/no | no (la Root lo propone acceso) | «2 × margherita» | STA-12 |
| Regola: almeno uno tra schermo e stampante per reparto | — | — | — | Se provi a spegnere entrambi, la Root riaccende subito quello che hai appena spento e mostra **⚠️ Almeno uno tra Schermo Cucina e Stampante Cucina deve rimanere attivo!** (uguale per Griglia e Pizza) | ROOT-MOD-03 |
| Smistamento **Tutto a entrambi i reparti** | `inviaTuttoSiaGrigliaCheCucina` | sì/no (solo con Cucina + griglia, una sola scelta) | sì | Cucina e griglia ricevono **tutta** la comanda, con l'etichetta del reparto | COM-21 |
| Smistamento **Cucina e griglia unificate** | `unificaRepartiCucinaGriglia` | sì/no | no | Tutto va a schermo e stampante della **Cucina**; schermo e stampante della Griglia non ricevono nulla e spariscono dall'app | COM-22 |
| Smistamento **Gli extra seguono il piatto** | `ingredienteExtraSeguePiattoPrincipale` | sì/no | no | L'ingrediente aggiunto va al reparto del piatto, non al suo | COM-24 |
| Smistamento **Solo al reparto di competenza** | `inviaAiRepartiDiCompetenza` | sì/no | no | Ogni piatto va solo al suo reparto (Carbonara in cucina, Tagliata in griglia) | COM-20 |
| **Smistamento con la Pizza** (con "+ Reparto Pizza" e almeno un altro reparto, una sola scelta): **Pizza da sola / La pizzeria vede tutto / Tutti vedono tutto** | `smistamentoPizza` | `DA_SOLA` / `VEDE_TUTTO` / `TUTTI_TUTTO` | `DA_SOLA` | Pizza da sola / la pizzeria riceve anche le voci di cucina e griglia / anche cucina e griglia ricevono le pizze. Le voci senza reparto non arrivano a nessuno | COM-31 |
| **Chiamata sugli schermi** (solo con almeno uno schermo di reparto; altrimenti è grigia con **⚠️ Nessuno schermo di reparto attivo.**) | `chiamataSuSchermi` | sì/no | sì | I piatti chiamati lampeggiano sugli schermi con "N° chiamata" | COM-26, COM-32 |
| **Chiamata in stampa** (solo con almeno una stampante di reparto; altrimenti è grigia con **⚠️ Nessuna stampante di reparto attiva.**) | `chiamataInStampa` | sì/no | no | Ogni reparto stampa i suoi piatti chiamati, secondo lo smistamento. Con le due chiamate spente il pulsante 📣 non compare | COM-33 |
| **Sposta voci in pizzeria…** (pulsante) | scrive `inviaAllaPizza` sulle voci | sezioni scelte | — | Le voci scelte vanno solo in pizzeria | ROOT-MOD-06 |

### A.2 Cassa (Root → Moduli → Cassa)

Dove si trova: Root → **Impostazioni app** → **Moduli** → **💶 Cassa** (procedura **P5**).

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Stampante cassa** | `utilizzoStampanteCassa` | sì/no | sì | Pulsante **STAMPA** (preconto e scontrino non fiscale) in Cassa e stampa paganti/storico | CAS-08, STA-11 |

### A.3 Funzioni, prenotazioni e carni (Root → Moduli → Funzioni, prenotazioni e carni)

Dove si trova: Root → **Impostazioni app** → **Moduli** → **🛠 Funzioni, prenotazioni e carni** (procedura **P5**).

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Coperto bambini** | `opzioneBambini` | sì/no | sì | Contatore Bambini in Comanda e in "Apri nuovo tavolo", riga Coperto bambini in Menu e prezzi, coperto B in Cassa | TAV-02, MEN-05, CAS-03 |
| **Saletta baby sitter** | `opzioniSaletta` | sì/no | sì | Contatore Saletta (≤ bambini), scheda Saletta in Menu e prezzi, voce Saletta in Cassa | TAV-03, MEN-05, CAS-04 |
| **Fasce orarie dei servizi**: Pranzo inizio/fine, Cena fine (l'inizio della Cena si calcola da solo: 1 minuto dopo la fine del pranzo) | `fasciaPranzoInizio`, `fasciaPranzoFine`, `fasciaCenaFine` | orari HH:MM | 10:00–17:00, 17:01–04:00 | Fuori fascia non si aprono tavoli; pranzo/cena nei report. Sotto gli orari la Root scrive anche **Tavoli bloccati: …** | TAV-05, RPT-03 |
| **Ingredienti del piatto** | `checkIngredienti` | sì/no | no | Campo **Ingredienti** nel modulo del piatto e domanda "Ingrediente già presente" quando si aggiunge un extra che il piatto ha già. Gli ingredienti già salvati si vedono in Comanda in ogni caso | COM-08 |
| **Rimozione ingredienti** | `logicaRimozioneIngrediente` | sì/no | no | Controllo delle rimozioni: se si toglie un ingrediente che non è nel piatto chiede conferma e in Cassa lo segnala ("⚠️ Rimozione non in piatto", con la casella della detrazione se è acceso anche lo sconto). Spento = si toglie tutto senza domande. Il pulsante **− Ingrediente** c'è sempre | COM-09 |
| **Sconto per rimozione** | `detrazionePerRimozione` | sì/no | no | Togliendo un ingrediente con "prezzo meno" il prezzo scende; nel modulo dell'ingrediente compare il campo **Sconto se tolto (− €)** | COM-10 |
| **Grammatura carni** | `mostraGrammaturaInComanda` | sì/no | no | Campo grammi nella sezione Carni a peso | COM-12 |
| **Peso carni da Comanda** | `opzioneInserimentoPesoComanda` | sì/no | no | Pulsante **PESI (n)** in Comanda: il cameriere inserisce il peso | COM-13 |
| **Consigliati** | `opzioneConsigliati` | sì/no | no | Card **Consigliati** nella pagina **Gestione** del Titolare e tasto **⭐ Consigliati** in Comanda | COM-16, IMP-06 |
| **Prenotazioni** | `attivaPrenotazioni` | sì/no | no | Card **Prenotazioni** nella pagina **Gestione** del Titolare | PRE-01 |
| **Tipo di agenda**: **Semplice / A tavoli** (compare solo con Prenotazioni acceso) | `modalitaPrenotazioni` | SEMPLICE, TAVOLI | SEMPLICE | Semplice: capienza della sala. A tavoli: pianta con semaforo | PRE-02, PRE-03 |
| **Carica CSV / XLS** | `abilitaCaricaCsv` | sì/no | no | Card "Importa menu da file CSV / XLS" nell'app del Titolare | MEN-08 |

### A.4 Scontrino, logo e QR (Root → Moduli → Scontrino, logo e QR)

Dove si trova: Root → **Impostazioni app** → **Moduli** → **🧾 Scontrino, logo e QR** (procedura **P5**). Per aggiungere un'immagine: **+ Aggiungi logo** (o **+ Aggiungi QR code**) → scegli la foto dal telefono → nella finestra scrivi il nome (**Nome nell'archivio**) → **Aggiungi e attiva** → poi **SALVA MODULI**.

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Logo delle notifiche** + **+ Aggiungi logo** / **Rimuovi** | `opzioneLogoNotifiche` + galleria in `impostazioni_immagini` | sì/no + immagine | no | Icona delle notifiche dell'app | NOT-03 |
| **Personalizza scontrino** | `personalizzaScontrino` | sì/no | no | Abilita logo e QR sullo scontrino | CAS-09 |
| **Logo del ristorante** + **+ Aggiungi logo** | `opzioneLogoScontrino`, `logoBase64`/galleria | sì/no | no | Logo stampato in testa allo scontrino | CAS-09 |
| **Posizione rispetto al nome**: **Sopra / Sotto / Affianco** | `posizioneVerticaleLogo` | SOPRA, SOTTO, AFFIANCO | SOPRA | Posizione rispetto al nome | CAS-09 |
| **Allineamento**: **Sinistra / Centro / Destra** | `allineamentoOrizzontaleLogo` | SINISTRA, CENTRALE, DESTRA | CENTRALE | Con **Affianco** la scelta **Centro** sparisce e la Root seleziona **Sinistra** | CAS-09 |
| **QR code** + **+ Aggiungi QR code** + **Frase del QR code** | `opzioneQrCodeScontrino`, `testoQrCode` | sì/no + immagine + testo | no | QR e frase sullo scontrino | CAS-10 |
| **Frase sopra / Frase sotto** | `testoPosizioneQrCode` | SOPRA, SOTTO | SOPRA | | CAS-10 |
| Posizione QR: **Posizione del QR · in alto** / **Posizione del QR · in basso** × **Sinistra / Centro / Destra** | `posizioneQrCodeScontrino` | 6 valori | BASSO_CENTRALE | | CAS-10 |

### A.5 Sezioni, gruppi, ordine (Root → Moduli → Sezioni del menu / Ordine delle sezioni)

Dove si trova: Root → **Impostazioni app** → **Moduli** → **🗂 Sezioni del menu** e **↕ Ordine delle sezioni** (procedura **P5**). Per il Titolare: app → **⚙️ Configurazione** → **⚙️ Impostazioni** → **🗂️ Sezioni menu e ordinamento**.

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| Interruttore per ognuna delle 19 sezioni (nella Root con il nome e la sigla, es. **Primi piatti PRI**) | `sezioniMenuDisabilitate` | elenco | tutte attive | Le sezioni spente non compaiono **da nessuna parte** nell'app | COM-02, ROOT-MOD-04 |
| **Gruppi di sezioni**: **🥤 Bevande**, **🥟 Antipasti**, **🥩 Secondi** | `gruppoSezioniBevande/Antipasti/Secondi` | sì/no | no | Una pillola sola in Comanda, sotto-schede nella pagina, sezioni vicine in Cassa | COM-03, COM-04, CAS-06 |
| **Ordine delle sezioni** (frecce **▲** **▼**) + **Ripristina ordine standard** | `ordineSezioniPersonalizzato` | ordine | standard | Ordine delle pillole in Comanda, delle schede in Menu e prezzi, delle sezioni in Cassa | COM-02, ROOT-MOD-05 |
| Titolare: sezioni spente e ordine dal **suo** elenco (Impostazioni → **Sezioni menu e ordinamento**, frecce **⬆️** **⬇️**, **🔄 Ripristina ordine predefinito**, **SALVA**) | `sezioniDisabilitateDaCliente` | elenco | nessuna | Come sopra, ma solo tra quelle permesse dalla Root | IMP-04 |

### A.6 Formato comande (Root → Moduli → Formato comande)

Dove si trova: Root → **Impostazioni app** → **Moduli** → **📋 Formato comande** → **Stile di stampa e schermo Cucina / Griglia** (procedura **P5**).

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Normale / Personalizzata / Tabellare** | `stileVisualizzazioneComanda` | NORMALE, PERSONALIZZATA, TABELLARE | NORMALE | Aspetto di stampa e schermo di Cucina/Griglia/Pizza | REP-06, STA-13 |
| Personalizzata: **Ordina i piatti per** **Priorità / Sezione / Inserimento** | `ordinamentoComandaPersonalizzata` | PRIORITA, SEZIONE, INSERIMENTO | PRIORITA | Ordine delle righe. Quando passi a Personalizzata la Root riparte da **Priorità** | REP-06 |
| Tabellare: **Raggruppa la tabella per** **Priorità / Sezione** | `raggruppamentoComandaTabellare` | PRIORITA, SEZIONE | PRIORITA | Colonne priorità, piatto, sezione, reparto (58/80 mm). Quando passi a Tabellare la Root riparte da **Priorità** | STA-13 |

### A.7 Report (Root → Moduli → Report e grafici)

Dove si trova: Root → **Impostazioni app** → **Moduli** → **📊 Report e grafici** (procedura **P5**).

| Opzione | Campo | Default | Effetto | Test |
|---|---|---|---|---|
| **Report presenze e ricavi** | `abilitaReportAvanzati` | no | Card "Report presenze e ricavi" (confronti settimana / fine mese) | RPT-02…05 |
| **Grafici nei report** | `abilitaGraficiReport` | no | Grafici settimana/mese e barre dei cibi più venduti; spento = solo numeri | RPT-06 |

### A.8 Altre pagine della Root

Dove si trova: Root → **Ristoranti clienti** → **Ristorante Test** → **Entra nel ristorante ›** (procedura **P4**), poi la card indicata; **Cloud APK e rilascio** e **Sistema e log** sono invece nella Home della Root.

| Pagina | Cosa si imposta | Test |
|---|---|---|
| **Licenza e APK** → Licenza **Sospendi / Riattiva** | `stato_licenza_app/bloccato_da_root` | LOG-09, ROOT-LIC-01 |
| **Licenza e APK** → Identità, JSON e logo, **Esporta backup completo**, Pacchetto APK | dati cliente, backup | ROOT-CLI-04, ROOT-BCK-01 |
| **Impostazioni app** → **Password ruoli** | `utenti_app` | LOG-06 |
| **Impostazioni app** → **Telefoni e turni** → Turno **Chiudi turno / Apri turno**, **Telefoni registrati** | `blocco_temporaneo_collaboratori`, `dispositivi_registrati` | LOG-07, LOG-08 |
| **Impostazioni app** → **Stampanti** → Cassaforte IP (**Salva nella Cassaforte**) + **RIPRISTINA IP** | `backupIp*` nella Root, `stampanti/<rep>` sul cliente | ROOT-STA-01 |
| **Menu completo** | `configurazione` (CRUD, Invia in Cucina/**Invia alla Griglia**/**Va al reparto pizza**, **Non disponibile oggi**, **Non usabile come aggiunta**) | ROOT-MENU-01…03 |
| **Importa da file** | modello **Excel (.xls)** / **CSV** e caricamento (**Scegli file .xls o .csv**) | ROOT-MENU-04 |
| **Cloud APK e rilascio** (Home della Root) | token (**Imposta token**), **Leggi da GitHub**, **+ Nuovo cliente**, **AVVIA BUILD**, **Aggiornamento obbligatorio** | ROOT-APK-01…05, OTA |
| **Sistema e log** (Home della Root) | log per ristorante, APK della Root, password della console | ROOT-SYS-01…04 |

### A.9 Opzioni del Titolare nell'app

Dove si trova: app **Ristorante Test** → procedura **P3** come **Titolare** → Home → card indicata.

| Dove | Cosa | Test |
|---|---|---|
| **⚙️ Configurazione** → **📖 Menu e prezzi** | voci per sezione, coperti, saletta, ingredienti, **sconti di giornata** (pillola **Sconti**) | MEN-01…07, CAS-05 |
| **⚙️ Configurazione** → **Stampanti** (compare solo se la Root ha acceso almeno una stampante) | tipo, formato, IP e porta, Bluetooth, € e lettere accentate, controllo carta | STA-01…09 |
| **⚙️ Configurazione** → **⚙️ Impostazioni** → **🧾 Dati ristorante e scontrino** | nome, ragione sociale, indirizzo, telefono, P.IVA, messaggio finale | IMP-01 |
| Impostazioni → **🔔 Suoneria e notifiche** | suono delle notifiche | NOT-02 |
| Impostazioni → **🕒 Fasce orarie** | fasce pranzo/cena (le stesse della Root) | TAV-05 |
| Impostazioni → **📲 Installa l'app su un altro telefono** | link/QR all'APK | IMP-03 |
| Impostazioni → **AGGIORNAMENTI SOFTWARE** → **Controlla** | OTA | OTA-02 |
| Impostazioni → **🛡️ Password, telefoni e turno** | cambio password, riposo, blocco definitivo | LOG-06…08 |
| Impostazioni → **🧹 Pulizia menu (tutto o singola sezione)** / **⚠️ Cancella tutto e riparti da zero** | azzeramenti | IMP-05 |
| Impostazioni → **🗂️ Sezioni menu e ordinamento** (elenco spunte + frecce) | sezioni del locale e ordine | IMP-04 |
| **🍽️ Gestione** → **🌟 Consigliati** | elenco piatti da proporre (max 10) | IMP-06 |
| **🧹 Pulizia** (Storici ordini e prenotazioni) | pulizia archivi | RPT-09 |

---

## Sezione B — Profili di configurazione (C1 … C20)

Ogni profilo dice **cosa cambiare rispetto a C1**. Dopo ogni profilo **torna a C1** (procedura **P12**) prima del successivo: è più semplice ripartire sempre dalla stessa base. Uniche eccezioni: **C10** e **C11** partono dalla configurazione di **C9** (lo dice la loro scheda).

**Come impostare un profilo (vale per tutti)**
1. Telefono Root → procedura **P4** (**Ristoranti clienti** → **Ristorante Test** → **Entra nel ristorante ›**).
2. **Impostazioni app** → **Moduli**.
3. Apri la sezione indicata (tocca il titolo), cambia gli interruttori come dice la scheda, poi scorri in fondo e tocca **SALVA MODULI** → **SÌ, SALVA ORA**.
4. Atteso: il messaggio **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
5. Sui telefoni dell'app: procedura **P11** (chiudi e riapri l'app). Le card e i pulsanti si adeguano.

**Regola importante per i reparti.** Se la scheda ti fa toccare una modalità (**Solo cucina**, **Solo griglia**, **Cucina + griglia**, **Solo pizza**), toccala **per prima**: la Root rimette gli interruttori di quel reparto ai valori proposti (schermo **spento**, stampante **accesa**, raggruppa **acceso**). Solo dopo accendi o spegni schermi e stampanti come chiede la scheda. Per spegnere una stampante, prima accendi lo schermo dello stesso reparto (la Root non permette di averli spenti tutti e due).

**Riepilogo dei profili** (la scheda di ogni profilo, sotto la tabella, dice i passi esatti)

| Profilo | Cosa cambiare rispetto a C1 | Casi da eseguire |
|---|---|---|
| **C1 — Base** | niente (Sezione 0.3) | **Tutta la Sezione C** |
| **C2 — Solo cucina, senza stampanti di reparto** | Reparti: **Solo cucina**; Stampante cucina **spenta** (Schermo cucina acceso) | REP-01, REP-05, COM-20, COM-25, STA-10, CAS-01, CAS-07 |
| **C3 — Solo griglia** | Reparti: **Solo griglia**; Schermo griglia acceso, Stampante griglia accesa, Raggruppa **spento** | REP-02, REP-05, COM-20, STA-10, STA-12 |
| **C4 — Cucina + griglia unificate** | Smistamento: **Cucina e griglia unificate** | COM-22, REP-01, STA-10 (la card **Griglia** non deve comparire) |
| **C5a — Reparti di competenza** | Smistamento: **Solo al reparto di competenza** | COM-20, COM-24, REP-01, REP-02, REP-07 |
| **C5b — Extra seguono il piatto** | Smistamento: **Gli extra seguono il piatto** | COM-24, COM-09 |
| **C6 — Solo pizza** | Reparti: **Solo pizza** (Schermo pizza acceso, Stampante pizza accesa) | REP-04, REP-05, COM-23, MEN-04, STA-10, ROOT-MOD-06, REP-08 |
| **C7 — Cucina + Pizza** | Reparti: **Solo cucina** + **+ Reparto Pizza** acceso (schermo e stampante pizza accesi) | COM-23, REP-01, REP-04, MEN-04, STA-10, REP-08 |
| **C8 — Griglia + Pizza** | Reparti: **Solo griglia** + **+ Reparto Pizza** | COM-23, REP-02, REP-04, STA-10 |
| **C9 — Cucina + griglia + pizza** | **Cucina + griglia** + **+ Reparto Pizza**; Smistamento **Solo al reparto di competenza** | COM-20, COM-23, REP-01, REP-02, REP-04, REP-07, REP-08, STA-10, STA-14 |
| **C10 — Schermi soli, senza stampanti** | (da C9) tutte e 3 le stampanti di reparto **spente**, i 3 schermi accesi; Stampante cassa **spenta** | COM-25, CAS-08, STA-11, REP-01…04 |
| **C11 — Stampanti sole, senza schermi** | (da C9) i 3 schermi **spenti**, stampanti accese | REP-05, STA-10, STA-14…19 |
| **C12 — Niente bambini e saletta** | Coperto bambini **spento** e Saletta baby sitter **spenta** | TAV-01, MEN-05, CAS-03, CAS-04 |
| **C13 — Bambini sì, saletta no** | Coperto bambini **acceso**, Saletta **spenta** | TAV-02, TAV-03 (con la saletta spenta: il campo **di cui in saletta** non deve comparire), MEN-05, CAS-04 |
| **C14 — Ingredienti e carni spenti** | Ingredienti del piatto, Rimozione, Sconto per rimozione, Grammatura, Peso carni **tutti spenti**; Consigliati **spento** | COM-08…13, COM-16, IMP-06 |
| **C15 — Rimozione senza sconto** | Ingredienti e Rimozione **accesi**, Sconto per rimozione **spento** | COM-09, COM-10 |
| **C16 — Prenotazioni a tavoli, CSV e report spenti** | Prenotazioni tipo **A tavoli**; Carica CSV **spento**; Report presenze e ricavi **spento**, Grafici **spenti** | PRE-01…03, MEN-08, RPT-01…06 |
| **C17 — Scontrino personalizzato e notifiche con logo** | Personalizza scontrino **acceso**, Logo del ristorante con immagine (Affianco, Sinistra), QR code con frase (Frase sotto, In basso a destra); Logo delle notifiche con immagine | CAS-09, CAS-10, NOT-03 |
| **C18 — Sezioni e gruppi** | Sezioni: spegni **Crudi** e **Menu baby**; gruppi **Bevande**, **Antipasti**, **Secondi** accesi; nell'ordine sposta **Dolci** in cima | COM-02…05, CAS-06, MEN-01, ROOT-MOD-04, ROOT-MOD-05, IMP-04 |
| **C19 — Formati comanda** | Ripeti 3 volte: **Personalizzata** (Ordina per Sezione), **Tabellare** (Raggruppa per Priorità), **Tabellare** (per Sezione) | REP-06, STA-13 |
| **C20 — Fasce orarie strette** | Pranzo **05:00–05:01**, Cena fine **05:02** (così *adesso* sei fuori fascia: tavoli bloccati dalle 05:03 alle 04:59) | TAV-05, RPT-03 |

> **C19 e C20** sono brevi. Ricordati di rimettere le fasce di C1 alla fine di C20, altrimenti non apri più tavoli.

### Schede dei profili

#### C1 — Base
- **Telefoni e ruoli**: tutti i dispositivi; ogni caso della Sezione C dice quale telefono usare.
- **Prima di iniziare**: Sezione 0 completata (0.1 → 0.5).
- **Impostare il profilo**:
  1. Niente da cambiare: la configurazione è quella della Sezione **0.3**. Se hai dubbi che qualcuno l'abbia cambiata, esegui la procedura **P12**.
- **Casi da eseguire**: **tutta la Sezione C**, nell'ordine in cui è scritta.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C2 — Solo cucina, senza stampanti di reparto
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Tocca **Solo cucina**. Le righe della Griglia e dello Smistamento ordini spariscono.
  3. Sotto **Cucina**: **Schermo cucina** → **acceso** (dopo il passo 2 è spento: toccalo).
  4. **Stampante cucina** → **spenta**.
  5. **Raggruppa piatti uguali** → lascialo **acceso**.
  6. Sotto **📣 Chiamata piatti dalla sala**: **Chiamata in stampa** diventa grigia con **⚠️ Nessuna stampante di reparto attiva.** (è normale).
  7. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  8. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: REP-01, REP-05, COM-20, COM-25, STA-10, CAS-01, CAS-07.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C3 — Solo griglia
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Tocca **Solo griglia**. Le righe della Cucina e dello Smistamento ordini spariscono.
  3. Sotto **Griglia**: **Schermo griglia** → **acceso** (dopo il passo 2 è spento: toccalo).
  4. **Stampante griglia** → **accesa**.
  5. **Raggruppa piatti uguali** → **spento**.
  6. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  7. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: REP-02, REP-05, COM-20, STA-10, STA-12.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C4 — Cucina + griglia unificate
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. **Non** toccare le modalità: deve restare **Cucina + griglia** come in C1.
  3. Sotto **Smistamento ordini (una sola scelta)** tocca **Cucina e griglia unificate** (**Tutto a entrambi i reparti** si spegne da solo).
  4. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  5. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-22, REP-01, STA-10. In questo profilo lo schermo **Griglia** non deve comparire (né in **Gestione** né in **Preparazione**) e la stampante della Griglia non deve stampare: tutto va alla Cucina.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C5a — Reparti di competenza
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. **Non** toccare le modalità: deve restare **Cucina + griglia**.
  3. Sotto **Smistamento ordini (una sola scelta)** tocca **Solo al reparto di competenza**.
  4. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  5. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-20, COM-24, REP-01, REP-02, REP-07.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C5b — Extra seguono il piatto
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. **Non** toccare le modalità: deve restare **Cucina + griglia**.
  3. Sotto **Smistamento ordini (una sola scelta)** tocca **Gli extra seguono il piatto**.
  4. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  5. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-24, COM-09.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C6 — Solo pizza
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Tocca **Solo pizza**. **+ Reparto Pizza** si accende da solo e diventa grigio (bloccato); le righe di Cucina, Griglia e Smistamento ordini spariscono.
  3. Sotto **Pizza**: **Schermo pizza** → **acceso** (dopo il passo 2 è spento: toccalo).
  4. **Stampante pizza** → **accesa**; **Raggruppa piatti uguali** → lascialo **acceso**.
  5. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  6. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: REP-04, REP-05, COM-23, MEN-04, STA-10, ROOT-MOD-06, REP-08.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C7 — Cucina + Pizza
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Tocca **Solo cucina**.
  3. Sotto **Cucina**: **Schermo cucina** → **acceso** (dopo il passo 2 è spento: toccalo); **Stampante cucina** → **accesa**.
  4. Tocca **+ Reparto Pizza** → **acceso**. Compaiono le righe **Pizza** e **Smistamento con la Pizza (una sola scelta)**.
  5. Sotto **Pizza**: **Schermo pizza** → **acceso** (la Root lo propone spento: toccalo); **Stampante pizza** → **accesa**; **Raggruppa piatti uguali** → **acceso**.
  6. Sotto **Smistamento con la Pizza (una sola scelta)**: lascia **Pizza da sola**.
  7. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  8. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-23, REP-01, REP-04, MEN-04, STA-10, REP-08.
- **Alla fine**: P12 se il profilo successivo non dice diversamente. (Spegnere **+ Reparto Pizza** fa parte della 0.3, passo 4.)
- [ ] Profilo completato   Note: ______

#### C8 — Griglia + Pizza
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Tocca **Solo griglia**.
  3. Sotto **Griglia**: **Schermo griglia** → **acceso** (dopo il passo 2 è spento: toccalo); **Stampante griglia** → **accesa**.
  4. Tocca **+ Reparto Pizza** → **acceso**.
  5. Sotto **Pizza**: **Schermo pizza** → **acceso**; **Stampante pizza** → **accesa**; **Raggruppa piatti uguali** → **acceso**.
  6. Sotto **Smistamento con la Pizza (una sola scelta)**: lascia **Pizza da sola**.
  7. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  8. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-23, REP-02, REP-04, STA-10.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C9 — Cucina + griglia + pizza
- **Telefoni e ruoli**: Telefono Root per impostare; servono 3 schermi di reparto (Telefono B, Telefono C o emulatore) per REP-01, REP-02, REP-04 contemporaneamente.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Controlla che sia selezionato **Cucina + griglia** (se non lo è, toccalo e poi rifai il passo 3).
  3. Controlla che **Schermo cucina**, **Stampante cucina**, **Schermo griglia**, **Stampante griglia** siano **accesi** (come in C1).
  4. Tocca **+ Reparto Pizza** → **acceso**.
  5. Sotto **Pizza**: **Schermo pizza** → **acceso**; **Stampante pizza** → **accesa**; **Raggruppa piatti uguali** → **acceso**.
  6. Sotto **Smistamento ordini (una sola scelta)** tocca **Solo al reparto di competenza**.
  7. Sotto **Smistamento con la Pizza (una sola scelta)**: lascia **Pizza da sola**.
  8. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  9. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-20, COM-23, REP-01, REP-02, REP-04, REP-07, REP-08, STA-10, STA-14.
- **Alla fine**: P12 se il profilo successivo non dice diversamente. (Il profilo successivo, C10, parte da questa configurazione: **non** fare P12 e passa direttamente a C10.)
- [ ] Profilo completato   Note: ______

#### C10 — Schermi soli, senza stampanti
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione **C9** (se hai già fatto P12, rifai i passi 1–8 della scheda C9); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Controlla che **Schermo cucina**, **Schermo griglia** e **Schermo pizza** siano **accesi** (devono esserlo prima di spegnere le stampanti).
  3. **Stampante cucina** → **spenta**; **Stampante griglia** → **spenta**; **Stampante pizza** → **spenta**.
  4. Sotto **📣 Chiamata piatti dalla sala**: **Chiamata in stampa** diventa grigia con **⚠️ Nessuna stampante di reparto attiva.** (è normale).
  5. Tocca **💶 Cassa** → **Stampante cassa** → **spenta**.
  6. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  7. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-25, CAS-08, STA-11, REP-01…04.
- **Alla fine**: P12 se il profilo successivo non dice diversamente. (Il profilo successivo, C11, parte da C9: puoi fare P12 e poi i passi di C9, oppure riaccendere direttamente le 3 stampanti di reparto e la **Stampante cassa** e salvare.)
- [ ] Profilo completato   Note: ______

#### C11 — Stampanti sole, senza schermi
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione **C9** (rifai i passi 1–8 della scheda C9 se serve); stampanti configurate (Sezione 0.5); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🍳 Reparti e smistamento**.
  2. Controlla che **Stampante cucina**, **Stampante griglia** e **Stampante pizza** siano **accese** (devono esserlo prima di spegnere gli schermi).
  3. **Schermo cucina** → **spento**; **Schermo griglia** → **spento**; **Schermo pizza** → **spento**.
  4. Sotto **📣 Chiamata piatti dalla sala**: **Chiamata sugli schermi** diventa grigia con **⚠️ Nessuno schermo di reparto attivo.** (è normale).
  5. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  6. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: REP-05, STA-10, STA-14…19.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C12 — Niente bambini e saletta
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🛠 Funzioni, prenotazioni e carni**.
  2. **Coperto bambini** → **spento**.
  3. **Saletta baby sitter** → **spenta**.
  4. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  5. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: TAV-01, MEN-05, CAS-03, CAS-04. (TAV-02 si ripete in C13, dove i bambini sono accesi.)
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C13 — Bambini sì, saletta no
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🛠 Funzioni, prenotazioni e carni**.
  2. **Coperto bambini** → lascialo **acceso**.
  3. **Saletta baby sitter** → **spenta**.
  4. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  5. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: TAV-02, TAV-03, MEN-05, CAS-04. In TAV-03 la saletta è spenta: l'esito giusto qui è che, aprendo il tavolo, il campo **di cui in saletta** **non** compaia (mentre **Coperti bambini** c'è).
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C14 — Ingredienti e carni spenti
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🛠 Funzioni, prenotazioni e carni**.
  2. **Ingredienti del piatto** → **spento**.
  3. **Rimozione ingredienti** → **spento**.
  4. **Sconto per rimozione** → **spento**.
  5. **Grammatura carni** → **spento**.
  6. **Peso carni da Comanda** → **spento**.
  7. **Consigliati** → **spento**.
  8. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  9. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-08…13, COM-16, IMP-06.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C15 — Rimozione senza sconto
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🛠 Funzioni, prenotazioni e carni**.
  2. **Ingredienti del piatto** → lascialo **acceso**.
  3. **Rimozione ingredienti** → lascialo **acceso**.
  4. **Sconto per rimozione** → **spento**.
  5. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  6. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-09, COM-10.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C16 — Prenotazioni a tavoli, CSV e report spenti
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🛠 Funzioni, prenotazioni e carni**.
  2. **Prenotazioni** → lascialo **acceso**; sotto **Tipo di agenda** tocca **A tavoli**.
  3. **Carica CSV / XLS** → **spento**.
  4. Tocca **📊 Report e grafici** → **Report presenze e ricavi** → **spento**; **Grafici nei report** → **spento**.
  5. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  6. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: PRE-01…03, MEN-08, RPT-01…06.
- **Alla fine**: P12 se il profilo successivo non dice diversamente.
- [ ] Profilo completato   Note: ______

#### C17 — Scontrino personalizzato e notifiche con logo
- **Telefoni e ruoli**: Telefono Root per impostare; Telefono B come **Titolare** (Cassa) con la stampante di cassa per i casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); sul Telefono Root servono 2 immagini nella Galleria:
  - un **logo** qualsiasi (va bene una foto o un'immagine scaricata);
  - un **QR code**: per esempio, sul Telefono Root apri l'app del ristorante come Titolare → **⚙️ Configurazione** → **⚙️ Impostazioni** → **📲 Installa l'app su un altro telefono** e fai uno screenshot del QR (procedura **P10**). Se la Root è su un telefono diverso, mandati l'immagine (es. Google Drive) e salvala nella Galleria.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🧾 Scontrino, logo e QR**.
  2. **Personalizza scontrino** → **acceso**.
  3. **Logo del ristorante** → **acceso** → tocca **+ Aggiungi logo** (quello sotto **Logo del ristorante**) → scegli l'immagine del logo → nella finestra **Nome del logo scontrino** lascia il nome proposto → tocca **Aggiungi e attiva**. Compare **'Logo Scontrino 1' aggiunto e impostato come attivo. Premi SALVA MODULI.** (il numero può essere diverso).
  4. **Posizione rispetto al nome** → tocca **Affianco**. **Allineamento** → controlla che sia selezionato **Sinistra** (la scelta **Centro** sparisce).
  5. **QR code** → **acceso** → tocca **+ Aggiungi QR code** → scegli lo screenshot del QR → nella finestra **Nome e frase del QR code**, campo **Frase stampata con il QR code (facoltativa)**, scrivi `Lascia una recensione!` → tocca **Aggiungi e attiva**.
  6. Sotto **Frase del QR code** controlla che ci sia `Lascia una recensione!` → tocca **Frase sotto**.
  7. Sotto **Posizione del QR · in basso** tocca **Destra**.
  8. **Logo delle notifiche** → **acceso** → tocca **+ Aggiungi logo** (quello sotto **Logo delle notifiche**) → scegli l'immagine del logo → nella finestra **Nome del logo notifiche** tocca **Aggiungi e attiva**.
  9. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  10. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: CAS-09, CAS-10, NOT-03.
- **Alla fine**: P12 se il profilo successivo non dice diversamente. (La 0.3, passo 20, spegne **Logo delle notifiche** e **Personalizza scontrino**; le immagini restano nell'archivio della Root, non serve cancellarle.)
- [ ] Profilo completato   Note: ______

#### C18 — Sezioni e gruppi
- **Telefoni e ruoli**: Telefono Root per impostare; poi come indicato nei casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🗂 Sezioni del menu**.
  2. **Crudi CRU** → **spento**.
  3. **Menu baby BABY** → **spento**.
  4. Sotto **Gruppi di sezioni**: **🥤 Bevande** → **acceso**; **🥟 Antipasti** → **acceso**; **🥩 Secondi** → **acceso**.
  5. Tocca **↕ Ordine delle sezioni**: l'elenco mostra solo le sezioni accese, numerate.
  6. Accanto a **Dolci** tocca **▲** più volte, finché **Dolci** è al numero **1**.
  7. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  8. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: COM-02…05, CAS-06, MEN-01, ROOT-MOD-04, ROOT-MOD-05, IMP-04.
- **Alla fine**: P12 se il profilo successivo non dice diversamente. (La 0.3 riaccende tutte le sezioni, spegne i gruppi e tocca **Ripristina ordine standard**.) Se nel caso IMP-04 il Titolare ha spento sezioni o cambiato l'ordine dal suo elenco, rimettile come prima seguendo il passo **Alla fine** di IMP-04.
- [ ] Profilo completato   Note: ______

#### C19 — Formati comanda
- **Telefoni e ruoli**: Telefono Root per impostare; Telefono A come **Comanda**; Telefono B come **Preparazione** (schermo **Cucina**) e la stampante della cucina.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto.
- **Impostare il profilo**: si fa in **3 giri**. In ogni giro imposti il formato, salvi ed esegui i casi.
  - **Giro 1 — Personalizzata, ordinata per Sezione**
    1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **📋 Formato comande**.
    2. Sotto **Stile di stampa e schermo Cucina / Griglia** tocca **Personalizzata**.
    3. Sotto **Ordina i piatti per** tocca **Sezione**.
    4. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta il messaggio verde.
    5. Su tutti i telefoni dell'app: procedura **P11**.
    6. Esegui REP-06 e STA-13. Annota `REP-06 @C19-1 = …`, `STA-13 @C19-1 = …`.
  - **Giro 2 — Tabellare, raggruppata per Priorità**
    7. Torna a **📋 Formato comande** → tocca **Tabellare**.
    8. Sotto **Raggruppa la tabella per** tocca **Priorità**.
    9. **SALVA MODULI** → **SÌ, SALVA ORA** → messaggio verde → P11 sui telefoni.
    10. Esegui REP-06 e STA-13. Annota `@C19-2`.
  - **Giro 3 — Tabellare, raggruppata per Sezione**
    11. Torna a **📋 Formato comande** → lascia **Tabellare** → sotto **Raggruppa la tabella per** tocca **Sezione**.
    12. **SALVA MODULI** → **SÌ, SALVA ORA** → messaggio verde → P11 sui telefoni.
    13. Esegui REP-06 e STA-13. Annota `@C19-3`.
- **Casi da eseguire**: REP-06, STA-13 (in ognuno dei 3 giri).
- **Alla fine**: P12 se il profilo successivo non dice diversamente. (La 0.3, passo 24, rimette **Normale**.)
- [ ] Profilo completato   Note: ______

#### C20 — Fasce orarie strette
- **Telefoni e ruoli**: Telefono Root per impostare; Telefono A come **Comanda** o **Titolare** per i casi.
- **Prima di iniziare**: configurazione C1 (procedura **P12**); nessun tavolo aperto; guarda l'ora attuale sull'orologio del telefono.
- **Impostare il profilo** (Telefono Root):
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → tocca **🛠 Funzioni, prenotazioni e carni** → scorri fino a **Fasce orarie dei servizi**.
  2. Sotto **Pranzo** tocca il primo orario e scrivi `05:00`, tocca il secondo e scrivi `05:01`. Sotto **Cena** il primo orario diventa da solo `05:02`; tocca il secondo e scrivi `05:02`.
  3. Controlla la riga sotto gli orari: su sfondo verde deve esserci **Pranzo 05:00-05:01 · Cena 05:02-05:02** e **Tavoli bloccati: 05:03-04:59**. Così sei fuori fascia a qualsiasi ora del test, tranne fra le 05:00 e le 05:02 del mattino. Se compare un testo su sfondo rosso, hai scritto male un orario: correggilo.
  4. Annota su carta gli orari (servono nei casi TAV-05 e RPT-03).
  5. Scorri in fondo → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  6. Su tutti i telefoni dell'app: procedura **P11**.
- **Casi da eseguire**: TAV-05, RPT-03.
- **Alla fine**: P12 se il profilo successivo non dice diversamente. **Importante**: rimetti le fasce di C1 (Pranzo `10:00` – `17:00`, Cena fine `04:00`, passo 13 della 0.3), altrimenti non apri più tavoli.
- [ ] Profilo completato   Note: ______

---


## Sezione C — Casi di test

### Come è scritto ogni caso

Ogni caso di test ha sempre le stesse parti, in questo ordine:
- **Telefoni e ruoli**: quali telefoni ti servono e con quale ruolo devi entrare su ciascuno (Titolare, Comanda, Preparazione, Root).
- **Prima di iniziare**: cosa deve essere già vero prima del passo 1 (profilo di configurazione, tavoli aperti, telefoni collegati…) e come ottenerlo.
- **Passi**: le azioni numerate. Ogni passo è una sola azione e dice su quale telefono farla. I nomi dei pulsanti sono in **grassetto**, scritti come li vedi sullo schermo.
- ✅ **Deve succedere**: cosa devi vedere e dove (quale telefono, quale schermata, quale testo).
- ❌ **Se non succede**: cosa fotografare o annotare per mandarmelo, e se fermarti o andare avanti.
- **Alla fine**: come rimettere tutto com'era (riattivare, sbloccare, riaprire il turno, rimettere la password, chiudere il tavolo…). **Non saltarlo mai**: il caso dopo parte da lì.
- **Ripeti in**: i profili (Sezione B) in cui rifare lo stesso caso, oltre a C1.
- La casella `- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______`: metti una **x** dentro la casella giusta (es. `[x] OK`). **N/A** vuol dire "non applicabile in questo profilo".

**Regole che valgono per tutti i casi**
- Se non è scritto diversamente, il profilo è **C1** (la configurazione della Sezione 0.3).
- Le procedure **P1…P12** sono spiegate all'inizio del documento: quando un passo dice "procedura **P6**", segui quella procedura con i dati indicati nel passo (numero del tavolo, coperti, ruolo, telefono).
- Le password non vanno mai scritte qui né mandate in chat. Quando serve, il testo dice "la password del ruolo Comanda (quella che hai annotato nella Sezione 0.2)".
- Per ogni **KO** mandami sempre: codice del caso e profilo (es. `LOG-06 @C1`), cosa hai fatto in 2–3 righe, lo screenshot (procedura **P10**) e l'ora approssimativa.
- Se un caso non ti dice di fermarti, dopo un KO completa comunque il passo **Alla fine** e passa al caso successivo.
- Se hai un solo telefono vero più l'emulatore: usa l'**emulatore** come Telefono B (o come secondo telefono) e il telefono vero come Telefono A. La Root può stare sul Telefono A.

### C.1 Login, ruoli, telefoni, licenza (LOG)

**LOG-01 — Login dei 3 ruoli** *(ex prova 1.1, ex 6.3)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A (o l'emulatore). Entrerai in sequenza come **Titolare**, **Comanda** e **Preparazione**.
- **Prima di iniziare**:
  - profilo **C1** (Sezione 0.3): Schermo cucina e Schermo griglia accesi, **+ Reparto Pizza** spento;
  - sul telefono non deve esserci un accesso ricordato. Apri l'app **Ristorante Test**: se vedi già una Home (in alto a sinistra c'è **Online · …**), tocca **Esci** in alto a destra → nella finestra **Disconnessione utente** tocca **ESCI**. Devi vedere la schermata di accesso con la scritta **Chi sta usando questo telefono?**;
  - tieni a portata di mano le 3 password annotate nella Sezione 0.2.
- **Passi**:
  1. Telefono A: nella schermata di accesso tocca il riquadro **Titolare**.
  2. Tocca il campo **Inserisci password...** e scrivi la password del Titolare (quella che hai annotato nella Sezione 0.2).
  3. Controlla che la casella **Ricorda l'accesso su questo telefono** sia **senza** spunta (se c'è, toccala per toglierla).
  4. Tocca **ENTRA**.
  5. Guarda la Home e annota cosa vedi.
  6. Tocca **Esci** in alto a destra → nella finestra **Disconnessione utente** tocca **ESCI**.
  7. Tocca il riquadro **Comanda** → scrivi la password del ruolo Comanda → tocca **ENTRA**. Se compare la finestra **Registrazione operatore**, scrivi un nome (es. "Telefono A") e tocca **SALVA E CONTINUA**.
  8. Guarda la schermata e annota cosa vedi.
  9. Tocca **Esci** → **ESCI**.
  10. Tocca il riquadro **Preparazione** → scrivi la password del ruolo Preparazione → tocca **ENTRA** (se compare **Registrazione operatore**, scrivi il nome e tocca **SALVA E CONTINUA**).
  11. Guarda la schermata e annota cosa vedi.
  12. Tocca **Esci** → **ESCI**.
- ✅ **Deve succedere**:
  - nella schermata di accesso ci sono i 3 riquadri **Titolare**, **Comanda**, **Preparazione** e, in basso, **Versione 1.1.0**;
  - Titolare (passo 5): in alto a sinistra **Online · Titolare (Admin)**, al centro **Seleziona un'area per iniziare** e le 4 card **Configurazione**, **Gestione**, **Pulizia**, **Report**;
  - Comanda (passo 8): in alto **Online · Comanda**, sottotitolo **Gestione sala e reparti** e **una sola** card: **Comanda**. Non ci sono Configurazione, Cassa, Pulizia, Report;
  - Preparazione (passo 11): in alto **Online · Preparazione**, sottotitolo **Gestione sala e reparti** e solo le card degli schermi di reparto accesi: in C1 **Cucina** (Monitor comande) e **Griglia** (Monitor cotture). Nessuna card **Pizza**, nessuna Comanda o Cassa;
  - per ogni ruolo, appena entrato, compare in alto un avviso di benvenuto (**👋 BENVENUTO**).
- ❌ **Se non succede**: screenshot (procedura **P10**) della Home sbagliata, con la scritta in alto a sinistra ben visibile. Prosegui con gli altri ruoli.
- **Alla fine**: niente da rimettere (sei già uscito al passo 12).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-02 — Password sbagliata** *(ex 1.1, ex 6.3)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A, schermata di accesso.
- **Prima di iniziare**: nessun accesso in corso (se vedi una Home: **Esci** → **ESCI**).
- **Passi**:
  1. Telefono A: tocca il riquadro **Comanda**.
  2. Tocca il campo **Inserisci password...** e scrivi `sbagliata`.
  3. Tocca **ENTRA**.
  4. Aspetta 5 secondi.
- ✅ **Deve succedere**:
  - in alto compare l'avviso **❌ ACCESSO NEGATO** con il testo **Password errata per l'utente 'COMANDA'!**;
  - resti nella schermata di accesso: non entri nella Home;
  - l'app **non** si chiude e non si blocca (puoi riprovare subito).
- ❌ **Se non succede**: screenshot. Se l'app si chiude da sola, annota l'ora esatta: serve per cercare l'errore nei log della Root.
- **Alla fine**: cancella il testo dal campo password. Niente altro.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-03 — Primo accesso di un collaboratore**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Emulatore** (procedura **P1**) come **Comanda**; **Telefono Root** per controllare l'elenco dei telefoni.
- **Prima di iniziare**:
  - l'emulatore non deve mai essere entrato come Comanda o Preparazione su questo ristorante. Se ci è già entrato, "dimenticalo" così:
    1. sull'emulatore: se sei dentro, **Esci** → **ESCI**;
    2. Telefono Root: procedura **P4** → **Impostazioni app** → **Telefoni e turni**;
    3. nell'elenco **Telefoni registrati** cerca la riga dell'emulatore (il modello contiene **sdk_gphone**) e tocca **Elimina** su quella riga. La riga sparisce subito, senza conferma.
- **Passi**:
  1. Emulatore: apri l'app **Ristorante Test**.
  2. Tocca il riquadro **Comanda** → scrivi la password del ruolo Comanda (Sezione 0.2) → tocca **ENTRA**.
  3. Guarda la finestra che compare.
  4. Nel campo **Es. Mario Rossi (Obbligatorio)** scrivi `Prova Emulatore`.
  5. Tocca **SALVA E CONTINUA**.
  6. Telefono Root: nella pagina **Telefoni e turni** tocca **Aggiorna** in alto (se non sei su quella pagina: procedura **P4** → **Impostazioni app** → **Telefoni e turni**).
- ✅ **Deve succedere**:
  - al passo 3 compare la finestra **Registrazione operatore** con il testo **Questo dispositivo si collega per la prima volta.** e la richiesta di Nome e Cognome;
  - se tocchi **SALVA E CONTINUA** con il campo vuoto, compare **⚠️ Inserisci Nome e Cognome per continuare!** e non si entra;
  - dopo il passo 5 compare **Benvenuto PROVA EMULATORE! Dispositivo registrato.** e si apre la Home **Online · Comanda**;
  - al passo 6 nella Root, sotto **Telefoni registrati**, c'è una riga **Prova Emulatore** con il modello dell'emulatore, **Utente: COMANDA**, la versione dell'app e l'ora dell'ultimo accesso, e il bollino **In servizio**;
  - se esci e rientri come Comanda, la finestra **Registrazione operatore** **non** compare più.
- ❌ **Se non succede**: screenshot della finestra sull'emulatore e della pagina **Telefoni e turni** della Root.
- **Alla fine**: lascia l'emulatore registrato (serve per LOG-08 e TAV-07). Tocca **Esci** → **ESCI** sull'emulatore.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-04 — "Ricorda l'accesso"**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: Telefono A nella schermata di accesso (se sei dentro: **Esci** → **ESCI**). Connessione a Internet attiva.
- **Passi**:
  1. Telefono A: tocca **Titolare** → scrivi la password del Titolare (Sezione 0.2).
  2. Tocca la casella **Ricorda l'accesso su questo telefono** in modo che abbia la **spunta**.
  3. Tocca **ENTRA** e aspetta la Home **Online · Titolare (Admin)**.
  4. Chiudi davvero l'app e riaprila (procedura **P11**).
- ✅ **Deve succedere**: riaprendo, entri **direttamente** nella Home **Online · Titolare (Admin)**, senza scegliere il ruolo e senza scrivere la password (al massimo vedi per un attimo la schermata di accesso).
- ❌ **Se non succede**: screenshot di cosa vedi dopo la riapertura. Annota se eri in Wi-Fi o con i dati mobili.
- **Alla fine**: tocca **Esci** → **ESCI** (così l'accesso ricordato viene cancellato e LOG-05 parte pulito).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-05 — Senza "Ricorda l'accesso"**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: Telefono A nella schermata di accesso (hai fatto **Esci** alla fine di LOG-04).
- **Passi**:
  1. Telefono A: tocca **Titolare** → scrivi la password del Titolare.
  2. Controlla che la casella **Ricorda l'accesso su questo telefono** sia **senza** spunta (se c'è, toccala per toglierla).
  3. Tocca **ENTRA** e aspetta la Home.
  4. Chiudi davvero l'app e riaprila (procedura **P11**).
- ✅ **Deve succedere**: riaprendo, vedi di nuovo la schermata di accesso **Chi sta usando questo telefono?**: devi scegliere il ruolo e scrivere di nuovo la password.
- ❌ **Se non succede**: screenshot della schermata dopo la riapertura.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-06 — Cambio password dal Titolare e dalla Root** *(ex 6.3)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B (o l'emulatore) come **Comanda**; **Telefono Root**.
- **Prima di iniziare**:
  - accanto a te il foglio con le password della Sezione 0.2: ti serve la password **Comanda** di adesso per rimetterla alla fine;
  - pensa a due password nuove di prova, di almeno 4 caratteri (le chiameremo "nuova 1" e "nuova 2"). Scrivile sul foglio, non in chat;
  - Telefono B: procedura **P3** come **Comanda** (in alto **Online · Comanda**).
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare**.
  2. Telefono A: tocca **Configurazione** → **Impostazioni** → scorri fino a **SICUREZZA E PERSONALE** → tocca **Password, telefoni e turno** → tocca **Cambio password**.
  3. Si apre la finestra **Cambio password utenti** con 3 campi già riempiti con le password attuali. Tocca il campo sotto **Password Comanda (Camerieri)**, cancella tutto il testo e scrivi la "nuova 1". Non toccare gli altri due campi.
  4. Tocca **SALVA PASSWORD**. Deve comparire **Password salvate con successo!**
  5. Guarda il Telefono B per **2 minuti** (tieni d'occhio l'orologio) e annota dopo quanto succede qualcosa.
  6. Telefono B: tocca **Comanda** → scrivi la password **vecchia** → **ENTRA**.
  7. Telefono B: tocca **Comanda** → scrivi la "nuova 1" → **ENTRA**.
  8. Telefono Root: procedura **P4** → **Impostazioni app** → **Password ruoli** (se eri già su quella pagina tocca **Aggiorna** in alto, così vedi i valori nuovi).
  9. Telefono Root: nel campo sotto **Comanda (Camerieri)** cancella il testo e scrivi la "nuova 2". Non toccare gli altri due campi.
  10. Telefono Root: tocca **SALVA PASSWORD** in fondo. Deve comparire **✅ Password aggiornate in tempo reale sul ristorante!**
  11. Guarda subito il Telefono B e annota dopo quanti secondi succede qualcosa.
  12. Telefono B: prova a entrare come **Comanda** con la "nuova 1" (ora vecchia), poi con la "nuova 2".
  13. Telefono A (Titolare): ripeti il passo 2, e nella finestra **Cambio password utenti** cambia **solo** il campo **Password Titolare / Admin (Cassa e Configurazioni)** con una password di prova → **SALVA PASSWORD**. Usa il Telefono A per 2 minuti (apri Gestione, torna indietro).
- ✅ **Deve succedere**:
  - passo 5: il Telefono B **esce da solo** e torna alla schermata di accesso, con una finestra **Sessione terminata** che spiega il motivo (es. **⛔ Accesso non più valido (password cambiata, telefono bloccato o licenza sospesa). Effettua di nuovo l'accesso.** oppure **🔑 Password modificata dall'Admin! Effettua nuovamente l'accesso.**). Dal Titolare l'uscita può richiedere **fino a circa 1 minuto** (l'app controlla la validità dell'accesso ogni minuto);
  - passo 6: **❌ ACCESSO NEGATO** – **Password errata per l'utente 'COMANDA'!**;
  - passo 7: si entra (**Online · Comanda**);
  - passo 11: dalla Root l'uscita del Telefono B è **quasi immediata** (pochi secondi), con la finestra **Sessione terminata** e il testo **🔑 Sessione terminata: l'accesso di questo telefono è stato chiuso (password cambiata o disconnessione remota). Effettua di nuovo l'accesso.**;
  - passo 12: con la "nuova 1" **Password errata**, con la "nuova 2" si entra;
  - passo 13: il Titolare che cambia **la propria** password **non** viene buttato fuori (al massimo, in casi rari, gli viene chiesto di rientrare con la password nuova);
  - nella Root, se scrivi una password di meno di 4 caratteri, compare **Password troppo corta** e non viene salvato nulla.
- ❌ **Se non succede**: annota dopo quanti secondi/minuti il Telefono B è uscito (o se non è uscito affatto dopo 2 minuti) e fai lo screenshot della finestra che ha mostrato. Se il B non esce mai, è un KO grave: fermati e mandamelo.
- **Alla fine** (obbligatorio):
  1. Telefono Root: **Impostazioni app** → **Password ruoli** → nel campo **Comanda (Camerieri)** rimetti la password Comanda **annotata nella Sezione 0.2**; nel campo **Titolare (Admin e Cassa)** rimetti la password Titolare **annotata nella Sezione 0.2** → **SALVA PASSWORD**.
  2. Se nella Sezione 0.2 una password era ancora quella iniziale (es. quella di fabbrica) e vuoi cambiarla per sempre, fallo ora qui, e **correggi il foglio**: da qui in avanti "la password annotata nella Sezione 0.2" è quella nuova.
  3. Telefono A e Telefono B: rientra con la procedura **P3** (Titolare sul A, Comanda sul B) con le password del foglio, per controllare che funzionino.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-07 — Turno chiuso (riposo)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B (o l'emulatore) come **Comanda**; **Telefono Root**; Telefono A come **Titolare** (per la seconda parte).
- **Prima di iniziare**: Telefono B dentro come **Comanda** (procedura **P3**). Turno aperto: nella Root, pagina **Telefoni e turni**, deve esserci **●  Turno aperto · collaboratori attivi**.
- **Passi**:
  - *Parte 1 — dalla Root*
  1. Telefono Root: procedura **P4** → **Impostazioni app** → **Telefoni e turni**.
  2. Sotto **Turno collaboratori** tocca **Chiudi turno** (non chiede conferma). Compare **🔒 Collaboratori bloccati e disconnessi!**
  3. Guarda il Telefono B per 30 secondi.
  4. Telefono B: prova a entrare come **Comanda** con la password giusta.
  5. Telefono A: procedura **P3** come **Titolare** (deve funzionare anche a turno chiuso).
  6. Telefono Root: tocca **Apri turno**. Compare **🔓 Turno collaboratori sbloccato!**
  7. Telefono B: entra come **Comanda** (procedura **P3**).
  - *Parte 2 — dal Titolare*
  8. Telefono A (Titolare): **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Telefoni e turno (Fine giornata / Riposo)**.
  9. Tocca **🔒 CHIUDI IL TURNO PER TUTTI** → nella finestra **Chiudi il turno per tutti** tocca **CHIUDI TURNO**.
  10. Guarda il Telefono B per 30 secondi, poi prova a entrare come Comanda.
  11. Telefono A: tocca **🔓 APRI IL TURNO PER TUTTI** → nella finestra **Apri il turno per tutti** tocca **APRI TURNO**.
  12. Telefono B: entra come **Comanda** (procedura **P3**).
- ✅ **Deve succedere**:
  - passi 3 e 10: il Telefono B esce da solo entro pochi secondi e mostra la finestra **Sessione terminata** con un testo sul turno (es. **🔒 Turno chiuso dall'Amministratore (Blocco Temporaneo Attivo).** oppure **🔒 Utente disabilitato temporaneamente per il turno di oggi.**);
  - passi 4 e 10: provando a entrare compare la finestra **Utente non abilitato al turno** (**Il tuo dispositivo è temporaneamente disabilitato per il turno di oggi…**) e non si entra;
  - passo 5: il **Titolare entra** normalmente anche a turno chiuso;
  - nella Root, a turno chiuso, la scritta diventa **●  Turno chiuso · collaboratori bloccati** e le righe dei telefoni mostrano **Riposo**;
  - nel Titolare, a turno chiuso, il riquadro in alto dice **Turno chiuso** e **Tutti i telefoni del personale sono bloccati per fine turno.**; a turno aperto **Turno aperto** e **I camerieri e la cucina possono usare l'app.**;
  - passi 7 e 12: dopo **Apri turno** il Telefono B rientra senza problemi.
- ❌ **Se non succede**: screenshot del Telefono B e della pagina del turno (Root o Titolare). Se il Telefono B **non** esce, annota dopo quanto tempo hai smesso di aspettare.
- **Alla fine** (obbligatorio): controlla che il turno sia **aperto** sia nella Root (**●  Turno aperto · collaboratori attivi**) sia nel Titolare (**Turno aperto**). Se è ancora chiuso, tocca **Apri turno** nella Root. Controlla anche che nessuna riga dei telefoni sia rimasta su **Riposo**: se sì, tocca **Riattiva oggi** su quella riga.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-08 — Blocco di un telefono** *(ex 6.3)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Emulatore** come **Comanda** (è il telefono da bloccare); **Telefono Root**; Telefono A come **Titolare** (seconda parte).
- **Prima di iniziare**: l'emulatore è registrato (LOG-03) ed è dentro come **Comanda** (procedura **P3**). Turno aperto.
- **Passi**:
  - *Parte 1 — dalla Root*
  1. Telefono Root: procedura **P4** → **Impostazioni app** → **Telefoni e turni**.
  2. Sotto **Telefoni registrati** trova la riga dell'emulatore (nome **Prova Emulatore**, modello con **sdk_gphone**) e tocca **Blocca** (non chiede conferma).
  3. Guarda l'emulatore per 30 secondi.
  4. Emulatore: prova a entrare come **Comanda** con la password giusta.
  5. Telefono Root: sulla stessa riga tocca **Sblocca**.
  6. Emulatore: entra come **Comanda** (procedura **P3**).
  - *Parte 2 — dal Titolare*
  7. Telefono A (Titolare): **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Telefoni bloccati per sempre (Ex-dipendenti)**.
  8. Sotto **TELEFONI ATTIVI IN ORGANICO** metti la spunta sulla riga dell'emulatore → tocca **BLOCCA DEFINITIVAMENTE SELEZIONATI** → nella finestra **Conferma blocco definitivo** tocca **BLOCCA ORA**.
  9. Guarda l'emulatore per 30 secondi, poi prova a entrare come **Comanda**.
  10. Telefono A: sotto **TELEFONI BLOCCATI PER SEMPRE** metti la spunta sulla riga dell'emulatore → tocca **SBLOCCA TELEFONI SELEZIONATI** → nella finestra **Conferma sblocco telefoni** tocca **SBLOCCA ORA**.
  11. Telefono A: sulla riga dell'emulatore tocca **✏️ NOME** → scrivi `Emulatore rinominato` → **SALVA**.
  12. Emulatore: entra come **Comanda** (procedura **P3**).
- ✅ **Deve succedere**:
  - passi 3 e 9: l'emulatore **esce da solo** entro pochi secondi con la finestra **Sessione terminata** e il testo **⛔ Dispositivo bloccato dall'Amministratore.** (oppure **⛔ Accesso non più valido…**);
  - passi 4 e 9: provando a entrare compare **Accesso bloccato** (**Questo telefono è stato disabilitato dall'Amministratore del ristorante.**) oppure **Accesso non consentito**; non si entra;
  - nella Root la riga bloccata ha il bollino rosso **Bloccato** e il pulsante diventa **Sblocca**;
  - nel Titolare dopo **BLOCCA ORA** compare **⛔ Telefoni bloccati e disconnessi con successo!** e la riga passa sotto **TELEFONI BLOCCATI PER SEMPRE**; dopo **SBLOCCA ORA** compare **✅ Telefoni sbloccati con successo!** e torna sopra;
  - passo 11: compare **Nome aggiornato!** e la riga mostra **Emulatore rinominato**;
  - passi 6 e 12: sbloccato, l'emulatore rientra normalmente.
- ❌ **Se non succede**: screenshot dell'emulatore e della pagina dei telefoni (Root o Titolare). Se un telefono bloccato riesce a entrare, è un KO grave: fermati e mandamelo.
- **Alla fine** (obbligatorio): controlla che l'emulatore sia **sbloccato** sia nella Root (bollino **In servizio**, pulsante **Blocca**) sia nel Titolare (riga sotto **TELEFONI ATTIVI IN ORGANICO**). Se vuoi, rimetti il nome `Prova Emulatore` con **✏️ NOME** → **SALVA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-09 — Licenza sospesa** *(ex 6.3)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**; Telefono A come **Titolare**; Telefono B (o l'emulatore) come **Comanda** o **Preparazione**.
- **Prima di iniziare**: Telefono A dentro come Titolare e Telefono B dentro come Comanda (procedura **P3**). Nella Root, **Licenza e APK** mostra **●  Licenza attiva**.
- **Passi**:
  1. Telefono Root: procedura **P4** → card **Licenza e APK**.
  2. Sotto **Licenza** tocca **Sospendi**.
  3. Si apre la finestra **Sospendere la licenza?** con un messaggio già scritto (**⛔ Licenza sospesa per mancato rinnovo del canone mensile…**). Lascialo così e tocca **Sospendi**.
  4. Guarda **tutti** i telefoni dell'app (A e B) per 30 secondi.
  5. Telefono A: prova a entrare come **Titolare** con la password giusta.
  6. Telefono Root: sotto **Licenza** tocca **Riattiva** → nella finestra **Riattivare la licenza?** tocca **Riattiva**.
  7. Telefono A: entra come **Titolare**; Telefono B: entra come **Comanda** (procedura **P3**).
- ✅ **Deve succedere**:
  - dopo il passo 3 nella Root compare **⛔ Licenza sospesa per Ristorante Test!** e lo stato diventa **●  Licenza sospesa · app bloccata**;
  - passo 4: **tutti** i telefoni dell'app escono da soli, **anche il Titolare**, con la finestra **Sessione terminata** che mostra il messaggio della licenza (oppure **⛔ Accesso non più valido…**);
  - passo 5: compare la finestra **Licenza applicazione sospesa** con lo stesso messaggio; non si entra;
  - passo 6: compare **✅ Licenza riattivata con successo!** e lo stato torna **●  Licenza attiva**;
  - passo 7: si entra normalmente su tutti i telefoni.
- ❌ **Se non succede**: screenshot di ogni telefono che **non** è uscito, e della pagina **Licenza e APK**. Se dopo **Riattiva** non si riesce più a entrare, fermati e mandamelo subito.
- **Alla fine** (obbligatorio): controlla nella Root che lo stato sia **●  Licenza attiva**. Se no, ripeti il passo 6. Poi fai entrare di nuovo tutti i telefoni con i loro ruoli (procedura **P3**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-10 — Indicatore Online/Offline**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A (telefono vero) come **Comanda** o **Titolare**.
- **Prima di iniziare**: Telefono A dentro, nella Home (in alto **Online · …** con il pallino verde).
- **Passi**:
  1. Telefono A: scorri dall'alto verso il basso per aprire la tendina delle impostazioni rapide.
  2. Tocca **Modalità aereo** per attivarla (così si spengono sia il Wi-Fi sia i dati mobili). Chiudi la tendina.
  3. Aspetta fino a 1 minuto guardando la scritta in alto a sinistra.
  4. Apri di nuovo la tendina e tocca **Modalità aereo** per disattivarla. Chiudi la tendina.
  5. Aspetta fino a 1 minuto guardando la scritta in alto a sinistra.
- ✅ **Deve succedere**:
  - dopo il passo 2 la scritta diventa **Offline · <ruolo>** (es. **Offline · Comanda**) e il pallino diventa rosso;
  - dopo il passo 4 torna **Online · <ruolo>** con il pallino verde;
  - l'app **non** si chiude e **non** ti butta fuori: resti nella stessa schermata.
- ❌ **Se non succede**: screenshot della scritta in alto. Se l'app si chiude, annota l'ora.
- **Alla fine**: controlla che la **Modalità aereo** sia spenta e che il telefono sia di nuovo connesso.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**LOG-11 — Cambio password e accesso sullo stesso telefono** *(bug del 28/11)*
- **Dove**: 🖥️ si fa sull'**emulatore** (basta un solo dispositivo).
- **Telefoni e ruoli**: un solo telefono: prima **Titolare**, poi **Comanda**.
- **Prima di iniziare**: regole Firebase della fase **F3** pubblicate. Accanto a te il foglio con le password della Sezione 0.2. Pensa a una password di prova per **Comanda** di almeno 4 caratteri ("nuova"); scrivila sul foglio, non in chat.
- **Passi**:
  1. Procedura **P3** come **Titolare**.
  2. **Configurazione** → **Impostazioni** → scorri fino a **SICUREZZA E PERSONALE** → **Password, telefoni e turno** → **Cambio password**.
  3. Nel campo **Password Comanda (Camerieri)** cancella e scrivi la "nuova" → **SALVA PASSWORD** → compare **Password salvate con successo!**
  4. Sullo **stesso** telefono: **Esci** → **ESCI**.
  5. Tocca **Comanda** → password **vecchia** → **ENTRA**.
  6. Tocca **Comanda** → la "nuova" → **ENTRA**.
- ✅ **Deve succedere**:
  - passo 5: **Password errata** e non entri;
  - passo 6: entri **al primo tentativo** (in alto **Online · Comanda**), senza dover rientrare prima come Titolare.
- **Ripeti** con la password **Cucina** (ruolo **Preparazione**) e, dalla Root (**Password ruoli**), cambiando la password Comanda mentre il telefono è sulla schermata di accesso.
- ❌ **Se non succede**: annota a quale passo compare "Password errata" e fai lo screenshot (**P10**).
- **Alla fine**: rientra come **Titolare** e rimetti la password Comanda annotata nella Sezione 0.2.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.2 Apertura del tavolo (TAV)

**Da sapere per tutti i casi TAV**: il **+** si trova in alto nella schermata **Comanda**, accanto ai numeri dei tavoli aperti (i "chip"). Toccandolo si apre la finestra **Apri nuovo tavolo** con il campo **Numero del tavolo da aprire** e i campi dei coperti. I campi **Coperti bambini** e **di cui in saletta** compaiono solo se le opzioni sono accese nella Root (Moduli → **Funzioni, prenotazioni e carni**).

**TAV-01 — Apri nuovo tavolo (solo adulti)** *(ex 1.21)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono Root per il profilo.
- **Prima di iniziare**:
  - profilo **C12**: procedura **P5** → **Funzioni, prenotazioni e carni** → **Coperto bambini** spento e **Saletta baby sitter** spenta → **SALVA MODULI**;
  - Telefono A: chiudi e riapri l'app (procedura **P11**) e entra come **Comanda** (procedura **P3**);
  - il tavolo **5** non deve essere aperto (nei chip in alto non c'è **5**).
- **Passi**:
  1. Telefono A: tocca la card **Comanda**.
  2. Guarda sotto i chip: annota quali contatori vedi (**Adulti**, **Bambini**, **Saletta**).
  3. Tocca **+** in alto.
  4. Guarda la finestra **Apri nuovo tavolo** e annota quali campi ci sono.
  5. Nel campo **Numero del tavolo da aprire** scrivi `5`.
  6. Nel campo **Coperti adulti** cancella il numero e scrivi `3`.
  7. Tocca **APRI TAVOLO**.
- ✅ **Deve succedere**:
  - passo 4: nella finestra ci sono **solo** **Numero del tavolo da aprire** e **Coperti adulti**. **Non** ci sono **Coperti bambini** né **di cui in saletta**;
  - dopo il passo 7: compare **Aperto tavolo 5 correttamente**, sotto i chip c'è **Tavolo 5 aperto · in preparazione**, il chip **5** è evidenziato e il contatore **Adulti** mostra **3**;
  - i contatori **Bambini** e **Saletta** **non** si vedono.
- ❌ **Se non succede**: screenshot della finestra (passo 4) e della schermata del tavolo.
- **Alla fine** (obbligatorio):
  1. Telefono A: con il tavolo 5 selezionato tocca **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** (il tavolo è vuoto, quindi si può annullare).
  2. Rimetti **Coperto bambini** acceso e **Saletta baby sitter** accesa (procedura **P5** → **Funzioni, prenotazioni e carni** → **SALVA MODULI**), cioè torna a C1, a meno che tu non stia proseguendo con gli altri casi del profilo C12.
- **Ripeti in**: C12 (questo caso si esegue proprio nel profilo C12; nel giro C1, se non hai impostato C12, segna **N/A**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-02 — Apri tavolo con bambini** *(ex 1.21, Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** (per la Cassa).
- **Prima di iniziare**:
  - profilo **C1** (Coperto bambini **acceso**, Saletta baby sitter **accesa**);
  - nel menu ci sono le righe fisse della Sezione 0.4: **Coperto Adulti** 2,00, **Coperto Bambini** 1,00, **Saletta bambini** 5,00;
  - il tavolo **6** non è aperto;
  - Telefono A dentro come **Comanda**, Telefono B dentro come **Titolare** (procedura **P3**).
- **Passi**:
  1. Telefono A: tocca **Comanda** → tocca **+** in alto.
  2. **Numero del tavolo da aprire**: scrivi `6`.
  3. **Coperti adulti**: cancella e scrivi `2`.
  4. **Coperti bambini**: cancella e scrivi `2`.
  5. **di cui in saletta**: cancella e scrivi `1`.
  6. Tocca **APRI TAVOLO**.
  7. Guarda i contatori sotto i chip.
  8. Telefono B: **Gestione** → **Cassa** → scheda **Conto** → tocca **Seleziona un tavolo** → tocca **Tavolo 6**.
  9. Telefono B: guarda le prime righe sotto **Ordine dettagliato** (e poi nella scheda **Scontrino**).
- ✅ **Deve succedere**:
  - passo 6: **Tavolo 6 aperto · in preparazione**;
  - passo 7: **Adulti 2**, **Bambini 2**, **Saletta 1**;
  - passo 8: nella finestra di scelta il Tavolo 6 è descritto come **2 adulti, 2 bambini**;
  - passo 9: nel conto ci sono le righe **Coperto adulti × 2** (€ 4,00), **Coperto bambini × 2** (€ 2,00) e **Saletta bambini × 1** (€ 5,00), con i prezzi della Sezione 0.4.
- ❌ **Se non succede**: screenshot della schermata Comanda del tavolo 6 e del conto in Cassa.
- **Alla fine**: **lascia aperto** il tavolo 6: serve per TAV-04, TAV-06 e per CAS-03 / CAS-04 (lì lo chiuderai). Se però stai ripetendo questo caso in un altro profilo (C12, C13), prima di cominciare chiudi il tavolo 6 rimasto aperto con la procedura **P9**, e alla fine del profilo chiudi di nuovo il tavolo 6 con **P9**.
- **Ripeti in**: C13 (Coperto bambini acceso, Saletta spenta). In C13 nella finestra **non** c'è il campo **di cui in saletta**, il contatore **Saletta** non si vede e nel conto non c'è la riga **Saletta bambini**: salta il passo 5.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-03 — Saletta maggiore dei bambini** *(ex 1.21)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (bambini e saletta accesi). Il tavolo **7** non è aperto.
- **Passi**:
  1. Telefono A: nella schermata **Comanda** tocca **+**.
  2. **Numero del tavolo da aprire**: `7`.
  3. **Coperti adulti**: `2`.
  4. **Coperti bambini**: `1`.
  5. **di cui in saletta**: `3` (più dei bambini, di proposito).
  6. Tocca **APRI TAVOLO**.
  7. Guarda il messaggio in basso e i contatori.
- ✅ **Deve succedere**:
  - compare il messaggio **ℹ️ Saletta portata a 1: non può superare i coperti bambini.**;
  - il tavolo 7 si apre (**Tavolo 7 aperto · in preparazione**) con **Adulti 2**, **Bambini 1**, **Saletta 1** (non 3).
- ❌ **Se non succede**: screenshot dei contatori del tavolo 7. Annota se la Saletta è rimasta a 3.
- **Alla fine**: tavolo 7 selezionato → **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**.
- **Ripeti in**: in C13 (Saletta spenta) il campo **di cui in saletta** non c'è: verifica solo che il tavolo si apra con Adulti 2 e Bambini 1 e che non compaia nessun riferimento alla Saletta.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-04 — Contatori − / + e regola della saletta**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1**. Il tavolo **6** di TAV-02 è aperto con **Adulti 2**, **Bambini 2**, **Saletta 1**.
- **Passi**:
  1. Telefono A: nella schermata **Comanda** tocca il chip **6** in alto.
  2. Nella riga **Bambini** tocca **−** una volta. Guarda **Bambini** e **Saletta**.
  3. Nella riga **Bambini** tocca **−** ancora una volta. Guarda **Bambini** e **Saletta**.
  4. Nella riga **Saletta** tocca **+**.
- ✅ **Deve succedere**:
  - passo 2: **Bambini 1**, **Saletta 1**;
  - passo 3: **Bambini 0**, e la **Saletta scende da sola a 0** (la riga Saletta diventa più chiara, cioè disattivata);
  - passo 4: compare l'avviso **⚠️ La Saletta si può usare solo se il tavolo ha coperti bambini!** e la Saletta resta **0**;
  - i numeri cambiano subito senza dover premere altri pulsanti.
- ❌ **Se non succede**: screenshot dei contatori dopo ogni passo che non torna.
- **Alla fine** (obbligatorio): rimetti il tavolo 6 come in TAV-02: tocca **+** sui **Bambini** due volte (Bambini **2**) e poi **+** sulla **Saletta** una volta (Saletta **1**). Lascia il tavolo 6 aperto (serve per TAV-06 e per CAS-03 / CAS-04).
- **Ripeti in**: profilo particolare "bambini spenti e saletta accesa". Impostalo con la procedura **P5** → **Funzioni, prenotazioni e carni** → **Coperto bambini** spento, **Saletta baby sitter** accesa → **SALVA MODULI**. Poi sul Telefono A riapri l'app (**P11**), apri un tavolo nuovo (procedura **P6**, tavolo **8**, **2** adulti) e tocca **+** sulla **Saletta**: la riga **Bambini** non si vede, la riga **Saletta** è chiara e toccando **+** compare l'avviso **⚠️ La Saletta si può usare solo se il tavolo ha coperti bambini!**; la Saletta non deve poter salire sopra 0. **Alla fine** di questa ripetizione: annulla il tavolo 8 (**🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**) e rimetti **Coperto bambini** acceso (procedura **P5** → **SALVA MODULI**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-05 — Fuori fascia oraria**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono Root per cambiare le fasce.
- **Prima di iniziare**:
  - profilo **C20** (fasce orarie strette). Le fasce vanno scelte in modo che **adesso** l'apertura sia vietata. Ricorda come funziona: la **Cena** comincia da sola 1 minuto dopo la fine del Pranzo e finisce all'ora che scrivi; **fuori fascia** è solo il tempo tra la fine della Cena e l'inizio del Pranzo. Quindi:
    - se adesso **non** è tra le 06:00 e le 08:00: Pranzo **06:00–07:00**, Cena fino alle **08:00** (vietato dalle 08:01 alle 05:59);
    - se adesso è tra le 06:00 e le 08:00: Pranzo **12:00–13:00**, Cena fino alle **14:00** (vietato dalle 14:01 alle 11:59);
  - per impostarle: procedura **P5** → **Funzioni, prenotazioni e carni** → **Fasce orarie dei servizi**: scrivi gli orari del **Pranzo** e la fine della **Cena** → **SALVA MODULI**. Sotto i campi compare il riepilogo (es. **Tavoli bloccati: 08:01-05:59**): controlla che contenga l'ora attuale;
  - Telefono A: chiudi e riapri l'app (**P11**), entra come **Comanda**. Il tavolo 6 di TAV-02 deve essere ancora aperto.
- **Passi**:
  1. Telefono A: tocca la card **Comanda** → tocca **+** in alto.
  2. Leggi la finestra che compare, poi tocca **HO CAPITO**.
  3. Tocca il chip **6** (tavolo già aperto) e controlla che si apra normalmente: prova a toccare una sezione del menu (es. **Primi**) e poi torna indietro senza confermare nulla.
  4. Rimetti le fasce di C1: procedura **P5** → **Funzioni, prenotazioni e carni** → Pranzo **10:00–17:00**, Cena fino alle **04:00** → **SALVA MODULI**.
  5. Telefono A: chiudi e riapri l'app (**P11**), entra come **Comanda** → **Comanda** → **+**.
- ✅ **Deve succedere**:
  - passo 1: **non** si apre la finestra **Apri nuovo tavolo**; si apre invece la finestra **Fuori fascia oraria** con il testo **In questo momento non è possibile aprire nuovi tavoli.**, l'elenco **Fasce orarie del locale:** (es. **Pranzo 06:00-07:00 • Cena 07:01-08:00**) e **Ora attuale: hh:mm**;
  - passo 3: il tavolo 6, già aperto, resta utilizzabile (si apre e si vedono le sezioni del menu);
  - passo 5: con le fasce di C1 la finestra **Apri nuovo tavolo** si apre di nuovo normalmente (tocca **ANNULLA** per chiuderla).
- ❌ **Se non succede**: screenshot della finestra al passo 1 e del riepilogo delle fasce nella Root. Annota l'ora attuale e gli orari che hai impostato.
- **Alla fine** (obbligatorio): controlla nella Root (procedura **P5** → **Funzioni, prenotazioni e carni**) che le fasce siano di nuovo **Pranzo 10:00–17:00** e Cena fino alle **04:00**. **Se te ne dimentichi, non potrai più aprire tavoli** nei casi successivi.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-06 — Tavolo già aperto**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1**, fasce di C1 rimesse (fine di TAV-05). Il tavolo **6** è aperto (TAV-02).
- **Passi**:
  1. Telefono A: nella schermata **Comanda** tocca **+**.
  2. **Numero del tavolo da aprire**: scrivi `6`.
  3. Tocca **APRI TAVOLO**.
  4. Guarda i chip in alto e conta quanti **6** ci sono.
- ✅ **Deve succedere**:
  - compare il messaggio **⛔ Il Tavolo 6 è già aperto in sala!**;
  - non si crea un secondo tavolo 6: nei chip c'è **un solo** **6** e i suoi coperti restano quelli di prima (**Adulti 2**, **Bambini 2**, **Saletta 1**).
- ❌ **Se non succede**: screenshot dei chip e, sul telefono del Titolare, della Cassa scheda **Aperti** (per vedere se ci sono due tavoli 6).
- **Alla fine**: se la finestra **Apri nuovo tavolo** è rimasta aperta, tocca **ANNULLA**. Lascia aperto il tavolo 6.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-07 — Stesso tavolo aperto quasi insieme da 2 telefoni** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; **Emulatore** come **Comanda** (o il Telefono B come Comanda). Ti serve una persona in più, oppure tieni il telefono in mano davanti allo schermo del PC per toccare quasi insieme.
- **Prima di iniziare**: profilo **C1**. Il tavolo **9** non è aperto su nessun telefono. Entrambi i dispositivi dentro come **Comanda** e nella schermata **Comanda**.
- **Passi**:
  1. Telefono A: tocca **+** → **Numero del tavolo da aprire** `9` → **Coperti adulti** `2`. **Non** toccare ancora **APRI TAVOLO**.
  2. Emulatore: tocca **+** → **Numero del tavolo da aprire** `9` → **Coperti adulti** `4`. **Non** toccare ancora **APRI TAVOLO**.
  3. Conta "1, 2, 3" e tocca **APRI TAVOLO** su entrambi quasi nello stesso momento.
  4. Su entrambi guarda i chip in alto e il contatore **Adulti** del tavolo 9.
  5. Telefono B come **Titolare**: **Gestione** → **Cassa** → scheda **Aperti** e conta quanti **Tavolo 9** ci sono.
- ✅ **Deve succedere**:
  - esiste **un solo** tavolo 9 (un solo chip **9** su ogni telefono, una sola riga in **Aperti**);
  - il tavolo 9 ha i coperti di chi l'ha aperto **per primo** (2 oppure 4); i due telefoni mostrano lo **stesso** numero di Adulti;
  - il telefono arrivato secondo mostra il messaggio **ℹ️ Il Tavolo 9 è stato appena aperto da un altro dispositivo: caricato l'ordine esistente.** (oppure **⛔ Il Tavolo 9 è già aperto in sala!**) e vede il tavolo dell'altro, senza duplicati.
- ❌ **Se non succede**: screenshot di entrambi i telefoni e della Cassa **Aperti**. Due tavoli 9 sono un KO grave: fermati e mandamelo.
- **Alla fine**: Telefono A, con il tavolo 9 selezionato: **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** (il tavolo è vuoto). Controlla che il chip **9** sparisca anche sull'emulatore.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**TAV-08 — Annulla tavolo vuoto**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Emulatore (o Telefono B) come **Comanda**, per guardare; Telefono B come **Titolare** per la Cassa.
- **Prima di iniziare**: profilo **C1**. Il tavolo **8** non è aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 8** con **2** adulti (bambini 0, saletta 0). **Non** aggiungere piatti.
  2. Emulatore: controlla che nei chip in alto compaia **8**.
  3. Telefono A: con il tavolo 8 selezionato tocca **🗑️ Annulla** in alto.
  4. Nella finestra **Annulla Tavolo 8** (testo **Vuoi davvero annullare e liberare il Tavolo 8?**) tocca **SÌ, ANNULLA TAVOLO**.
  5. Guarda il Telefono A, l'emulatore e la Cassa del Titolare (scheda **Aperti**).
- ✅ **Deve succedere**:
  - Telefono A: compare **Tavolo 8 annullato e liberato**, sotto i chip **Tavolo 8 liberato.** e il chip **8** sparisce;
  - emulatore: il chip **8** sparisce entro pochi secondi;
  - Cassa del Titolare: nella scheda **Aperti** il Tavolo 8 non c'è più;
  - (controllo in più) se un tavolo ha già un invio alla cucina, il pulsante al posto di **🗑️ Annulla** mostra **🔒 Inviato** e l'annullamento non è possibile.
- ❌ **Se non succede**: screenshot di ogni telefono dove il tavolo 8 è ancora visibile.
- **Alla fine**: niente da rimettere (il tavolo 8 è stato annullato). Il tavolo 6 resta aperto per CAS-03 / CAS-04.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______


### C.3 Comanda (COM)

**Come leggere questa sezione**
- **Telefono A** = cameriere (ruolo **Comanda**) o Titolare. **Telefono B** = schermo di reparto (ruolo **Preparazione**) e Cassa (ruolo **Titolare**). **Telefono C** (facoltativo) = secondo schermo di reparto.
- Se hai solo **un telefono e l'emulatore**: Telefono A = emulatore, Telefono B = telefono vero. Quando una prova chiede di guardare **due** reparti, sul Telefono B guarda prima uno schermo, poi tocca **INDIETRO** e apri l'altro (procedura **P8**).
- Ogni prova usa un **tavolo diverso** (il numero è scritto nei passi), così le prove non si mescolano.
- Sugli schermi di reparto il piatto compare con il **nome breve** (se nel menu ne hai scritto uno, es. "carbo") altrimenti con il nome intero. Più sotto, in giallo, compaiono le aggiunte ("+ …"), le rimozioni ("senza …") e la nota ("Nota: …").
- **Stampanti**: nel profilo C1 sono accese le stampanti di Cucina e di Griglia. Se una delle due non esiste davvero (Sezione 0.5), dopo ogni **INVIA** compare la finestra **🖨️ Comanda NON stampata**: tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO** e continua la prova (quella finestra si prova nei casi STA).

**Preparazione della C.3 (una volta sola, prima di COM-01)**

Lo smistamento ai reparti dipende dagli interruttori che ogni voce del menu ha nel suo modulo (**Va in cucina**, **Va alla griglia**, **Va al reparto pizza**). Le prove di questa sezione danno per scontati i reparti impostati nella Sezione 0.4. Controllali una volta:
- [ ] Root in profilo **C1** (Sezione 0.3) e menu di prova della Sezione 0.4 già creato.
- [ ] Telefono A: procedura **P3** come **Titolare** → **Configurazione** → **Menu e prezzi**. Per ogni voce tocca la scheda della sezione in alto (es. **Primi**) → tocca la voce → nel modulo **Modifica piatto** controlla gli interruttori; se sono diversi correggili e tocca **SALVA PIATTO** (deve comparire **Piatto salvato con successo!**), altrimenti tocca **ANNULLA**.
  - **Solo Cucina** (**Va in cucina** acceso, **Va alla griglia** spento): Antipasti (**Bruschetta**), Primi (**Carbonara**, **Amatriciana**), Pizze (**Margherita**, **Diavola**), Contorni (**Patate al forno**), Vegani, Baby, Dolci (**Tiramisù**), Menu fisso (**Menu pranzo**).
  - **Solo Griglia** (**Va in cucina** spento, **Va alla griglia** acceso): Secondi (**Tagliata**), Carni a peso (**Costata**), Panini (**Hamburger**).
  - **Nessun reparto** (tutti e due spenti): le bevande (**Acqua naturale**, **Coca Cola**, **Birra media**, **Calice rosso**, **Amaro**).
  - Ingredienti (scheda **Ingredienti**): **Mozzarella** e **Rucola** solo Cucina; **Pancetta** solo Griglia; tutti con **Usabile come aggiunta extra** acceso. Su **Pancetta** il campo **Sconto se tolto (− €)** vale **1,00**, su **Mozzarella** **0,50**.
- [ ] Controllo: nell'elenco di **Menu e prezzi**, sotto ogni voce compare il reparto (es. sotto Carbonara "Cucina", sotto Tagliata "Griglia"; sotto le bevande nessun reparto).

---

**COM-01 — Pillole delle sezioni**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (Sezione 0.3, in particolare **Sezioni del menu** tutte accese, **Gruppi di sezioni** tutti spenti, **Ripristina ordine standard**).
- **Passi**:
  1. Telefono A: procedura **P3** come **Comanda**.
  2. Procedura **P6** per aprire il **tavolo 11** con **2** adulti.
  3. Sotto i contatori Adulti / Bambini / Saletta guarda la fila di pillole bianche (sono le sezioni del menu). Scorrila verso sinistra col dito fino in fondo.
- ✅ **Deve succedere**:
  - le pillole sono, in quest'ordine: **Antipasti**, **Angolo gastr.**, **Crudi**, **Primi**, **Pizze**, **Secondi**, **Carni a peso**, **Panini**, **Contorni**, **Vegani**, **Baby**, **Bibite**, **Birre**, **Vini**, **Liquori**, **Dolci**, **Menu fisso**, **Altro** (è il Piatto personalizzato), **Piatto giorno**;
  - nessuna pillola ha la freccia "›";
  - **non** compaiono pillole per **Coperto**, **Saletta**, **Ingredienti** e **Sconti**.
- ❌ **Se non succede**: screenshot (procedura **P10**) della fila di pillole (anche più screenshot mentre scorri). Annota la pillola mancante o in più. Prosegui con le altre prove.
- **Alla fine**: lascia il tavolo 11 aperto se fai subito COM-07, altrimenti tocca **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** (il tavolo è vuoto, si può annullare).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-02 — Sezioni spente e ordine** *(ex 5.3 per la Root)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda** e poi come **Titolare**.
- **Prima di iniziare**: imposta il profilo **C18**:
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → apri **Sezioni del menu** → spegni **Crudi  CRU** e **Menu baby  BABY** → sotto **Gruppi di sezioni** accendi **🥤 Bevande**, **🥟 Antipasti**, **🥩 Secondi**.
  2. Apri **Ordine delle sezioni** → sulla riga **Dolci** (n° 16) tocca **▲** finché Dolci è al n° **1**.
  3. Tocca **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!** → sul Telefono A chiudi e riapri l'app (**P11**).
- **Passi**:
  1. Telefono A come **Comanda** (**P3**): procedura **P6** per aprire il **tavolo 12** con **2** adulti. Guarda le pillole.
  2. Telefono A: tocca **Esci** → entra come **Titolare** (**P3**) → **Gestione** → **Cassa** → scheda **Listino**: scorri l'elenco delle sezioni.
  3. Sempre in Cassa, scheda **Conto** → **Seleziona un tavolo** → **Tavolo 12** → tocca **AGGIUNGI**: guarda l'elenco delle sezioni → chiudi la finestra senza aggiungere nulla.
  4. Torna alla Home → **Configurazione** → **Menu e prezzi**: scorri le schede in alto.
- ✅ **Deve succedere**:
  - in Comanda, in Cassa (**Listino** e **AGGIUNGI**) e in **Menu e prezzi** **non** c'è nessuna sezione **Crudi** né **Menu baby** (in Comanda la pillola si chiamerebbe **Baby**);
  - in Comanda la **prima** pillola è **Dolci**; dopo vengono **Antipasti ›**, **Primi**, **Pizze**, **Secondi ›** …;
  - in Menu e prezzi e in Cassa le sezioni seguono lo stesso ordine (Dolci per prima).
- ❌ **Se non succede**: screenshot della schermata dove compare la sezione spenta o dove l'ordine è sbagliato. Prosegui.
- **Alla fine**: lascia **C18** se fai subito COM-03…COM-06; il tavolo 12 annullalo dalla Comanda con **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**. Dopo COM-06 torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-03 — Gruppi di sezioni: pillola unica** *(ex 1.22)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C18** impostato come in COM-02 (gruppi accesi, Crudi e Menu baby spenti).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 13** con **2** adulti.
  2. Guarda la fila delle pillole e scorrila tutta.
  3. Tocca **Antipasti ›** e guarda le sotto-schede in alto nella pagina che si apre → tocca **INDIETRO**.
- ✅ **Deve succedere**:
  - compaiono le pillole **Antipasti ›**, **Secondi ›** e **Bevande ›**, con il bordo **azzurro** (le altre hanno il bordo grigio);
  - **non** compaiono le pillole singole Antipasti, Angolo gastr., Secondi, Carni a peso, Bibite, Birre, Vini, Liquori;
  - **Bevande ›** sta nel posto che prima aveva **Bibite** (dopo Vegani);
  - dentro **Antipasti ›** le sotto-schede sono solo **Antipasti** e **Angolo gastr.** (niente Crudi, perché è spento).
- ❌ **Se non succede**: screenshot della fila di pillole e della pagina Antipasti. Prosegui.
- **Alla fine**: tieni il tavolo 13 per COM-04 oppure annullalo (**🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-04 — Gruppi: sotto-schede e piatti scelti** *(ex 1.22)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C18**. Telefono B: procedura **P8** → **Cucina**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 14** con **2** adulti.
  2. Tocca **Bevande ›**. In alto nella pagina ci sono le sotto-schede **Bibite**, **Birre**, **Vini**, **Liquori**.
  3. Tocca **Birre** → tocca **+** accanto a **Birra media**. La sotto-scheda diventa **Birre · 1**.
  4. Tocca **Vini** → tocca **+** accanto a **Calice rosso**. La sotto-scheda diventa **Vini · 1**.
  5. Tocca di nuovo **Birre** e poi di nuovo **Vini** (solo per passare da una all'altra).
  6. Guarda il riquadro **DA AGGIUNGERE ALLA COMANDA** in basso.
  7. Tocca **CONFERMA 2 PIATTI**.
  8. Tocca **INVIA 2 PIATTI** in basso a destra.
- ✅ **Deve succedere**:
  - Telefono A, durante i passi 2–6: il titolo della pagina è **🥤 Bevande**; sotto c'è **Tavolo 14 · 2 adulti**;
  - nel riquadro **DA AGGIUNGERE ALLA COMANDA** ci sono **entrambe** le righe **1 × Birra media** e **1 × Calice rosso**, ognuna con priorità **P6** e il solo pulsante **Nota** (niente "+ Ingrediente");
  - dopo **CONFERMA**: nel tavolo compare **Da inviare · ordine iniziale** con **2 piatti**; dopo **INVIA**: **Ordine iniziale · inviato hh:mm** con **Birra media € 5,00** e **Calice rosso € 6,00**;
  - Telefono B (Cucina): il **tavolo 14 non compare** (le bevande non vanno ai reparti). Lo stesso vale per la Griglia;
  - Telefono A: **non** compare il pulsante arancione **📣 Chiama portata o piatti** (non c'è niente da preparare).
- ❌ **Se non succede**: screenshot del Telefono A (riquadro piatti) e del Telefono B. Se un piatto sparisce passando di sotto-scheda, annota quale. Prosegui.
- **Alla fine**: chiudi il tavolo 14 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-05 — Gruppi con una sola sezione attiva**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C18** (gruppo **🥤 Bevande** acceso).
- **Passi**:
  1. Procedura **P5**: **Sezioni del menu** → spegni **Birre  BIR**, **Vini  VIN** e **Liquori  LIQ** (lascia acceso **Bibite  BIB** e il gruppo **🥤 Bevande**) → **SALVA MODULI** → **SÌ, SALVA ORA**.
  2. Telefono A: chiudi e riapri l'app (**P11**) → **Comanda** → procedura **P6** per aprire il **tavolo 15** con **2** adulti.
  3. Guarda la fila delle pillole → tocca la pillola **Bibite**.
- ✅ **Deve succedere**:
  - al posto di **Bevande ›** c'è la normale pillola **Bibite**, **senza** "›" e con il bordo grigio;
  - nella pagina di Bibite **non** ci sono sotto-schede in alto: c'è subito l'elenco (es. **Acqua naturale**, **Coca Cola**).
- ❌ **Se non succede**: screenshot della fila di pillole e della pagina. Prosegui.
- **Alla fine**: Telefono A: **INDIETRO**, poi **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**. Root: procedura **P5** → **Sezioni del menu** → riaccendi **Birre**, **Vini**, **Liquori** → **SALVA MODULI** → **SÌ, SALVA ORA** (torni a C18).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-06 — Gruppi spenti = come prima**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C18** (con Birre, Vini, Liquori riaccesi alla fine di COM-05).
- **Passi**:
  1. Procedura **P5**: **Sezioni del menu** → sotto **Gruppi di sezioni** spegni **🥤 Bevande**, **🥟 Antipasti**, **🥩 Secondi** → **SALVA MODULI** → **SÌ, SALVA ORA**.
  2. Telefono A: **P11** → **Comanda** → procedura **P6** per aprire il **tavolo 16** con **2** adulti.
  3. Guarda la fila delle pillole e scorrila tutta.
- ✅ **Deve succedere**:
  - nessuna pillola ha la "›": c'è **una pillola per ogni sezione** (Antipasti, Angolo gastr., Primi, Pizze, Secondi, Carni a peso, …, Bibite, Birre, Vini, Liquori …), come in COM-01;
  - restano valide le altre scelte di C18: **Dolci** è la prima pillola, **Crudi** e **Baby** non ci sono.
- ❌ **Se non succede**: screenshot della fila di pillole. Prosegui.
- **Alla fine**: Telefono A: **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**. Root: torna al profilo **C1** con **P12** (Sezioni tutte accese, gruppi spenti, **Ripristina ordine standard**, **SALVA MODULI** → **SÌ, SALVA ORA**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-07 — Ricerca nella pagina della sezione**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1**. Nel menu, sezione Primi: **Carbonara** e **Amatriciana**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 17** con **2** adulti.
  2. Tocca la pillola **Primi**. Si apre la pagina **Primi piatti**.
  3. Tocca il campo **Cerca un piatto** (in alto, accanto alla lente 🔍) e scrivi `carb`.
  4. Cancella tutto il testo del campo.
- ✅ **Deve succedere**:
  - dopo il passo 3 resta solo la card **10. Carbonara**;
  - dopo il passo 4 ricompaiono tutte le voci (**10. Carbonara** e **11. Amatriciana**).
- ❌ **Se non succede**: screenshot della pagina con il testo scritto. Prosegui.
- **Alla fine**: tocca **INDIETRO** → **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-08 — Ingredienti visibili**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono A come **Titolare** (per il controllo in Menu e prezzi).
- **Prima di iniziare**: profilo **C1** (**Ingredienti del piatto** acceso). Carbonara ha l'ingrediente **Pancetta** (Sezione 0.4).
- **Passi**:
  1. Telefono A come **Comanda**: procedura **P6** per aprire il **tavolo 18** con **2** adulti.
  2. Tocca **Primi**. Guarda la scritta grigia sotto **10. Carbonara**.
  3. Tocca il **nome** "10. Carbonara" (non il **+**). Si apre la finestra di dettaglio.
  4. Leggi la finestra → tocca **CHIUDI**.
  5. Tocca **+** accanto a Carbonara → nel riquadro **DA AGGIUNGERE ALLA COMANDA** tocca **+ Ingrediente** → tocca **+** accanto a **+ Pancetta**.
  6. Se compare una finestra, leggila e tocca **ANNULLA**; poi tocca **FATTO** → **INDIETRO** → **SÌ, ESCI**.
  7. Telefono A: **Esci** → entra come **Titolare** → **Configurazione** → **Menu e prezzi** → **Primi** → tocca **Carbonara**: guarda se c'è il campo **Ingredienti** con **Scegli** → **ANNULLA**.
- ✅ **Deve succedere** (C1):
  - passo 2: sotto Carbonara è scritto **Pancetta**;
  - passo 4: la finestra ha il titolo **Carbonara** e le righe **Numero menu: #10**, **Voce: Carbonara**, **Prezzo base: € 11,00**, **Ingredienti: Pancetta**;
  - passo 6: compare la finestra **Ingrediente già presente** ("'Pancetta' fa già parte degli ingredienti del piatto. Vuoi aggiungerne una porzione extra?") con **SÌ, AGGIUNGI** / **ANNULLA**;
  - passo 7: nel modulo c'è il campo **Ingredienti** con **Scegli** e la voce **Pancetta**.
- **Ripeti in: C14** (procedura **P5** → **Funzioni, prenotazioni e carni** → spegni **Ingredienti del piatto**, **Rimozione ingredienti**, **Sconto per rimozione**, **Grammatura carni**, **Peso carni da Comanda**, **Consigliati** → **SALVA MODULI** → **SÌ, SALVA ORA**). In C14 deve succedere:
  - passi 2 e 4: **uguale a C1** (la scritta **Pancetta** e la riga **Ingredienti: Pancetta** restano: l'interruttore non nasconde gli ingredienti già salvati nel piatto);
  - passo 6: **nessuna** finestra "Ingrediente già presente": la Pancetta extra viene aggiunta subito (chip **+ Pancetta ✕**; toglila con **✕**);
  - passo 7: nel modulo **non** c'è il campo **Ingredienti**.
- ❌ **Se non succede**: screenshot della pagina Primi, della finestra di dettaglio e del modulo del piatto. Annota il profilo. Prosegui.
- **Alla fine**: annulla il tavolo 18 (**🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**). Dopo C14 torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-09 — Rimozione ingrediente**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**; Telefono B: procedura **P8** → **Cucina**. Stampante cucina accesa (se c'è).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 19** con **2** adulti.
  2. Tocca **Primi** → tocca **+** accanto a **Carbonara**.
  3. Nel riquadro **DA AGGIUNGERE ALLA COMANDA**, sulla riga **1 × Carbonara**, tocca **− Ingrediente**. Si apre la finestra **Rimuovi ingrediente**.
  4. Tocca il **+** rosso accanto a **− senza Pancetta**. Tocca **FATTO**.
  5. (Prova della regola "Rimozione ingredienti") Tocca ancora **− Ingrediente** → tocca il **+** rosso accanto a **− senza Rucola** (la Rucola **non** è nella Carbonara) → leggi la finestra → tocca **ANNULLA** → **FATTO**.
  6. Tocca **CONFERMA 1 PIATTO** → tocca **INVIA 1 PIATTO**.
- ✅ **Deve succedere**:
  - Telefono A, passo 4: sotto la riga compare il chip rosso **− Pancetta ✕**;
  - passo 5: compare la finestra **Ingrediente non nel piatto** ("'Rucola' non risulta negli ingredienti base del piatto. Vuoi segnarlo comunque?") con **SÌ, SEGNA** / **ANNULLA**;
  - passo 6: nel tavolo, prima dell'invio, la riga è **1 × Carbonara (CUCINA)** con sotto **− Pancetta · Priorità 2**;
  - Telefono B (Cucina): compare **T 19** con **1 × Carbonara** (o il nome breve) e sotto, in giallo, **senza Pancetta**;
  - stampa della Cucina (se c'è): **[Prio 2] Carbonara (CUCINA)** e sotto **- senza Pancetta**.
- **Ripeti in**:
  - **C5b** (Smistamento **Gli extra seguono il piatto**): stessi risultati;
  - **C14** (Rimozione ingredienti spenta): il pulsante **− Ingrediente** c'è lo stesso; al passo 4 sotto "− senza Pancetta" è scritto **Nessuna variazione di prezzo** (Sconto per rimozione spento); al passo 5 **nessuna** finestra di conferma: la Rucola viene segnata subito (toglila col suo **✕**). L'interruttore serve solo a controllare le rimozioni, non a vietarle;
  - **C15** (Ingredienti e Rimozione accesi, **Sconto per rimozione** spento): come C1 ai passi 4–6, ma sotto "− senza Pancetta" è scritto **Nessuna variazione di prezzo**.
- ❌ **Se non succede**: screenshot del Telefono A (riquadro e finestra), del Telefono B, foto della stampa. Annota il profilo. Prosegui.
- **Alla fine**: chiudi il tavolo 19 con **P9**. Dopo i profili, torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-10 — Sconto per rimozione**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (**Sconto per rimozione** acceso). Pancetta con **Sconto se tolto (− €) 1,00**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 20** con **2** adulti.
  2. **Primi** → **+** accanto a **Carbonara** → sulla riga tocca **− Ingrediente**.
  3. Guarda la scritta sotto **− senza Pancetta** → tocca il **+** rosso → **FATTO**.
  4. Guarda il prezzo sulla riga **1 × Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  5. Guarda il prezzo nel riquadro **Ordine iniziale · inviato hh:mm**.
- ✅ **Deve succedere** (C1):
  - passo 3: sotto "− senza Pancetta" è scritto **€ -1,00**;
  - passo 4: il prezzo della riga passa da **€ 11,00** a **€ 10,00**;
  - passo 5: **1 × Carbonara … € 10,00**.
- **Ripeti in: C15**: al passo 3 è scritto **Nessuna variazione di prezzo**; il prezzo resta **€ 11,00** (passi 4 e 5).
- ❌ **Se non succede**: screenshot della finestra e della riga con il prezzo. Annota il profilo. Prosegui.
- **Alla fine**: chiudi il tavolo 20 con **P9**. Dopo C15 torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-11 — Aggiunta ingrediente (variazione +)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (poi **Griglia**).
- **Prima di iniziare**: profilo **C1**. Margherita 7,00 con ingrediente Mozzarella; Rucola + 1,00; Mozzarella + 1,50. Telefono B: **P8** → **Cucina**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 21** con **2** adulti.
  2. Tocca **Pizze** → **+** accanto a **Margherita**.
  3. Sulla riga **1 × Margherita** tocca **+ Ingrediente** → tocca **+** accanto a **+ Rucola**.
  4. Tocca **+** accanto a **+ Mozzarella** → compare **Ingrediente già presente** → tocca **SÌ, AGGIUNGI** → tocca **FATTO**.
  5. Guarda prezzo e chip della riga → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  6. Telefono B: guarda lo schermo **Cucina**; poi **INDIETRO** → **Griglia** e guarda anche lì.
- ✅ **Deve succedere**:
  - Telefono A: sotto la riga i chip verdi **+ Rucola ✕** e **+ Mozzarella ✕**; prezzo **€ 9,50** (7,00 + 1,00 + 1,50);
  - nel tavolo: **1 × Margherita (CUCINA)** con **+ Rucola · + Mozzarella · Priorità 2**; dopo l'invio **€ 9,50**;
  - Telefono B, Cucina e Griglia (in C1 ricevono tutta la comanda): **T 21**, **1 × Margherita** e sotto **+ Rucola (CUCINA) · + Mozzarella (CUCINA)**;
  - stampe di Cucina e Griglia (se ci sono): **[Prio 2] Margherita (CUCINA)** con sotto **+ agg. Rucola (CUCINA)** e **+ agg. Mozzarella (CUCINA)**;
  - la pizzeria si prova nei profili con la Pizza (COM-23, COM-31).
- ❌ **Se non succede**: screenshot del Telefono A e dei due schermi, foto delle stampe. Prosegui.
- **Alla fine**: chiudi il tavolo 21 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-12 — Grammatura carni**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (**Grammatura carni** acceso). Costata 6,00 all'etto, sezione Carni a peso.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 22** con **2** adulti.
  2. Tocca **Carni a peso**. In alto c'è la scritta **Grammi richiesti dal cliente (opzionale prima di toccare +):** e un campo con **Es. 450 (in grammi, oppure lascia vuoto)**.
  3. Tocca il campo e scrivi `450`.
  4. Tocca **+** accanto a **Costata** (il prezzo della card è **€ 6,00/etto**).
  5. Guarda la riga nel riquadro → **CONFERMA 1 PIATTO**.
- ✅ **Deve succedere**:
  - la riga è **1 × Costata (450g) (GRIGLIA)** con prezzo **€ 27,00** (6,00 × 4,5);
  - nel tavolo: **1 × Costata (450 g) (GRIGLIA)**, **Priorità 3**; il pulsante in basso diventa **PESI (1 ✔)** verde.
- **Ripeti in: C14**: al passo 2 **non** ci sono né la scritta né il campo dei grammi; la riga è **1 × Costata (GRIGLIA)** a **€ 0,00** e nel tavolo sotto la riga compare **Peso da inserire · € 6,00/etto · Priorità 3** (in arancione). Il peso si mette poi in Cassa.
- ❌ **Se non succede**: screenshot della pagina Carni a peso e della riga. Annota il profilo. Prosegui.
- **Alla fine**: tocca **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** (non è stato inviato). Dopo C14 torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-13 — Peso carni da Comanda (PESI)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1** (**Peso carni da Comanda** acceso).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 23** con **2** adulti.
  2. **Carni a peso** → lascia **vuoto** il campo dei grammi → **+** accanto a **Costata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  3. Guarda il pulsante in basso al centro: è **PESI (1)** su fondo giallo. Toccalo.
  4. Si apre la pagina **⚖️ INSERIMENTO PESO CARNI SPECIALI (Comanda)** con il riquadro **▴ Ordine iniziale · 1 taglio (inviato)**. Sulla card della Costata c'è **DA PESARE** e **€ 6,00 / etto (100 g)**.
  5. Tocca il campo dei grammi e scrivi `400` (oppure tocca uno dei pulsanti rapidi **150 g / 200 g / 250 g / 300 g**) → tocca **SALVA** sulla card.
  6. Tocca **✅ CHIUDI E TORNA ALLA COMANDA**.
  7. Telefono B: procedura **P3** come Titolare → **Gestione** → **Cassa** → scheda **Conto** → **Seleziona un tavolo** → **Tavolo 23** → **Ordine dettagliato**: guarda la riga della Costata.
- ✅ **Deve succedere**:
  - Telefono A, passo 5: banner **Peso salvato per 'Costata': 400 g (€ 24,00)**; la card passa da **DA PESARE** a **PESATO**;
  - passo 6: il pulsante diventa **PESI (1 ✔)** su fondo **verde** (non torna a "0": il numero indica le carni del tavolo, la ✔ che sono tutte pesate); la riga del tavolo mostra **1 × Costata (400 g)**;
  - Telefono B (Cassa): la riga della Costata riporta **400 g** e **€ 24,00**, senza la scritta **PESO MANCANTE**.
- **Ripeti in: C14**: il pulsante **PESI** in basso **non c'è** (restano solo **INDIETRO** e **INVIA**).
- ❌ **Se non succede**: screenshot del pulsante PESI prima e dopo, della pagina dei pesi e della Cassa. Prosegui.
- **Alla fine**: chiudi il tavolo 23 con **P9**. Dopo C14 torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-14 — Menu fisso**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (poi **Griglia**).
- **Prima di iniziare**: profilo **C1**; voce **Menu pranzo** 15,00 nella sezione Menu fisso, **solo Cucina** (Sezione 0.4).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 24** con **2** adulti.
  2. Tocca **Menu fisso**. In alto c'è **Componi le portate del Menu Fisso e poi tocca + sulla card del Menu:** e le tendine **Antipasto:**, **Primo:**, **Secondo:**, **Contorno:**, **Bevanda:** (ognuna parte da **-- Nessuno --**).
  3. Scegli: Antipasto **Bruschetta**, Primo **Carbonara**, Secondo **Tagliata**, Contorno **Patate al forno**, Bevanda **Acqua naturale**.
  4. Tocca **+** sulla card **Menu pranzo** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  5. Telefono B: guarda **Cucina**, poi **INDIETRO** → **Griglia**.
- ✅ **Deve succedere**:
  - Telefono A: **una sola** riga **1 × Menu pranzo: Bruschetta + Carbonara + Tagliata + Patate al forno + Acqua naturale**, **€ 15,00**, **Priorità 2**;
  - prima dell'invio la riga ha l'etichetta **(CUCINA)**: segue gli interruttori della voce **Menu pranzo** (solo Cucina), non quelli delle portate;
  - Telefono B: in Cucina arriva **una sola riga** con tutte le portate nel nome; sulla stampa **[Prio 2] Menu pranzo: … (CUCINA)**. Le singole portate **non** vengono smistate ognuna al suo reparto (la Tagliata resta dentro la riga del menu);
  - in Griglia arriva la stessa riga solo perché in C1 lo smistamento è **Tutto a entrambi i reparti**. (Con **Solo al reparto di competenza** arriverebbe solo in Cucina.)
- ❌ **Se non succede**: screenshot del Telefono A e degli schermi. Prosegui.
- **Alla fine**: chiudi il tavolo 24 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-15 — Piatto personalizzato**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (sezione **Piatto personalizzato** accesa).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 25** con **2** adulti.
  2. Scorri le pillole fino in fondo e tocca **Altro** (è la pillola del Piatto personalizzato). Si apre la pagina **Piatto personalizzato** con la scritta **Tocca + sulle voci qui sotto per unirle in un unico piatto:**; l'elenco contiene prima gli ingredienti e poi tutte le voci del menu.
  3. Tocca **+** accanto a **Tagliata** (€ 18,00).
  4. Tocca **+** accanto a **Patate al forno** (€ 4,00).
  5. Guarda la riga nel riquadro → tocca **CONFERMA 1 PIATTO**.
- ✅ **Deve succedere**:
  - c'è **una sola** riga **1 × Piatto Creato: Tagliata** con il chip **+ Patate al forno ✕**;
  - prezzo della riga **€ 22,00** (18,00 + 4,00); priorità **P3**;
  - il pulsante dice **CONFERMA 1 PIATTO** (non 2).
- ❌ **Se non succede**: screenshot della pagina con la riga. Prosegui.
- **Alla fine**: **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-16 — Consigliati**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (**Consigliati** acceso). Almeno un piatto nei Consigliati (caso IMP-06). Se non c'è: Telefono B → **Gestione** → **Consigliati** → **+ AGGIUNGI DAL MENU** → scegli **Carbonara**, poi **Tagliata** → con le frecce **▴ ▾** metti Carbonara al n° **1** → **SALVA**.
- **Passi**:
  1. Telefono A: **P3** come **Comanda** → tocca **Comanda**. Guarda il pulsante in alto **⭐ Consigliati**.
  2. Tocca **⭐ Consigliati (2)**.
  3. Leggi la finestra → **CHIUDI**.
  4. Procedura **P6** per aprire il **tavolo 26** con **2** adulti → tocca **Primi**: guarda la card della Carbonara.
- ✅ **Deve succedere**:
  - passo 1: il pulsante dice **⭐ Consigliati (2)**, è **giallo** e **lampeggia**;
  - passo 2: finestra **⭐ Piatti consigliati oggi** con **Da proporre per primi ai clienti (in ordine di urgenza):** e l'elenco nello stesso ordine scelto dal Titolare: **1 Carbonara € 11,00**, **2 Tagliata € 18,00**;
  - passo 4: accanto a **10. Carbonara** c'è l'etichetta **CONSIGLIATO**;
  - se i Consigliati sono vuoti, il pulsante dice solo **⭐ Consigliati**, è grigio e non lampeggia.
- **Ripeti in: C14**: il pulsante **⭐ Consigliati** **non c'è**, e nelle pagine non compare **CONSIGLIATO**.
- ❌ **Se non succede**: screenshot del pulsante e della finestra. Prosegui.
- **Alla fine**: annulla il tavolo 26 (**🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**). Se hai aggiunto i Consigliati solo per questa prova: Telefono B → **Gestione** → **Consigliati** → **SVUOTA** → **SALVA**. Dopo C14 torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-17 — Note e portate (priorità)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (poi **Griglia**).
- **Prima di iniziare**: profilo **C1**. Telefono B: **P8** → **Cucina**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 27** con **2** adulti.
  2. **Antipasti** → **+** su **Bruschetta** → **CONFERMA 1 PIATTO** (la riga ha **P1**).
  3. **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** (**P2**).
  4. **Secondi** → **+** su **Tagliata** → sulla riga tocca **Nota** → nella finestra **Nota per Tagliata** scrivi `ben cotta` → **SALVA NOTA** → **CONFERMA 1 PIATTO** (**P3**).
  5. Tocca **INVIA 3 PIATTI**.
  6. Telefono B: guarda la scheda **Per tavolo** e poi la scheda **Produzione** della **Cucina**; poi **INDIETRO** → **Griglia** e guarda di nuovo.
- ✅ **Deve succedere**:
  - Telefono A, prima dell'invio: la Tagliata ha sotto **Nota: ben cotta · Priorità 3** e il chip **📝 ben cotta ✕** nella pagina;
  - Telefono B (Cucina e Griglia, che in C1 ricevono tutto): in **T 27** tre righe, ognuna con il suo bollino **Priorità 1**, **Priorità 2**, **Priorità 3**; sotto la Tagliata in giallo **Nota: ben cotta**;
  - scheda **Produzione**, filtro **● Da fare ora**: c'è solo la **Bruschetta** (la portata più bassa ancora da fare); con **Tutte** ci sono tutte e tre;
  - stampe (se ci sono), in ordine di portata: **[Prio 1] Bruschetta (CUCINA)**, **[Prio 2] Carbonara (CUCINA)**, **[Prio 3] Tagliata (GRIGLIA)** e sotto **NOTA: ben cotta**.
- ❌ **Se non succede**: screenshot del Telefono A, degli schermi (Per tavolo e Produzione), foto delle stampe. Prosegui.
- **Alla fine**: chiudi il tavolo 27 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-18 — Rettifica di un piatto già inviato**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**; alla fine Telefono A come **Titolare** (Report).
- **Prima di iniziare**: profilo **C1**. Telefono B: **P8** → **Cucina**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 28** con **2** adulti → con **P7** aggiungi **Bruschetta** e **Carbonara** → **INVIA 2 PIATTI**.
  2. Telefono B (Cucina, scheda **Per tavolo**): spunta la casella della **Bruschetta** del T 28 → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
  3. Telefono A: nel riquadro **Ordine iniziale · inviato hh:mm** tocca **Rettifica**. Compare il messaggio "Ordine riaperto: tocca ✏️ o 🗑️ …" e il riquadro diventa **Ordine iniziale · riaperto per rettifica**.
  4. Sulla riga della **Carbonara** tocca **✏️** → nella finestra **Modifica piatto già inviato** leggi l'avviso → tocca **CUCINA AVVISATA: MODIFICA**.
  5. Si apre la pagina **Sostituisci / Modifica: Carbonara** con in alto la fila di tutte le sezioni. Resta in **Primi** e tocca **↔** accanto a **Amatriciana**. Il titolo diventa **Sostituisci con: Amatriciana**.
  6. Tocca **SALVA MODIFICA**. Compare **📌 Modifica registrata! …**.
  7. Tocca **INVIA 1 PIATTO**.
  8. Telefono A: **Esci** → **Titolare** → **Report** → **Report comande (ultimi 8 giorni)** → **Oggi** → tocca **Tavolo 28** (etichetta **APERTO**).
- ✅ **Deve succedere**:
  - Telefono A, prima dell'invio: la Carbonara è barrata con **Sostituito**; sotto c'è la riga nuova **1 × Amatriciana** con **↳ 🔄 Sostituisce: …Carbonara**;
  - Telefono B (Cucina): nel T 28 compare la riga **MODIFICATO** con **1 × Carbonara** e **⬇ sostituito dal piatto qui sotto**, e sotto **🆕 1 × Amatriciana**;
  - la **Bruschetta** già fatta **non** ricompare: resta nella scheda **Storico** come fatta;
  - stampa Cucina (se c'è): **\*\*\* RETTIFICA COMANDA \*\*\*** con il blocco **>>>> PIATTI MODIFICATI <<<<**;
  - Report comande: il contatore **Modificati** è almeno **1** e nel dettaglio del tavolo compare la modifica Carbonara → Amatriciana.
- ❌ **Se non succede**: screenshot del Telefono A (prima e dopo l'invio), dello schermo Cucina (Per tavolo e Storico), del Report; foto della stampa. Prosegui.
- **Alla fine**: chiudi il tavolo 28 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-19 — Eliminazione di una riga non inviata e di una inviata**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**. Telefono B: **P8** → **Cucina**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 29** con **2** adulti → con **P7** aggiungi **Carbonara** e **Patate al forno** → **INVIA 2 PIATTI**.
  2. Aggiungi **Amatriciana** (**Primi** → **+** → **CONFERMA 1 PIATTO**) ma **non** inviarla.
  3. Riga non inviata: sulla riga **Amatriciana** (riquadro **Da inviare · aggiornamento 1**) tocca **🗑️** → finestra **Elimina piatto** ("Confermi l'eliminazione di 'Amatriciana'?") → **CONFERMA**.
  4. Riga inviata: nel riquadro **Ordine iniziale** tocca **Rettifica** → sulla riga **Patate al forno** tocca **🗑️** → finestra **Elimina piatto già inviato** → **CUCINA AVVISATA: ELIMINA**. Compare **📌 Eliminazione registrata! …**.
  5. Tocca **INVIA 1 PIATTO**.
- ✅ **Deve succedere**:
  - passo 3: l'Amatriciana sparisce dal tavolo; il Telefono B **non** riceve niente;
  - passo 4: la riga Patate al forno resta visibile ma **barrata**, con **Eliminato** in rosso;
  - Telefono B (Cucina) dopo l'invio: nel T 29 la riga **Patate al forno** compare con il riquadro rosso **ELIMINATO** (si toglie spuntandola e premendo **SEGNA FATTI**: lo provi in REP-11);
  - stampa Cucina (se c'è): **\*\*\* RETTIFICA COMANDA \*\*\*** con **>>>> PIATTI ELIMINATI <<<<** e la riga delle patate.
- ❌ **Se non succede**: screenshot del Telefono A e dello schermo Cucina, foto della stampa. Prosegui.
- **Alla fine**: chiudi il tavolo 29 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-20 — Smistamento: reparto di competenza / solo cucina / solo griglia**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**; Telefono C (o Telefono B dopo **INDIETRO**) sullo schermo **Griglia**.
- **Prima di iniziare**: la "Preparazione della C.3" fatta (Carbonara e Patate solo **Va in cucina**; Tagliata e Hamburger solo **Va alla griglia**). Imposta il primo profilo da provare: **C5a** = procedura **P5** → **Reparti e smistamento** → in **Smistamento ordini (una sola scelta)** tocca **Solo al reparto di competenza** → **SALVA MODULI** → **SÌ, SALVA ORA**.
- **Passi**:
  1. Telefono B: **P8** → **Cucina**. Telefono C: **P8** → **Griglia** (oppure guarderai la Griglia dopo, dal Telefono B).
  2. Telefono A: procedura **P6** per aprire il **tavolo 30** con **2** adulti.
  3. Aggiungi con **P7**: **Carbonara** (Primi), **Tagliata** (Secondi), **Hamburger** (Panini), **Patate al forno** (Contorni) → **INVIA 4 PIATTI**.
  4. Guarda gli schermi (e le stampe se ci sono).
- ✅ **Deve succedere**:
  - **C5a e C9**: Cucina: solo **Carbonara** e **Patate al forno**; Griglia: solo **Tagliata** e **Hamburger**. Stampe uguali (ognuna solo i suoi piatti);
  - **C2** (Solo cucina): lo schermo Griglia non esiste; in Cucina arrivano **tutti e 4** i piatti (**Carbonara**, **Patate al forno**, **Tagliata**, **Hamburger**): con un solo reparto, tutto ciò che si prepara va lì, qualunque interruttore sia acceso nel piatto. Le voci senza reparto (es. Acqua naturale) non arrivano;
  - **C3** (Solo griglia): lo schermo Cucina non esiste; in Griglia arrivano **tutti e 4** i piatti.
- **Ripeti in**: C2, C3, C5a, C9 (per C2 e C3, dopo aver cambiato la modalità nella Root, controlla che lo **Schermo** del reparto sia acceso: cambiando modalità la Root lo rimette spento).
- ❌ **Se non succede**: screenshot dei due schermi e foto delle stampe; annota il profilo. Prosegui.
- **Alla fine**: chiudi il tavolo 30 con **P9** (in ogni profilo). Dopo l'ultimo profilo torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-21 — Smistamento: tutto a entrambi**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B sullo schermo **Cucina**; Telefono C (o B) sullo schermo **Griglia**.
- **Prima di iniziare**: profilo **C1** (Smistamento **Tutto a entrambi i reparti**).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 31** con **2** adulti.
  2. Aggiungi con **P7**: **Carbonara**, **Tagliata**, **Hamburger**, **Patate al forno**, **Acqua naturale**. Prima di inviare guarda le righe nel riquadro **Da inviare**.
  3. Tocca **INVIA 5 PIATTI**. Guarda gli schermi e le stampe.
- ✅ **Deve succedere**:
  - Telefono A, prima dell'invio: **1 × Carbonara (CUCINA)**, **1 × Tagliata (GRIGLIA)**, **1 × Hamburger (GRIGLIA)**, **1 × Patate al forno (CUCINA)**, **1 × Acqua naturale** (senza etichetta);
  - Cucina **e** Griglia ricevono **tutti e 4** i piatti da preparare; l'**Acqua naturale non arriva a nessuno**;
  - sulle **stampe** di Cucina e Griglia ogni piatto ha l'etichetta del suo reparto: **[Prio 2] Carbonara (CUCINA)**, **[Prio 3] Tagliata (GRIGLIA)**, **[Prio 2] Hamburger (GRIGLIA)**, **[Prio 4] Patate al forno (CUCINA)**;
  - sugli **schermi** il nome del piatto compare senza etichetta (l'etichetta tra parentesi compare solo sulle aggiunte, es. "+ Rucola (CUCINA)").
- ❌ **Se non succede**: screenshot del Telefono A e dei due schermi, foto delle stampe. Prosegui.
- **Alla fine**: chiudi il tavolo 31 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-22 — Smistamento: unificate**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda** e come **Titolare**; Telefono B sullo schermo **Cucina**; Telefono C (o B) sullo schermo **Griglia**.
- **Prima di iniziare**: profilo **C4** = procedura **P5** → **Reparti e smistamento** → **Smistamento ordini** → tocca **Cucina e griglia unificate** → **SALVA MODULI** → **SÌ, SALVA ORA**.
- **Passi**:
  1. Telefono A come **Titolare**: **Configurazione** → **Menu e prezzi** → **Secondi** → tocca **Tagliata**: guarda gli interruttori → **ANNULLA**.
  2. Telefono A come **Comanda**: procedura **P6** per aprire il **tavolo 32** con **2** adulti.
  3. Aggiungi con **P7**: **Carbonara**, **Tagliata**, **Patate al forno**, **Acqua naturale**. Guarda le righe → **INVIA 4 PIATTI**.
  4. Guarda gli schermi Cucina e Griglia e le stampe.
- ✅ **Deve succedere**:
  - passo 1: nel modulo c'è **Va in cucina** ma **non** c'è più **Va alla griglia**;
  - passo 3: le righe **non** hanno etichette di reparto (niente "(CUCINA)" o "(GRIGLIA)");
  - **Carbonara, Tagliata e Patate** arrivano **tutte sullo schermo Cucina** e **sulla stampa della Cucina**, su un unico foglio, senza etichette. L'Acqua non arriva;
  - Griglia: **non riceve nulla**. Lo schermo **Griglia** non compare più tra le card (Gestione e Preparazione) e la stampante della Griglia non stampa, anche se nella Root sono accesi: esce **un solo foglio**, quello della Cucina.
- ❌ **Se non succede**: screenshot del modulo del piatto, del Telefono A e dei due schermi, foto delle stampe. Prosegui.
- **Alla fine**: chiudi il tavolo 32 con **P9**. Torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-23 — Pizze al reparto Pizza** *(ex 5.4)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda** (e Titolare per il menu); Telefono B come **Preparazione** sullo schermo **Pizza**; Telefono C (o B dopo **INDIETRO**) su **Cucina** e **Griglia**.
- **Prima di iniziare**:
  1. Imposta il profilo da provare (Sezione B): **C6**, **C7**, **C8** o **C9**. Nella Root controlla che **Schermo pizza** sia acceso (cambiando modalità la Root può spegnerlo) → **SALVA MODULI** → **SÌ, SALVA ORA** → **P11** sui telefoni.
  2. Telefono A come **Titolare** → **Configurazione** → **Menu e prezzi** → **Pizze** → **Margherita**: accendi **Va al reparto pizza**, spegni **Va in cucina** e **Va alla griglia** (se ci sono) → **SALVA PIATTO**. Uguale per **Diavola**. (In alternativa la Root: **Sposta voci in pizzeria…**, caso ROOT-MOD-06.)
- **Passi**:
  1. Telefono B: **P8** → **Pizza** (titolo **Schermo Pizza**). Telefono C: **Cucina** (e poi **Griglia**, se esiste nel profilo).
  2. Telefono A come **Comanda**: procedura **P6** per aprire il **tavolo 33** con **2** adulti.
  3. Aggiungi con **P7**: **Margherita**, **Diavola**, **Carbonara**, **Tagliata** → **INVIA 4 PIATTI**.
- ✅ **Deve succedere**:
  - Telefono A, prima dell'invio: **1 × Margherita (PIZZA)**, **1 × Diavola (PIZZA)**;
  - **C9** (Cucina + griglia + Pizza, competenza): Pizza: solo **Margherita** e **Diavola**; Cucina: solo **Carbonara**; Griglia: solo **Tagliata**. Le stampanti uguale;
  - **C7** (Solo cucina + Pizza): Pizza: le due pizze; Cucina: **Carbonara** e **Tagliata** (con un solo reparto oltre alla Pizza, tutto ciò che non è pizza va in Cucina);
  - **C8** (Solo griglia + Pizza): Pizza: le due pizze; Griglia: **Carbonara** e **Tagliata**;
  - **C6** (Solo pizza): esiste solo lo schermo Pizza; arrivano **tutti e 4** i piatti (Margherita, Diavola, Carbonara, Tagliata): con la sola pizzeria, tutto ciò che si prepara va lì. Le voci senza reparto (es. Acqua naturale) non arrivano;
  - **con la Pizza spenta (C1)**, dopo aver rimesso le pizze in cucina (vedi **Alla fine**): comande, stampe e schermi come prima della Fase 5 (niente schermo Pizza, niente "(PIZZA)", le pizze in Cucina).
- **Ripeti in**: C6, C7, C8, C9.
- ❌ **Se non succede**: screenshot dei tre schermi, foto delle stampe; annota il profilo. Prosegui.
- **Alla fine**: chiudi il tavolo 33 con **P9** (in ogni profilo). Dopo l'ultimo profilo: torna a C1 con **P12**, poi Telefono A come Titolare → **Menu e prezzi** → **Pizze** → **Margherita** e **Diavola**: accendi **Va in cucina** → **SALVA PIATTO** (altrimenti in C1 le pizze non arrivano più a nessuno). Se avevi spostato Primi e Secondi in pizzeria, rimetti Carbonara/Amatriciana su **Va in cucina** e Tagliata su **Va alla griglia**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-24 — Extra che seguono il piatto**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B sullo schermo **Cucina**; Telefono C (o B dopo **INDIETRO**) sullo schermo **Griglia**.
- **Prima di iniziare**: profilo **C5b** = procedura **P5** → **Reparti e smistamento** → **Smistamento ordini** → **Gli extra seguono il piatto** → **SALVA MODULI** → **SÌ, SALVA ORA**. Dalla Sezione 0.4: **Carbonara** solo Cucina, ingrediente **Pancetta** solo Griglia (la Pancetta è un ingrediente "da griglia").
- **Passi**:
  1. Telefono B: **P8** → **Cucina**. Telefono C: **P8** → **Griglia**.
  2. Telefono A: procedura **P6** per aprire il **tavolo 34** con **2** adulti.
  3. **Primi** → **+** su **Carbonara** → sulla riga tocca **+ Ingrediente** → **+** accanto a **+ Pancetta** → compare **Ingrediente già presente** → **SÌ, AGGIUNGI** → **FATTO**.
  4. Guarda la riga: **1 × Carbonara (CUCINA)** con il chip **+ Pancetta ✕** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  5. Guarda Cucina e Griglia: scheda **Per tavolo** e scheda **Produzione**; guarda le stampe.
- ✅ **Deve succedere** (**C5b**):
  - Cucina: **1 × Carbonara** con sotto **+ Pancetta (GRIGLIA)**; stampa **[Prio 2] Carbonara (CUCINA)** con **+ agg. Pancetta (GRIGLIA)**;
  - Griglia: **niente** (la Pancetta segue il piatto e non va da sola in griglia).
- **Ripeti in: C5a** (Solo al reparto di competenza). Deve succedere:
  - la Carbonara arriva **in entrambi** i reparti (la Pancetta "da griglia" la porta anche in Griglia);
  - Griglia: **1 × Carbonara** con **+ Pancetta (GRIGLIA)** (schermo e stampa: **[Prio 2] Carbonara (CUCINA)** e **+ agg. Pancetta (GRIGLIA)**);
  - Cucina: stampa e scheda **Produzione** con la Carbonara **senza** la Pancetta extra. Nella scheda **Per tavolo** annota se sotto la Carbonara compare comunque "+ Pancetta (GRIGLIA)".
- ❌ **Se non succede**: screenshot dei due schermi (Per tavolo e Produzione) e foto delle stampe. Annota il profilo. Prosegui.
- **Alla fine**: chiudi il tavolo 34 con **P9** (in ogni profilo). Torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-25 — Invio senza stampanti di reparto**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B sullo schermo **Cucina** (in C10 anche Griglia e Pizza).
- **Prima di iniziare**: profilo **C2** (Solo cucina, **Stampante cucina** spenta, **Schermo cucina** acceso) oppure **C10** (tutte le stampanti di reparto spente, schermi accesi).
- **Passi**:
  1. Telefono B: **P8** → **Cucina**.
  2. Telefono A: procedura **P6** per aprire il **tavolo 35** con **2** adulti → con **P7** aggiungi **Carbonara** → **INVIA 1 PIATTO**.
- ✅ **Deve succedere**:
  - Telefono A: dopo **INVIA** **non** compare la scritta **🖨️ VERIFICA E STAMPA IN CORSO...**, nessuna finestra di errore di stampa e nessun banner "Stampante…"; il riquadro diventa **Ordine iniziale · inviato hh:mm**;
  - Telefono B: la Carbonara compare nel **T 35**;
  - nessuna stampante di reparto stampa.
- **Ripeti in: C10** (in più guarda anche gli schermi Griglia e Pizza: ognuno riceve i suoi piatti secondo lo smistamento di C9).
- ❌ **Se non succede**: screenshot del messaggio di errore o della scritta di stampa. Prosegui.
- **Alla fine**: chiudi il tavolo 35 con **P9**. Torna a C1 con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-26 — Chiama portata** *(ex 1.11, 5.6)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1** (**Chiamata sugli schermi** accesa, **Chiamata in stampa** spenta). Annota il nome che hai dato al Telefono A alla **Registrazione operatore** (es. "Telefono A").
- **Passi**:
  1. Telefono B: **P8** → **Cucina**.
  2. Telefono A: procedura **P6** per aprire il **tavolo 36** con **2** adulti → con **P7** aggiungi **Bruschetta** (P1), **Carbonara** (P2), **Tagliata** (P3) → **INVIA 3 PIATTI**.
  3. Aggiungi ancora **Amatriciana** (Primi, P2) → **INVIA 1 PIATTO** (è l'**Aggiornamento 1**).
  4. Tocca il pulsante arancione **📣 Chiama portata o piatti** (sopra i riquadri degli invii).
  5. Leggi la finestra **📣 Chiama · Tavolo 36** → tocca il pulsante che inizia con **P2 · Primi**.
  6. Telefono B: guarda la scheda **Per tavolo**, poi la scheda **Produzione** con il filtro **● Da fare ora**.
- ✅ **Deve succedere**:
  - passo 5: i pulsanti sono **P1 · Antipasti  (1 piatto)** con sotto **Bruschetta**, **P2 · Primi  (2 piatti)** con sotto **Carbonara, Amatriciana**, **P3 · Secondi  (1 piatto)** con sotto **Tagliata**, poi **☑️ Scegli i singoli piatti…** e **ANNULLA**. **Mai** "Altro" (nemmeno per l'Amatriciana aggiunta dopo);
  - Telefono A dopo la chiamata: banner **📣 Tavolo 36: 1° chiamata (portata P2)**;
  - Telefono B: suono e banner **📣 Tavolo 36: 1° chiamata (portata P2) (Telefono A)**;
  - **Per tavolo**: sotto l'intestazione dei blocchi che contengono Carbonara e Amatriciana c'è la striscia arancione **📣 1° CHIAMATA · hh:mm · Telefono A** (ora e nome compaiono sul blocco dell'ultima chiamata); **solo** Carbonara e Amatriciana hanno il bollino lampeggiante **📣 1° chiamata**;
  - **Produzione** (● Da fare ora): Carbonara e Amatriciana con **📣**; la **Bruschetta** (P1, non ancora fatta) resta in **Da fare ora** ma **senza** 📣; la Tagliata non è in "Da fare ora".
- ❌ **Se non succede**: screenshot della finestra di chiamata e dello schermo (Per tavolo e Produzione). Prosegui.
- **Alla fine**: Telefono A: **📣 Chiama portata o piatti** → **Togli le chiamate dagli schermi**. Chiudi il tavolo 36 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-32 — Chiamata dei singoli piatti e numero progressivo** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**; Telefono B come **Titolare** per chiudere il conto.
- **Prima di iniziare**: profilo **C1**. Telefono B: **P8** → **Cucina**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 52** con **2** adulti → con **P7** aggiungi **2 Carbonara** (tocca **+** due volte) e **1 Tagliata** → **INVIA 3 PIATTI**.
  2. Aggiungi **1 Amatriciana** → **INVIA 1 PIATTO** (Aggiornamento 1).
  3. Telefono B: scheda **Produzione** → filtro **Tutte** → sulla card **2 × CARBONARA** tocca **−** una volta (diventa **✔ FATTE 1**) → tocca **✔ FATTE 1** → nella finestra tocca **✔ FATTE 1**.
  4. Telefono A: **📣 Chiama portata o piatti** → **☑️ Scegli i singoli piatti…**.
  5. Senza spuntare nulla tocca **📣 CHIAMA I PIATTI SCELTI**.
  6. Spunta la **Carbonara** e l'**Amatriciana** → tocca **📣 CHIAMA I PIATTI SCELTI**.
  7. Telefono B: guarda **Per tavolo**.
  8. Telefono A: **📣 Chiama portata o piatti** → tocca **P3 · Secondi  (1 piatto)**.
  9. Telefono B: guarda **Per tavolo**.
  10. Telefono A: **📣 Chiama portata o piatti** → **Togli le chiamate dagli schermi**.
  11. Telefono B (come Titolare): chiudi il conto del tavolo 52 con **P9**. Telefono A: riapri il **tavolo 52** (**P6**), aggiungi **Carbonara** → **INVIA 1 PIATTO** → **📣 Chiama portata o piatti** → **P2 · Primi**.
- ✅ **Deve succedere**:
  - passo 4: finestra **☑️ Scegli i piatti · Tavolo 52** con **Nessun piatto scelto**; sotto **ORDINE INIZIALE**: **una sola** Carbonara (quella fatta non c'è) e la Tagliata; sotto **AGGIORNAMENTO 1**: l'Amatriciana. Ogni riga ha la portata e i reparti, es. **Carbonara  ·  P2 · CUC+GRI**;
  - passo 5: messaggio **Spunta almeno un piatto da chiamare.** e la finestra resta aperta;
  - passo 6: la scritta diventa **Scelti: 2 piatti**; dopo il tocco, Telefono A: banner **📣 Tavolo 52: 1° chiamata (2 piatti)**;
  - passo 7: 📣 **solo** su Carbonara e Amatriciana (**📣 1° chiamata**), striscia **📣 1° CHIAMATA**; banner sul B **📣 Tavolo 52: 1° chiamata (piatti scelti) (Telefono A)**;
  - passo 8: in cima alla finestra c'è **Ultima: 1° chiamata alle hh:mm da Telefono A.**; dopo il tocco banner **📣 Tavolo 52: 2° chiamata (portata P3)**;
  - passo 9: la Tagliata ha **📣 2° chiamata**; Carbonara e Amatriciana restano **📣 1° chiamata**; il blocco dell'ordine iniziale mostra **📣 2° CHIAMATA · hh:mm · Telefono A**;
  - passo 10: sullo schermo spariscono **tutti** i 📣 del tavolo 52;
  - passo 11: la chiamata del tavolo riaperto è di nuovo **1° chiamata**.
- ❌ **Se non succede**: screenshot della finestra di scelta e dello schermo dopo ogni chiamata. Prosegui.
- **Alla fine**: chiudi il tavolo 52 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-33 — Chiamata in stampa** *(Fase 10)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda** (e Titolare per la pausa); Telefono B sullo schermo **Cucina**; stampanti **Cucina**, **Griglia** e (parte 3) **Pizza**.
- **Prima di iniziare**: profilo **C1** con stampanti Cucina e Griglia **vere** e attive (se ne hai una sola, assegnala al reparto che stai controllando). Procedura **P5** → **Reparti e smistamento** → sotto **📣 Chiamata piatti dalla sala** accendi **Chiamata in stampa** (sotto deve esserci "Ogni reparto stampa i suoi piatti chiamati."; se c'è "⚠️ Nessuna stampante di reparto attiva." prima accendi una stampante) → **SALVA MODULI** → **SÌ, SALVA ORA**.
- **Passi**:
  1. **Parte 1 – Tutto a entrambi i reparti** (C1). Telefono A: procedura **P6** per aprire il **tavolo 53** con **2** adulti → **P7**: **Carbonara**, **Tagliata**, **Acqua naturale** → **INVIA 3 PIATTI** → **Aggiornamento**: aggiungi **Amatriciana** → **INVIA 1 PIATTO**.
  2. **📣 Chiama portata o piatti**: leggi il testo della finestra → **P2 · Primi** (Carbonara e Amatriciana). Raccogli i fogli usciti.
  3. **📣 Chiama portata o piatti** → **P3 · Secondi**. Raccogli i fogli.
  4. **Parte 2 – Solo al reparto di competenza**: **P5** → **Smistamento ordini** → **Solo al reparto di competenza** → **SALVA MODULI** → **SÌ, SALVA ORA**. Chiudi il tavolo 53 (**P9**), riaprilo e ripeti i passi 1–3.
  5. **Parte 3 – Pizza**: **P5** → accendi **+ Reparto Pizza** e **Stampante pizza** → in **Smistamento con la Pizza** tocca **La pizzeria vede tutto** → **SALVA MODULI** → **SÌ, SALVA ORA**. Margherita su **Va al reparto pizza** (come in COM-23). Chiudi e riapri il tavolo 53 → **P7**: **Margherita**, **Carbonara**, **Tagliata** → **INVIA 3 PIATTI** → chiama **P2** e poi **P3**.
  6. **Pausa**: Telefono A come **Titolare**: metti in pausa la stampante **Cucina** come in STA-18 (pallino della stampante → chip **Pausa** → **METTI IN PAUSA**) → come **Comanda** fai una nuova chiamata (es. **☑️ Scegli i singoli piatti…** → spunta un piatto di cucina → **📣 CHIAMA I PIATTI SCELTI**). Poi rimetti **Attiva**.
  7. **Stampante spenta**: spegni la stampante Cucina (interruttore o cavo) → fai una nuova chiamata con un piatto di cucina → nella finestra prova **🔄 RIPROVA** (sempre spenta), poi **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**. Riaccendi la stampante.
  8. **Schermi spenti**: **P5** → spegni **Chiamata sugli schermi** → **SALVA MODULI** → **SÌ, SALVA ORA** → fai una nuova chiamata. Guarda il Telefono B e le stampe.
- ✅ **Deve succedere**:
  - passo 2: la finestra dice "… La chiamata compare sugli schermi dei reparti ed esce sulle loro stampanti.";
  - ogni foglio: **REPARTO: CUCINA** (o GRIGLIA / PIZZA), poi in caratteri grandi **1° CHIAMATA** e **TAVOLO 53**, poi **Ora: gg/mm/aaaa hh:mm** e **Chiamata da: Telefono A**; poi i piatti divisi in **>>>> ORDINE INIZIALE <<<<** e **>>>> AGGIORNAMENTO 1 <<<<**, scritti come sulla comanda (es. **[Prio 2] Carbonara (CUCINA)**, aggiunte con "+ agg. …", stesso stile e raggruppamento);
  - **Parte 1** (Tutto a entrambi): P2 esce **sia in Cucina sia in Griglia** con Carbonara e Amatriciana; P3 esce in entrambe con la Tagliata (**2° CHIAMATA**);
  - **Parte 2** (competenza): P2 esce **solo in Cucina**; P3 **solo in Griglia**;
  - **Parte 3** (La pizzeria vede tutto, competenza): P2 → Cucina (Carbonara) **e** Pizza (Margherita e Carbonara); P3 → Griglia (Tagliata) **e** Pizza (Tagliata);
  - le bevande (**Acqua naturale**) non compaiono mai nella finestra di chiamata né sui fogli;
  - passo 6 (pausa): niente foglio in Cucina, nessuna finestra di errore, banner giallo **⏸️ Stampante CUCINA in pausa: la chiamata è nella coda di ristampa.**;
  - passo 7 (spenta): finestra **🖨️ N° chiamata NON stampata** ("La chiamata è già registrata ed è visibile sugli schermi. …") con **🔄 RIPROVA**, **🖨️ STAMPA SU ALTRA STAMPANTE** (se c'è un'altra stampante) e **✍️ PROSEGUI SENZA STAMPARE**;
  - passo 8: la finestra dice "… La chiamata esce sulle stampanti dei reparti."; sul Telefono B **nessun** 📣 e nessun banner; il foglio esce lo stesso.
- ❌ **Se non succede**: foto di ogni foglio (annota parte e reparto), screenshot delle finestre. Prosegui.
- **Alla fine**: rimetti la stampante Cucina **Attiva** e accesa; chiudi il tavolo 53 con **P9**; Margherita di nuovo su **Va in cucina** (vedi COM-23 Alla fine); torna a C1 con **P12** (Chiamata in stampa **spenta**, Chiamata sugli schermi **accesa**, Pizza spenta, Tutto a entrambi).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-27 — Due telefoni sullo stesso tavolo** *(ex 1.2, 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; **emulatore** come **Comanda** (secondo cameriere); Telefono B sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**. Emulatore acceso (**P1**) con l'app installata (**P2**).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 10** con **2** adulti.
  2. Emulatore: **P3** come **Comanda** → **Comanda** → in alto tocca il chip **10**. Deve comparire **Tavolo 10 selezionato · 0 piatti**.
  3. Telefono A: aggiungi **Carbonara** (**Primi** → **+** → **CONFERMA 1 PIATTO**).
  4. Emulatore: aggiungi **Tagliata** (**Secondi** → **+** → **CONFERMA 1 PIATTO**).
  5. Telefono A: **INVIA**. Emulatore: **INVIA**.
  6. Telefono A: aggiungi **Patate al forno** → **INVIA**. Emulatore, subito dopo: aggiungi **Amatriciana** → **INVIA**.
  7. Guarda il tavolo su entrambi i telefoni e lo schermo Cucina.
- ✅ **Deve succedere**:
  - alla fine, su Telefono A **e** emulatore, il tavolo 10 contiene **tutti e 4** i piatti (Carbonara, Tagliata, Patate al forno, Amatriciana), **una volta sola** ciascuno;
  - sullo schermo Cucina compaiono tutti e 4, senza doppioni;
  - nessun piatto sparisce mentre l'altro telefono invia.
- ❌ **Se non succede**: screenshot dei due telefoni e dello schermo, annota l'ora. Prosegui.
- **Alla fine**: chiudi il tavolo 10 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-28 — Peso cambiato in Cassa con il tavolo aperto in Comanda** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 38** con **2** adulti → **Carni a peso** → scrivi `300` nei grammi → **+** su **Costata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Resta su questa schermata.
  2. Telefono B: **Gestione** → **Cassa** → scheda **Conto** → **Seleziona un tavolo** → **Tavolo 38** → **Ordine dettagliato**.
  3. Sulla riga della Costata, nel campo dei grammi, scrivi `500` → tocca **AGGIORNA**.
  4. Guarda subito il Telefono A (senza toccarlo).
- ✅ **Deve succedere**:
  - Telefono B: banner **Peso salvato: 500 g (€ 30,00)**;
  - Telefono A, entro pochi secondi e senza ricaricare: la riga diventa **1 × Costata (500 g)** con **€ 30,00**; il pulsante resta **PESI (1 ✔)**.
- ❌ **Se non succede**: screenshot dei due telefoni, annota l'ora e quanti secondi hai aspettato. Prosegui.
- **Alla fine**: chiudi il tavolo 38 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-29 — Prezzo cambiato con il tavolo aperto** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1**; Carbonara a **11,00**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 39** con **2** adulti → **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  2. Aggiungi un'altra **Carbonara** → **CONFERMA 1 PIATTO**, ma **non** inviarla (resta in **Da inviare · aggiornamento 1**).
  3. Telefono B: **Configurazione** → **Menu e prezzi** → **Primi** → **Carbonara** → **Prezzo (€)**: scrivi `12` → **SALVA PIATTO**.
  4. Telefono A: tocca **INVIA 1 PIATTO**.
  5. Telefono A: guarda i prezzi nei riquadri **Ordine iniziale** e **Aggiornamento 1**.
- ✅ **Deve succedere**:
  - **Ordine iniziale**: **1 × Carbonara € 11,00** (già inviata: **non** cambia);
  - **Aggiornamento 1**: **1 × Carbonara € 12,00** (non era ancora inviata: prende il prezzo nuovo).
- ❌ **Se non succede**: screenshot dei due riquadri. Prosegui.
- **Alla fine**: Telefono B: rimetti il prezzo della Carbonara a **11,00** → **SALVA PIATTO**. Chiudi il tavolo 39 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-30 — Piatto non disponibile**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1**. Tiramisù "Non disponibile oggi" (come in MEN-06): Telefono B → **Configurazione** → **Menu e prezzi** → **Dolci** → **Tiramisù** → spegni **Disponibile oggi** → **SALVA PIATTO**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 40** con **2** adulti.
  2. Tocca **Dolci**. Guarda la card del Tiramisù.
  3. Tocca il nome del Tiramisù e leggi la finestra → **CHIUDI**.
- ✅ **Deve succedere**:
  - il nome **60. Tiramisù** è **barrato**, in grigio, con il bordo tratteggiato e sotto **Finito per oggi**;
  - sulla card **non** c'è il pulsante **+** (non si può ordinare);
  - la finestra di dettaglio finisce con **❌ VOCE NON DISPONIBILE OGGI**.
- ❌ **Se non succede**: screenshot della pagina Dolci. Prosegui.
- **Alla fine**: Telefono B: Tiramisù → riaccendi **Disponibile oggi** → **SALVA PIATTO**. Telefono A: **INDIETRO** → **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-31 — Smistamento con la Pizza** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda** (e Titolare per il menu); Telefono B sullo schermo **Pizza**; Telefono C (o B dopo **INDIETRO**) su **Cucina** e **Griglia**.
- **Prima di iniziare**:
  1. Profilo **C9**: procedura **P5** → **Reparti e smistamento** → **Cucina + griglia** → accendi **+ Reparto Pizza** → accendi **Schermo pizza** (e, se hai le stampanti, **Stampante pizza**) → controlla che **Schermo cucina** e **Schermo griglia** siano accesi → **Smistamento ordini**: **Solo al reparto di competenza** → **SALVA MODULI** → **SÌ, SALVA ORA**.
  2. Margherita: **Va al reparto pizza** acceso, **Va in cucina** e **Va alla griglia** spenti (come in COM-23).
- **Passi**:
  1. Procedura **P5** → **Smistamento con la Pizza (una sola scelta)** → tocca **Pizza da sola** → **SALVA MODULI** → **SÌ, SALVA ORA** → **P11** sui telefoni.
  2. Telefono A: procedura **P6** per aprire il **tavolo 51** con **2** adulti → **P7**: **Margherita** con **+ Ingrediente** → **+ Rucola**, **Carbonara**, **Tagliata**, **Acqua naturale** → **INVIA 4 PIATTI**. Guarda i tre schermi (e le stampe).
  3. Chiudi il tavolo 51 (**P9**). Ripeti i passi 1–2 scegliendo **La pizzeria vede tutto**.
  4. Sullo schermo **Pizza** spunta la **Carbonara** → **SEGNA FATTI (1)** → **CONFERMA FATTO**. Guarda lo schermo **Cucina**.
  5. Chiudi il tavolo 51 (**P9**). Ripeti i passi 1–2 scegliendo **Tutti vedono tutto**.
  6. (Solo guardare la Root) **P5** → **Reparti e smistamento**: scegli **Solo griglia** con **+ Reparto Pizza** acceso e guarda se c'è il riquadro **Smistamento con la Pizza (una sola scelta)**; poi **Solo cucina** con **+ Reparto Pizza**; poi **Solo pizza**. **Non** toccare **SALVA MODULI**: vai subito ad **Alla fine**.
- ✅ **Deve succedere**:
  - **Pizza da sola**: Pizza: solo **Margherita** con **+ Rucola**; Cucina: solo **Carbonara**; Griglia: solo **Tagliata** (come da "Smistamento ordini"); niente pizze in Cucina e Griglia;
  - **La pizzeria vede tutto**: Pizza: **Margherita**, **Carbonara** e **Tagliata** (sulla stampa della pizzeria: **Carbonara (CUCINA)**, **Tagliata (GRIGLIA)**, **Margherita (PIZZA)**); Cucina: solo Carbonara; Griglia: solo Tagliata; niente pizze in Cucina e Griglia;
  - passo 4: la Carbonara sparisce **solo** dallo schermo Pizza; in **Cucina** resta da fare;
  - **Tutti vedono tutto**: come "La pizzeria vede tutto" e in più **Cucina** e **Griglia** ricevono la **Margherita** (stampa: **Margherita (PIZZA)**), con sotto la sua aggiunta **+ Rucola**;
  - **sempre**: l'**Acqua naturale** non arriva a nessun reparto;
  - passo 6: il riquadro **Smistamento con la Pizza** compare con **Solo griglia + Pizza** e con **Solo cucina + Pizza**; con **Solo pizza** **non** compare.
- ❌ **Se non succede**: screenshot dei tre schermi per ogni scelta, foto delle stampe, screenshot della Root. Prosegui.
- **Alla fine**: chiudi il tavolo 51 con **P9**; Margherita di nuovo su **Va in cucina** (COM-23 Alla fine); torna a C1 con **P12** (cambiando modalità nella Root gli schermi si spengono: P12 li rimette accesi).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-34 — Bevande senza ingredienti** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1**.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 54** con **2** adulti.
  2. **Bibite** → **+** su **Coca Cola**; **Birre** → **+** su **Birra media**; **Vini** → **+** su **Calice rosso**; **Liquori** → **+** su **Amaro**; **Dolci** → **+** su **Tiramisù**; **Primi** → **+** su **Carbonara**. In ogni pagina, prima di **CONFERMA**, guarda i pulsanti sotto la riga nel riquadro **DA AGGIUNGERE ALLA COMANDA**.
  3. Tocca **INVIA 6 PIATTI**.
  4. Nel riquadro **Ordine iniziale** tocca **Rettifica** → sulla riga **Coca Cola** tocca **✏️** → **CUCINA AVVISATA: MODIFICA** → nella pagina che si apre guarda i pulsanti sotto la riga.
  5. Tocca **INDIETRO** → **SÌ, ESCI** → tocca **Chiudi rettifica**.
- ✅ **Deve succedere**:
  - **Coca Cola, Birra media, Calice rosso, Amaro e Tiramisù**: sotto la riga c'è **solo** **Nota** (niente **+ Ingrediente** e **− Ingrediente**);
  - **Carbonara**: ci sono tutti e tre: **+ Ingrediente**, **− Ingrediente**, **Nota**;
  - passo 4 (rettifica della Coca Cola): anche qui c'è **solo** **Nota**.
- ❌ **Se non succede**: screenshot della riga con i pulsanti sbagliati. Prosegui.
- **Alla fine**: chiudi il tavolo 54 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-35 — La chiamata non elenca i piatti fatti** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B sullo schermo **Cucina**; Telefono C (o B dopo **INDIETRO**) sullo schermo **Griglia**.
- **Prima di iniziare**: profilo **C1** (schermi Cucina e Griglia accesi). Si fa due volte: **Parte 1** con **Solo al reparto di competenza** (**P5** → **Smistamento ordini** → **Solo al reparto di competenza** → **SALVA MODULI** → **SÌ, SALVA ORA**), **Parte 2** con **Tutto a entrambi i reparti** (C1).
- **Passi** (Parte 1, competenza):
  1. Telefono A: procedura **P6** per aprire il **tavolo 45** con **2** adulti → **P7**: **Carbonara**, **Amatriciana**, **Tagliata** → **INVIA 3 PIATTI**.
  2. Telefono B (Cucina, **Per tavolo**): spunta **Carbonara** e **Amatriciana** → **SEGNA FATTI (2)** → **CONFERMA FATTO**.
  3. Telefono A: **📣 Chiama portata o piatti**: guarda i pulsanti → **☑️ Scegli i singoli piatti…**: guarda l'elenco → **ANNULLA**.
  4. Telefono C (Griglia): spunta **Tagliata** → **SEGNA FATTI (1)** → **CONFERMA FATTO**. Telefono A: **📣 Chiama portata o piatti**.
- **Passi** (Parte 2, Tutto a entrambi): chiudi il tavolo 45 (**P9**), torna a C1 (**P5** → **Tutto a entrambi i reparti** → **SALVA MODULI** → **SÌ, SALVA ORA**), riapri il tavolo 45 e invia gli stessi 3 piatti. Poi segna fatta la **Carbonara** **solo sullo schermo Griglia** (Telefono C). Telefono A: **📣 Chiama portata o piatti** → guarda pulsanti ed elenco di **☑️ Scegli i singoli piatti…**. Guarda lo schermo **Cucina**.
- ✅ **Deve succedere**:
  - Parte 1, passo 3: **non** c'è il pulsante **P2 · Primi** (tutti i primi sono fatti); c'è **P3 · Secondi  (1 piatto)** con **Tagliata**; nell'elenco dei singoli piatti c'è solo **Tagliata**;
  - Parte 1, passo 4: finestra **📣 Chiama** con "Tutti i piatti inviati del Tavolo 45 risultano già preparati." e **HO CAPITO**;
  - Parte 2: la **Carbonara** (fatta in Griglia) **non** compare né nel pulsante **P2 · Primi** (che ora dice **(1 piatto)**, **Amatriciana**) né nell'elenco dei singoli piatti;
  - Parte 2: sullo schermo **Cucina** la Carbonara è **ancora da fare** (ogni schermo toglie il piatto solo se l'ha segnato lui).
- ❌ **Se non succede**: screenshot della finestra di chiamata e dei due schermi. Prosegui.
- **Alla fine**: chiudi il tavolo 45 con **P9**; controlla di essere in C1 (**Tutto a entrambi i reparti**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______


**COM-36 — Linguetta "Non in cucina"** *(operazioni 1.60)*
- **Dove**: 🖥️ emulatore e tablet.
- **Passi**: come la prova **1.60**. In più: con **Solo Cucina** (Root) e un piatto con tutti i reparti spenti; un ingrediente extra con reparto acceso aggiunto a una bevanda (es. bibita con aggiunta di cucina); tavolo cambiato dal menu dei tavoli aperti con il pannello aperto.
- ✅ **Deve succedere**: compaiono solo le voci che non vanno a **nessun** reparto, seguendo la configurazione (una bevanda con un'aggiunta per la cucina va in cucina e **non** compare); cambiando tavolo il pannello mostra i dati del tavolo nuovo; il pannello non modifica nulla.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-37 — Rettifica: finestra del cameriere e avviso all'uscita** *(operazioni 1.67)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.67**. In più: due rettifiche e un piatto nuovo non inviati, poi Indietro con il gesto di sistema; rettifica con la stampante del reparto spenta dalla Root (solo schermi).
- ✅ **Deve succedere**: la finestra è generica ("al reparto"); l'avviso compare a ogni uscita dal tavolo con rettifiche non inviate (pulsante Indietro, gesto, chip di un altro tavolo, tavolo nuovo); INVIA ORA invia; con "nessuna stampa (a voce)" niente avviso.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-38 — Schermi: Produzione con piatti eliminati e modificati** *(operazioni 1.68)*
- **Dove**: 🖥️ emulatore (schermi Cucina e Griglia); ripeti con ModificaRettificaNuovoPiatto.
- **Passi**: come la prova **1.68**. In più: filtro "Da fare ora"; due tavoli con lo stesso piatto, uno eliminato; Ripristina dallo Storico la riga "eliminato, visto".
- ✅ **Deve succedere**: le righe rosse compaiono anche con "Da fare ora"; VISTO in una scheda vale anche per l'altra; Ripristina dallo Storico fa ricomparire la riga in entrambe; FATTE non conta mai le porzioni eliminate.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**COM-39 — Gruppo 🛡️ Intolleranze in Comanda** *(operazioni 1.75, passi 3–4)*
- **Dove**: 🖥️ emulatore; 📱 telefono vero.
- **Passi**: come la prova **1.75**. In più: rettifica (modifica) di un piatto senza glutine; chiamata della portata P2; gruppo acceso con una sola delle 3 sezioni attiva; Cassa "Aggiungi dal listino".
- ✅ **Deve succedere**: una sola pillola con 3 sotto-schede; con una sola sezione attiva compare quella da sola; priorità P2; sigle SGL/SLT/INT in stampa; in Cassa le 3 sezioni vicine.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______
**COM-40 — Stuzzichini nel gruppo Antipasti, Digestivi nelle Bevande** *(operazioni 1.77, passi 4–5)*
- **Dove**: 🖥️ emulatore; 📱 telefono vero con stampante comande.
- **Passi**: come la prova **1.77**. In più: rettifica (modifica) di uno stuzzichino già inviato; chiamata della portata P1 con stuzzichini e antipasti insieme; gruppo Antipasti acceso con solo Stuzzichini attiva; Cassa "Aggiungi dal listino" con uno stuzzichino e un caffè; tavolo aperto **prima** dell'aggiornamento con un liquore già inviato.
- ✅ **Deve succedere**: Stuzzichini P1, sigla STZ, va in Cucina; Digestivi P6, sigla DIG, nessun reparto; con il gruppo spento le pillole sono separate; il vecchio liquore del tavolo aperto compare come Digestivi con il suo prezzo e si paga normalmente.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.4 Schermi di reparto (REP)

> **Valido per tutti i casi di C.4**
> - **Telefoni**: Telefono A come **Titolare** (con lo stesso telefono apri i tavoli dalla Comanda e li chiudi in Cassa: **Gestione** → **Comanda** oppure **Gestione** → **Cassa**). Telefono B come **Preparazione** sullo schermo del reparto indicato. Se hai un solo telefono più l'emulatore: emulatore = Telefono A, telefono vero = Telefono B.
> - **Gli schermi** (Cucina, Griglia, Pizza) sono la stessa pagina: in alto il titolo (**Cucina**, **Griglia** oppure **Schermo Pizza**) e sotto la scritta **N piatti · M tavoli**; poi le schede **Per tavolo**, **Produzione**, **Storico**; in basso la legenda dei colori **meno di 10 min** · **10–20** · **oltre 20** e i pulsanti **INDIETRO** e **SEGNA FATTI (N)** (quest'ultimo solo nella scheda **Per tavolo**).
> - **Nel profilo C1** lo smistamento è **Tutto a entrambi i reparti**: ogni piatto da preparare compare sia su **Cucina** sia su **Griglia**, con accanto il reparto di competenza (es. "(GRIGLIA)").
> - **Nomi dei piatti sugli schermi**: lo schermo usa il **Nome breve per stampa e cucina** della voce del menu, se l'hai scritto (es. "carb" invece di "Carbonara"); altrimenti il nome normale, a volte in minuscolo. Nei testi attesi qui sotto è scritto il nome normale.
> - **Se all'invio compare la finestra "🖨️ Comanda NON stampata"** e la prova non riguarda la stampa: tocca **✍️ PROSEGUI SENZA STAMPARE** → nella finestra **Proseguire senza stampare?** tocca **SÌ, PROSEGUO**. I piatti arrivano lo stesso sugli schermi.
> - **I minuti** sulle card si aggiornano da soli ogni 30 secondi circa.

**REP-01 — Schermo Cucina**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1** (Sezione 0.3). Menu di prova della Sezione 0.4 (servono **Carbonara**, **Patate al forno**, **Tiramisù**). Nessun tavolo aperto con i numeri 10 e 11.
- **Passi**:
  1. Telefono B: procedura **P8** come **Preparazione** → tocca la card **Cucina** (sotto c'è scritto **Monitor comande**).
  2. Telefono B: controlla la parte alta: titolo **Cucina**, sotto **0 piatti · 0 tavoli** (se ci sono altri tavoli aperti i numeri sono diversi: annotali), e le tre schede **Per tavolo**, **Produzione**, **Storico**. Resta sulla scheda **Per tavolo**.
  3. Telefono A: procedura **P6** per aprire il **tavolo 11** con **2** adulti.
  4. Telefono A: procedura **P7**: sezione **Primi** → **+** accanto a **Carbonara** una volta → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  5. Aspetta **almeno 2 minuti** (guarda l'orologio: serve perché i due invii abbiano minuti diversi).
  6. Telefono A: tocca **‹** in alto a sinistra per tornare all'elenco tavoli → procedura **P6** per aprire il **tavolo 10** con **2** adulti → procedura **P7**: sezione **Contorni** → **+** accanto a **Patate al forno** una volta → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  7. Aspetta **almeno 2 minuti**.
  8. Telefono A: in alto tocca il chip del **tavolo 11** → procedura **P7**: sezione **Dolci** → **+** accanto a **Tiramisù** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO** (è il primo aggiornamento del tavolo 11).
  9. Telefono B: guarda la scheda **Per tavolo**.
  10. Telefono B: lascia lo schermo acceso e aspetta finché la card più vecchia (tavolo 11, Ordine iniziale) arriva a **10 min**, poi a **21 min**. Guarda il colore del bordo delle card.
  11. Telefono B: nella card **T 10** tocca la casella (quadratino) a sinistra di **1 × Patate al forno**.
  12. Telefono B: tocca **SEGNA FATTI (1)** in basso → nella finestra **Conferma Preparazione 👨‍🍳 CUCINA** tocca **CONFERMA FATTO**.
  13. Telefono B: nella card **T 11 · Aggiornamento 1** tocca la casella in alto a sinistra, accanto a **T 11** (seleziona tutti i piatti della card) → controlla il pulsante in basso → tocca **SEGNA FATTI (1)** → **CONFERMA FATTO**.
- ✅ **Deve succedere**:
  - dopo il passo 8, in alto la scritta è **3 piatti · 2 tavoli** (più gli eventuali piatti di altri tavoli);
  - nella scheda **Per tavolo** ogni invio è una card separata. L'ordine, dall'alto, è quello di arrivo: prima **T 11 · Ordine iniziale · 🕒 hh:mm**, poi **T 10 · Ordine iniziale · 🕒 hh:mm**, in fondo **T 11 · Aggiornamento 1 · 🕒 hh:mm**. L'aggiornamento del tavolo 11 sta **sotto** il tavolo 10, perché è arrivato dopo;
  - a destra di ogni card c'è **N min** (minuti passati dall'invio);
  - colore del bordo e dei minuti: **verde** sotto i 10 minuti, **giallo/arancio** da 10 a 20 minuti, **rosso** da 21 minuti in su (come la legenda **meno di 10 min** · **10–20** · **oltre 20**);
  - toccando la casella di un piatto, il pulsante diventa **SEGNA FATTI (1)**; senza nessuna casella spuntata il pulsante è sbiadito, e se lo tocchi compare **⚠️ Spunta almeno un piatto prima di premere SEGNA FATTI!**;
  - dopo **CONFERMA FATTO** compare **Piatti spostati nello Storico!**, la riga sparisce dalla card (la card sparisce se era l'ultimo piatto) e il contatore in alto scende di 1;
  - la casella accanto a **T 11** spunta tutti i piatti della sua card.
- ❌ **Se non succede**: fai lo screenshot (**P10**) della scheda **Per tavolo** con le card in ordine sbagliato o con il colore sbagliato, e annota l'ora degli invii. Puoi proseguire con il caso successivo.
- **Alla fine**: Telefono A: chiudi il **tavolo 10** e il **tavolo 11** con la procedura **P9**.
- **Ripeti in**: C2, C4, C5a, C7, C9, C10 (imposta il profilo come scritto nella Sezione B, rifai tutti i passi; alla fine torna a C1 con **P12**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-02 — Schermo Griglia**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Griglia**.
- **Prima di iniziare**: profilo **C1**. Servono **Tagliata** e **Hamburger** (voci con **Va alla griglia** acceso). Nessun tavolo aperto con i numeri 12 e 13.
- **Passi**:
  1. Telefono B: procedura **P8** come **Preparazione** → tocca la card **Griglia** (sotto c'è scritto **Monitor cotture**).
  2. Ripeti i passi 2–13 di **REP-01** con queste differenze: usa il **tavolo 13** al posto dell'11 e il **tavolo 12** al posto del 10; al passo 4 ordina **Tagliata** (sezione **Secondi**), al passo 6 **Hamburger** (sezione **Panini**), al passo 8 un secondo **Hamburger**.
- ✅ **Deve succedere**: tutto come in **REP-01**, ma sullo schermo con il titolo **Griglia**; la finestra di conferma si chiama **Conferma Preparazione 🔥 GRIGLIA**.
- ❌ **Se non succede**: screenshot (**P10**) dello schermo Griglia; annota il profilo e gli orari degli invii.
- **Alla fine**: chiudi il **tavolo 12** e il **tavolo 13** con **P9**.
- **Ripeti in**: C3, C4, C5a, C8, C9, C10.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-03 — Produzione e Da fare ora** *(ex 1.10, 5.6)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1** (Ingredienti del piatto e Rimozione ingredienti accesi). La **Carbonara** ha tra gli ingredienti la **Pancetta** (Sezione 0.4). Nessun tavolo aperto con i numeri 21, 22, 23.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 21** con **2** adulti → procedura **P7**: sezione **Primi** → **+** accanto a **Carbonara** una volta → **CONFERMA 1 PIATTO** → sezione **Contorni** → **+** accanto a **Patate al forno** → **CONFERMA 1 PIATTO** → **INVIA 2 PIATTI**.
  2. Aspetta 1 minuto. Telefono A: **P6** per il **tavolo 22** con **2** adulti → **P7**: **Primi** → **+** accanto a **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  3. Aspetta 1 minuto. Telefono A: **P6** per il **tavolo 23** con **2** adulti → **P7**: **Primi** → **+** accanto a **Carbonara** → nella parte bassa (**DA AGGIUNGERE ALLA COMANDA**), sulla riga della Carbonara, tocca **− Ingrediente** → tocca **Pancetta** → chiudi la finestra con il suo pulsante di conferma → controlla che sotto la riga ci sia "senza Pancetta" → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  4. Telefono B: procedura **P8** → card **Cucina** → tocca la scheda **Produzione**.
  5. Telefono B: sotto le schede controlla i due pulsanti **● Da fare ora** e **Tutte**: deve essere evidenziato (bianco) **● Da fare ora**.
  6. Telefono B: guarda la card della Carbonara.
  7. Telefono B: tocca **Tutte** e guarda di nuovo l'elenco; poi tocca **● Da fare ora**.
  8. Telefono B: nella card della Carbonara usa **−** e **+** per portare il numero a **2** → tocca **✔ FATTE 2**.
  9. Telefono B: nella finestra **✔ Carbonara: fatte 2?** leggi il testo → tocca **✔ FATTE 2**.
  10. Telefono B: tocca la scheda **Storico**, poi torna su **Produzione**.
  11. Telefono B: nella card della Carbonara tocca il chip del tavolo (es. **T23 · 2′ · ×1**).
- ✅ **Deve succedere**:
  - al passo 6 c'è **una sola card** per la Carbonara, con il titolo **3 × CARBONARA**, il riquadro **P2**, i minuti (es. **3′**) e la barra **0/3 fatte**;
  - sotto il titolo il totale è diviso per variazione: **2** **normali** e **1** **senza Pancetta**;
  - sotto ci sono i chip dei tavoli, uno per tavolo: **T21 · N′ · ×1**, **T22 · N′ · ×1**, **T23 · N′ · ×1**, con il bordo del colore dell'attesa;
  - con **● Da fare ora** le **Patate al forno** del tavolo 21 **non** compaiono (al tavolo 21 prima va fatta la Carbonara, priorità P2; le patate sono P4);
  - con **Tutte** compare anche la card **1 × PATATE AL FORNO**, in grigio, con il chip **T21 · dopo P2 · ×1**;
  - la finestra del passo 9 dice **Segno come fatte 2 porzioni, partendo dai tavoli che aspettano da più tempo:** e sotto **T21 ×1, T22 ×1** (i due tavoli più vecchi), poi **Le trovi nello Storico (con Ripristina).**;
  - dopo la conferma compare **✔ 2 × Carbonara spostati nello Storico!**; la card diventa **1 × CARBONARA** con **2/3 fatte**, e resta solo il chip del tavolo 23;
  - con **● Da fare ora** ora compare anche **1 × PATATE AL FORNO** (al tavolo 21 la Carbonara è fatta, quindi le patate diventano "da fare ora");
  - nello **Storico** ci sono le due Carbonare fatte (tavolo 21 e tavolo 22), ognuna con **↩️ Ripristina**;
  - toccando il chip di un tavolo (passo 11) lo schermo passa alla scheda **Per tavolo** e scorre fino a quel tavolo.
- ❌ **Se non succede**: screenshot (**P10**) della scheda **Produzione** con **● Da fare ora** e con **Tutte**, e della finestra **✔ … fatte N?**. Puoi proseguire.
- **Alla fine**: chiudi i tavoli **21**, **22** e **23** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-04 — Schermo Pizza** *(ex 5.4)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Pizza**.
- **Prima di iniziare**: un profilo con la Pizza: **C6, C7, C8, C9 o C10** (nel profilo C1 la Pizza è spenta: in C1 segna **N/A**). La **Margherita** e la **Diavola** devono avere **Va al reparto pizza** acceso (Titolare → **Configurazione** → **Menu e prezzi** → **Pizze** → tocca la voce → controlla l'interruttore **Va al reparto pizza** → **SALVA PIATTO**). Nessun tavolo aperto con i numeri 24 e 25.
- **Passi**:
  1. Telefono B: procedura **P8** come **Preparazione** → tocca la card **Pizza** (sotto c'è scritto **Monitor pizzeria**).
  2. Ripeti i passi 2–13 di **REP-01** con queste differenze: **tavolo 25** al posto dell'11, **tavolo 24** al posto del 10; al passo 4 ordina **Margherita** (sezione **Pizze**), al passo 6 **Diavola**, al passo 8 una seconda **Margherita**.
  3. Poi ripeti i passi 4–9 di **REP-03** sulla scheda **Produzione** dello schermo Pizza, usando le Margherite dei tavoli 24 e 25 (ordina una Margherita in più sul tavolo 24 se ti serve una card con più porzioni).
- ✅ **Deve succedere**:
  - il titolo in alto è **Schermo Pizza** (in colore);
  - le card, i colori, **SEGNA FATTI (N)** e lo **Storico** funzionano come in **REP-01**; la finestra di conferma si chiama **Conferma Preparazione 🍕 PIZZA**;
  - la scheda **Produzione** mostra una card per pizza con **✔ FATTE N**, come in **REP-03**.
- ❌ **Se non succede**: screenshot (**P10**) e annota il profilo.
- **Alla fine**: chiudi i tavoli **24** e **25** con **P9**. Torna a C1 con **P12** quando hai finito il profilo.
- **Ripeti in**: C6, C7, C8, C9, C10.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-05 — Schermi spenti**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione**.
- **Prima di iniziare**: profilo **C11** (i 3 schermi **spenti**, stampanti di reparto **accese**). Imposta il profilo come scritto nella Sezione B (procedura **P5** sulla sezione **Reparti e smistamento**) → **SALVA MODULI** → su entrambi i telefoni procedura **P11** (chiudi e riapri l'app). Nessun tavolo aperto con il numero 26.
- **Passi**:
  1. Telefono B: procedura **P3** come **Preparazione**. Guarda la pagina che si apre.
  2. Telefono A: procedura **P3** come **Titolare** → **Gestione**. Guarda le card.
  3. Telefono A: procedura **P6** per aprire il **tavolo 26** con **2** adulti → procedura **P7**: **Primi** → **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  4. Controlla la stampante della cucina.
- ✅ **Deve succedere**:
  - Telefono B (Preparazione) **non** vede le card **Cucina**, **Griglia** e **Pizza**: in C11 non vede nessuna card di reparto. L'app non si chiude e non si blocca;
  - Telefono A (Titolare) in **Gestione** non vede le card dei reparti, ma vede **Comanda** e **Cassa**;
  - l'invio va a buon fine e la comanda esce **solo** sulla stampante della cucina (non c'è nessuno schermo dove vederla);
  - negli altri profili: **C2** (Solo cucina) → Preparazione vede solo **Cucina**; **C3** (Solo griglia) → solo **Griglia**; **C6** (Solo pizza) → solo **Pizza**.
- ❌ **Se non succede**: screenshot (**P10**) della Home del Telefono B; se l'app si chiude da sola annota l'ora esatta (serve per i log della Root).
- **Alla fine**: chiudi il **tavolo 26** con **P9**; rimetti il profilo C1 con **P12**.
- **Ripeti in**: C2, C3, C6, C11.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-06 — Formato comande sullo schermo**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Cucina**; Telefono Root.
- **Prima di iniziare**: profilo **C19** (si fa 3 volte, una per ogni formato). Servono **Carbonara** (Primi, P2), **Patate al forno** (Contorni, P4), **Tiramisù** (Dolci, P5). Nessun tavolo aperto con il numero 27.
- **Cosa si controlla**: sullo schermo il formato **non** cambia l'aspetto delle card (la tabella del formato Tabellare esiste solo sulla carta, vedi STA-13). Cambia **l'ordine dei piatti dentro ogni card**.
- **Passi**:
  1. Telefono Root: procedura **P5**: sezione **Formato comande** → tocca **Personalizzata** → sotto **Ordina i piatti per** tocca **Sezione** → **SALVA MODULI**. Su A e B procedura **P11**.
  2. Telefono A: procedura **P6** per aprire il **tavolo 27** con **2** adulti.
  3. Telefono A: aggiungi i piatti **in quest'ordine**: sezione **Contorni** → **+** su **Patate al forno** → **CONFERMA 1 PIATTO**; sezione **Dolci** → **+** su **Tiramisù** → **CONFERMA 1 PIATTO**; sezione **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO**.
  4. Telefono A: nel riquadro **Da inviare**, sulla riga del **Tiramisù**, tocca **−** accanto a **P5** finché diventa **P1**.
  5. Telefono A: tocca **INVIA 3 PIATTI**.
  6. Telefono B: procedura **P8** → **Cucina** → scheda **Per tavolo** → annota l'ordine dei 3 piatti nella card **T 27**.
  7. Telefono Root: **P5** → **Formato comande** → **Tabellare** → sotto **Raggruppa la tabella per** tocca **Priorità** → **SALVA MODULI**. Telefono B: **P11** → riapri **Cucina** → annota l'ordine.
  8. Telefono Root: **P5** → **Formato comande** → **Tabellare** → **Raggruppa la tabella per** → **Sezione** → **SALVA MODULI**. Telefono B: **P11** → riapri **Cucina** → annota l'ordine.
  9. (Facoltativo) Telefono Root: **Personalizzata** → **Ordina i piatti per** → **Priorità**, poi **Inserimento**; ogni volta **SALVA MODULI**, **P11** sul Telefono B e annota l'ordine.
- ✅ **Deve succedere** (dall'alto verso il basso, dentro la card **T 27**):
  - **Personalizzata · Sezione**: Carbonara, Patate al forno, Tiramisù (l'ordine delle sezioni);
  - **Tabellare · Priorità**: Tiramisù (Priorità 1), Carbonara (Priorità 2), Patate al forno (Priorità 4);
  - **Tabellare · Sezione**: Carbonara, Patate al forno, Tiramisù;
  - **Personalizzata · Priorità** e **Normale**: come Tabellare · Priorità;
  - **Personalizzata · Inserimento**: Patate al forno, Tiramisù, Carbonara (l'ordine in cui li hai aggiunti);
  - in tutti i casi la card ha sempre lo stesso aspetto (casella, nome, **Priorità N**); l'app non si blocca.
- ❌ **Se non succede**: screenshot (**P10**) della card per ogni formato, con scritto quale formato era attivo.
- **Alla fine**: chiudi il **tavolo 27** con **P9**. Telefono Root: **P5** → **Formato comande** → **Normale** → **SALVA MODULI** (oppure **P12**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-07 — Storico e Ripristina** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con il numero 28.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 28** con **2** adulti → procedura **P7**: **Primi** → **+** su **Carbonara** due volte → **CONFERMA 2 PIATTI** → **Contorni** → **+** su **Patate al forno** → **CONFERMA 1 PIATTO** → **INVIA 3 PIATTI**.
  2. Telefono B: procedura **P8** → **Cucina** → scheda **Per tavolo** → nella card **T 28** spunta **2 × Carbonara** e **1 × Patate al forno** → **SEGNA FATTI (2)** → **CONFERMA FATTO**.
  3. Telefono B: tocca la scheda **Storico**.
  4. Telefono B: sulla voce delle Patate tocca **↩️ Ripristina** → nella finestra **Ripristina piatto in preparazione** tocca **SÌ, RIPRISTINA**.
  5. Telefono B: tocca la scheda **Per tavolo**.
  6. Telefono A: chiudi il conto del **tavolo 28** con la procedura **P9**.
  7. Telefono B: tocca la scheda **Storico**.
  8. Telefono A: procedura **P6** per riaprire **lo stesso tavolo 28** con **2** adulti → **P7**: **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  9. Telefono B: scheda **Per tavolo**.
- ✅ **Deve succedere**:
  - al passo 3 nello **Storico** ci sono due voci del tavolo 28, per esempio **✔ T 28 · Ordine iniziale**, **🕒 Inviato: hh:mm | ✅ Eseguito: hh:mm**, **• 2 × Carbonara [Priorità 2]** (e una simile per le Patate), ognuna con il pulsante **↩️ Ripristina**;
  - dopo **SÌ, RIPRISTINA** compare **↩️ Piatto ripristinato tra quelli da preparare!**, la voce sparisce dallo Storico e le **Patate al forno** tornano nella card **T 28** della scheda **Per tavolo**;
  - dopo la chiusura del conto (passo 7) nello Storico **non** c'è più nessuna voce del tavolo 28 (se non ci sono altri piatti: **Nessun piatto ancora segnato come eseguito.**);
  - al passo 9 la Carbonara del nuovo tavolo 28 compare **da fare**, con la casella vuota: nessun piatto risulta già "fatto".
- ❌ **Se non succede**: screenshot (**P10**) dello **Storico** prima e dopo la chiusura del conto e della scheda **Per tavolo** al passo 9.
- **Alla fine**: chiudi il **tavolo 28** con **P9**.
- **Ripeti in**: C5a, C9 (vedi la tabella della Sezione B).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-08 — Pizza: fatti e chiusura**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Preparazione** sullo schermo **Pizza**.
- **Prima di iniziare**: profilo **C6**, **C7** o **C9** (in C1 la Pizza è spenta: segna **N/A**). **Margherita** e **Diavola** con **Va al reparto pizza** acceso (vedi REP-04). Nessun tavolo aperto con il numero 29.
- **Cosa si controlla**: la Pizza tiene i suoi piatti fatti in un archivio separato da Cucina e Griglia (nel database si chiama `pizza_eseguiti`); anche quello deve svuotarsi alla chiusura del conto.
- **Passi**:
  1. Ripeti i passi 1–9 di **REP-07** con queste differenze: **tavolo 29**; al passo 1 ordina **2 × Margherita** e **1 × Diavola**; al passo 2 apri lo schermo **Pizza** (card **Pizza**) e segna fatte le Margherite e la Diavola; al passo 4 ripristina la **Diavola**; al passo 8 ordina **1 × Margherita**.
- ✅ **Deve succedere**: tutto come in **REP-07**, sullo schermo **Schermo Pizza**: Ripristina rimette il piatto tra quelli da fare; dopo la chiusura del conto lo Storico della Pizza non ha più voci del tavolo 29; riaprendo il tavolo 29 la nuova Margherita è da fare.
- ❌ **Se non succede**: screenshot (**P10**) dello Storico della Pizza prima e dopo la chiusura.
- **Alla fine**: chiudi il **tavolo 29** con **P9**; a fine profilo **P12**.
- **Ripeti in**: C6, C7, C9.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-09 — Rettifica e piatti già fatti** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (usa la Comanda); Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con il numero 30.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 30** con **2** adulti → **P7**: **Primi** → **+** su **Carbonara** due volte → **CONFERMA 2 PIATTI** → **Contorni** → **+** su **Patate al forno** → **CONFERMA 1 PIATTO** → **INVIA 3 PIATTI**.
  2. Telefono B: **P8** → **Cucina** → **Per tavolo** → spunta **2 × Carbonara** nella card **T 30** → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
  3. Telefono A: nel riquadro **Ordine iniziale · inviato hh:mm** tocca **Rettifica**.
  4. Telefono A: sulla riga **Patate al forno** tocca **✏️** → nella finestra **Modifica piatto già inviato** tocca **CUCINA AVVISATA: MODIFICA**.
  5. Telefono A: nella pagina **✏️ Sostituisci / Modifica: Patate al forno**, sulla riga del piatto in basso tocca **Nota** → scrivi `ben cotte` → **SALVA NOTA** → tocca **SALVA MODIFICA**.
  6. Telefono A: compare **📌 Modifica registrata!…** → tocca **INVIA** in basso a destra. Se in alto resta **Chiudi rettifica**, toccalo.
  7. Telefono B: guarda la scheda **Per tavolo** e la scheda **Storico**.
- ✅ **Deve succedere**:
  - le due Carbonare restano **fatte**: non ricompaiono nella card **T 30** e restano nello **Storico**;
  - nella card **T 30** compaiono solo le patate: la riga **MODIFICATO** (piatto vecchio barrato) e sotto la riga **🆕 1 × Patate al forno** con **Nota: ben cotte**;
  - il contatore in alto conta solo le patate da fare.
- ❌ **Se non succede**: screenshot (**P10**) di **Per tavolo** e **Storico** dopo la rettifica.
- **Alla fine**: chiudi il **tavolo 30** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-10 — Piatto modificato sullo schermo** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (usa la Comanda); Telefono B come **Preparazione** sullo schermo **Cucina** (parte 1) e **Griglia** (parte 2); se hai il Telefono C, tienilo su **Cucina** durante la parte 2.
- **Prima di iniziare**: parte 1 nel profilo **C1**. Parte 2 nel profilo **C5a** (procedura **P5**: **Reparti e smistamento** → **Solo al reparto di competenza** → **SALVA MODULI**): serve perché in C1 ogni piatto va a entrambi i reparti, e non si vedrebbe il caso "non per questo reparto". Nessun tavolo aperto con i numeri 31 e 32.
- **Passi — parte 1 (stesso reparto, due modifiche)**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 31** con **2** adulti.
  2. Telefono A: **Primi** → **+** su **Carbonara** → sulla riga in basso tocca **+ Ingrediente** → tocca **+** accanto a **Rucola** → **FATTO** → tocca **Nota** → scrivi `poco sale` → **SALVA NOTA** → **CONFERMA 1 PIATTO**.
  3. Telefono A: **Contorni** → **+** su **Patate al forno** → **CONFERMA 1 PIATTO** → **INVIA 2 PIATTI**.
  4. Telefono A (prima modifica): **Rettifica** → **✏️** sulla Carbonara → **CUCINA AVVISATA: MODIFICA** → sulla riga del piatto tocca **✕** accanto a **+ Rucola** → tocca **− Ingrediente** → **Pancetta** → conferma → **SALVA MODIFICA** → **INVIA** (se resta **Chiudi rettifica**, toccalo).
  5. Telefono A (seconda modifica): **Rettifica** → **✏️** sulla nuova Carbonara → **CUCINA AVVISATA: MODIFICA** → **+ Ingrediente** → **+** accanto a **Mozzarella** → **FATTO** → **SALVA MODIFICA** → **INVIA**.
  6. Telefono B: **P8** → **Cucina** → **Per tavolo** → guarda la card **T 31 · Ordine iniziale**.
  7. Telefono B: spunta **solo** la riga **🆕 1 × Carbonara** → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
- **Passi — parte 2 (il piatto nuovo va a un altro reparto)**:
  8. Passa al profilo **C5a** (vedi "Prima di iniziare"), poi **P11** su tutti i telefoni.
  9. Telefono A: **P6** per il **tavolo 32** con **2** adulti → **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **Panini** → **+** su **Hamburger** → **CONFERMA 1 PIATTO** → **INVIA 2 PIATTI**.
  10. Telefono A: **Rettifica** → **✏️** sulla **Tagliata** → **CUCINA AVVISATA: MODIFICA** → nella barra delle sezioni in alto tocca **Primi** → **+** su **Carbonara** (il titolo diventa **Sostituisci con: Carbonara**) → **SALVA MODIFICA** → **INVIA**.
  11. Telefono B: **P8** → **Griglia** → guarda la card **T 32**. (Telefono C, se c'è: **Cucina** → card **T 32**.)
  12. Telefono B: tocca la casella rossa della riga **MODIFICATO** della Tagliata → **SEGNA FATTI (1)** → **CONFERMA FATTO** → apri la scheda **Storico**.
- ✅ **Deve succedere**:
  - parte 1, passo 6: nella card **T 31** ci sono **due** righe **MODIFICATO** (etichetta arancione), con il piatto vecchio **per intero** e barrato: la prima "1 × Carbonara" con sotto "+ Rucola · Nota: poco sale", la seconda "1 × Carbonara" con sotto "senza Pancetta"; entrambe hanno sotto **⬇ sostituito dal piatto qui sotto** e stanno **subito sopra** la riga **🆕 1 × Carbonara** (che mostra "senza Pancetta" e "+ Mozzarella"); le righe MODIFICATO non hanno la casella;
  - parte 1, passo 7: dopo **CONFERMA FATTO** spariscono la riga 🆕 **e** le due righe MODIFICATO; restano solo le **Patate al forno**;
  - parte 2, passo 11: sulla **Griglia** la card **T 32** mostra la riga **MODIFICATO** "1 × Tagliata" con la **casella rossa** e sotto **➜ ora: 1 × Carbonara (non per questo reparto)**, più l'**Hamburger** da fare; sulla **Cucina** compare **🆕 1 × Carbonara** nella card **T 32**;
  - parte 2, passo 12: la riga MODIFICATO sparisce dalla Griglia e nello **Storico** c'è **❌ T 32 · Ordine iniziale · modificato, visto**;
  - **tavoli aperti prima dell'aggiornamento all'app 1.1.0**: se ne hai ancora uno con piatti modificati, deve comportarsi allo stesso modo. Se non ne hai, scrivi "N/A" nelle note per questa parte.
- ❌ **Se non succede**: screenshot (**P10**) della card dopo ogni **INVIA** e dopo **SEGNA FATTI**.
- **Alla fine**: chiudi i tavoli **31** e **32** con **P9**; rimetti C1 con **P12** (o **P5**: **Reparti e smistamento** → **Tutto a entrambi i reparti** → **SALVA MODULI**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-11 — Piatto eliminato con la spunta** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (usa la Comanda); Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con i numeri 33 e 34.
- **Passi — parte 1 (con la spunta)**:
  1. Telefono A: **P6** per il **tavolo 33** con **2** adulti → **P7**: **Primi** → **Carbonara** → **CONFERMA 1 PIATTO** → **Contorni** → **Patate al forno** → **CONFERMA 1 PIATTO** → **Dolci** → **Tiramisù** → **CONFERMA 1 PIATTO** → **INVIA 3 PIATTI**.
  2. Telefono A: **Rettifica** → sulla riga **Patate al forno** tocca **🗑️** → nella finestra **Elimina piatto già inviato** tocca **CUCINA AVVISATA: ELIMINA** → compare **📌 Eliminazione registrata!…** → tocca **INVIA** (se resta **Chiudi rettifica**, toccalo).
  3. Telefono B: **P8** → **Cucina** → **Per tavolo** → guarda la card **T 33**.
  4. Telefono B: tocca la casella in alto accanto a **T 33** (seleziona tutti). Guarda quali caselle si spuntano e il numero su **SEGNA FATTI**. Poi tocca di nuovo la stessa casella per togliere tutte le spunte.
  5. Telefono B: tocca la casella rossa della riga **ELIMINATO** → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
  6. Telefono B: scheda **Storico** → sulla voce dell'eliminato tocca **↩️ Ripristina** → **SÌ, RIPRISTINA** → torna su **Per tavolo**.
- **Passi — parte 2 (senza spunta)**:
  7. Telefono A: **P6** per il **tavolo 34** con **2** adulti → **Carbonara** e **Patate al forno** come al passo 1 → **INVIA 2 PIATTI** → **Rettifica** → **🗑️** sulle **Patate al forno** → **CUCINA AVVISATA: ELIMINA** → **INVIA**.
  8. Telefono B: nella card **T 34** **non** toccare la riga ELIMINATO; spunta solo **1 × Carbonara** → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
- ✅ **Deve succedere**:
  - al passo 3 la riga **ELIMINATO** (etichetta rossa) mostra il piatto barrato con la sua **casella rossa**;
  - al passo 4 la casella del tavolo spunta **Carbonara** e **Tiramisù** ma **non** la riga ELIMINATO; il pulsante diventa **SEGNA FATTI (2)**;
  - al passo 5 la riga ELIMINATO sparisce e nello **Storico** c'è **❌ T 33 · Ordine iniziale · eliminato, visto** con sotto **• 1 × Patate al forno**;
  - al passo 6 **↩️ Ripristina** rimette la riga ELIMINATO nella card **T 33**;
  - al passo 8, fatta la Carbonara, la card **T 34** sparisce **tutta**, compresa la riga ELIMINATO (l'invio è finito).
- ❌ **Se non succede**: screenshot (**P10**) della card con la casella del tavolo spuntata e dello Storico.
- **Alla fine**: chiudi i tavoli **33** e **34** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**REP-12 — Minuti di attesa dopo mezzanotte** *(nuovo; prova 1.39 di operazioni_manuali.md)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (usa la Comanda); Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1** (fascia **Cena fino alle 04:00**: dopo mezzanotte si possono ancora aprire tavoli fino alle 04:00; dalle 04:01 alle 09:59 nessuno può aprire tavoli). La prova va fatta a cavallo della mezzanotte: devi essere ai telefoni verso le **23:40** e di nuovo dopo le **00:10** (oppure la mattina dopo). Non si può simulare cambiando l'ora del telefono: l'app usa l'ora del server. Nessun tavolo aperto con i numeri 57, 58, 59.
- **Cosa si controlla**: un piatto inviato prima di mezzanotte e non ancora fatto deve mostrare i minuti veri passati dall'invio, non "0 min".
- **Passi**:
  1. Verso le **23:40**. Telefono A: procedura **P6** per aprire il **tavolo 58** con **2** adulti → **P7**: **Primi** → **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Annota l'ora d'invio (la vedi in **Ordine iniziale · inviato hh:mm**).
  2. Verso le **23:55**. Telefono A: **P6** per aprire il **tavolo 59** con **2** adulti, ma **non** inviare ancora niente.
  3. Telefono B: **P8** → **Cucina** → scheda **Per tavolo**: guarda la card **T 58**. **Non** segnare fatto nessun piatto del tavolo 58 per tutta la prova.
  4. **Dopo mezzanotte** (es. **00:05**). Telefono A: tocca il chip del **tavolo 59** → **P7**: **Contorni** → **Patate al forno** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  5. Dopo le **00:10**. Telefono B: guarda la scheda **Per tavolo** (se l'avevi chiusa: **P8** → **Cucina**).
  6. Telefono B: tocca la scheda **Produzione** → tocca **Tutte** → guarda i chip dei tavoli 58 e 59.
  7. Telefono A, subito dopo (sempre **prima delle 04:00**, oppure il giorno dopo **dopo le 10:00**): **P6** per aprire il **tavolo 57** con **2** adulti → **P7**: **Dolci** → **Tiramisù** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO** (tavolo di controllo, appena inviato).
  8. Telefono B: scheda **Per tavolo**.
  9. (Facoltativo) La mattina dopo, senza aver toccato nulla: Telefono B → **P8** → **Cucina** → **Per tavolo**: guarda di nuovo la card **T 58**.
- ✅ **Deve succedere**:
  - al passo 5 la card **T 58 · Ordine iniziale · 🕒 23:40** mostra i minuti veri dall'invio: per esempio alle 00:15 **35 min**, con bordo e minuti **rossi** (oltre 20). **Non** deve mostrare **0 min**;
  - la card **T 59** (tavolo aperto prima di mezzanotte, invio dopo mezzanotte) mostra i minuti giusti dal suo invio (es. inviato 00:05, alle 00:15 → **10 min**), non centinaia di minuti;
  - al passo 6, in **Produzione**, i chip mostrano gli stessi minuti, per esempio **T58 · 35′ · ×1**;
  - al passo 8 la card del **tavolo 57** appena inviato segna **0 min** o **1 min**, in verde, come sempre; la card **T 58** resta in alto (è la più vecchia);
  - al passo 9 (mattina dopo) la card **T 58** mostra tante centinaia di minuti quante ne sono passate (es. inviato alle 23:40, guardato alle 13:03 → **803 min**), bordo rosso.
- ❌ **Se non succede**: screenshot (**P10**) della card **T 58** con l'ora del telefono visibile in alto; annota ora d'invio e ora della foto.
- **Alla fine**: chiudi i tavoli **57**, **58** e **59** con **P9**. (Il conto andrà nella Cena della giornata precedente: è normale.)
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.5 Cassa (CAS)

> **Valido per tutti i casi di C.5**
> - **Cassa** = app come **Titolare** → **Gestione** → **Cassa**. In alto: titolo **Cassa**, a destra **CHIUDI SERVIZIO**; sotto le schede **Conto**, **Aperti (N)**, **Listino**, **Storico**.
> - **Scegliere un tavolo**: nella scheda **Conto** tocca il riquadro **Seleziona un tavolo (N aperti)** (sotto: **Tocca qui per scegliere il tavolo da gestire**) → nella finestra **Scegli un tavolo aperto (N)** tocca **Tavolo N**.
> - Dentro il **Conto** ci sono due viste: **Ordine dettagliato** (in basso **INDIETRO**, **AGGIUNGI**, **SALVA**) e **Scontrino** (in basso **CONSUMI PER PAGANTI**, **DIVIDI PER PAGANTI**, **STAMPA** se la stampante cassa è accesa, **TOT. REALE**, **INDIETRO**, **CHIUDI CONTO**).
> - A destra, a metà schermo, c'è la linguetta **◀**: toccandola si apre **🛠️ STRUMENTI CASSA** (**🔼 CHIUDI ACCORDION**, **🧮 CALCOLATRICE**, e nello Scontrino anche **CONDIVIDI CONTO** e, se il QR è attivo, la casella **📱 Stampa QR Code**).
> - **Telefoni**: Telefono A come **Comanda** (o Titolare) per ordinare; Telefono B come **Titolare** per la Cassa. Con un solo telefono e l'emulatore: emulatore = Telefono A, telefono vero = Telefono B.
> - I prezzi attesi sono quelli della Sezione 0.4. Prima di iniziare controlla in **Configurazione** → **Menu e prezzi** → scheda **Coperto** che **Coperto Adulti** sia **€ 2,00** e **Coperto Bambini** **€ 1,00**, e nella scheda **Saletta** che **Saletta bambini** sia **€ 5,00**; se non è così, correggili (tocca la voce → cambia **Prezzo (€)** → salva) o ricalcola i totali attesi con i tuoi prezzi.

**CAS-01 — Conto del tavolo**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**; nessuno sconto di giornata attivo (Menu e prezzi → **Sconti**: elenco vuoto). Nessun tavolo aperto con il numero 40.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 40** con **2** adulti, **0** bambini → **P7**: **Primi** → **Carbonara** → **CONFERMA 1 PIATTO** → **Secondi** → **Tagliata** → **CONFERMA 1 PIATTO** → **Bibite** → **Acqua naturale** → **CONFERMA 1 PIATTO** → **INVIA 3 PIATTI**.
  2. Telefono B: **P3** come **Titolare** → **Gestione** → **Cassa** → scheda **Conto**.
  3. Telefono B: tocca **Seleziona un tavolo (N aperti)** → **Tavolo 40**.
  4. Telefono B: resta sulla vista **Ordine dettagliato** e guarda l'elenco e il riquadro dei totali.
  5. Telefono B: tocca **Scontrino** → tocca **▾ Riepilogo raggruppato (Tavolo 40)** per aprirlo.
  6. Telefono B: tocca la scheda **Aperti (N)**.
- ✅ **Deve succedere**:
  - al passo 3 il riquadro in alto diventa **Tavolo 40** con sotto **2 adulti · aperto hh:mm · pranzo** (o **cena**);
  - nell'**Ordine dettagliato** l'elenco si chiama **▴ Dettaglio voci comanda (Tavolo 40)** e contiene: **Coperto adulti × 2 € 4,00** (con **−1** e **+1**), **Carbonara · 🕒 hh:mm € 11,00**, **Tagliata · 🕒 hh:mm € 18,00**, **Acqua naturale · 🕒 hh:mm € 2,00** (ogni piatto con il pulsante **Non paga**);
  - nel riquadro dei totali: **Totale € 35,00** e **Alla romana € 17,50 a testa**;
  - nello **Scontrino** l'elenco si chiama **Dettaglio voci scontrino (Tavolo 40)**; il **Riepilogo raggruppato** mostra **Coperto A: 2 — € 4,00** e i piatti raggruppati con gli stessi importi;
  - nella scheda **Aperti** c'è **Tavolo 40 · aperto ore hh:mm**, **Adulti: 2 · Bambini: 0 · Saletta: 0**, **3 piatti attivi · € 35,00**.
- ❌ **Se non succede**: screenshot (**P10**) dell'Ordine dettagliato e dello Scontrino; annota l'importo che vedi e quello atteso.
- **Alla fine**: lascia aperto il **tavolo 40**: serve per CAS-02. Poi chiudilo con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-02 — Ordine dettagliato / Scontrino**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: il **tavolo 40** di CAS-01 ancora aperto.
- **Passi**:
  1. Telefono B: **Cassa** → **Conto** → **Tavolo 40** → vista **Ordine dettagliato**: annota ogni voce con il suo importo e il **Totale**.
  2. Telefono B: tocca **Scontrino**: annota ogni voce, il **Riepilogo raggruppato** e il **Totale**.
- ✅ **Deve succedere**: le due viste hanno le stesse voci e le stesse cifre (coperti, piatti, **Totale € 35,00**, **Alla romana € 17,50 a testa**).
- ❌ **Se non succede**: screenshot (**P10**) delle due viste.
- **Alla fine**: chiudi il **tavolo 40** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-03 — Coperti adulti e bambini**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1** (Coperto bambini acceso). Serve il **tavolo 6** di **TAV-02** (2 adulti, 2 bambini, 1 in saletta). Se l'hai già chiuso, riaprilo: procedura **P6** → tavolo **6**, **Coperti adulti** `2`, **Coperti bambini** `2`, **di cui in saletta** `1` → **APRI TAVOLO**.
- **Passi**:
  1. Telefono B: **Cassa** → **Conto** → **Tavolo 6** → vista **Ordine dettagliato**: guarda le righe dei coperti.
  2. Telefono B: tocca **Scontrino** → apri **▾ Riepilogo raggruppato (Tavolo 6)**.
  3. Nel profilo **C12**: apri un tavolo con soli adulti (procedura **P6**, **tavolo 49**, **2** adulti: il campo bambini non c'è) e ripeti i passi 1–2 sul **Tavolo 49**.
- ✅ **Deve succedere**:
  - in **C1**: righe **Coperto adulti × 2 € 4,00** e **Coperto bambini × 2 € 2,00** (cioè 2 × 2,00 + 2 × 1,00); nel riepilogo **Coperto A: 2 — € 4,00** e **Coperto B: 2 — € 2,00**; nel sottotitolo del tavolo **2 adulti, 2 bambini**; **Alla romana** divide il totale per 4 persone;
  - in **C12**: c'è solo **Coperto × 2 € 4,00** e non c'è nessuna riga del coperto bambini.
- ❌ **Se non succede**: screenshot (**P10**) dell'Ordine dettagliato e del riepilogo.
- **Alla fine**: lascia aperto il **tavolo 6**: serve per CAS-04, che lo chiude. In C12 chiudi il **tavolo 49** con **P9** e torna a C1 con **P12**.
- **Ripeti in**: C12.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-04 — Saletta**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**; il **tavolo 6** di TAV-02 aperto con **1** bambino in saletta (vedi CAS-03).
- **Passi**:
  1. Telefono B: **Cassa** → **Conto** → **Tavolo 6** → **Ordine dettagliato**: cerca la riga della saletta.
  2. Telefono B: **Scontrino** → **▾ Riepilogo raggruppato (Tavolo 6)**.
  3. Telefono B: scheda **Listino**: guarda l'ultima sezione.
  4. Nei profili **C12** e **C13** (Saletta spenta): apri il **tavolo 49** con procedura **P6** (**2** adulti; in C13 anche **1** bambino) e ripeti i passi 1–3 sul **Tavolo 49**.
- ✅ **Deve succedere**:
  - in **C1**: riga **Saletta bambini × 1 € 5,00** (regola: numero di bambini in saletta × prezzo della Saletta); nel riepilogo **Saletta Baby Sitter: 1 — € 5,00**; nel Listino l'ultima sezione è **Saletta bambini (1)**;
  - in **C12** e **C13**: nessuna riga della saletta nel conto e nessuna sezione **Saletta bambini** nel Listino.
- ❌ **Se non succede**: screenshot (**P10**); se l'importo della saletta è diverso, annota quale regola sembra usare l'app.
- **Alla fine**: chiudi il **tavolo 6** (quello di TAV-02, rimasto aperto fino a qui) con **P9**. In C12/C13 chiudi il **tavolo 49** con **P9** e torna a C1 con **P12**.
- **Ripeti in**: C12, C13.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-05 — Sconto di giornata**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (Menu e prezzi e Comanda); Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**; nessuno sconto già presente. Nessun tavolo aperto con i numeri 41 e 48.
- **Passi**:
  1. Telefono A: **P3** come **Titolare** → **Configurazione** → **Menu e prezzi** → scorri le schede in alto fino a **Sconti** e toccala.
  2. Telefono A: sotto **1. Scegli su cosa applicare lo sconto (se non inserisci Data Inizio, vale da subito):** tocca la tendina (ora c'è **🌟 TUTTO L'ORDINE (Totale Conto)**) → scegli **[PRIMO] Carbonara** (sotto la riga **--- SEZIONE PRIMO ---**).
  3. Telefono A: nel campo **% Sconto** scrivi `10`; lascia vuoti **Dal (Opz. = Oggi)** e **Al (Opz. = ∞)**.
  4. Telefono A: tocca **➕ SALVA SCONTO PROGRAMMATO** → nella finestra **Conferma Sconto** tocca **CONFERMA**.
  5. Telefono A: **INDIETRO** fino alla Home → **Gestione** → **Comanda** → **P6** per il **tavolo 41** con **2** adulti → **Primi** → guarda il prezzo della Carbonara → **+** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  6. Telefono B: **Cassa** → **Conto** → **Tavolo 41**: guarda il prezzo della Carbonara.
  7. Telefono A: **Configurazione** → **Menu e prezzi** → **Sconti** → tocca la riga dello sconto → **Elimina Sconto** → **CONFERMA**.
  8. Telefono A: crea di nuovo lo sconto del 10% sulla Carbonara come ai passi 2–4, ma tocca il campo **Dal (Opz. = Oggi)** e scegli **la data di domani** nel calendario → **OK** → **➕ SALVA SCONTO PROGRAMMATO** → **CONFERMA**.
  9. Telefono A: **P6** per il **tavolo 48** con **2** adulti → **Primi** → guarda il prezzo della Carbonara → aggiungila → **INVIA 1 PIATTO**.
- ✅ **Deve succedere**:
  - dopo il passo 4 compare **SALVATAGGIO EFFETTUATO CON SUCCESSO!** e sotto c'è la riga **🏷️ -10.0% su: Carbonara**, **📅 Dal gg-mm-aaaa -> Senza scadenza [Tocca per Eliminare]**;
  - al passo 5 la Carbonara costa **€ 9,90** in Comanda;
  - al passo 6 in Cassa la Carbonara del tavolo 41 costa **€ 9,90**;
  - con la data **Dal** di domani (passo 9) lo sconto **non** vale oggi: la Carbonara del tavolo 48 costa **€ 11,00**.
- ❌ **Se non succede**: screenshot (**P10**) della riga dello sconto, del prezzo in Comanda e in Cassa.
- **Alla fine**: elimina lo sconto (Menu e prezzi → **Sconti** → tocca la riga → **CONFERMA**): l'elenco deve restare vuoto. Chiudi i tavoli **41** e **48** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-06 — Aggiungi dal listino** *(ex 5.1; Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con il numero 42.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 42** con **2** adulti → **P7**: **Primi** → **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  2. Telefono B: **Cassa** → **Conto** → **Tavolo 42** → vista **Ordine dettagliato** → tocca **AGGIUNGI** in basso.
  3. Telefono B: nella finestra **Aggiungi piatto · Tavolo 42**, sotto **1. Sezione**, tocca la tendina e scorri tutto l'elenco.
  4. Telefono B: scegli **🍰 N. DOLCI** (il numero può cambiare) → sotto **2. Piatto dal listino** scegli **Tiramisù** → **3. Quantità** lascia **1** → tocca **AGGIUNGI AL CONTO**.
  5. Telefono B: guarda l'elenco del conto e il **Totale**.
- ✅ **Deve succedere**:
  - nell'elenco **1. Sezione** ci sono tutte le sezioni attive del menu (es. **🥟 1. ANTIPASTI**, **🍝 4. PRIMI PIATTI**, **🍕 5. PIZZE**, **🍔 … PANINI**, **🍰 … DOLCI**…) e in fondo **✨ VOCE LIBERA / FUORI MENU**; non ci sono Ingredienti, Coperto, Saletta e Sconti;
  - dopo **AGGIUNGI AL CONTO** compare **Aggiunto al conto: 1 × Tiramisù**; il Tiramisù compare nell'elenco del conto e il **Totale** sale di **€ 6,00** (da € 15,00 a € 21,00);
  - nel profilo **C18**: le sezioni di un gruppo stanno vicine e hanno davanti il nome del gruppo, per esempio **🥤 N. BEVANDE › Bibite**, **🥤 N. BEVANDE › Birre**, **… › Vini**, **… › Liquori**; **🥟 N. ANTIPASTI › Antipasti**, **… › Angolo gastr.**; **🥩 N. SECONDI › Secondi**, **… › Carni a peso**; **Crudi** e **Menu baby** non ci sono.
- ❌ **Se non succede**: screenshot (**P10**) dell'elenco **1. Sezione** aperto.
- **Alla fine**: chiudi il **tavolo 42** con **P9**; dopo C18 torna a C1 con **P12**.
- **Ripeti in**: C18.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-07 — Listino con accordion**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1** (Saletta accesa).
- **Passi**:
  1. Telefono B: **Cassa** → scheda **Listino**.
  2. Telefono B: guarda l'elenco delle sezioni dall'alto in basso.
  3. Telefono B: tocca **▾ Primi (N)** per aprirlo, poi toccalo di nuovo per chiuderlo.
  4. Telefono B: tocca il campo **🔍 Cerca piatto o ingrediente nel listino...** → scrivi `carb`.
  5. Telefono B: cancella il testo del campo.
- ✅ **Deve succedere**:
  - sopra l'elenco c'è **Listino prezzi (tocca una sezione per aprirla)**;
  - la prima sezione è **Ingredienti (N)**; le ultime due sono **Coperto (N)** e **Saletta bambini (1)** (la Saletta solo se attiva); in mezzo le sezioni del menu nell'ordine scelto; tutte chiuse (**▾**);
  - toccando **▾ Primi** la sezione si apre (**▴**) e mostra le voci, es. **• Carbonara — € 11,00**; toccando di nuovo si chiude;
  - scrivendo `carb` restano solo le sezioni con voci che contengono "carb" (es. **▴ Primi (1)** con la Carbonara), già aperte;
  - cancellando il testo torna l'elenco completo.
- ❌ **Se non succede**: screenshot (**P10**) del Listino.
- **Alla fine**: niente da rimettere a posto.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-08 — STAMPA preconto**
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1** (**Stampante cassa** accesa nella Root); stampante cassa configurata (Titolare → **Configurazione** → **Stampanti**, vedi STA) e accesa con la carta. Dati dello scontrino compilati come in **IMP-01**. Nessun tavolo aperto con il numero 43.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 43** con **2** adulti → **P7**: **Carbonara** e **Acqua naturale** → **INVIA 2 PIATTI**.
  2. Telefono B: **Cassa** → **Conto** → **Tavolo 43** → **Scontrino** → tocca **STAMPA**.
  3. Telefono B: nella finestra **Stampa scontrino · Tavolo 43** tocca **📋 Stampa dettaglio ordine**. (Se compare una finestra di conferma o di errore della stampante, leggi e conferma; se è un errore, fotografalo.)
  4. Telefono B: tocca di nuovo **STAMPA** → **📊 Stampa riepilogo raggruppato**.
  5. Nel profilo **C10** (Stampante cassa **spenta**): apri un tavolo con un piatto, vai su **Cassa** → **Conto** → tavolo → **Scontrino** e guarda i pulsanti in basso; poi apri **DIVIDI PER PAGANTI** → **Per consumi** e guarda i pulsanti in basso; poi la scheda **Storico**.
- ✅ **Deve succedere**:
  - esce il preconto: in testa i dati di IMP-01 (nome, ragione sociale, indirizzo, **Tel.**, **P. Iva**), poi le righe (**Coperto A**, Carbonara, Acqua naturale), **TOTALE EURO** e il messaggio finale;
  - il riepilogo raggruppato riporta gli stessi importi;
  - in **C10**: il pulsante **STAMPA** **non c'è** (**TOT. REALE** occupa il suo posto), in **Per consumi** non c'è **STAMPA PAGANTI**, nello **Storico** non c'è **STAMPA STORICO**; nessun tentativo di stampa e nessun messaggio d'errore.
- ❌ **Se non succede**: foto della stampa e screenshot (**P10**) dei pulsanti; annota il messaggio d'errore esatto.
- **Alla fine**: chiudi il **tavolo 43** (e quello di C10) con **P9**; dopo C10 torna a C1 con **P12**.
- **Ripeti in**: C10.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-09 — Scontrino con logo** *(C17)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C17** (Root → **Moduli** → **Scontrino, logo e QR**: **Personalizza scontrino** acceso, **Logo del ristorante** con un'immagine aggiunta con **+ Aggiungi logo**, **Posizione rispetto al nome** = **Affianco**, **Allineamento** = **Sinistra** → **SALVA MODULI**). Stampante cassa accesa e funzionante. Nessun tavolo aperto con il numero 44.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 44** con **2** adulti → **P7**: **Carbonara** → **INVIA 1 PIATTO**.
  2. Telefono B: **P11** → **Cassa** → **Conto** → **Tavolo 44** → **Scontrino** → **STAMPA** → **📋 Stampa dettaglio ordine**.
  3. Telefono Root: **P5** → **Scontrino, logo e QR** → **Posizione rispetto al nome** = **Sopra**, **Allineamento** = **Centro** → **SALVA MODULI**. Telefono B: **P11** → stampa di nuovo come al passo 2.
  4. Telefono Root: **Posizione rispetto al nome** = **Sotto**, **Allineamento** = **Destra** → **SALVA MODULI**. Telefono B: **P11** → stampa di nuovo.
- ✅ **Deve succedere**: in tutte e tre le stampe il logo è leggibile e nella posizione scelta: accanto al nome a sinistra; sopra il nome al centro; sotto il nome a destra.
- ❌ **Se non succede**: foto delle tre stampe, con scritto sotto quale posizione era impostata.
- **Alla fine**: lascia aperto il **tavolo 44** per CAS-10. A fine profilo C17 torna a C1 con **P12** (Scontrino, logo e QR tutto spento).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-10 — Scontrino con QR** *(C17)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**; Telefono Root; un telefono con la fotocamera per leggere il QR.
- **Prima di iniziare**: profilo **C17**: in Root → **Scontrino, logo e QR**: **QR code** acceso con un'immagine (**+ Aggiungi QR code**), **Frase del QR code** scritta (es. `Lascia una recensione`), **Frase sotto**, **Posizione del QR · in basso** = **Destra** → **SALVA MODULI**. Il **tavolo 44** di CAS-09 aperto.
- **Passi**:
  1. Telefono B: **P11** → **Cassa** → **Conto** → **Tavolo 44** → **Scontrino**.
  2. Telefono B: tocca la linguetta **◀** a destra → nel pannello **🛠️ STRUMENTI CASSA** controlla che **📱 Stampa QR Code** sia spuntato → tocca di nuovo la linguetta per chiudere.
  3. Telefono B: **STAMPA** → **📋 Stampa dettaglio ordine**.
  4. Inquadra il QR stampato con la fotocamera di un telefono.
  5. Telefono B: linguetta **◀** → togli la spunta a **📱 Stampa QR Code** → **STAMPA** → **📋 Stampa dettaglio ordine**.
- ✅ **Deve succedere**:
  - al passo 3 il QR è in basso a destra, con la frase **sotto** il QR;
  - la fotocamera legge il QR e propone il link/testo giusto;
  - al passo 5 lo scontrino esce **senza** QR.
- ❌ **Se non succede**: foto della stampa e screenshot (**P10**) del pannello **🛠️ STRUMENTI CASSA**.
- **Alla fine**: rimetti la spunta a **📱 Stampa QR Code**. Chiudi il **tavolo 44** con **P9**. A fine profilo **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-11 — Dividi conto**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1** (stampante cassa accesa per l'ultimo passo). Nessun tavolo aperto con il numero 45.
- **Passi — Alla romana**:
  1. Telefono A: **P6** per il **tavolo 45** con **3** adulti → **P7**: **Carbonara**, **Tagliata**, **Margherita**, **Acqua naturale** (uno ciascuno) → **INVIA 4 PIATTI**. Totale atteso: 6,00 + 11,00 + 18,00 + 7,00 + 2,00 = **€ 44,00**.
  2. Telefono B: **Cassa** → **Conto** → **Tavolo 45** → **Scontrino** → tocca **DIVIDI PER PAGANTI**.
  3. Telefono B: nella pagina **Dividi conto** controlla che sia evidenziato **Alla romana**; guarda **Persone che pagano** e **A testa**.
  4. Telefono B: sotto **Quanti pagano in contanti?** tocca **+** una volta (1 quota in contanti).
  5. Telefono B: tocca **Oppure scrivi un importo libero in contanti** → nel campo **Contanti (€)** scrivi `20`.
- **Passi — Per consumi**:
  6. Telefono B: in alto tocca **Per consumi**.
  7. Telefono B: **Persone che pagano**: usa **−**/**+** per avere **3** → tocca **GENERA** → nella finestra **Genera 3 paganti** tocca **GENERA PAGANTI**.
  8. Telefono B: con **👤 Pagante 1** selezionato spunta **Coperto A** (una riga) e **Carbonara** → tocca **CONFERMA PAGANTE** → **CONFERMA**.
  9. Telefono B: ora è selezionato **👤 Pagante 2**: spunta un **Coperto A** e **Tagliata** → **CONFERMA PAGANTE** → **CONFERMA**.
  10. Telefono B: **👤 Pagante 3**: spunta l'ultimo **Coperto A**, **Margherita** e **Acqua naturale** → **CONFERMA PAGANTE** → **CONFERMA**.
  11. Telefono B: tocca **STAMPA PAGANTI** → nella finestra **Stampa scontrini paganti** lascia spuntati tutti i paganti → **STAMPA SELEZIONATI**.
- ✅ **Deve succedere**:
  - al passo 3: **Totale € 44,00**, **Persone che pagano** già a **3** (adulti + bambini del tavolo), **A testa € 14,67** calcolato da solo (non c'è un pulsante GENERA in questa vista);
  - al passo 4: **💵 Contanti € 14,67 · 1 quota** e **💳 POS € 29,33 · 2 quote**: sommati fanno esattamente **€ 44,00** (il centesimo di arrotondamento lo assorbe il POS);
  - al passo 5: **Contanti € 20,00**, **POS € 24,00**, e sotto **Importo libero** / **Resto su POS**;
  - nella vista **Per consumi** ogni voce è una riga con la casella (es. **Coperto A — € 2,00**, **#10 Carbonara — € 11,00**); le voci già date a un altro pagante sono grigie con **[Pagante N]**;
  - sotto c'è il riepilogo **👤 PAGANTE 1 — € 13,00**, **👤 PAGANTE 2 — € 20,00**, **👤 PAGANTE 3 — € 11,00**, poi **Totale assegnato: € 44,00 · Totale conto: € 44,00** e **✅ Conto coperto al 100%** (finché manca qualcosa c'è **⚠️ Restano da assegnare: € …**);
  - escono 3 scontrini, uno per pagante, con le sue voci e il suo totale.
- ❌ **Se non succede**: screenshot (**P10**) della pagina **Dividi conto** e del riepilogo paganti.
- **Alla fine**: tocca **INDIETRO** per tornare alla Cassa (la divisione non cambia il conto). Chiudi il **tavolo 45** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-12 — CHIUDI CONTO** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda** (cameriere); Telefono B come **Titolare** in **Cassa**; Emulatore (o Telefono C) come **Preparazione** sullo schermo **Cucina**. Con solo due dispositivi: guarda lo schermo Cucina sul Telefono B prima di passare a Titolare (P3).
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con il numero 46.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 46** con **2** adulti → **P7**: **Carbonara** e **Patate al forno** → **INVIA 2 PIATTI**.
  2. Telefono A: tocca **📣 Chiama portata o piatti** → tocca **P2 · Primi** (chiama la Carbonara).
  3. Emulatore: **P8** → **Cucina** → controlla che la card **T 46** ci sia, con la striscia **📣 1° CHIAMATA · hh:mm**.
  4. Telefono A: **resta dentro il tavolo 46** (non uscire).
  5. Telefono B: **Cassa** → **Conto** → **Tavolo 46** → **Scontrino** → **CHIUDI CONTO**.
  6. Telefono B: nella finestra **Chiusura Conto · Tavolo 46** leggi **Totale da incassare: € …** → tocca **CHIUDI CONTO**.
  7. Telefono A: guarda lo schermo; poi prova ad aggiungere un piatto e a toccare **INVIA**.
  8. Telefono A: torna all'elenco dei tavoli e guarda i chip in alto.
  9. Emulatore: guarda la scheda **Per tavolo** e la scheda **Produzione**.
  10. Telefono B: tocca la scheda **Storico**.
- ✅ **Deve succedere**:
  - il tavolo 46 sparisce dalla Cassa (**Aperti (N)** scende di 1);
  - sul Telefono A il tavolo **non ricompare**: se il cameriere prova a salvare compare la finestra **Tavolo chiuso** con **Il tavolo è stato chiuso in cassa: le modifiche non inviate non sono state salvate.** → **HO CAPITO**; il chip **46** non c'è più;
  - sullo schermo **Cucina** spariscono tutti i piatti del tavolo 46 e la sua chiamata **📣**;
  - se durante l'invio era comparsa **🖨️ Comanda NON stampata** e avevi proseguito senza stampare, la comanda del tavolo 46 non è più nella coda di ristampa (tocca il pallino della stampante accanto al titolo **Cucina** per vedere la coda);
  - nello **Storico** della Cassa c'è il tavolo 46, sotto **☀️ PRANZO** o **🌙 CENA**, con il suo importo.
- ❌ **Se non succede**: screenshot (**P10**) del Telefono A e dello schermo Cucina dopo la chiusura; annota l'ora.
- **Alla fine**: niente (il tavolo è già chiuso).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-13 — Storico conti**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1** (stampante cassa accesa); oggi hai già chiuso alcuni conti (es. nei casi precedenti); meglio se almeno uno aperto a pranzo (entro le 17:00) e uno a cena.
- **Passi**:
  1. Telefono B: **Cassa** → tocca la scheda **Storico** (si apre la pagina **Storico conti** su **Oggi**).
  2. Telefono B: guarda **Incasso oggi**, **Pranzo**, **Cena** e le card dei tavoli. Tocca una card.
  3. Telefono B: tocca **Ieri**, poi **Tutti**.
  4. Telefono B: tocca **Periodo** → tocca **Dal** e scegli la data di ieri → tocca **Al** e scegli oggi → **CERCA**.
  5. Telefono B: tocca **STAMPA STORICO** → nella finestra **Stampa storico selezionato** tocca **CONFERMA**.
- ✅ **Deve succedere**:
  - su **Oggi**: **Incasso oggi € X**, **Pranzo € P**, **Cena € C**, con **P + C = X**; un tavolo va a Pranzo o a Cena secondo l'**ora di apertura**;
  - le card sono divise in **☀️ PRANZO · N TAVOLI** e **🌙 CENA · N TAVOLI**; ogni card mostra numero del tavolo, adulti, **data · Pranzo/Cena · apertura → chiusura · 🕒 Invio: …** e l'importo;
  - toccando una card si apre **Dettaglio Tavolo N** con le voci e **TOTALE PAGATO: € …** (chiudi con **CHIUDI**);
  - con **Ieri**, **Tutti** e **Periodo** la scritta diventa **Incasso ieri**, **Incasso totale**, **Incasso periodo** e l'elenco cambia di conseguenza;
  - dopo **CONFERMA** compare **Stampa storico inviata!** ed esce la stampa di quello che vedi a schermo.
- ❌ **Se non succede**: screenshot (**P10**) della pagina **Storico conti**.
- **Alla fine**: tocca **INDIETRO**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-14 — CHIUDI SERVIZIO**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con il numero 50.
- **Passi**:
  1. Telefono A: **P6** per aprire il **tavolo 50** con **2** adulti (anche senza piatti).
  2. Telefono B: **Cassa** → tocca **CHIUDI SERVIZIO** in alto a destra.
  3. Telefono B: leggi la finestra; prova a toccare **CHIUDI SERVIZIO** in basso; poi tocca **ANNULLA**.
  4. Telefono B: chiudi il **tavolo 50** con **P9** (se è vuoto puoi anche annullarlo dalla Comanda con **🗑️ Annulla**). Controlla che non ci siano altri tavoli aperti (**Aperti (0)**).
  5. Telefono B: tocca di nuovo **CHIUDI SERVIZIO** → lascia spuntato **Salva anche il file di riepilogo (.txt) come oggi** → tocca **CHIUDI SERVIZIO** in basso.
- ✅ **Deve succedere**:
  - la finestra **Chiudi servizio** mostra la data, il servizio (**Pranzo** o **Cena**) con le fasce, la spiegazione **Ogni tavolo va a Pranzo se è stato aperto entro le …**, i riquadri **Presenze** (N, **adulti · bambini**) e **Incasso** (€, **N tavoli · € … a pers.**);
  - con il tavolo 50 aperto c'è il riquadro rosso **Impossibile chiudere il servizio. Tavolo 50 ancora aperto: chiudi prima il suo conto.** e il pulsante **CHIUDI SERVIZIO** è grigio e non fa nulla: nessun tavolo aperto viene perso;
  - senza tavoli aperti, **CHIUDI SERVIZIO** funziona: compare **Servizio chiuso con successo!** e la finestra **📁 Giornata Salvata!** con **File salvato con data e orario in: Download/ordini/Chiusura_….txt** (su Android 8 e 9 il percorso è quello della cartella dell'app, es. `/storage/emulated/0/Android/data/…/files/Download/ordini/…`);
  - il file si apre dall'app **File** del telefono → **Download** → **ordini** e contiene il riepilogo della giornata;
  - i conti chiusi restano nello **Storico** (la chiusura del servizio non cancella nulla).
- ❌ **Se non succede**: screenshot (**P10**) della finestra. Se invece di **📁 Giornata Salvata!** compare un messaggio che inizia con **Errore:**, fotografalo e annota il modello di telefono e la versione di Android: è un KO.
- **Alla fine**: niente.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-15 — TOT. REALE / CONSUMI PER PAGANTI**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: profilo **C1**. Nessun tavolo aperto con il numero 47.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 47** con **2** adulti → **P7**: **Carbonara** e **Tagliata** → **INVIA 2 PIATTI**. Totale atteso: 4,00 + 11,00 + 18,00 = **€ 33,00**.
  2. Telefono B: **Cassa** → **Conto** → **Tavolo 47** → **Scontrino** → tocca **TOT. REALE**.
  3. Telefono B: nella finestra **Sconto / Totale effettivo · Tavolo 47** leggi **Prezzo calcolato: € 33,00** → scrivi `30` → **APPLICA SCONTO**.
  4. Telefono B: guarda il riquadro dei totali.
  5. Telefono B: tocca **CONSUMI PER PAGANTI**: guarda il titolo, il totale e i prezzi delle voci → **INDIETRO**.
  6. Telefono B: tocca **DIVIDI PER PAGANTI**: guarda il **Totale** e **A testa** → **INDIETRO**.
  7. Telefono B: **TOT. REALE** → **RIMUOVI SCONTO**.
- ✅ **Deve succedere**:
  - dopo **APPLICA SCONTO** compare **Sconto applicato!**; il riquadro dice **Totale scontato € 30,00** e **Alla romana € 15,00 a testa**;
  - in **CONSUMI PER PAGANTI** il titolo è **Tavolo 47 · Sconto 9,1%**, il totale **€ 30,00**, e ogni voce mostra il prezzo scontato e quello di listino, es. **Carbonara — € 10,00 (Listino: € 11,00)**;
  - in **DIVIDI PER PAGANTI** il **Totale** è **€ 30,00** e **A testa € 15,00**;
  - dopo **RIMUOVI SCONTO** il riquadro torna a **Totale € 33,00**, **Alla romana € 16,50 a testa**.
- ❌ **Se non succede**: screenshot (**P10**) dei totali nelle tre viste.
- **Alla fine**: chiudi il **tavolo 47** con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______


**CAS-16 — Pulsanti dello Scontrino tutti uguali** *(operazioni 1.57, passo 1)*
- **Dove**: 🖥️ emulatore, 📱 telefono piccolo e tablet.
- **Passi**: come la prova **1.57**, passo 1, con e senza **Stampante cassa** (Root). Passa più volte tra **Ordine dettagliato** e **Scontrino**.
- ✅ **Deve succedere**: nello Scontrino 3 righe da 2 pulsanti alti uguali, a metà riga, testo uguale e nessuna scritta tagliata; senza stampante cassa **TOT. REALE** occupa la riga intera; in Ordine dettagliato INDIETRO / AGGIUNGI / SALVA come prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-17 — Numero dei paganti scritto a mano** *(operazioni 1.57, passi 2–5)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.57**. In più: dopo aver generato 3 paganti e assegnato voci, torna alla Cassa e riapri **CONSUMI PER PAGANTI** sullo stesso tavolo e su un altro tavolo; passa da Consumi ad Alla romana con il pulsante in alto e viceversa.
- ✅ **Deve succedere**: ogni volta il campo riparte vuoto con il suggerimento dei coperti e nessun pagante creato; nessuna voce resta assegnata dalla volta prima; la quota alla romana compare solo dopo aver scritto il numero.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-18 — Alla romana "Solo adulti"** *(operazioni 1.58)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.58**. In più: tavolo con bambini **esentati** (non pagano): la spunta non compare; Root con **Bambini** spento: la spunta non compare e la quota è sugli adulti; tavolo con **0 adulti** e 2 bambini: la quota è sui bambini.
- ✅ **Deve succedere**: spunta solo con bambini da pagare; accesa ogni volta che si cambia tavolo; card e riepilogo sempre uguali; nessun cambiamento su totale, scontrino stampato e chiusura conto.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-19 — Scontrino e storico condivisi in PDF** *(operazioni 1.59, passi 1, 6 e 7)*
- **Dove**: 📱 telefono vero con WhatsApp; ripeti con stampante cassa da **58 mm** e da **80 mm**.
- **Passi**: come la prova **1.59**, passi 1, 6 e 7. In più: logo a sinistra, al centro e affiancato al nome (Root, Scontrino, logo e QR); senza logo; scontrino con oltre 100 voci; apri il PDF anche su un PC.
- ✅ **Deve succedere**: il PDF segue la larghezza della carta (più stretto a 58 mm), con logo e QR nella posizione scelta, il nome del locale e le righe in colonna; i documenti lunghi vanno su più pagine numerate, spezzate tra una riga e l'altra (mai a metà del logo o del QR); anche **CONDIVIDI STORICO** è un PDF; si apre con un tocco su WhatsApp e sul PC.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-20 — Stampa o condividi per ogni pagante** *(operazioni 1.59, passi 2–5)*
- **Dove**: 📱 telefono vero con stampante cassa e WhatsApp.
- **Passi**: come la prova **1.59**, passi 2–5. In più: con lo sconto applicato (**TOT. REALE**) controlla che gli importi dei paganti siano scontati; QR spento nella finestra.
- ✅ **Deve succedere**: per ogni pagante si può scegliere stampa o condivisione; il PDF e la stampa hanno le stesse righe e lo stesso totale; con QR spento il QR non c'è né in stampa né nel PDF.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-21 — Modifiche a catena in Cassa** *(operazioni 1.69)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.69**. In più: catena di 3 modifiche (A → B → C → D); catena e poi eliminazione del piatto finale; un tavolo aperto **prima** di questo aggiornamento con una catena.
- ✅ **Deve succedere**: si vedono solo il piatto di partenza (sostituito) e quello finale con "Sostituisce: <piatto di partenza>"; i passaggi intermedi non compaiono; totali, scontrino, divisione e chiusura identici a prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-22 — Coperti, bambini e saletta: +1 / −1 in Cassa** *(operazioni 1.70)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.70**. In più: opzione bambini **spenta** dalla Root (la riga bambini non c'è); prezzo dei bambini a 0 (la riga non c'è se nessuno l'ha segnato); cameriere che cambia i coperti dopo un +1 della Cassa; divisione **Alla romana** e **Per coperti** dopo i cambi; Report comande e statistiche coperti a fine giornata.
- ✅ **Deve succedere**: +1 e poi −1 riporta sempre al numero di partenza; il "non pagato" compare solo quando non ci sono più coperti aggiunti in cassa; divisioni, scontrino, report e statistiche usano i numeri aggiornati; i tavoli aperti prima dell'aggiornamento funzionano come prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**CAS-23 — ↩ ANNULLA in Ordine dettagliato** *(operazioni 1.71)*
- **Dove**: 🖥️ emulatore; ripeti con 📱 due telefoni veri in Cassa sullo stesso tavolo.
- **Passi**: come la prova **1.71**. In più: detrazione di un ingrediente applicata e tolta; sconto rimosso e poi ANNULLA; ANNULLA senza rete (deve dare l'errore di salvataggio e restare annullabile); due telefoni in Cassa: modifica sul primo, ANNULLA sul secondo (non ha niente da annullare).
- ✅ **Deve succedere**: si annulla solo ciò che ha fatto questa Cassa, al massimo 20 passi, dal più recente; un passo cambiato nel frattempo da altri non si applica e lo dice; i piatti del cameriere non si perdono; il magazzino torna giusto solo se l'aggiunta era stata scalata; il Report comande segue l'annullamento. Il **peso** non è nell'annulla: si corregge riscrivendolo.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______
**CAS-24 — PDF condivisi: immagine, colonne, aggiunte, nomi lunghi, "Copia non fiscale"** *(operazioni 1.72)*
- **Dove**: 📱 telefoni veri (uno con tema caratteri, uno senza), stampanti 58 e 80 mm; 🖥️ emulatore.
- **Passi**: come la prova **1.72**. In più: Condividi storico conti (più pagine); CONDIVIDI dalla stampa cassa in pausa o in errore; piatto a peso con aggiunte; piatto con una rimozione a prezzo; logo e QR attivi; carta 58 e 80 mm; apri i PDF su WhatsApp, Gmail e su PC.
- ✅ **Deve succedere**: PDF uguale alla carta, colonne dritte, logo e QR al loro posto, più pagine numerate; nessun testo selezionabile; aggiunte su righe proprie anche per pagante; nomi lunghi a capo senza tagli; totali identici a prima; "COPIA NON FISCALE" solo con la spunta; nome file con data e ora fino ai secondi.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______
**CAS-25 — Consumi per paganti: GENERA, schede, ÷, pagati, CHIUDI CONTO** *(operazioni 1.76)*
- **Dove**: 🖥️ emulatore; 📱 telefono vero piccolo e tablet.
- **Passi**: come la prova **1.76**, passi 1–5, 7, 9, 10, 12. In più: tavolo con bambini e saletta (coperti "Coperto A…", "Bambino…"); piatto a peso; piatto con aggiunte; un piatto aggiunto in Comanda **mentre** la pagina è aperta (rientrando: avviso e ripartenza); 2, 5, 15 e 20 paganti; GENERA di nuovo con voci assegnate o pagati (chiede conferma); ÷ su un coperto; più di 4 paganti nel Riepilogo (fisarmonica, Apri tutti / Chiudi tutti); rotazione dello schermo.
- ✅ **Deve succedere**: prima di GENERA solo "Persone che pagano"; le voci divise fanno somma esatta (resto all'ultimo); un pagante pagato non si può modificare finché non si fa Riapri; CHIUDI CONTO solo con tutti pagati e tutte le voci assegnate; la divisione non cambia i dati del tavolo (tranne "Togli lo sconto" e la chiusura); il pagante scelto è sempre visibile al centro.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______
**CAS-26 — Sconto solo nel Riepilogo, 3 modi, riga SCONTO sugli scontrini** *(operazioni 1.76)*
- **Dove**: 🖥️ emulatore; 📱 telefono vero con stampante cassa 58 o 80 mm.
- **Passi**: come la prova **1.76**, passi 5, 6, 8, 11. In più: sconto con **maggiorazione** (totale più alto del conto); sconto automatico del menu (la scelta "Togli" non c'è, c'è la nota); Parti uguali con un pagante che ha consumato meno della sua parte di sconto; voci non tutte assegnate; stampa su carta del pagante e del conto intero; Alla romana con sconto.
- ✅ **Deve succedere**: in Da assegnare e Tutte prezzi di listino e nessuno sconto in alto; nel Riepilogo la somma dei "Da pagare" è uguale al totale del tavolo al centesimo in ogni modo; con la maggiorazione tutti pagano la stessa percentuale in più; nessuno ha uno sconto più grande di quello che ha consumato (il resto va agli altri); la riga **SCONTO** compare solo con sconto **e** spunta del titolare accesa, mai "(parti uguali)"; Togli lo sconto si annulla con ↩ ANNULLA.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______
### C.6 Stampanti (STA)

Questo gruppo comprende anche il Blocco 7. Le prove da STA-01 a STA-09 si fanno con il Titolare → **Configurazione** → **Stampanti**. Le prove da STA-10 a STA-22 si fanno durante il servizio (Comanda, schermi di reparto, Cassa).

#### Prima di cominciare il gruppo STA (leggi tutto una volta)

**Quale telefono usare**
- **Serve un telefono vero** (collegato al Wi-Fi del locale, lo stesso della stampante; non i dati mobili, non la rete "Ospiti") per: **STA-04** (ricerca stampanti in rete), **STA-BT** (Bluetooth), **STA-09** (presso il ristorante) e per **tutte le prove in cui devi guardare il foglio stampato** (STA-05, STA-06, STA-07 con stampante vera, STA-10, STA-12, STA-13, STA-15, STA-16, STA-18 deviazione, STA-19, STA-20, STA-22).
- **L'emulatore va bene** per: STA-01, STA-02, STA-03 (con un avviso in più, vedi sotto), STA-07 (variante PDF), STA-08, STA-11, STA-14, STA-17, la parte "pausa" di STA-18, STA-21 (guardando i pallini).
- Sull'emulatore, sotto il campo IP compare quasi sempre l'avviso **⚠️ Attenzione: il telefono è sulla rete 10.0.2.x, la stampante su 192.168.1.x. Probabilmente non si vedono…**: è normale (l'emulatore ha una rete tutta sua). Non è un KO.

**Cosa annotare prima (su carta)**
- L'**IP vero** della stampante termica di rete (Sezione 0.5 e Blocco 7), per esempio `192.168.1.200`. Se non lo sai: spegni la stampante, tieni premuto il tasto **FEED** (avanzamento carta) e riaccendila tenendolo premuto 3 secondi: su quasi tutti i modelli esce un foglio di auto-test con scritto l'indirizzo IP.
- Un **IP inesistente** con gli stessi primi tre numeri dell'IP vero e l'ultimo numero `250` (es. IP vero `192.168.1.200` → IP inesistente `192.168.1.250`; IP vero `192.168.0.100` → `192.168.0.250`).
- La larghezza della carta della tua stampante (**58 mm** o **80 mm**: misura il rotolo).

**Procedure di questo gruppo (le citiamo nei passi)**
- **ST-A — Aprire la pagina Stampanti**: Telefono come **Titolare** (procedura **P3**) → tocca **Configurazione** → tocca **Stampanti** (sotto c'è scritto, per esempio, **Cucina, Griglia, Cassa (Wi-Fi / Bluetooth)**). Esito: titolo **Stampanti**, un pulsante **📋 Coda ristampe (vuota)** e una card per ogni stampante prevista dalla Root (**Cucina**, **Griglia**, **Pizza**, **Cassa**). Se la card **Stampanti** non c'è in Configurazione, la Root non ha acceso nessuna stampante: controlla il profilo (Sezione 0.3).
- **ST-B — Scrivere l'IP di una stampante e salvarlo**: procedura **ST-A** → sulla card del reparto (es. **Griglia**) tocca **Modifica** → si apre sotto il riquadro **Modifica stampante Griglia** → in **Tipo di stampante** deve essere scelto **Termica (58/80mm)** → in **Formato carta termica** scegli la larghezza del tuo rotolo (**58 mm (32 col.)** o **80 mm (48 col.)**) → tocca il campo **Indirizzo IP Wi-Fi / LAN e Porta** (quello con scritto in grigio **Es. 192.168.1.200**), cancella quello che c'è e scrivi l'IP indicato nel passo → nel campo piccolo a destra deve esserci **9100** → scorri in fondo e tocca **SALVA TUTTE** → nella finestra **Salva configurazione stampanti** tocca **SALVA TUTTE**. Esito: in alto il messaggio **Tutte le stampanti sono state salvate!** e sulla card il badge verde **PRONTA** con scritto, per esempio, **Termica 80 mm · Wi-Fi 192.168.1.200**.
- **Configurazione standard di prova (CSP)**: con la procedura **ST-B** metti l'**IP vero** su **Cucina**, su **Griglia** e su **Cassa** (con una sola stampante, tutti e tre i reparti stampano sullo stesso apparecchio: ogni foglio dice in alto **REPARTO: CUCINA** o **REPARTO: GRIGLIA**, così li distingui). Ogni volta che una prova dice "rimetti la CSP", rifai questo.

**Come simulare i guasti senza rovinare nulla**
- **Carta finita**: apri il coperchio della stampante (di solito un tasto o una leva sul davanti), **sfila il rotolo senza tagliarlo** e appoggialo sul tavolo, richiudi il coperchio vuoto. Per rimettere: riapri, inserisci il rotolo con la carta che esce **dal basso verso di te**, lascia fuori 2–3 cm di carta, chiudi premendo fino al **clic**. Non tirare la carta con forza e non toccare la striscia nera dentro (la testina, può essere calda).
- **Coperchio aperto**: apri solo il coperchio, lascia il rotolo dentro. Per rimettere: chiudi fino al clic.
- **Stampante spenta**: usa l'interruttore della stampante (non staccare la spina mentre sta stampando). Per rimettere: riaccendi e **aspetta 30 secondi** prima di provare (la stampante deve riprendere il suo IP dal router).
- **Stampante "rotta" senza toccarla**: con la procedura **ST-B** scrivi sul reparto l'**IP inesistente** (es. `192.168.1.250`). Prima controlla che sia davvero libero: nel riquadro di modifica tocca **🔌 Prova connessione** → deve uscire **❌ Stampante non raggiungibile** (se invece esce **✅ Stampante raggiungibile**, quel numero è usato da un altro apparecchio: prova `.249`, `.248`…). Per rimettere: procedura **ST-B** con l'IP vero.
- **Internet assente (solo STA-22)**: stacca **solo** il cavo che va dal router alla presa del telefono/fibra (il cavo "Internet" o "WAN", spesso di colore diverso o con la presa separata). **Non** spegnere il router e **non** toccare il cavo della stampante. Per rimettere: ricollega lo stesso cavo nella stessa presa e aspetta 2–3 minuti che la luce "Internet" del router torni fissa.
- In nessun caso serve aprire la stampante con attrezzi, staccare cavi interni o cambiare le impostazioni del router.

---

**STA-01 — Card dei reparti**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A (anche l'emulatore) come **Titolare**.
- **Prima di iniziare**: profilo **C1** (Sezione 0.3): Cucina + griglia, **+ Reparto Pizza** spento, Stampante cucina e Stampante griglia accese, Stampante cassa accesa.
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare**.
  2. Tocca **Configurazione**. Guarda la card **Stampanti** e leggi la scritta piccola sotto il titolo.
  3. Tocca **Stampanti**.
  4. Scorri la pagina dall'alto in basso e annota quali card ci sono e cosa c'è scritto su ognuna.
  5. Tocca **‹** in alto a sinistra per uscire.
- ✅ **Deve succedere**:
  - al passo 2, sotto **Stampanti** c'è **Cucina, Griglia, Cassa (Wi-Fi / Bluetooth)**;
  - al passo 4, in C1 ci sono le card **Cucina** (👨‍🍳), **Griglia** (🔥), **Cassa** (💶) e **nessuna** card **Pizza**;
  - ogni card ha i pulsanti **Stampa di prova** e **Modifica**;
  - una stampante mai configurata ha la scritta **Nessuna stampante scelta** e il badge grigio **DA CONFIGURARE**; una già configurata ha il badge verde **PRONTA**;
  - negli altri profili: **C2** (solo cucina, stampante cucina spenta) solo **Cassa**; **C3** (solo griglia) **Griglia** e **Cassa**; **C6** (solo pizza) **Pizza** e **Cassa**; **C9** (cucina + griglia + pizza) **Cucina**, **Griglia**, **Pizza** e **Cassa**.
- ❌ **Se non succede**: screenshot (procedura **P10**) della pagina Stampanti (anche più screenshot scorrendo) e della card in Configurazione. Annota il profilo.
- **Alla fine**: niente da rimettere.
- **Ripeti in**: C2, C3, C6, C9.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-02 — IP e porta**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A (anche l'emulatore) come **Titolare**.
- **Prima di iniziare**: profilo **C1**; hai annotato l'IP vero della stampante.
- **Passi**:
  1. Telefono A: procedura **ST-A**.
  2. Sulla card **Cucina** tocca **Modifica**. Sotto si apre il riquadro **Modifica stampante Cucina**.
  3. In **Tipo di stampante** tocca **Termica (58/80mm)**.
  4. In **Formato carta termica** tocca **80 mm (48 col.)** (o **58 mm (32 col.)** se il tuo rotolo è da 58).
  5. Tocca il campo **Indirizzo IP Wi-Fi / LAN e Porta** (scritta grigia **Es. 192.168.1.200**) e scrivi un IP sbagliato: `192.168.1` (solo tre numeri). Guarda la riga che compare subito sotto il campo.
  6. Lascia l'IP sbagliato, scorri in fondo e tocca **SALVA TUTTE**.
  7. Tocca **HO CAPITO** per chiudere l'avviso.
  8. Torna al campo IP, cancella tutto e scrivi l'**IP vero**. Controlla che nel campo piccolo a destra ci sia `9100`. Guarda di nuovo la riga sotto il campo.
  9. Tocca **SALVA TUTTE** → nella finestra **Salva configurazione stampanti** leggi il riepilogo e tocca **SALVA TUTTE**.
- ✅ **Deve succedere**:
  - al passo 5, sotto il campo, in rosso: **❌ L'indirizzo IP deve avere 4 numeri separati da punti (es. 192.168.1.200).**;
  - al passo 6 compare la finestra **Indirizzo CUCINA non valido** con lo stesso motivo e la frase **Correggi l'IP (es. 192.168.1.200) e la porta (di solito 9100).** e **non** si salva nulla;
  - al passo 8, sotto il campo, in verde **✅ Indirizzo valido, nella stessa rete del telefono (…)** (sull'emulatore invece l'avviso arancione **⚠️ Attenzione: il telefono è sulla rete …**, che è normale);
  - al passo 9 il riepilogo dice per esempio **• CUCINA: WIFI [192.168.1.200:9100]**; dopo la conferma compare in alto **Tutte le stampanti sono state salvate!**, il riquadro di modifica si chiude e la card **Cucina** mostra il badge verde **PRONTA** e la scritta **Termica 80 mm · Wi-Fi 192.168.1.200** (con il tuo IP).
- ❌ **Se non succede**: screenshot della riga sotto il campo IP e della card dopo il salvataggio. Se un IP sbagliato viene salvato, fermati e mandami lo screenshot.
- **Alla fine**: lascia la Cucina con l'IP vero. Con la stessa procedura (**ST-B**) metti l'IP vero anche su **Griglia** e **Cassa**: così hai la **Configurazione standard di prova (CSP)** che serve alle prove successive.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-03 — Prova connessione** *(ex 1.8)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (meglio un telefono vero; sull'emulatore la prova funziona ma compare l'avviso sulla rete 10.0.2.x).
- **Prima di iniziare**: CSP (Cucina con l'IP vero, vedi STA-02); stampante **accesa** e con la carta.
- **Passi**:
  1. Telefono A: procedura **ST-A** → sulla card **Cucina** tocca **Modifica**.
  2. Sotto il campo IP tocca **🔌 Prova connessione**. Aspetta la finestra (pochi secondi).
  3. Leggi la finestra e tocca **CHIUDI**.
  4. Spegni la stampante (interruttore).
  5. Tocca di nuovo **🔌 Prova connessione** e aspetta: può servire fino a circa 15 secondi (l'app prova 3 volte).
  6. Leggi la finestra e tocca **CHIUDI**.
  7. Cambia l'IP nel campo con l'**IP inesistente** (es. `192.168.1.250`) **senza** salvare, e tocca **🔌 Prova connessione**. Aspetta.
  8. Leggi la finestra e tocca **CHIUDI**.
- ✅ **Deve succedere**:
  - al passo 2 compare in alto **🔌 Prova di connessione a 192.168.1.200:9100...** e poi la finestra **✅ Stampante raggiungibile** con **Risponde in N ms (…)** e, sotto, una di queste righe: **✅ Carta OK, coperchio chiuso.** oppure **Carta: stato sconosciuto (la stampante non risponde ai comandi di stato…)** se la stampante non sa dire lo stato della carta;
  - ai passi 5 e 7 compare la finestra **❌ Stampante non raggiungibile** con la spiegazione **La stampante non risponde. 1) Controlla che sia accesa (luce verde). 2) Controlla che il telefono sia collegato al Wi-Fi del locale e non ai dati mobili. 3) Spegni e riaccendi la stampante, attendi 30 secondi. 4) Premi RIPROVA.**, una riga **Dettaglio: …** e i pulsanti **🔎 CERCA STAMPANTI IN RETE** e **CHIUDI**;
  - l'app non si blocca e non si chiude da sola in nessun passo.
- ❌ **Se non succede**: screenshot della finestra. Se l'app si chiude o resta bloccata più di 30 secondi, annota l'ora e fermati.
- **Alla fine**: tocca **INDIETRO** in fondo alla pagina **senza** salvare (così resta l'IP vero salvato prima) → riaccendi la stampante e aspetta 30 secondi. Riapri **ST-A** → **Modifica** su Cucina e controlla che il campo IP mostri di nuovo l'IP vero; se no, procedura **ST-B** con l'IP vero.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-04 — Cerca stampanti in rete** *(ex 7.5, solo su telefono vero)*
- **Dove**: 📱 serve un **telefono vero** (l'emulatore ha una rete tutta sua e non trova le stampanti del locale).
- **Telefoni e ruoli**: **telefono vero** (non l'emulatore) come **Titolare**, collegato al Wi-Fi del locale (lo stesso router della stampante).
- **Prima di iniziare**: CSP; stampante accesa.
- **Passi**:
  1. Telefono vero: procedura **ST-A** → sulla card **Cucina** tocca **Modifica**.
  2. Annota l'IP che c'è nel campo. Poi cancella il campo IP (lascialo vuoto). Controlla che la porta sia `9100`.
  3. Tocca **🔎 Cerca stampanti in rete**. Aspetta: in alto compare **🔎 Ricerca stampanti sulla porta 9100 (circa 5 secondi)...**; la ricerca può durare fino a 20 secondi.
  4. Nella finestra **Stampanti trovate in rete** tocca la riga **🖨️ 192.168.1.200:9100 → usa questo** (con il tuo IP).
  5. Guarda il campo IP.
  6. Tocca **SALVA TUTTE** → **SALVA TUTTE**.
- ✅ **Deve succedere**:
  - la finestra **Stampanti trovate in rete** ha sotto il titolo **Telefono: 192.168.1.xx · porta 9100** e almeno una riga con l'IP della tua stampante;
  - toccandola la finestra si chiude, compare **IP 192.168.1.200 inserito: premi Prova connessione e poi SALVA.** e il campo IP è compilato;
  - dopo il salvataggio la card Cucina è **PRONTA** con lo stesso IP di prima.
- ❌ **Se non succede**: screenshot della finestra di ricerca. Se esce **Nessun dispositivo con la porta 9100 aperta…**, controlla che il telefono sia sul Wi-Fi giusto (non "Ospiti") e ripeti una volta. Se esce **Ricerca non possibile** con **Il telefono non è collegato al Wi-Fi del locale…**, il telefono è sui dati mobili: collegalo al Wi-Fi e ripeti.
- **Alla fine**: se il campo IP non è tornato all'IP annotato al passo 2, procedura **ST-B** con l'IP vero.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-05 — Stampa di prova e € / lettere accentate** *(ex 1.16)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Titolare** (serve vedere il foglio).
- **Prima di iniziare**: CSP; stampante accesa, con la carta.
- **Passi**:
  1. Telefono vero: procedura **ST-A** → sulla card **Cucina** tocca **Modifica**.
  2. Sotto i pulsanti della connessione trovi la casella **Stampa € e lettere accentate (à è ì ò ù)**. Controlla che abbia la spunta (se non ce l'ha, toccala).
  3. Tocca la **ℹ️** a destra di quella casella. Leggi la finestra **€ e lettere accentate** e tocca **HO CAPITO**.
  4. Scorri in alto fino alla card **Cucina** e tocca **Stampa di prova**.
  5. Leggi la finestra che compare e tocca **HO CAPITO**. Guarda il foglio uscito.
  6. Torna al riquadro di modifica di Cucina e **togli** la spunta a **Stampa € e lettere accentate (à è ì ò ù)** (il cambio si salva subito).
  7. Tocca di nuovo **Stampa di prova** sulla card **Cucina** → **HO CAPITO**. Guarda il secondo foglio.
- ✅ **Deve succedere**:
  - al passo 3 la spiegazione dice di lasciarla **ACCESA**, di guardare la riga **«Caratteri»** della stampa di prova e di spegnerla solo se escono simboli strani;
  - al passo 5 la finestra **✅ Stampa di prova CUCINA** dice **La stampa è stata inviata e verificata.** (oppure **(non verificata dai sensori)**) e **Controllo stato: …**;
  - primo foglio: righe di `=`, **TEST STAMPANTE CUCINA**, **Formato scelto: TERMICA_80** (o TERMICA_58), **Caratteri: àèéìòù ÀÈÉ € 12,50** con le lettere accentate e il simbolo € **corretti**, **Collegamento OK!**;
  - secondo foglio (spunta tolta): la riga diventa **Caratteri: a'e'e'i'o'u' A'E'E' EUR 12,50** (accenti sostituiti dall'apostrofo, € scritto **EUR**).
- ❌ **Se non succede**: foto dei due fogli (con la riga Caratteri leggibile) e screenshot della finestra. Se al passo 5 esce **Stampante non salvata**, la Cucina non è stata salvata: rifai STA-02.
- **Alla fine**: **rimetti la spunta** a **Stampa € e lettere accentate (à è ì ò ù)** (a meno che il primo foglio avesse simboli strani: in quel caso lasciala tolta e annotalo nelle Note).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-06 — Controllo carta/coperchio**
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Titolare**.
- **Prima di iniziare**: CSP; stampante accesa, con la carta.
- **Passi**:
  1. Telefono vero: procedura **ST-A**.
  2. Sulla card **Cucina** tocca **Stampa di prova** → leggi la riga **Controllo stato: …** nella finestra → **HO CAPITO**.
  3. Tocca **Modifica** su Cucina e guarda la casella **Controllo carta/coperchio (rilevato con la stampa di prova)**: annota se ha la spunta.
  4. Simula la **carta finita** (vedi "Come simulare i guasti": sfila il rotolo e richiudi il coperchio).
  5. Tocca **Stampa di prova** sulla card **Cucina**. Aspetta la finestra.
  6. Leggi e tocca **CHIUDI**.
  7. Rimetti il rotolo. Ora apri soltanto il coperchio (carta dentro).
  8. Tocca **Stampa di prova** sulla card **Cucina** → leggi → **CHIUDI**.
- ✅ **Deve succedere**:
  - al passo 2, se la stampante sa dire lo stato: **Controllo stato: supportato: carta e coperchio verranno controllati.** e al passo 3 la casella **ha** la spunta (messa da sola). Se la stampante non lo sa dire: **Controllo stato: non supportato: disattivato (stampa senza verifica).** e la casella è **senza** spunta;
  - **solo se supportato**: al passo 5 compare la finestra **❌ Stampa di prova CUCINA non riuscita** con **Motivo: Carta finita** e i passi **Carta finita. 1) Apri il coperchio. 2) Inserisci un rotolo nuovo con la carta che esce dal basso verso di te. 3) Chiudi il coperchio fino al clic. 4) Premi RIPROVA.**; al passo 8 **Motivo: Coperchio aperto** con **Il coperchio della stampante è aperto. Chiudilo premendo fino al clic e premi RIPROVA.**;
  - se non supportato: ai passi 5 e 8 la stampante non segnala nulla (nessun foglio, finestra di "inviata"): è il comportamento atteso, scrivi "non supportato" nelle Note.
- ❌ **Se non succede**: screenshot delle finestre e annota la marca/modello della stampante.
- **Alla fine**: chiudi il coperchio fino al clic con il rotolo dentro; fai una **Stampa di prova** su Cucina e controlla che esca il foglio.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-07 — Formati della stampante normale**: **Normale (A4/A5)** → Simula 58 / 80 mm, A5, A4.
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono A come **Titolare**. Con una stampante normale di rete (laser/inkjet con porta 9100): telefono vero. **Variante PDF senza stampante normale**: va bene anche l'emulatore.
- **Prima di iniziare**: CSP. Questa prova cambia la stampante **Cassa**: annota com'è adesso (es. **Termica 80 mm · Wi-Fi 192.168.1.200**).
- **Passi**:
  1. Telefono A: procedura **ST-A** → sulla card **Cassa** tocca **Modifica**.
  2. In **Tipo di stampante** tocca **Normale (A4/A5)**. Compare **Formato stampante normale** con 4 scelte: **Simula 58 mm (32 colonne)**, **Simula 80 mm (48 colonne)**, **Foglio A5 (14,8 × 21 cm)**, **Foglio A4 (21 × 29,7 cm)**. La parte Bluetooth sparisce.
  3. Tocca **Simula 58 mm (32 colonne)**.
  4. Campo IP: se hai una stampante normale di rete scrivi il suo IP; **variante PDF**: cancella il campo IP e lascialo vuoto.
  5. Tocca **SALVA TUTTE** → **SALVA TUTTE**. Guarda la card **Cassa**.
  6. Tocca **Stampa di prova** sulla card **Cassa**. Variante PDF: si apre la finestra **Stampa CASSA · servizio di stampa Android** con l'anteprima → tocca **🖨️ STAMPA / PDF** → nella schermata di stampa di Android scegli in alto **Salva come PDF** → tocca l'icona **PDF** → **Salva**.
  7. Ripeti i passi 1, 2, 5 e 6 scegliendo al passo 2 **Simula 80 mm (48 colonne)**, poi **Foglio A5 (14,8 × 21 cm)**, poi **Foglio A4 (21 × 29,7 cm)**.
  8. Dopo ogni salvataggio esci (**‹**) e rientra in **ST-A** → **Modifica** su Cassa: controlla che sia ancora selezionato il formato appena salvato.
- ✅ **Deve succedere**:
  - la card Cassa dopo il salvataggio mostra il badge **PRONTA** e, per esempio, **Normale 58 · Wi-Fi 192.168.1.210** oppure, senza IP, **Normale A4 · Sistema Android**;
  - riaprendo **Modifica** il formato salvato è ancora selezionato;
  - la stampa (o il PDF) ha il formato scelto: con "Simula 58" il testo è stretto (32 caratteri per riga), con "Simula 80" più largo (48), con A5 e A4 la pagina è del foglio indicato; in ogni foglio c'è la riga **Formato scelto: NORMALE_58 / NORMALE_80 / NORMALE_A5 / NORMALE_A4**.
- ❌ **Se non succede**: screenshot della card e del riquadro di modifica; foto del foglio o il PDF salvato.
- **Alla fine**: rimetti la Cassa com'era: **Modifica** su Cassa → **Termica (58/80mm)** → la tua larghezza → IP vero → **SALVA TUTTE** → **SALVA TUTTE**. Controlla che la card Cassa dica di nuovo **Termica … · Wi-Fi <IP vero>**. Se non hai né stampante normale né voglia di fare la variante PDF, segna **N/A**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-08 — Rimuovi**: **Rimuovi** su una stampante → conferma.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (anche emulatore); Telefono B come **Preparazione** sullo schermo **Griglia** (facoltativo, per vedere che l'ordine arriva).
- **Prima di iniziare**: profilo **C1**, CSP. Nessun tavolo **60** aperto.
- **Passi**:
  1. Telefono A: procedura **ST-A** → sulla card **Griglia** tocca **Modifica**.
  2. Nel riquadro **Modifica stampante Griglia**, in alto a destra, tocca **Rimuovi**.
  3. Nella finestra **Rimuovi Stampante GRIGLIA** (**Vuoi rimuovere la stampante configurata per GRIGLIA?**) tocca **RIMUOVI**.
  4. Guarda la card **Griglia**.
  5. Telefono A: torna alla Home (**‹** due volte) → procedura **P6** per aprire il **tavolo 60** con **2** adulti.
  6. Procedura **P7**: sezione **Secondi** → **+** accanto a **Tagliata** una volta → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  7. Leggi la finestra che compare e tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**.
- ✅ **Deve succedere**:
  - al passo 3 compare **Stampante rimossa per GRIGLIA!** e la card **Griglia** torna a **Nessuna stampante scelta** con il badge **DA CONFIGURARE**;
  - al passo 6 l'app **non prova** a collegarsi a nessuna stampante per la Griglia (niente attesa di 10–20 secondi): l'ordine è salvato e compare sullo schermo della Griglia (Telefono B), la Cucina stampa il suo foglio;
  - siccome la Root prevede ancora la stampante griglia, compare subito la finestra **🖨️ Comanda NON stampata** con la card **Stampante GRIGLIA — Tavolo 60, Ordine iniziale**, **Motivo: Stampante non configurata** e **Nessuna stampante GRIGLIA configurata. Avvisa il Titolare.** (questo è il comportamento attuale del programma: annota se ti sembra giusto).
- ❌ **Se non succede**: screenshot della card e della finestra al passo 6.
- **Alla fine**:
  - rimetti la Griglia: procedura **ST-B** sulla card **Griglia** con l'IP vero → la card torna **PRONTA**;
  - chiudi il **tavolo 60** con la procedura **P9** (così sparisce anche la stampa rimasta in coda).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-BT — Bluetooth** *(Blocco 8, solo se hai una stampante BT)*
- **Dove**: 📱 serve un **telefono vero** (l'emulatore non ha il Bluetooth).
- **Telefoni e ruoli**: **telefono vero** (l'emulatore non ha il Bluetooth) come **Titolare** e poi come **Comanda**.
- **Prima di iniziare**: stampante termica **Bluetooth** accesa, con la carta, vicino al telefono. Questa prova cambia la stampante **Cucina**: annota com'è adesso. Nessun tavolo **56** aperto. Se non hai una stampante Bluetooth segna **N/A**.
- **Passi**:
  1. Telefono vero: apri **Impostazioni** di Android → **Dispositivi connessi** (o **Bluetooth**) → **Accoppia nuovo dispositivo** → tocca il nome della stampante → se chiede un PIN scrivi `0000` (oppure `1234`) → **Accoppia**. Esci dalle Impostazioni.
  2. Procedura **ST-A** → sulla card **Cucina** tocca **Modifica**.
  3. Cancella il campo IP (deve restare **vuoto**, altrimenti vince il Wi-Fi). **Tipo di stampante**: **Termica (58/80mm)**.
  4. Sotto **Oppure scegli una termica Bluetooth:** tocca **Cerca Bluetooth**. Se Android chiede il permesso di trovare i dispositivi nelle vicinanze, tocca **Consenti** e poi tocca di nuovo **Cerca Bluetooth**.
  5. Nell'elenco tocca la riga della stampante (es. **NomeStampante (Associato)** con sotto **MAC: …**): compare la spunta.
  6. Tocca **SALVA TUTTE** → **SALVA TUTTE**. Guarda la card **Cucina**. (Il pulsante **🔌 Prova connessione** serve solo per le stampanti di rete: con il Bluetooth non usarlo.)
  7. Tocca **Stampa di prova** sulla card **Cucina** (funziona solo dopo il salvataggio del passo 6) → leggi → **HO CAPITO**.
  8. Spegni la stampante Bluetooth.
  9. Esci dalla pagina, procedura **P6** per aprire il **tavolo 56** con **2** adulti → procedura **P7**: **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Aspetta (anche 15–20 secondi).
  10. Leggi la finestra e guarda i pulsanti. Tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**.
- ✅ **Deve succedere**:
  - al passo 4 nella lista compare la stampante con **(Associato)**; in fondo **Ricerca Bluetooth completata.**; se il Bluetooth del telefono è spento compare **Accendi il Bluetooth!**;
  - al passo 6 la card **Cucina** dice **Termica 58 mm · Bluetooth · NomeStampante (Associato)** (o 80 mm) con **PRONTA**;
  - al passo 7 esce il foglio di prova;
  - al passo 10 compare **una** finestra **🖨️ Comanda NON stampata** con **Motivo: Stampante Bluetooth fuori portata o spenta** (o **La stampante non risponde**), il testo **La stampante è troppo lontana o spenta. Avvicinati e controlla che sia accesa, poi premi RIPROVA.** e le 3 scelte **🔄 RIPROVA**, **🖨️ STAMPA SU ALTRA STAMPANTE** (se c'è un'altra stampante attiva), **✍️ PROSEGUI SENZA STAMPARE**.
- ❌ **Se non succede**: screenshot della lista Bluetooth, della card e della finestra d'errore. Annota modello della stampante.
- **Alla fine**:
  - chiudi il **tavolo 56** con **P9**;
  - rimetti la Cucina di rete: procedura **ST-B** sulla card **Cucina** con l'IP vero (scrivendo l'IP la scelta Bluetooth viene tolta) → card **Termica … · Wi-Fi <IP vero>**;
  - riaccendi pure la stampante Bluetooth o lasciala spenta: non serve più.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-09 — IP che non cambia (Blocco 7)** *(ex 7.2/7.3, presso il ristorante)*
- **Dove**: 📱 serve un **telefono vero** (si fa presso il ristorante, sul router e sulla stampante).
- **Telefoni e ruoli**: **telefono vero** come **Titolare** (Telefono A); Telefono B come **Preparazione** sullo schermo **Cucina** (serve per il pallino).
- **Prima di iniziare**: Blocco 7 di `operazioni_manuali.md` già fatto (IP fisso della stampante nel router); CSP; nessun tavolo **58** aperto. Fai la prova quando il locale è chiuso: per qualche minuto non ci sarà Wi-Fi.
- **Passi**:
  1. Spegni il router (interruttore o spina) e spegni la stampante.
  2. Aspetta 1 minuto. Riaccendi il router. Aspetta 3 minuti (finché le luci del Wi-Fi sono accese fisse).
  3. Riaccendi la stampante e aspetta 30 secondi.
  4. Telefono A: controlla che sia di nuovo collegato al Wi-Fi del locale. Procedura **ST-A** → **Modifica** su **Cucina** → **🔌 Prova connessione** → leggi → **CHIUDI** → **INDIETRO**.
  5. Telefono B: procedura **P8** → **Cucina**.
  6. Telefono A: procedura **P6** per aprire il **tavolo 58** con **2** adulti → procedura **P7**: **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  7. Aspetta 1 minuto e guarda in alto, accanto al titolo **Comanda**, il riquadro scuro con **🖨️** e i pallini.
- ✅ **Deve succedere**:
  - al passo 4 la stampante ha ancora **lo stesso IP** (il campo IP non è cambiato) e la finestra dice **✅ Stampante raggiungibile**;
  - al passo 6 escono i fogli **REPARTO: CUCINA** (e **REPARTO: GRIGLIA**, in C1) senza finestre d'errore;
  - al passo 7 il pallino della Cucina è verde **🟢**.
- ❌ **Se non succede**: se esce **❌ Stampante non raggiungibile**, stampa il foglio di auto-test (tasto FEED all'accensione) e annota il nuovo IP: vuol dire che l'IP fisso del Blocco 7 non è stato impostato bene. Fermati e mandami foto del foglio.
- **Alla fine**: chiudi il **tavolo 58** con **P9**; Telefono B: torna alla Home.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-10 — Stampa per reparto all'INVIA**
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Comanda** (Telefono A). Facoltativo: Telefono B come **Preparazione** su uno schermo di reparto.
- **Prima di iniziare**: CSP (in C6/C7/C8/C9/C11 configura anche la card **Pizza** con l'IP vero, procedura **ST-B**); stampante accesa con la carta; nessun tavolo **57** aperto. Leggi i casi **COM-20…23**: dicono quali piatti vanno a quale reparto in ogni profilo.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 57** con **2** adulti e **1** bambino.
  2. Procedura **P7**: **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO**; **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO**; **Pizze** → **+** su **Margherita** → **CONFERMA 1 PIATTO**; **Bibite** → **+** su **Acqua naturale** → **CONFERMA 1 PIATTO** → **INVIA 4 PIATTI**.
  3. Raccogli tutti i fogli usciti e leggili.
  4. Aggiungi ancora **1 Carbonara** (stesso modo) → **INVIA 1 PIATTO**. Leggi il foglio.
- ✅ **Deve succedere**:
  - esce **un foglio per ogni reparto** che ha la stampante accesa nel profilo, e ciascuno ha **solo** i piatti che gli spettano secondo il profilo (COM-20…23). In C1 ("Tutto a entrambi i reparti") Cucina e Griglia ricevono entrambi Carbonara, Tagliata e Margherita, con l'etichetta del reparto. L'**Acqua naturale** non esce su nessun foglio;
  - ogni foglio ha in testa: **REPARTO: CUCINA** (o GRIGLIA / PIZZA), **TAVOLO 57 (Adulti: 2, Bamb: 1)**, **\*\*\* ORDINE INIZIALE \*\*\*** (al passo 4 **\*\*\* AGGIORNAMENTO 1 \*\*\***) e **Ora: gg/mm/aaaa hh:mm**;
  - nessuna finestra d'errore.
- ❌ **Se non succede**: foto di tutti i fogli affiancati + screenshot del tavolo in Comanda. Annota il profilo.
- **Alla fine**: chiudi il **tavolo 57** con **P9** (come Titolare).
- **Ripeti in**: C2, C3, C4, C6, C7, C8, C9, C11.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-11 — Stampante cassa spenta**: in C10 il pulsante STAMPA in Cassa non stampa e non dà errori (o non c'è).
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (anche emulatore).
- **Prima di iniziare**: profilo **C10** (da C9: le 3 stampanti di reparto **spente**, i 3 schermi accesi, **Stampante cassa spenta**), procedura **P5** per ogni cambio. Nessun tavolo **48** aperto.
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Configurazione**: guarda se c'è la card **Stampanti**.
  2. Procedura **P6** per aprire il **tavolo 48** con **2** adulti → procedura **P7**: **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  3. Torna alla Home → **Gestione** → **Cassa** → scheda **Conto** → **Seleziona un tavolo** → **Tavolo 48** → scheda **Scontrino**. Guarda i pulsanti in basso.
  4. Tocca **DIVIDI PER PAGANTI** e guarda i pulsanti in basso; torna indietro con **INDIETRO**.
  5. Tocca la scheda **Storico** della Cassa e guarda i pulsanti in basso; chiudi lo storico.
- ✅ **Deve succedere**:
  - al passo 1 in Configurazione **non** c'è la card **Stampanti** (in C10 nessuna stampante è prevista);
  - al passo 2 nessuna finestra d'errore di stampa;
  - al passo 3 nello Scontrino **non** c'è il pulsante **STAMPA** (ci sono **CONSUMI PER PAGANTI**, **DIVIDI PER PAGANTI**, **TOT. REALE**, **INDIETRO**, **CHIUDI CONTO**);
  - al passo 4 non c'è **STAMPA PAGANTI**; al passo 5 non c'è **STAMPA STORICO**;
  - nessun tentativo di stampa e nessun messaggio d'errore in tutta la prova.
- ❌ **Se non succede**: screenshot della schermata in cui vedi il pulsante STAMPA o l'errore.
- **Alla fine**: chiudi il **tavolo 48** con **P9**; torna al profilo **C1** con la procedura **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-12 — Raggruppa piatti uguali**
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Comanda** (Telefono A).
- **Prima di iniziare**: profilo **C1** (Raggruppa piatti uguali **acceso** per cucina e griglia); CSP; nessun tavolo **49** aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 49** con **2** adulti.
  2. **Primi** → tocca **+** accanto a **Carbonara** **due volte** (senza ingredienti in più, senza note, stessa priorità) → **CONFERMA 2 PIATTI** → **INVIA 2 PIATTI**.
  3. Guarda il foglio della Cucina.
  4. Chiudi il tavolo 49 con **P9**.
  5. Passa al profilo **C3** (procedura **P5**: Reparti e smistamento → **Solo griglia**, Schermo griglia acceso, Stampante griglia accesa, **Raggruppa piatti uguali spento** → **SALVA MODULI**).
  6. Ripeti i passi 1–3 con il **tavolo 49**, ma al passo 2 usa **2 Tagliata** (sezione **Secondi**), e guarda il foglio della Griglia.
- ✅ **Deve succedere**:
  - con l'opzione accesa (C1) i due piatti uguali sono **una sola riga** con il numero in fondo, per esempio **[Prio 1] Carbonara X2** (se la voce ha un nome breve per la stampa, compare quello);
  - con l'opzione spenta (C3) ci sono **2 righe** separate, una per piatto.
- ❌ **Se non succede**: foto del foglio e screenshot del tavolo.
- **Alla fine**: chiudi il **tavolo 49** con **P9**; torna a **C1** con **P12**.
- **Ripeti in**: C3.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-13 — Formato Tabellare / Personalizzata in stampa** *(C19)*: colonne priorità, piatto, sezione, reparto, leggibili su 58 e su 80 mm.
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Titolare** (Telefono A).
- **Prima di iniziare**: CSP; nessun tavolo **59** aperto. Profilo **C19**: la prova si fa 3 volte, una per ogni formato (procedura **P5**: **Formato comande** → **Personalizzata** + **Ordina i piatti per Sezione**; poi **Tabellare** + **Raggruppa la tabella per Priorità**; poi **Tabellare** + per **Sezione** → ogni volta **SALVA MODULI**).
- **Passi** (per ognuno dei 3 formati):
  1. Telefono A: procedura **P6** per aprire il **tavolo 59** con **2** adulti.
  2. Procedura **P7**: **Primi** → **Carbonara** ×1; **Secondi** → **Tagliata** ×1; **Dolci** → **Tiramisù** ×1 (nella riga in basso alza la priorità del Tiramisù con **+**) → conferma ogni sezione → **INVIA 3 PIATTI**.
  3. Guarda il foglio della Cucina.
  4. Chiudi il **tavolo 59** con **P9**.
  5. Cambia la larghezza della Cucina: procedura **ST-B** sulla card **Cucina** scegliendo l'altra larghezza (**58 mm (32 col.)** se prima era 80, o viceversa) con lo stesso IP. Ripeti i passi 1–4. (Se il tuo rotolo è da 58 mm, la prova a 80 mm uscirà tagliata o spezzata: fai solo 58 mm e scrivilo nelle Note.)
- ✅ **Deve succedere**:
  - **Personalizzata per Sezione**: ogni riga ha davanti la sigla della sezione tra parentesi quadre e **[Prio N]**;
  - **Tabellare**: c'è una riga d'intestazione con colonne separate da **|**: **PR | PIATTO | SEZ** (per Priorità) oppure **SEZ | PIATTO | PR** (per Sezione), più la colonna **REP** (reparto) quando serve; i nomi lunghi vanno a capo dentro la colonna;
  - le colonne restano allineate e leggibili sia a 58 sia a 80 mm.
- ❌ **Se non succede**: foto dei fogli, con scritto a penna formato e larghezza.
- **Alla fine**: rimetti la Cucina alla larghezza vera del rotolo (procedura **ST-B**); torna a **C1** con **P12** (Formato comande **Normale**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

> **STA-14 … STA-19 si fanno di seguito sullo stesso tavolo 45.** Ti servono: Telefono A (telefono vero) come **Titolare** in **Comanda**; Telefono B come **Titolare** per cambiare l'IP della Griglia mentre il Telefono A ha la finestra aperta (può essere l'emulatore); Telefono C (facoltativo) come **Preparazione** sullo schermo **Griglia**. Se hai solo 2 dispositivi, sullo schermo Griglia puoi andare con il Telefono B tra un passo e l'altro (Home → **Gestione** → card **Griglia**).

**STA-14 — Stampante non disponibile all'invio** *(ex 1.5, 5.5)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** in **Comanda**; Telefono B come **Titolare**; (facoltativo) Telefono C come **Preparazione** sullo schermo **Griglia**.
- **Prima di iniziare**: profilo **C1** (o **C9**), CSP, stampante accesa con la carta; nessun tavolo **45** aperto.
- **Passi**:
  1. Telefono B: procedura **ST-B** sulla card **Griglia** con l'**IP inesistente** (es. `192.168.1.250`). La card resta **PRONTA** (l'app non sa ancora che l'indirizzo è vuoto).
  2. Telefono C: procedura **P8** → **Griglia**.
  3. Telefono A: procedura **P6** per aprire il **tavolo 45** con **2** adulti.
  4. **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Aspetta: la finestra arriva dopo circa 10–20 secondi.
  5. Leggi la finestra senza toccare nulla. Guarda lo schermo Griglia sul Telefono C.
- ✅ **Deve succedere**:
  - la Cucina stampa il suo foglio normalmente;
  - sul Telefono A compare **una sola** finestra **🖨️ Comanda NON stampata** con la frase **L'ordine è già stato inviato ed è visibile sugli schermi. Risolvi il problema e premi RIPROVA, oppure scegli come proseguire.**;
  - dentro c'è la card rossa **Stampante GRIGLIA — Tavolo 45, Ordine iniziale** con **Motivo: Stampante spenta o non raggiungibile** (o **La stampante non risponde**) e la soluzione **La stampante non risponde. 1) Controlla che sia accesa (luce verde). 2) … 4) Premi RIPROVA.**;
  - c'è il pulsante **📋 Mostra comanda da trascrivere** e in basso **🔄 RIPROVA**, **🖨️ STAMPA SU ALTRA STAMPANTE**, **✍️ PROSEGUI SENZA STAMPARE**;
  - la finestra non si chiude toccando fuori;
  - la **Tagliata** del tavolo 45 è **già** sullo schermo della Griglia (Telefono C), qualunque cosa tu scelga dopo.
- ❌ **Se non succede**: screenshot della finestra e dello schermo Griglia. Se compaiono **due** finestre una sopra l'altra, annotalo.
- **Alla fine**: **non** toccare la finestra: si prosegue subito con STA-15.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-15 — RIPROVA**: riaccendi la stampante e tocca RIPROVA.
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: come STA-14.
- **Prima di iniziare**: la finestra **🖨️ Comanda NON stampata** di STA-14 è ancora aperta sul Telefono A.
- **Passi**:
  1. Telefono B: "riaccendi" la stampante della Griglia, cioè procedura **ST-B** sulla card **Griglia** con l'**IP vero**. (Se hai una seconda stampante vera per la Griglia, in STA-14 puoi invece averla spenta: ora riaccendila e aspetta 30 secondi.)
  2. Aspetta 10 secondi.
  3. Telefono A: tocca **🔄 RIPROVA**.
  4. Conta i fogli **REPARTO: GRIGLIA** usciti.
- ✅ **Deve succedere**:
  - la finestra si chiude ed esce **un solo** foglio **REPARTO: GRIGLIA** con **TAVOLO 45** e **\*\*\* ORDINE INIZIALE \*\*\***;
  - la Cucina **non** ristampa il suo foglio (RIPROVA rifà solo i reparti falliti).
- ❌ **Se non succede**: se il foglio della Griglia esce **due volte**, annotalo nelle Note (è un caso noto da verificare) e manda la foto dei due fogli. Se esce di nuovo la finestra d'errore, controlla l'IP salvato sul Telefono B e ritocca **🔄 RIPROVA**.
- **Alla fine**: Telefono B: rimetti sulla **Griglia** l'**IP inesistente** (procedura **ST-B**), serve per STA-16 e STA-17.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-16 — STAMPA SU ALTRA STAMPANTE**: scegli Cucina.
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: come STA-14.
- **Prima di iniziare**: tavolo **45** aperto; Griglia con l'IP inesistente; Cucina con l'IP vero.
- **Passi**:
  1. Telefono A: nel tavolo 45 **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Aspetta la finestra **🖨️ Comanda NON stampata** (card **Stampante GRIGLIA — Tavolo 45, Aggiornamento 1**).
  2. Tocca **🖨️ STAMPA SU ALTRA STAMPANTE**.
  3. Nella finestra **Su quale stampante?** leggi la frase e tocca la riga **CUCINA** (es. **🟢 CUCINA · pronta**).
  4. Guarda il foglio uscito.
- ✅ **Deve succedere**:
  - la finestra **Su quale stampante?** dice **La comanda uscirà con l'intestazione «GRIGLIA → stampato su …».**, elenca le altre stampanti attive (Cucina, Cassa) e ha **TORNA INDIETRO**;
  - esce un foglio sulla stampante della Cucina con in testa **REPARTO: GRIGLIA → stampato su CUCINA**, **TAVOLO 45** e **\*\*\* AGGIORNAMENTO 1 \*\*\***, con la Tagliata;
  - la finestra d'errore si chiude.
- ❌ **Se non succede**: foto del foglio e screenshot della finestra **Su quale stampante?**.
- **Alla fine**: niente: si prosegue con STA-17 (la Griglia resta con l'IP inesistente).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-17 — PROSEGUI SENZA STAMPARE** *(ex 1.6)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: come STA-14 (anche l'emulatore come Telefono A va bene: qui non serve il foglio).
- **Prima di iniziare**: tavolo **45** aperto; Griglia con l'IP inesistente.
- **Passi**:
  1. Telefono A: nel tavolo 45 **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Aspetta la finestra **🖨️ Comanda NON stampata**.
  2. Tocca **📋 Mostra comanda da trascrivere**: compare il testo della comanda. Ritocca (**📋 Nascondi comanda**).
  3. Tocca **✍️ PROSEGUI SENZA STAMPARE**.
  4. Leggi la finestra di conferma e tocca **SÌ, PROSEGUO**.
  5. Guarda in alto, accanto al titolo **Comanda**, il riquadro **🖨️** con i pallini.
- ✅ **Deve succedere**:
  - al passo 3 compare **Proseguire senza stampare?** con **La comanda NON è stata stampata in GRIGLIA. Confermi di proseguire? Dovrai comunicarla o trascriverla a penna.** e i pulsanti **SÌ, PROSEGUO** / **NO, TORNA INDIETRO**;
  - dopo **SÌ, PROSEGUO**: nessun altro errore; in alto il messaggio **✍️ Comanda GRIGLIA da comunicare a voce o a penna. È nella coda di ristampa.**;
  - il riquadro **🖨️** in alto mostra **1 in attesa** (la comanda è nella **coda di ristampa**) e sotto compare la striscia **🖨️ 1 stampa in attesa — tocca per vedere la coda**;
  - nella cronologia del tavolo viene scritta la riga **[hh:mm] ✍️ GRIGLIA NON stampata: proseguito senza stampare da <nome operatore> (telefono …)** (la vedrai nel report della giornata, Report → Cronologia comande, dopo la chiusura del conto).
- ❌ **Se non succede**: screenshot della finestra di conferma e della parte alta della Comanda.
- **Alla fine**: niente: la stampa in coda serve per STA-19.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-18 — Pausa e deviazione (solo Titolare)** *(ex 1.7, 5.5)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono A come **Titolare** in **Comanda** (per la deviazione serve il foglio: telefono vero); al passo 9 lo stesso telefono (o un altro) come **Comanda**.
- **Prima di iniziare**: tavolo **45** aperto (da STA-14); Cucina con l'IP vero.
- **Passi**:
  1. Telefono A, in Comanda: in alto, accanto al titolo **Comanda**, tocca il riquadro scuro **🖨️ … ** (il **pallino della stampante**).
  2. Nella finestra **🖨️ Stampanti**, sulla card **GRIGLIA**, tocca **Pausa**.
  3. Nella finestra **Pausa stampante GRIGLIA** il motivo è già scritto (**Carta finita**): lascialo o cambialo (è facoltativo) e tocca **METTI IN PAUSA**.
  4. Guarda la parte alta della Comanda.
  5. Nel tavolo 45: **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  6. Tocca di nuovo il riquadro **🖨️** → sulla card **GRIGLIA** tocca **Devia…** → nella finestra **Devia GRIGLIA su…** tocca **CUCINA**.
  7. Nel tavolo 45: **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Guarda il foglio.
  8. Tocca il riquadro **🖨️** → sulla card **GRIGLIA** tocca **Attiva**.
  9. Telefono A (o un altro telefono): procedura **P3** come **Comanda** → **Comanda** → tocca il riquadro **🖨️** in alto. Guarda la finestra. Tocca **CHIUDI**.
- ✅ **Deve succedere**:
  - dopo il passo 3, accanto al pallino della Griglia c'è **⏸** e sotto il titolo compare la striscia gialla **⏸️ Stampante GRIGLIA in pausa: la comanda è sugli schermi e nella coda di ristampa.**;
  - al passo 5 **nessun** tentativo di stampa per la Griglia (nessuna attesa), **nessuna** finestra d'errore; compare **⏸️ Stampante GRIGLIA in pausa: la comanda è nella coda di ristampa.** e il contatore in attesa sale (**2 in attesa**). La Cucina stampa normalmente il suo foglio;
  - dopo il passo 6, accanto al pallino della Griglia c'è **↪** e la striscia **↪ Stampe GRIGLIA deviate su CUCINA.**;
  - al passo 7 il foglio della Griglia esce sulla stampante della **Cucina** con **REPARTO: GRIGLIA → stampato su CUCINA** (anche se l'IP della Griglia è inesistente, non c'è nessun errore);
  - dopo il passo 8 spariscono **⏸**/**↪** e la striscia gialla/azzurra;
  - con il ruolo **Comanda** (passo 9) la finestra **🖨️ Stampanti** mostra lo stato ma **non** ha i pulsanti **Attiva / Pausa / Devia…**, e c'è scritto **Solo il Titolare può mettere in pausa o deviare una stampante.**
- ❌ **Se non succede**: screenshot della finestra **🖨️ Stampanti** e della parte alta della Comanda. Se con il ruolo Comanda vedi i pulsanti di pausa, fermati e mandami lo screenshot.
- **Alla fine**: controlla (come Titolare) che la **Griglia** sia **Attiva** (nella finestra **🖨️ Stampanti** la card dice **▶️ Attiva**). Torna sul Telefono A come **Titolare** in Comanda per STA-19.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-19 — Coda di ristampa** *(ex 5.5)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono A (telefono vero) come **Titolare** in **Comanda**; Telefono B come **Titolare**.
- **Prima di iniziare**: tavolo **45** aperto con **2** stampe in coda (da STA-17 e STA-18).
- **Passi**:
  1. Telefono B: procedura **ST-B** sulla card **Griglia** con l'**IP vero** (la Griglia torna a funzionare).
  2. Telefono A: tocca il riquadro **🖨️** in alto → nella finestra **🖨️ Stampanti** tocca **📋 CODA RISTAMPE (2)**.
  3. Leggi la finestra **🖨️ Stampe in attesa**: ogni riga dice tavolo, reparto, invio, ora e motivo.
  4. Tocca **🖨️ RISTAMPA TUTTE (2)**.
  5. Leggi la finestra **Conferma ristampa** e tocca **RISTAMPA**.
  6. Guarda i fogli usciti e il riquadro **🖨️** in alto.
  7. Ora prepara un'altra stampa in coda: riquadro **🖨️** → card **GRIGLIA** → **Pausa** → **METTI IN PAUSA**; nel tavolo 45 **Secondi** → **+** su **Tagliata** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO** (in coda ora c'è **1 in attesa**); riquadro **🖨️** → card **GRIGLIA** → **Attiva**.
  8. Chiudi il conto del **tavolo 45** con la procedura **P9** (Telefono A come Titolare).
  9. Telefono B: procedura **ST-A** → guarda il pulsante in alto **📋 Coda ristampe …** e toccalo.
- ✅ **Deve succedere**:
  - al passo 3 le righe sono come **Tavolo 45 · GRIGLIA · Aggiornamento 2 · hh:mm** con **Motivo: proseguito senza stampare · da …** e **Motivo: stampante in pausa · da …**, ciascuna con **🖨️ Ristampa** (e, per il Titolare, **🗑️ Togli dalla coda (scritta a mano)**);
  - al passo 5 la conferma è **sempre** chiesta: **Ristampare 2 comande in attesa? Ogni foglio avrà l'intestazione «RISTAMPA delle hh:mm».**;
  - escono 2 fogli **REPARTO: GRIGLIA** che iniziano con **\*\*\* RISTAMPA delle hh:mm \*\*\*** (l'ora dell'invio originale); compare **🖨️ Ristampate 2 comande su 2.** e il riquadro **🖨️** non mostra più **in attesa**;
  - al passo 9, dopo la chiusura del conto, il pulsante dice **📋 Coda ristampe (vuota)** e la finestra **✅ Nessuna stampa in attesa.**: la stampa rimasta del tavolo 45 è sparita con la chiusura.
- ❌ **Se non succede**: screenshot della coda prima e dopo, foto dei fogli.
- **Alla fine**: controlla che la Griglia sia **Attiva** e con l'IP vero (CSP).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-20 — Carta finita durante il servizio** *(ex 5.5)*: togli la carta e invia.
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono A (telefono vero) come **Titolare** in **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (serve: il controllo della stampante gira solo dove è aperta la Cassa o uno schermo di reparto).
- **Prima di iniziare**: CSP; in STA-06 la stampante è risultata con **Controllo carta/coperchio** supportato (se non lo supporta, la stampante non può dire "carta finita": segna **N/A**); nessun tavolo **46** aperto.
- **Passi**:
  1. Telefono B: procedura **P8** → **Cucina**.
  2. Simula la **carta finita** (sfila il rotolo, richiudi il coperchio).
  3. Telefono A: procedura **P6** per aprire il **tavolo 46** con **2** adulti → **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Aspetta la finestra.
  4. Leggi la finestra. Tocca **🔄 RIPROVA** (la carta è ancora fuori): aspetta che la finestra ricompaia.
  5. Tocca **🖨️ STAMPA SU ALTRA STAMPANTE** (se c'è) → scegli **CASSA**. Con una sola stampante anche la Cassa è senza carta: la finestra ricompare.
  6. Tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**.
  7. Rimetti il rotolo (carta dal basso verso di te, chiudi fino al clic).
  8. Aspetta fino a 1–2 minuti guardando la parte alta della Comanda (Telefono A) e lo schermo Cucina (Telefono B).
  9. Telefono A: tocca la striscia verde → **RISTAMPA**.
- ✅ **Deve succedere**:
  - al passo 3 compare **🖨️ Comanda NON stampata** con le card dei reparti falliti (in C1 Cucina e Griglia, che sono sulla stessa stampante) con **Motivo: Carta finita** e **Carta finita. 1) Apri il coperchio. 2) Inserisci un rotolo nuovo… 4) Premi RIPROVA.**;
  - tutti e 3 i pulsanti funzionano: RIPROVA e STAMPA SU ALTRA STAMPANTE ripropongono la finestra finché manca la carta; PROSEGUI chiede conferma e mette le comande nella coda;
  - dopo aver rimesso la carta, entro circa 1 minuto: sul Telefono A la striscia verde **✅ CUCINA pronta (carta OK): 1 stampa in attesa → Ristampa?** (e la stessa per GRIGLIA); sul Telefono B la finestra **Stampante CUCINA pronta** con **Carta OK: 1 stampa è in attesa. Vuoi vederle e ristamparle?** e i pulsanti **VEDI CODA** / **DOPO**;
  - al passo 9 esce il foglio con **\*\*\* RISTAMPA delle hh:mm \*\*\***.
- ❌ **Se non succede**: screenshot delle finestre e della striscia; annota quanti minuti hai aspettato al passo 8.
- **Alla fine**: Telefono B: tocca **DOPO** (se la finestra è ancora aperta) e torna alla Home; chiudi il **tavolo 46** con **P9**; controlla che la carta sia inserita bene con una **Stampa di prova** sulla Cucina.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-21 — Pallini di salute**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** in **Comanda** (anche l'emulatore); Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: CSP, stampante accesa. Il controllo delle stampanti gira **solo** dove è aperta la **Cassa** o uno **schermo di reparto** (Cucina/Griglia/Pizza): per questo il Telefono B deve restare sullo schermo Cucina.
- **Passi**:
  1. Telefono B: procedura **P8** → **Cucina**. Lascialo acceso su quello schermo (non farlo andare in standby).
  2. Telefono A: Home → **Gestione** → **Comanda**. Aspetta 1 minuto e guarda il riquadro in alto **🖨️ …** (un pallino per ogni stampante di reparto: in C1 Cucina e Griglia). Guarda anche il riquadro in alto sul Telefono B (solo il pallino della Cucina).
  3. Spegni la stampante. Guarda i pallini ogni 15 secondi per 2 minuti e annota dopo quanto cambiano.
  4. Riaccendi la stampante. Guarda i pallini per 2 minuti.
  5. Telefono B: torna alla **Home** (esci dallo schermo Cucina). Assicurati che nessun telefono abbia aperta la Cassa o uno schermo di reparto.
  6. Aspetta **3 minuti**, poi sul Telefono A esci dalla Comanda e rientra. Guarda i pallini.
  7. Tocca il riquadro **🖨️** e leggi le card; tocca **CHIUDI**.
- ✅ **Deve succedere**:
  - al passo 2: **🟢** (stampante pronta);
  - al passo 3: **🔴** entro circa 1 minuto; nella finestra del riquadro la card dice **non raggiungibile**;
  - al passo 4: di nuovo **🟢** entro circa 1 minuto;
  - al passo 6: **⚪** (dato vecchio: nessuno controlla da più di 2 minuti); nella finestra la card dice **stato sconosciuto**;
  - (se la carta sta finendo, il pallino può essere **🟡 carta in esaurimento**).
- ❌ **Se non succede**: screenshot del riquadro in alto con l'ora visibile, e annota quanto hai aspettato.
- **Alla fine**: stampante accesa; Telefono B alla Home.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-22 — Stampa senza Internet** *(ex Blocco 7)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: Telefono A (**telefono vero**, sul Wi-Fi del locale) come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (anche lui sul Wi-Fi del locale).
- **Prima di iniziare**: CSP; nessun tavolo **47** aperto. Fallo a locale chiuso (per qualche minuto non c'è Internet).
- **Passi**:
  1. Telefono B: procedura **P8** → **Cucina**.
  2. Stacca **solo** il cavo Internet del router (vedi "Come simulare i guasti"). Il Wi-Fi resta acceso: i telefoni restano collegati al Wi-Fi.
  3. Aspetta 1 minuto.
  4. Telefono A: procedura **P6** per aprire il **tavolo 47** con **2** adulti → **Primi** → **+** su **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**.
  5. Guarda la stampante, il Telefono A e lo schermo Cucina sul Telefono B.
  6. Ricollega il cavo Internet. Aspetta 2–3 minuti.
  7. Guarda di nuovo lo schermo Cucina sul Telefono B.
- ✅ **Deve succedere**:
  - al passo 4, dopo circa 3 secondi, sul Telefono A compare **📶 Connessione lenta o assente: la comanda è salvata sul telefono e arriverà agli altri appena torna la rete. Stampo adesso.**;
  - la stampante di rete stampa **lo stesso** i fogli (Cucina e Griglia in C1), senza finestre d'errore;
  - mentre Internet è assente lo schermo Cucina del Telefono B può **non** mostrare il tavolo 47;
  - quando Internet torna (passo 7) il tavolo 47 con la Carbonara compare sullo schermo Cucina.
- ❌ **Se non succede**: foto della stampante (senza foglio) e screenshot del Telefono A; annota a che ora hai staccato e ricollegato il cavo.
- **Alla fine**: controlla che il cavo Internet sia ricollegato e che la luce "Internet" del router sia fissa; chiudi il **tavolo 47** con **P9**; Telefono B alla Home.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-23 — Stampa della chiamata: CHIAMATA N.** *(operazioni 1.56, passo 3)*
- **Dove**: 📱 telefoni veri con stampante di rete e, se c'è, Bluetooth da 58 mm.
- **Passi**: come la prova **1.56**, passo 3, su due reparti e con due chiamate di fila.
- ✅ **Deve succedere**: **CHIAMATA N. 1**, poi **CHIAMATA N. 2**, in grande, senza simboli o quadratini; il resto dello scontrino come prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-24 — Piatti modificati: ERA/ORA oppure piatto nuovo** *(operazioni 1.56, passo 4)*
- **Dove**: 📱 telefoni veri con le stampanti; schermi di Cucina sull'emulatore.
- **Passi**: come la prova **1.56**, passo 4. In più: cambia una sola delle 3 Carbonare; cambia anche le aggiunte di un piatto; prova sulla carta da **58 mm**.
- ✅ **Deve succedere**: con **EraOra** quantità sempre scritte ("ERA: 1x Carbonara" / "ORA: 1x Cotoletta"), cambi uguali raggruppati, cambi diversi separati, stessa cosa sugli schermi (Cucina, Eseguiti, Produzione); con **NuovoPiatto** il piatto esce come nuovo; su 58 mm le righe vanno a capo senza tagli.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**STA-25 — Rettifica: le 4 scelte di stampa ai reparti** *(operazioni 1.66)*
- **Dove**: 📱 stampanti vere di rete (58 e 80 mm) e, se c'è, una Bluetooth o una stampante normale.
- **Passi**: come la prova **1.66**. In più: stampante del reparto in **PAUSA** con la scelta 2 (il lavoro va nella coda di ristampa e si ristampa intero); stampa **fallita** → "Mostra comanda da trascrivere"; con la Pizza "vede tutto"; con **Solo Cucina**; rettifica di un piatto dell'**Aggiornamento 2** (l'ordine ristampato è "AGGIORNAMENTO 2 · AGGIORNATO").
- ✅ **Deve succedere**: con le scelte 2 e 3 i foglietti escono **separati** (taglio della carta sulla termica, pagina nuova sulla normale, riga di separazione a video); i reparti sono sempre quelli dello smistamento della Root; i piatti nuovi aggiunti nello stesso invio partono sempre; Cassa, schermi e Report non cambiano con nessuna scelta; con la scelta 1 tutto è identico a prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.7 Menu e prezzi (MEN)

Tutte le prove di questo gruppo partono dal Titolare: procedura **P3** come **Titolare** → **Configurazione** → **Menu e prezzi**. In alto c'è il titolo **Menu e prezzi** con la **🔍**, sotto la fila di schede delle sezioni (es. **Antipasti 2**, **Primi 1**: il numero è quante voci ci sono). Sotto: il contatore (es. **2 piatti**), la scritta **Tocca una voce per modificarla**, l'elenco e in basso **+ NUOVO PIATTO** (nelle bevande **+ NUOVA VOCE**, negli ingredienti **+ NUOVO INGREDIENTE**), **INDIETRO**, **SVUOTA SEZIONE**. Per una voce **nuova** il pulsante di salvataggio è **SALVA**; modificando una voce esistente diventa **SALVA PIATTO** / **SALVA INGREDIENTE** / **SALVA BEVANDA** / **SALVA COPERTO** / **SALVA SALETTA**. Le ultime schede sono sempre **Ingredienti**, **Coperto**, **Saletta** (se prevista) e **Sconti**. Va bene anche l'emulatore.

**MEN-01 — Voci per sezione**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Comanda** (per vedere la voce in Comanda).
- **Prima di iniziare**: profilo **C1**; menu di prova della Sezione 0.4. Nessuna voce chiamata "Cacio e pepe" e nessuna voce con il numero **15**. Nessun tavolo **51** aperto.
- **Passi**:
  1. Telefono A: apri **Menu e prezzi** e scorri la fila delle schede da sinistra a destra: annota l'ordine.
  2. Tocca la scheda **Primi**. Annota il contatore (es. **2 piatti**).
  3. Tocca **+ NUOVO PIATTO**. Si apre il modulo **Nuovo piatto** (sotto il titolo: **Primi**).
  4. Campo **N°**: scrivi `15`. **Nome del piatto**: `Cacio e pepe`. **Prezzo (€)**: `10`. Lascia gli interruttori come sono (**Va in cucina** acceso, **Disponibile oggi** acceso).
  5. Tocca **SALVA**.
  6. Guarda l'elenco e il contatore.
  7. Telefono B: procedura **P6** per aprire il **tavolo 51** con **2** adulti → tocca la sezione **Primi**: cerca **Cacio e pepe**.
  8. Telefono A: tocca la riga **Cacio e pepe**. Si apre **Modifica piatto**. Cambia il **Prezzo (€)** in `10,50` → tocca **SALVA PIATTO**.
  9. Telefono A: tocca di nuovo la riga **Cacio e pepe** → in alto a destra tocca **🗑️** → nella finestra **Elimina Cacio e pepe** tocca **CONFERMA**.
  10. Telefono B: esci dalla sezione e rientra in **Primi**: cerca **Cacio e pepe**.
- ✅ **Deve succedere**:
  - al passo 1 le schede seguono l'ordine delle sezioni della Root (in C1 l'ordine standard: Antipasti, Angolo gastr., Crudi, Primi, Pizze, Secondi, …) e ci sono solo le sezioni attive; in fondo **Ingredienti**, **Coperto**, **Saletta**, **Sconti**;
  - al passo 5 compare **Aggiunto 'Cacio e pepe' al menu!**, il modulo si chiude, nell'elenco c'è **#15 Cacio e pepe** con **€ 10,00** e il badge **Cucina**, il contatore sale di 1 (es. **3 piatti**) e anche il numero sulla scheda **Primi**;
  - se al passo 5 manca il nome o il prezzo compare **Compila almeno Nome e Prezzo!**;
  - al passo 7 **Cacio e pepe** c'è nella sezione Primi della Comanda;
  - al passo 8 compare **Piatto salvato con successo!** e il prezzo diventa **€ 10,50**;
  - al passo 9 compare **SALVATAGGIO EFFETTUATO CON SUCCESSO!**, la riga sparisce e il contatore scende di 1; al passo 10 Cacio e pepe non c'è più in Comanda;
  - in **C18**: non ci sono le schede **Crudi** e **Baby**, e la prima scheda è **Dolci**.
- ❌ **Se non succede**: screenshot dell'elenco e del modulo. Prosegui.
- **Alla fine**: Telefono B: nel tavolo 51 tocca **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** (non hai inviato nulla). Controlla che **Cacio e pepe** non sia rimasta nel menu.
- **Ripeti in**: C18.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-02 — Numero di menu duplicato**: crea una voce con lo stesso numero di un'altra.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: profilo **C1**; la **Carbonara** ha il numero **10** (Sezione 0.4).
- **Passi**:
  1. Telefono A: **Menu e prezzi** → scheda **Primi** → **+ NUOVO PIATTO**. Guarda il campo **N°**: in grigio c'è un numero suggerito (il primo libero). Annotalo.
  2. Scrivi **N°** `10`, **Nome del piatto** `Prova doppione`, **Prezzo (€)** `5`.
  3. Tocca **SALVA**.
  4. Leggi la finestra. **Non** toccare il pulsante rosso **🗑️ Elimina Vecchio 'Carbonara' e Usa #10** (cancellerebbe la Carbonara). Tocca il pulsante verde **Usa #N** (N = numero libero).
  5. Controlla che nel campo **N°** ci sia ora il numero libero e tocca **SALVA**.
  6. Tocca la riga **Prova doppione** → nel modulo **Modifica piatto** cambia **N°** in `10` → tocca **SALVA PIATTO**.
  7. Tocca la **✕** in alto a sinistra per chiudere il modulo senza salvare.
- ✅ **Deve succedere**:
  - al passo 3 compare la finestra **⚠️ Numero #10 Già Utilizzato!** con **Il numero #10 risulta associato a "Carbonara" (Sezione: PRIMO).** e i suggerimenti, più i pulsanti **Usa #N**, **🗑️ Elimina Vecchio 'Carbonara' e Usa #10**, **ANNULLA**; la voce **non** viene salvata;
  - al passo 5 la voce viene creata con il numero libero (**Aggiunto 'Prova doppione' al menu!**);
  - al passo 6 compare il messaggio **⚠️ Il numero #10 è già usato da 'Carbonara'!** e la modifica **non** viene salvata (il modulo resta aperto).
- ❌ **Se non succede**: screenshot della finestra o del messaggio. Annota il comportamento nelle Note.
- **Alla fine**: elimina **Prova doppione**: tocca la riga → **🗑️** → **CONFERMA**. Controlla che la **Carbonara** ci sia ancora con il numero **#10**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-03 — Ingredienti**: scheda **Ingredienti** → **+ NUOVO INGREDIENTE** con prezzo + e prezzo −.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Comanda**.
- **Prima di iniziare**: profilo **C1** (Ingredienti del piatto, Rimozione e Sconto per rimozione accesi); nessun ingrediente "Funghi"; nessun tavolo **52** aperto.
- **Passi**:
  1. Telefono A: **Menu e prezzi** → scheda **Ingredienti** (in basso il pulsante è **+ NUOVO INGREDIENTE**).
  2. Tocca **+ NUOVO INGREDIENTE**. Si apre **Nuovo ingrediente**.
  3. **Nome dell'ingrediente**: `Funghi`. **Prezzo aggiunta (€)**: `1,50`. **Sconto se tolto (− €)**: `0,50`. Lascia **Usabile come aggiunta extra** e **Disponibile oggi** accesi.
  4. Tocca **SALVA**. Guarda la riga nell'elenco.
  5. Telefono B: procedura **P6** per aprire il **tavolo 52** con **2** adulti → **Primi** → tocca **+** su **Carbonara** → sulla riga in basso tocca **+ Ingrediente** e scorri l'elenco.
  6. Chiudi l'elenco senza scegliere.
- ✅ **Deve succedere**:
  - al passo 3 c'è il campo **Sconto se tolto (− €)** (compare solo con **Sconto per rimozione** acceso dalla Root);
  - al passo 4 compare **Aggiunto 'Funghi' al menu!**; la riga **Funghi** mostra **€ 1,50** e il badge rosso **− € 0,50**; il contatore dice **N ingredienti**;
  - al passo 5 **Funghi** è nell'elenco delle aggiunte con **€ 1,50**. Il prezzo − serve allo sconto quando il cliente toglie l'ingrediente (caso **COM-10**).
- ❌ **Se non succede**: screenshot del modulo e dell'elenco aggiunte.
- **Alla fine**: Telefono B: **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** sul tavolo 52. Telefono A: **Ingredienti** → tocca **Funghi** → **🗑️** → **CONFERMA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-04 — Va al reparto pizza**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: Pizza prevista: profilo **C7** (Solo cucina + **+ Reparto Pizza**) e poi **C6** (Solo pizza), con la procedura **P5**.
- **Passi** (fai tutto in C7, poi ripeti in C6):
  1. Telefono A: **Menu e prezzi** → scheda **Pizze** → tocca la riga **Margherita**. Guarda gli interruttori nel modulo **Modifica piatto**. Tocca **✕** (senza salvare).
  2. Tocca **+ NUOVO PIATTO** (sempre in **Pizze**). Guarda come partono gli interruttori. Tocca **ANNULLA**.
  3. Scheda **Primi** → **+ NUOVO PIATTO**. Guarda gli interruttori. Tocca **ANNULLA**.
  4. Scheda **Ingredienti** → **+ NUOVO INGREDIENTE**. Guarda gli interruttori. Tocca **ANNULLA**.
- ✅ **Deve succedere**:
  - in ogni modulo c'è l'interruttore **Va al reparto pizza**;
  - **C7**: al passo 2 (voce nuova in Pizze) **Va al reparto pizza** acceso e **Va in cucina** spento (la griglia non c'è); al passo 3 (Primi) **Va in cucina** acceso e pizza spento; al passo 4 (ingrediente) **Va al reparto pizza** acceso;
  - **C6** (Solo pizza): non ci sono gli interruttori della cucina e della griglia; ai passi 2, 3 e 4 **Va al reparto pizza** parte **acceso** (ogni voce da preparare va in Pizza, anche gli ingredienti).
- ❌ **Se non succede**: screenshot del modulo con gli interruttori, annota profilo e sezione.
- **Alla fine**: niente è stato salvato. Torna a **C1** con **P12**.
- **Ripeti in**: C6, C7.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-05 — Coperto e Saletta, righe fisse** *(ex 1.20, Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: profilo **C1** (Coperto bambini e Saletta baby sitter accesi); in **Coperto** ci sono **Coperto Adulti** (2,00) e **Coperto Bambini** (1,00), in **Saletta** c'è **Quota Sala Bambini (Baby Sitter)** (5,00) (Sezione 0.4). Annota i prezzi attuali.
- **Passi**:
  1. Telefono A: **Menu e prezzi** → scheda **Coperto**. Guarda i pulsanti in basso.
  2. Tocca la riga **Coperto Bambini**. Guarda il titolo del modulo e il pulsante verde in basso.
  3. In alto a destra tocca **🗑️** → **Elimina Coperto Bambini** → **CONFERMA**.
  4. Guarda l'elenco del Coperto.
  5. Tocca la riga gialla dei bambini. Guarda il modulo.
  6. Nel campo **Costo (€)** scrivi `1` → tocca **SALVA**.
  7. Scheda **Saletta**. Tocca la riga **Quota Sala Bambini (Baby Sitter)**: guarda titolo e pulsante. Poi **🗑️** → **CONFERMA**.
  8. Guarda l'elenco della Saletta e tocca la riga gialla.
  9. Il nome **Quota Sala Bambini (Baby Sitter)** è già scritto: lascialo così. **Costo (€)**: `5` → **SALVA**.
  10. Passa a **C12** (P5: Coperto bambini e Saletta baby sitter **spenti**) e riapri **Menu e prezzi** → **Coperto**; guarda le schede. Poi **C13** (Coperto bambini acceso, Saletta spenta): guarda le schede.
- ✅ **Deve succedere**:
  - in **Coperto** e **Saletta** **non** c'è **+ NUOVO PIATTO** e **non** si vede **SVUOTA SEZIONE**; il contatore dice **N voci**;
  - al passo 2 il titolo è **Modifica coperto** e il pulsante **SALVA COPERTO** (mai "piatto"); al passo 7 **Modifica saletta** e **SALVA SALETTA**;
  - al passo 4 compare la riga gialla **👶 Coperto bambini** con **⚠️ non impostato · tocca**; al passo 5 si apre il modulo **Nuovo coperto** con il nome **Coperto Bambini** già scritto e il campo **Costo (€)** pronto;
  - al passo 8 compare la riga gialla **🧸 Saletta bambini · ⚠️ non impostato · tocca**, e toccandola si apre **Nuova saletta** con il nome **Quota Sala Bambini (Baby Sitter)** già scritto;
  - dopo i salvataggi le righe gialle spariscono e le voci tornano con il prezzo;
  - in **C12** la riga dei bambini non compare e la scheda **Saletta** non c'è; in **C13** la scheda **Saletta** non c'è.
- ❌ **Se non succede**: screenshot dell'elenco e del modulo.
- **Alla fine**: controlla che ci siano di nuovo **Coperto Bambini** € 1,00 e **Quota Sala Bambini (Baby Sitter)** € 5,00 (con i prezzi annotati prima); torna a **C1** con **P12**.
- **Ripeti in**: C12, C13.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-06 — Non disponibile oggi / Non usabile come aggiunta**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono B come **Comanda**.
- **Prima di iniziare**: profilo **C1**; **Tiramisù** e **Rucola** disponibili (Sezione 0.4); nessun tavolo **54** aperto.
- **Passi**:
  1. Telefono A: **Menu e prezzi** → scheda **Dolci** → tocca la riga **Tiramisù** → nel modulo spegni **Disponibile oggi** → tocca **SALVA PIATTO**. (In alternativa puoi toccare l'interruttore verde a destra della riga.)
  2. Guarda la riga e il contatore.
  3. Scheda **Ingredienti** → tocca **Rucola** → spegni **Usabile come aggiunta extra** → **SALVA INGREDIENTE**.
  4. Telefono B: procedura **P6** per aprire il **tavolo 54** con **2** adulti → sezione **Dolci**: guarda il Tiramisù e prova ad aggiungerlo.
  5. Telefono B: sezione **Primi** → **+** su **Carbonara** → **+ Ingrediente**: cerca **Rucola** nell'elenco. Chiudi l'elenco.
- ✅ **Deve succedere**:
  - al passo 2 la riga del Tiramisù è grigia con la scritta rossa **Non disponibile oggi** e il contatore dice per esempio **1 piatto · 1 non disponibile**;
  - al passo 4 il Tiramisù è grigio con **Finito per oggi** e **non** ha il pulsante **+**: non si può ordinare (vedi **COM-30**);
  - al passo 5 **Rucola** non compare tra le aggiunte.
- ❌ **Se non succede**: screenshot della riga in Menu e prezzi e della sezione in Comanda.
- **Alla fine**: Telefono B: **🗑️ Annulla** → **SÌ, ANNULLA TAVOLO** (tavolo 54). Telefono A: rimetti **Disponibile oggi** acceso sul Tiramisù e **Usabile come aggiunta extra** acceso sulla Rucola (ognuno con il suo **SALVA …**); controlla che il contatore dei Dolci non dica più **non disponibile**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-07 — SVUOTA SEZIONE**: in una sezione di prova → svuota → conferma.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: profilo **C1**. Usiamo la sezione **Piatto giorno**, che nel menu di prova è vuota: se contiene voci vere, scegli un'altra sezione vuota (es. **Menu fisso** non va bene: contiene **Menu pranzo**).
- **Passi**:
  1. Telefono A: **Menu e prezzi** → scheda **Piatto giorno**. Controlla che sia vuota (**0 piatti**).
  2. **+ NUOVO PIATTO** → **Nome del piatto** `Prova 1`, **Prezzo (€)** `1` → **SALVA**. Ripeti con `Prova 2`.
  3. Tocca **SVUOTA SEZIONE** in basso a destra.
  4. Leggi la finestra e tocca **SVUOTA SEZIONE**.
  5. Controlla le altre sezioni (es. **Primi**, **Dolci**): le voci ci sono ancora.
  6. Scheda **Coperto** e scheda **Saletta**: guarda in basso.
- ✅ **Deve succedere**:
  - al passo 4 la finestra **Svuota sezione …** chiede **Vuoi davvero eliminare tutte le 2 voci della sezione '…'?** con **SVUOTA SEZIONE** / **ANNULLA**;
  - dopo la conferma compare **Sezione '…' svuotata!**, la sezione **Piatto giorno** torna a **0 piatti** e le altre sezioni non cambiano;
  - in **Coperto** e **Saletta** il pulsante **SVUOTA SEZIONE** non si vede (non si può usare).
- ❌ **Se non succede**: screenshot. Se si svuota una sezione diversa da quella scelta, **fermati** e ricrea le voci perse dalla Sezione 0.4.
- **Alla fine**: niente (la sezione di prova è di nuovo vuota).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MEN-08 — Import CSV dall'app** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare** (anche l'emulatore: trascina il file CSV sulla finestra dell'emulatore e finisce nella cartella **Download**).
- **Prima di iniziare**: profilo **C1** (**Carica CSV / XLS** acceso). Il file `menu_prova_5_voci.csv` della Sezione 0.4 (voci **Olive ascolane**, **Gricia**, **Salsiccia**, **Insalata mista**, **Aranciata**, numeri 70–74) deve essere nella cartella **Download** del Telefono A (copialo come nella procedura **P2**, con il cavo USB o Google Drive). Queste 5 voci **non** devono essere già nel menu (se ci sono da un import precedente, eliminale prima: riga → **🗑️** → **CONFERMA**).
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Configurazione** → card **Importa menu da file CSV / XLS** (sotto: **Carica o aggiorna il listino da foglio Excel**).
  2. Nella pagina **Importa menu da file**, al punto **2 Come importare?**, controlla che sia scelto **Aggiungi e aggiorna** (**I piatti nuovi si aggiungono, quelli esistenti si aggiornano.**). **Non** scegliere **Sostituisci tutto il menu**.
  3. Al punto **3 Scegli il file compilato** tocca **📤 Tocca per scegliere .xls o .csv** → nella finestra di Android apri **Download** → tocca `menu_prova_5_voci.csv`.
  4. Controlla che il pulsante ora dica **📄 File scelto: menu_prova_5_voci.csv (Tocca per cambiarlo)** e tocca **IMPORTA** in basso.
  5. Nella finestra **Conferma importazione menu** (**Vuoi importare e aggiornare le voci del file selezionato nel menu?**) tocca **IMPORTA ORA**.
  6. Leggi il riepilogo che compare nella pagina e annota i numeri.
  7. **Ripeti lo stesso file una seconda volta**: passi 3, 4, 5 e 6.
  8. Torna alla Home → **Configurazione** → **Menu e prezzi** e apri le sezioni delle 5 voci (per esempio **Antipasti** per Olive ascolane, **Primi** per Gricia, **Bibite** per Aranciata; usa la **🔍** se non le trovi): controlla che ognuna compaia **una sola volta**, con i numeri 70–74.
  9. In **C16** (P5: **Carica CSV / XLS** spento) apri **Configurazione** e guarda le card.
- ✅ **Deve succedere**:
  - dopo il primo import compare **Importazione completata (N voci)!** e il riepilogo **✅ IMPORTAZIONE COMPLETATA!** con **• Nuove voci aggiunte: 5**, **• Voci esistenti aggiornate: 0**, **• Righe ignorate/errori: 0**, **• Righe saltate per prezzo illeggibile: 0** e, sotto, il dettaglio riga per riga (**✓** = nuova, **↻** = aggiornata, **❌** = scartata);
  - al secondo import le voci **non** raddoppiano: **Nuove voci aggiunte: 0** e **Voci esistenti aggiornate: 5** (le voci sono riconosciute dalla sezione + nome);
  - al passo 8 ogni voce è presente una volta sola;
  - in **C16** la card **Importa menu da file CSV / XLS** non c'è.
- ❌ **Se non succede**: screenshot del riepilogo (scorri per vederlo tutto) e manda anche il file CSV usato.
- **Alla fine**: elimina le 5 voci importate (riga → **🗑️** → **CONFERMA**), così il prossimo import (anche ROOT-MENU-04) riparte da zero. Torna a **C1** con **P12** se hai fatto C16.
- **Ripeti in**: C16.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______


**MEN-09 — Sezioni Senza glutine, Senza lattosio, Intolleranze e modello Excel** *(operazioni 1.75)*
- **Dove**: 🖥️ emulatore, Excel su PC (italiano e, se possibile, inglese), Google Fogli; Root su Ristorante Test.
- **Passi**: come la prova **1.75**, passi 1–2 e 5–6. In più: un ristorante con l'**ordine delle sezioni già salvato** (le 3 nuove devono comparire dopo Baby, il resto invariato); sezioni spente dalla Root e dal Titolare; Magazzino, Consigliati e Cassa "Aggiungi dal listino" con piatti delle 3 sezioni; Report cibi.
- ✅ **Deve succedere**: le 3 sezioni sono attive di default ovunque e si comportano come le altre (Magazzino, Consigliati, Cassa, Report tra i cibi); tendine del modello con voci separate in ogni Excel; il foglio Elenchi non disturba l'import.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______
**MEN-10 — Sezione Stuzzichini, Liquori diventata Digestivi, dati vecchi** *(operazioni 1.77)*
- **Dove**: 🖥️ emulatore, Excel su PC; Root su Ristorante Test.
- **Passi**: come la prova **1.77**, passi 1–3 e 6–7. In più: un ristorante con l'**ordine delle sezioni già salvato** e con **Liquori spenta** dalla Root o dal Titolare (dopo l'aggiornamento Digestivi deve essere spenta allo stesso modo e nella stessa posizione); Storico conti e Report di giorni passati con liquori; reimport di un file vecchio con `LIQUORI` su voci già presenti (si aggiornano, niente doppioni); Sconti su uno stuzzichino e su un digestivo.
- ✅ **Deve succedere**: nessuna sezione "Liquori" da nessuna parte; i dati vecchi (piatti, tavoli, storico, ordine e sezioni spente) si leggono come Digestivi; al primo salvataggio vengono riscritti con il codice nuovo; Stuzzichini compare subito dopo Antipasti anche negli ordini già salvati; nel Report i digestivi sono tra le bevande.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.8 Prenotazioni (PRE)

> Dove si trova: nell'app del ristorante, come **Titolare** → **Gestione** → card **📅 Prenotazioni** (sottotitolo "Agenda sala e tavoli"). La card **non** è nella prima pagina (Home), ma dentro **Gestione**.
> Nella Root l'opzione si trova in **Moduli** → sezione **Funzioni, prenotazioni e carni** → interruttore **Prenotazioni** e, sotto, **Tipo di agenda**: **Semplice** (capienza della sala, profilo C1) o **A tavoli** (pianta con semaforo, profilo C16).

**PRE-01 — Card Prenotazioni**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono Root con la Root.
- **Prima di iniziare**: profilo **C1** (Prenotazioni **accese**, tipo **Semplice**).
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare**.
  2. Tocca **Gestione**.
  3. Guarda le card: cerca **📅 Prenotazioni** con la scritta "Agenda sala e tavoli".
  4. Tocca **INDIETRO** per tornare alla Home, poi tocca **🧹 Pulizia**: in alto, sotto il titolo **Pulizia archivi**, ci sono due linguette **Storico conti** e **Prenotazioni**. Tocca **‹** per tornare alla Home.
  5. Telefono Root: procedura **P5** → sezione **Funzioni, prenotazioni e carni** → spegni l'interruttore **Prenotazioni** → **SALVA MODULI**.
  6. Telefono A: procedura **P11** (chiudi e riapri l'app) → **Gestione**.
  7. Torna alla Home → **🧹 Pulizia**.
- ✅ **Deve succedere**:
  - al passo 3 la card **📅 Prenotazioni** c'è;
  - al passo 4 le linguette **Storico conti** / **Prenotazioni** ci sono;
  - al passo 6 la card **📅 Prenotazioni** **non c'è più** in Gestione;
  - al passo 7 il titolo diventa **Pulizia storico conti** e le due linguette spariscono (resta solo la pulizia dello storico conti).
- ❌ **Se non succede**: screenshot (**P10**) della pagina **Gestione** dopo il passo 6 e della pagina Root con l'interruttore spento. Prosegui con il passo **Alla fine**.
- **Alla fine**: Telefono Root: procedura **P5** → **Funzioni, prenotazioni e carni** → riaccendi **Prenotazioni**, **Tipo di agenda** = **Semplice** → **SALVA MODULI**. Telefono A: **P11** e controlla che la card **📅 Prenotazioni** sia tornata in **Gestione**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PRE-02 — Agenda Semplice**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: profilo **C1** (Prenotazioni accese, tipo **Semplice**). Usa **domani** come data, così non tocchi le prenotazioni di oggi.
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Gestione** → **📅 Prenotazioni**. In alto deve esserci il titolo **📋 PRENOTAZIONI SALA (CAPIENZA PERSONE)** e le linguette **📐 CONFIG. SALA**, **📅 PRENOTAZIONI**, **📊 RIEPILOGO**.
  2. Tocca **📅 PRENOTAZIONI** (se non è già selezionata).
  3. Nella barra scura con la data tocca **▶** una volta: la data diventa quella di domani (es. **📅 MER 25/11/2026 🔽**).
  4. Sotto la data ci sono 4 pulsanti: **🔒 CHIUSO**, **☀️ PRANZO**, **🌙 CENA**, **☀️🌙 ENTRAMBI**. Annota quale è colorato adesso (ti serve alla fine).
  5. Tocca **☀️🌙 ENTRAMBI**: sotto compaiono **☀️ VEDI PRANZO** e **🌙 VEDI CENA**.
  6. Tocca **🌙 VEDI CENA**. Leggi la riga **👥 Prenotati: … (Disp: …) / Max:** con accanto un numero (la capienza, di solito **80**). Annota i numeri.
  7. Tocca **➕ NUOVA PRENOTAZIONE**. Si apre la finestra **Nuova prenotazione**.
  8. Campo **Numero del tavolo (opzionale):** scrivi **12**.
  9. Campo **Numero di persone (obbligatorio):** scrivi **4**.
  10. Campo **Orario prenotazione (es. 20:30):** lascia **20:30**.
  11. Campo **Nome cliente (obbligatorio):** scrivi **Rossi** → tocca **SALVA**.
  12. Tocca **☀️ VEDI PRANZO** → **➕ NUOVA PRENOTAZIONE** → lascia vuoto il tavolo → persone **2** → orario **13:00** → nome **Bianchi** → **SALVA**.
  13. Tocca la linguetta **📊 RIEPILOGO** → tocca **▶** una volta (anche questa pagina ha una sua data: portala a domani) → tocca **☀️ RIEPILOGO PRANZO**, poi **🌙 RIEPILOGO CENA**.
  14. Procedura **P11** (chiudi e riapri l'app) → **Gestione** → **📅 Prenotazioni** → **📅 PRENOTAZIONI** → **▶** (domani) → **🌙 VEDI CENA**.
  15. Sulla riga di **Rossi** tocca **✏️** → nella finestra **Modifica prenotazione** cambia le persone in **6** → **SALVA**.
  16. Sulla riga di **Rossi** tocca **🗑️** → finestra **Elimina prenotazione** ("Vuoi eliminare questo elemento dalla giornata?") → tocca **Elimina**.
  17. Tocca **☀️ VEDI PRANZO** → sulla riga di **Bianchi** tocca **🗑️** → **Elimina**.
- ✅ **Deve succedere**:
  - al passo 11 compare in alto il messaggio **✅ Prenotazione salvata per Rossi (4 pers.)!**; nell'elenco c'è la riga con **T12**, **Rossi**, **Ore 20:30 · 4 persone**; il contatore diventa **👥 Prenotati: 4 (Disp: 76) / Max: 80** (con capienza 80; in generale i prenotati salgono di 4 e i disponibili scendono di 4);
  - al passo 12 la riga di **Bianchi** ha **—** al posto del tavolo e **Ore 13:00 · 2 persone**; il contatore del Pranzo conta **2**, quello della Cena resta **4** (i due servizi sono separati);
  - al passo 13 il **RIEPILOGO PRANZO** mostra **👥 Persone Prenotate: 2 / Max 80 (Posti Liberi: 78)** e il **RIEPILOGO CENA** mostra **4 / Max 80 (Posti Liberi: 76)**;
  - al passo 14 (dopo aver riaperto l'app) Rossi è ancora lì: la prenotazione è salvata;
  - al passo 15 la riga diventa **6 persone** e il contatore della Cena sale a **6**;
  - ai passi 16–17 le righe spariscono e i contatori tornano ai numeri annotati al passo 6.
- ❌ **Se non succede**: screenshot (**P10**) della pagina con il contatore e l'elenco; annota il passo in cui si è visto il problema. Prosegui con **Alla fine**.
- **Alla fine**: sulla data di domani tocca di nuovo il pulsante che era colorato al passo 4 (es. **🌙 CENA**), così la giornata torna com'era. Controlla che non siano rimaste prenotazioni di prova (Rossi, Bianchi).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PRE-03 — Agenda A tavoli** *(C16)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**; Telefono Root con la Root.
- **Prima di iniziare**: profilo **C16** (procedura **P5** → **Funzioni, prenotazioni e carni** → **Tipo di agenda** = **A tavoli** → **SALVA MODULI**; le altre voci di C16 come da scheda in Sezione B). Usa una data **di settimana prossima** (es. lo stesso giorno tra 7 giorni) per non toccare le prenotazioni vere.
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Gestione** → **📅 Prenotazioni**. Ora la pagina è diversa: titolo **Prenotazioni**, la data sotto, una striscia con i 7 giorni (**Lun … Dom**), in basso il pulsante **+ PRENOTA**.
  2. In alto a destra tocca l'icona **⚙️**: compaiono le linguette **Pianta standard**, **Griglia giorno**, **Lista / Filtro** e, sotto, i pulsanti del giorno (**Chiuso**, **Solo Pranzo**, **Solo Cena**, **Pranzo+Cena**, la casella **Abilita doppio turno (Cena)** e i pulsanti **Da Std**, **Nuova**, **+**, **Svuota**).
  3. Tocca **Pianta standard**. Annota i valori attuali di **Tavoli:** e **Posti default:** (ti servono alla fine). Scrivi **Tavoli:** **10** e **Posti default:** **4** → in fondo tocca **SALVA CONFIGURAZIONE STANDARD**.
  4. Tocca **Griglia giorno**. Tocca **›** (accanto alla data, in alto) finché arrivi al giorno di settimana prossima che hai scelto, oppure tocca la data e sceglilo dal calendario.
  5. Tocca **Da Std** → nella finestra **Carica Configurazione Standard** tocca **Sì, Usa Standard**.
  6. Tocca **Pranzo+Cena**. Sopra la griglia compaiono le schede **Pranzo · 0** e **Cena · 0**: tocca **Cena · 0**.
  7. Metti la spunta su **Abilita doppio turno (Cena)**.
  8. Nella griglia tocca la casella **T1 · 4 posti** (scritta "Libero / Tocca per prenotare"). Nella finestra **Tavolo 1**: **1° Turno — Nome cliente:** scrivi **Rossi**; **1° Turno — Orario (es. 19:30):** scrivi **19:30**; **2° Turno — Nome cliente (opzionale):** scrivi **Verdi**; **2° Turno — Orario (es. 21:45):** scrivi **21:45** → **SALVA**.
  9. Tocca la casella **T2 · 4 posti** → solo **1° Turno — Nome cliente:** **Neri**, orario **20:00** → **SALVA**.
  10. Tocca la casella **T3 · 4 posti** → nel campo **Posti al tavolo:** scrivi **6** → **SALVA** (senza nome: resta libero ma con 6 posti).
  11. Tocca **+ PRENOTA** (in basso): si apre **Scegli il tavolo da prenotare** con l'elenco "Tavolo N (4 posti) — Libero / Occupato: …". Tocca **ANNULLA**.
  12. Tocca la linguetta **Lista / Filtro** → con **◀ / ▶** porta la data sullo stesso giorno di settimana prossima → tocca **Cena**.
  13. Nel campo **Filtra tavoli per almeno N posti:** scrivi **6**.
  14. Cancella il **6** dal campo filtro. Torna su **Griglia giorno** e tocca **Chiuso**.
  15. Tocca **+ PRENOTA**.
- ✅ **Deve succedere**:
  - al passo 3 compare il messaggio **Configurazione Standard salvata!**;
  - al passo 5 compare **Caricata Configurazione Standard per questa data!** e la griglia mostra 10 caselle (**T1 … T10**, **4 posti**);
  - al passo 8 la casella T1 mostra **Rossi** e **19:30 · poi 21:45**; al passo 9 la casella T2 mostra **Neri** e **20:00 · 4 pers.**; le caselle libere restano verdi con **Libero**;
  - i contatori sopra la griglia (**Liberi** / **Doppio turno** / **Prenotati**) si aggiornano: con i passi 8–9 vedi **Doppio turno 1** e **Prenotati 2**, **Liberi 8**; la scheda diventa **Cena · 2**;
  - al passo 12 (semaforo) la barra dice **Liberi: 8  |  Doppio turno: 1  |  Occupati: 1** e l'elenco mostra per ogni tavolo un pallino: 🔴 **COMPLETO (Entrambe le serate prenotate)** per T1, 🟡 **LIBERO A METÀ SERA (1 turno disponibile)** per T2, 🟢 **LIBERO TUTTA LA SERA (1° e 2° serata libere)** per gli altri (attenzione: in questa pagina "Doppio turno" conta i tavoli **gialli**, con un solo turno prenotato);
  - al passo 13 nell'elenco resta **solo il Tavolo 3** (l'unico con almeno 6 posti) e i numeri della barra contano solo lui;
  - al passo 14 la griglia sparisce e compare l'avviso **Il locale è impostato come CHIUSO in questa data. Tocca l'icona ⚙️ in alto a destra per cambiare l'apertura del giorno.** e il messaggio **Giorno salvato come CHIUSO!**; nella striscia dei 7 giorni quel giorno mostra **chiuso**;
  - al passo 15 compare l'avviso **Il locale è chiuso in questa data. Tocca ⚙️ in alto per aprirlo.** e non si apre nessuna finestra di prenotazione.
- ❌ **Se non succede**: screenshot (**P10**) della griglia con i contatori e della pagina **Lista / Filtro**; annota il passo. Prosegui con **Alla fine**.
- **Alla fine**:
  1. Sul giorno usato tocca **Pranzo+Cena** (o il pulsante che era attivo prima), togli la spunta da **Abilita doppio turno (Cena)**, tocca **Svuota** → **Conferma** (cancella nomi e orari del turno visualizzato; ripeti dopo aver toccato la scheda **Pranzo**).
  2. **Pianta standard**: rimetti i valori di **Tavoli:** e **Posti default:** annotati al passo 3 → **SALVA CONFIGURAZIONE STANDARD**.
  3. Telefono Root: torna a C1 con la procedura **P12** (in particolare **Tipo di agenda** = **Semplice**).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PRE-04 — Tavolo vuoto senza numero** *(operazioni 1.64)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.64**. In più: due tavoli vuoti senza numero; un tavolo vuoto senza numero e senza capienza; **Riepilogo** e passaggio Pranzo/Cena.
- ✅ **Deve succedere**: si salvano tutti; nell'elenco "Tavolo libero (senza numero)" con "—"; il numero si aggiunge dopo con la modifica; i tavoli vuoti restano esclusi dalla Predisposizione automatica e dal conteggio delle persone.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.9 Report (RPT)

> Dove si trovano: app come **Titolare** → nella Home tocca **📊 Report** → pagina **Statistiche e report** con le card **🍽️ Report cibi e bevande più consumati**, **👥 Report presenze e ricavi** (solo se accesa dalla Root) e **🕒 Report comande (ultimi 8 giorni)**.
> I report contano **solo i conti chiusi** in Cassa. Prima di confrontare i numeri annota sempre quelli di partenza.

**RPT-01 — Report cibi / bevande**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda** (o Titolare); Telefono B come **Titolare** (Cassa e Report). Con un solo telefono + emulatore: Telefono A = emulatore, Telefono B = telefono vero.
- **Prima di iniziare**: profilo **C1**; menu di prova della Sezione 0.4; nessun tavolo aperto tra 41 e 43.
- **Passi**:
  1. Telefono B: **P3** come **Titolare** → **📊 Report** → **🍽️ Report cibi e bevande più consumati**. Si apre la pagina **Più ordinati** con le schede **Cibi** / **Bevande** e i periodi **7 giorni**, **Mese**, **Sempre**, **Periodo**.
  2. Tocca **Cibi** → **7 giorni**: annota **Piatti ordinati**, **Valore** e il numero accanto a **Carbonara**, **Tagliata**, **Margherita** (se non ci sono, scrivi 0). Tocca **Bevande** → **7 giorni**: annota i numeri di **Acqua naturale** e **Coca Cola**. Tocca **INDIETRO**.
  3. Telefono A: **P6** per aprire il **tavolo 41** con **2** adulti → **P7**: **Primi** → **+** su **Carbonara** 2 volte; **Bibite** → **+** su **Acqua naturale** 1 volta → **INVIA**.
  4. Telefono A: **P6** per il **tavolo 42** con **2** adulti → **P7**: **Carbonara** ×1, **Secondi** → **Tagliata** ×1, **Bibite** → **Coca Cola** ×1 → **INVIA**.
  5. Telefono A: **P6** per il **tavolo 43** con **2** adulti → **P7**: **Pizze** → **Margherita** ×1, **Bibite** → **Acqua naturale** ×2 → **INVIA**.
  6. Telefono B: procedura **P9** per chiudere il conto dei tavoli **41**, **42** e **43** (uno alla volta).
  7. Telefono B: **📊 Report** → **🍽️ Report cibi e bevande più consumati** → **Cibi** → **7 giorni**; poi **Mese**; poi **Sempre**.
  8. Tocca **Bevande** e ripeti **7 giorni** / **Mese** / **Sempre**.
  9. Tocca **Periodo**: scegli come inizio e fine la data di **oggi**.
- ✅ **Deve succedere**:
  - in **Cibi** (7 giorni, Mese e Sempre) **Carbonara** è salita di **3**, **Tagliata** di **1**, **Margherita** di **1** rispetto ai numeri annotati;
  - in **Bevande** **Acqua naturale** è salita di **3** e **Coca Cola** di **1**; le bevande **non** compaiono in Cibi e i piatti **non** compaiono in Bevande;
  - la classifica è in ordine dal più ordinato al meno ordinato;
  - con **Periodo** = solo oggi vedi almeno i piatti dei tavoli 41–43.
- ❌ **Se non succede**: screenshot (**P10**) delle schede Cibi e Bevande prima e dopo; annota i numeri. Prosegui (i tavoli 41–43 servono anche a RPT-02).
- **Alla fine**: niente da rimettere (i conti chiusi restano nei report).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-02 — Presenze e ricavi: Oggi**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1** (fasce: Pranzo 10:00–17:00, Cena dalle 17:01 alle 04:00; **Report presenze e ricavi** acceso). Fai prima RPT-01 e annota **a che ora** hai aperto i tavoli 41, 42, 43 (lo vedi anche in Cassa → **Storico**). Prima di aprirli, annota i numeri della scheda **Oggi** (passo 1–2).
- **Passi**:
  1. Telefono B: **📊 Report** → **👥 Report presenze e ricavi**. Si apre **Presenze e ricavi** con le schede **Oggi**, **Servizi**, **Confronti**.
  2. Tocca **Oggi**. Leggi il riquadro **☀️ Pranzo** (sottotitolo "tavoli entro le 17:00"), il riquadro **🌙 Cena** ("Tavoli aperti dalle 17:00") e **Totale giornata finora**.
  3. Confronta con i tavoli 41–43 di RPT-01: 3 tavoli × 2 adulti = **6** presenze; incasso = **€ 79** (tavolo 41: coperto 4,00 + 2 Carbonara 22,00 + Acqua 2,00 = 28,00; tavolo 42: 4,00 + 11,00 + 18,00 + 3,00 = 36,00; tavolo 43: 4,00 + 7,00 + 4,00 = 15,00).
- ✅ **Deve succedere**:
  - **Totale giornata finora** è salito di **6 presenze** e di **€ 79** rispetto ai numeri annotati prima di RPT-01;
  - i tavoli **aperti prima delle 17:00** sono contati nel **☀️ Pranzo**, quelli **aperti dalle 17:01** nella **🌙 Cena**: conta l'ora di **apertura** del tavolo, non quella di chiusura del conto (se hai aperto alle 16:50 e chiuso alle 17:20, il tavolo è nel Pranzo);
  - i numeri **Adulti**, **Bambini**, **Tavoli chiusi** e **Incasso** di ciascun servizio tornano con i conti chiusi.
- ❌ **Se non succede**: screenshot (**P10**) della scheda **Oggi** e di Cassa → **Storico** con gli orari dei tavoli. Prosegui.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-03 — Fasce e servizi** *(C20)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: oggi devono esserci conti chiusi (es. i tavoli 41–43 di RPT-01). Annota a che ora sono stati **aperti**. Profilo **C20**: procedura **P5** → **Funzioni, prenotazioni e carni** → **Fasce orarie dei servizi**: Pranzo **12:00**–**12:30**, Cena fine **23:00** → **SALVA MODULI**.
- **Passi**:
  1. Telefono B: **P11** (chiudi e riapri l'app).
  2. **📊 Report** → **👥 Report presenze e ricavi** → **Oggi**.
  3. Guarda in quale riquadro (**☀️ Pranzo** o **🌙 Cena**) sono finiti i tavoli 41–43.
- ✅ **Deve succedere**:
  - il riquadro Cena ora dice "Tavoli aperti dalle 12:30";
  - un tavolo aperto **tra le 12:31 e le 23:00** è contato nella **🌙 Cena** (anche se con le fasce di C1 era nel Pranzo); un tavolo aperto **prima delle 12:31** è nel **☀️ Pranzo**;
  - il **Totale giornata finora** è lo stesso di prima (cambia solo la divisione Pranzo/Cena).
- ❌ **Se non succede**: screenshot (**P10**) della scheda **Oggi** e annota gli orari di apertura dei tavoli. Prosegui con **Alla fine**.
- **Alla fine**: rimetti le fasce di C1 con la procedura **P12** (Pranzo 10:00–17:00, Cena fino alle 04:00), altrimenti non potrai aprire tavoli.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-04 — Confronti tra settimane** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1**. Serve almeno un giorno con conti chiusi **prima** dell'aggiornamento dell'app (es. **14 novembre**). Controlla in Cassa → **Storico** che quel giorno ci siano conti; se non ce ne sono, segna **N/A**.
- **Passi**:
  1. Telefono B: **📊 Report** → **👥 Report presenze e ricavi** → **Oggi**: in fondo c'è il riquadro **<giorno di oggi> a confronto** (es. **Martedì a confronto**) con **Vedi tutto ›**.
  2. Tocca **Confronti** (o **Vedi tutto ›**).
  3. Nel campo **Giorno:** scegli il giorno della settimana del giorno vecchio (il 14/11/2026 era **Sabato**).
  4. Guarda il riquadro **Stesso giorno, ultime N settimane (Sabato)** e la tabella **Media presenze per giorno**.
- ✅ **Deve succedere**:
  - nel grafico a colonne compare anche la colonna del **14 nov** (il giorno registrato prima dell'aggiornamento), con le presenze di quel giorno;
  - nella tabella **Media presenze per giorno** la colonna **S** (sabato) ha un valore e non "–".
- ❌ **Se non succede**: screenshot (**P10**) della scheda **Confronti** e di Cassa → **Storico** del 14/11. Prosegui.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-05 — Report spenti** *(C16)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: profilo **C16** (procedura **P5** → **Report e grafici** → **Report presenze e ricavi** spento, **Grafici nei report** spento → **SALVA MODULI**; le altre voci come da scheda C16).
- **Passi**:
  1. Telefono B: **P11** → **📊 Report**.
- ✅ **Deve succedere**: nella pagina **Statistiche e report** ci sono solo **🍽️ Report cibi e bevande più consumati** e **🕒 Report comande (ultimi 8 giorni)**; la card **👥 Report presenze e ricavi** **non c'è**.
- ❌ **Se non succede**: screenshot (**P10**) della pagina **Statistiche e report**.
- **Alla fine**: torna a C1 con **P12** (Report presenze e ricavi **acceso**, Grafici **accesi**) e controlla che la card sia tornata.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-06 — Grafici**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: profilo **C1** (Grafici nei report **acceso**).
- **Passi**:
  1. Telefono B: **📊 Report** → **👥 Report presenze e ricavi** → **Oggi**: guarda il grafico a colonne del riquadro **<giorno> a confronto**. Poi **Confronti**: guarda il grafico **Stesso giorno, ultime N settimane** e la tabella colorata **Media presenze per giorno**. Fai uno screenshot (**P10**).
  2. Telefono Root: procedura **P5** → **Report e grafici** → spegni **solo** **Grafici nei report** (lascia acceso **Report presenze e ricavi**) → **SALVA MODULI**.
  3. Telefono B: **P11** → ripeti il passo 1.
- ✅ **Deve succedere**:
  - passo 1 (grafici accesi): si vedono le barre colorate nel riquadro **<giorno> a confronto**, il grafico a colonne **Stesso giorno, ultime N settimane** e, nei **🍽️ Report cibi e bevande più consumati**, la barra arancione sotto ogni piatto;
  - passo 3 (grafici spenti): le barre e il grafico a colonne **non** ci sono più; restano tutti i numeri (presenze, incassi, quantità, importi) e i testi;
  - in **C16** non si vede nulla perché tutta la card **👥 Report presenze e ricavi** è spenta (RPT-05).
- ❌ **Se non succede**: se la pagina si blocca o l'app si chiude, screenshot e annota il passo.
- **Alla fine**: Telefono Root: **P5** → **Report e grafici** → riaccendi **Grafici nei report** → **SALVA MODULI**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-07 — PULISCI MEMORIA** *(ex 1.19)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1**. Annota i numeri di partenza: **📊 Report** → **🍽️ Report cibi e bevande più consumati** → **Cibi** → **Sempre** (**Piatti ordinati** e **Valore**); **👥 Report presenze e ricavi** → **Servizi** → **Mese** (**Presenze** e **Incasso**). In Cassa → **Storico** annota quanti giorni/conti ci sono.
- **Passi**:
  1. Telefono B: **📊 Report** → **🍽️ Report cibi e bevande più consumati**.
  2. In basso tocca **PULISCI MEMORIA**. Si apre la finestra **Pulizia memoria report** ("Scegli cosa rimuovere per liberare spazio:").
  3. Leggi la frase in alto e le tre scelte: **🧹 Pulisci più vecchi di 60 giorni**, **🧹 Pulisci più vecchi di 30 giorni**, **🗑️ Azzera tutto**.
  4. Tocca **🧹 Pulisci più vecchi di 30 giorni**.
  5. Nella finestra **Pulire i dati più vecchi di 30 giorni?** tocca **SÌ, PULISCI**.
  6. Rileggi i numeri annotati in **Prima di iniziare** (Report e Cassa → **Storico**).
- ✅ **Deve succedere**:
  - nella finestra del passo 2 **non ci sono caselle da spuntare**: le scelte sono riquadri da toccare;
  - la frase in alto dice **Cancella i dati dei report (cibi, bevande, presenze e incassi). Lo storico conti e le prenotazioni non vengono toccati.**;
  - dopo il passo 5 compare **🧹 Pulizia completata: rimosse N giornate di report più vecchie di 30 giorni.** (N può essere **0** se tutti i dati sono recenti);
  - spariscono dai report **solo** i giorni più vecchi di 30 giorni: con N = 0 i numeri sono identici a prima; i giorni degli ultimi 30 giorni restano;
  - Cassa → **Storico** è **uguale** a prima.
- ❌ **Se non succede**: screenshot (**P10**) della finestra e dei numeri prima/dopo. Prosegui.
- **Alla fine**: niente da rimettere (i dati cancellati non si recuperano: per questo si usa solo il ristorante di prova).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-08 — Azzera tutto** *(ex 1.19, solo sul cliente di test)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: **solo su Ristorante Test**. Fai questa prova **dopo** RPT-01…07 e RPT-10 (cancella tutti i dati dei report). Annota quanti conti ci sono in Cassa → **Storico**.
- **Passi**:
  1. Telefono B: **📊 Report** → **🍽️ Report cibi e bevande più consumati** → **PULISCI MEMORIA**.
  2. Tocca **🗑️ Azzera tutto** ("Cancella tutti i dati dei report, oggi compreso").
  3. Prima finestra **Azzerare tutto?**: leggi il testo → tocca **CONTINUA**.
  4. Seconda finestra **Ultima conferma** ("L'operazione non si può annullare. Confermi l'azzeramento?") → tocca **SÌ, AZZERA TUTTO**.
  5. Guarda **Cibi** → **Sempre**, poi **INDIETRO** → **👥 Report presenze e ricavi** → **Oggi** e **Servizi**.
  6. **INDIETRO** fino alla Home → **Gestione** → **Cassa** → scheda **Storico**.
- ✅ **Deve succedere**:
  - le conferme sono **due** (**Azzerare tutto?** e **Ultima conferma**); con **ANNULLA** in una delle due non si cancella nulla;
  - dopo il passo 4 compare **🧹 Report azzerati. Lo storico conti è rimasto.**;
  - i report cibi, bevande, presenze e incassi sono vuoti (zero);
  - Cassa → **Storico** ha gli stessi conti di prima.
- ❌ **Se non succede**: screenshot (**P10**) dei report e dello Storico. Prosegui.
- **Alla fine**: i report si riempiono di nuovo da soli con i prossimi conti chiusi. Niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-09 — Pulizia archivi (Home → Pulizia)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1** (Prenotazioni accese). In Cassa → **Storico** scegli **un giorno vecchio** con pochi conti (es. il più vecchio) e annotane la data. Crea anche una prenotazione **passata**: **Gestione** → **📅 Prenotazioni** → **📅 PRENOTAZIONI** → **◀** (ieri) → **➕ NUOVA PRENOTAZIONE** → persone **2**, nome **Prova pulizia** → **SALVA**. Annota i numeri dei report: **🍽️ Report cibi e bevande più consumati** → **Cibi** e **Bevande** → **Sempre**; **👥 Report presenze e ricavi** → **Servizi** → **Mese** (Presenze, Incasso).
- **Passi**:
  1. Telefono B: Home → **🧹 Pulizia**. Si apre **Pulizia archivi** con le linguette **Storico conti** e **Prenotazioni**, il riquadro **Spazio usato** e i pulsanti **Più vecchi di 6 mesi**, **Più vecchi di 1 anno**, **Scegli date**.
  2. Linguetta **Storico conti**: leggi l'avviso giallo in basso (con ⚠️).
  3. Tocca **Più vecchi di 6 mesi**: guarda quali mesi si spuntano nell'elenco **Mesi presenti nello storico conti:** e il testo del pulsante rosso in basso. Poi tocca **Più vecchi di 1 anno** e guarda di nuovo.
  4. Togli tutte le spunte dai mesi. Tocca **Scegli date** → tocca **Dal 📅** e scegli nel calendario il giorno vecchio annotato → tocca **Al 📅** e scegli **lo stesso giorno**.
  5. Tocca il pulsante rosso (ora **ELIMINA INTERVALLO DATE**) → finestra **Conferma eliminazione storici** → tocca **ELIMINA**.
  6. Torna a **📊 Report** e rileggi i numeri annotati; poi **Gestione** → **Cassa** → **Storico**.
  7. Torna in **🧹 Pulizia** → linguetta **Prenotazioni** → spunta il mese di **ieri** nell'elenco **Mesi prenotazioni passate (< oggi):** → tocca **ELIMINA 1 MESE** → finestra **Conferma eliminazione** → **ELIMINA ORA**.
  8. **Gestione** → **📅 Prenotazioni** → **◀** (ieri) e poi **▶ ▶** (domani).
- ✅ **Deve succedere**:
  - al passo 2 l'avviso dice **Cancella solo l’elenco dei conti chiusi. I report non vengono toccati.**;
  - al passo 3 si spuntano **solo** i mesi più vecchi di 6 mesi (o di 1 anno) e il pulsante diventa **ELIMINA N MESI**; se non ce ne sono, nessun mese si spunta e il pulsante resta **ELIMINA SELEZIONATI**;
  - al passo 5 la finestra dice "Stai per eliminare definitivamente 1 giornate di storico conti. I report non vengono toccati. Procedere?" e poi compare **Storici ordini eliminati con successo!**;
  - al passo 6 il **Report** (presenze, incassi, cibi, bevande) è **identico a prima**; nello **Storico** della Cassa manca **solo** il giorno scelto;
  - al passo 7, appena tocchi la linguetta **Prenotazioni**, l'avviso giallo in basso cambia e dice **Cancella solo le prenotazioni dei giorni passati. Le prenotazioni di oggi e dei giorni futuri, lo storico conti e i report non vengono toccati.** (tornando su **Storico conti** torna l'avviso dei conti chiusi); la finestra di conferma dice "Le prenotazioni di oggi e future non verranno toccate." e compare **Archivio ripulito con successo!**;
  - al passo 8 la prenotazione di ieri (**Prova pulizia**) non c'è più; le prenotazioni di oggi e future sono ancora lì; Report e Storico conti non sono cambiati.
- ❌ **Se non succede**: screenshot (**P10**) della pagina Pulizia e dei numeri del Report prima/dopo. Fermati se vedi sparire dati diversi da quelli scelti.
- **Alla fine**: i conti cancellati non si recuperano (è il ristorante di prova). Niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-10 — Report comande (ultimi 8 giorni)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1**. Fai prima **COM-18** (rettifica di un piatto già inviato) e **COM-19** (eliminazione di una riga non inviata e di una inviata) e annota il numero del tavolo usato; il conto di quel tavolo deve essere chiuso (**P9**).
- **Passi**:
  1. Telefono B: **📊 Report** → **🕒 Report comande (ultimi 8 giorni)**. Si apre **Cronologia comande** con i giorni (**Oggi (N)**, **Ieri (N)**, …) e i tre numeri **Tavoli**, **Modificati**, **Eliminati**.
  2. Tocca **Oggi**. Guarda la riga del tavolo di COM-18/19: "Tavolo N · X adulti", il servizio (☀️ Pranzo / 🌙 Cena), "N piatti · € …", **PAGATO** e "⚠️ N rettif.".
  3. Tocca la riga del tavolo (freccia **▾**): si aprono gli invii (**🟢 ORDINE INIZIALE · inviato ore …**, **🔵 AGGIORNAMENTO N …**).
  4. In basso tocca **PULISCI**.
  5. Nella finestra **Pulisci Report Comande** tocca **ANNULLA**.
- ✅ **Deve succedere**:
  - **Tavoli** conta i tavoli del giorno; **Modificati** conta **1** in più per la rettifica di COM-18; **Eliminati** conta **1** in più per la riga **inviata** eliminata in COM-19 (la riga mai inviata non è registrata);
  - nel dettaglio il piatto modificato è barrato con **MODIFICATO hh:mm** a destra e il nuovo piatto ha sopra **↳ 🔄 Sostituisce: …**; il piatto eliminato è barrato con **ELIMINATO hh:mm**;
  - al passo 4 la finestra chiede conferma: "Vuoi cancellare tutte le comande memorizzate nel Report Comande (ultimi 8 giorni)? Nota: i tavoli attualmente aperti in sala non verranno toccati." con **SÌ, PULISCI** e **ANNULLA**;
  - dopo **ANNULLA** i dati sono ancora tutti lì.
- ❌ **Se non succede**: screenshot (**P10**) del dettaglio del tavolo. Prosegui.
- **Alla fine**: niente da rimettere. (Se vuoi provare anche **SÌ, PULISCI**, fallo solo alla fine del giro: compare **REPORT COMANDE PULITO** e la cronologia si svuota.)
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**RPT-11 — Modifiche a catena nel Report comande** *(operazioni 1.69)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.69**, passo 3, anche con una catena di 3 modifiche.
- ✅ **Deve succedere**: come in Cassa: piatto di partenza e piatto finale, senza passaggi intermedi.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.10 Notifiche (NOT)

> Come funzionano: quando la Comanda invia un ordine, l'app manda un avviso agli altri telefoni. Lo ricevono i telefoni entrati come **Titolare** (Cassa) e come **Preparazione** (reparti); i telefoni **Comanda** ricevono solo l'avviso di conto chiuso.
> - Se l'app è aperta sullo schermo: suona e compare in alto un riquadro **🍽️ Aggiornamento Ristorante** con il testo (es. **Ordine tavolo 44 inviato**).
> - Se l'app è in secondo piano (hai premuto il tasto Home): suona e compare una notifica nella barra in alto di Android.
> - Se su un telefono non arriva niente: controlla in Android **Impostazioni** → **App** → **Ristorante Test** → **Notifiche** che siano consentite.

**NOT-01 — Due notifiche ravvicinate** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** con lo schermo **Cucina** aperto (oppure come **Titolare** sulla Home). Con un solo telefono + emulatore: Telefono A = emulatore, Telefono B = telefono vero (così senti il suono).
- **Prima di iniziare**: profilo **C1**; sul Telefono B suoneria non silenziosa e volume alto; tavolo **44** libero.
- **Passi**:
  1. Telefono B: **P3** come **Preparazione** → **P8** → **Cucina**. Lascia lo schermo acceso.
  2. Telefono A: **P6** per aprire il **tavolo 44** con **2** adulti → **P7**: **Primi** → **Carbonara** ×1 → **INVIA**.
  3. Subito dopo (entro 5–10 secondi) Telefono A: **Dolci** → **+** su **Tiramisù** → **CONFERMA 1 PIATTO** → **INVIA**.
  4. Guarda e ascolta il Telefono B.
- ✅ **Deve succedere**:
  - sul Telefono B il suono si sente **due volte**;
  - compare prima il riquadro **🍽️ Aggiornamento Ristorante** con **Ordine tavolo 44 inviato**, poi lo stesso riquadro con **Aggiornamento 1 ordine tavolo 44 inviato** (il secondo prende il posto del primo: è normale);
  - sullo schermo **Cucina** arrivano **sia** la Carbonara **sia** il Tiramisù.
- ❌ **Se non succede**: annota quante volte ha suonato e quale testo hai visto; screenshot (**P10**) del Telefono B. Prosegui.
- **Alla fine**: chiudi il tavolo 44 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**NOT-02 — Suoneria**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare** (la suoneria si sceglie solo dal Titolare e vale **solo per quel telefono**); Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1**; volume del Telefono B alto; tavolo **45** libero.
- **Passi**:
  1. Telefono B: **P3** come **Titolare** → **⚙️ Configurazione** → **⚙️ Impostazioni** → **🔔 Suoneria e notifiche** (**Configura ›**).
  2. Nella finestra **Suoneria e notifiche** annota la scelta attuale (di solito **🔔 1. Campanello classico doppio (Default)**).
  3. Sotto **2. SUONO DELLE NOTIFICHE** tocca **🎺 3. Sirena / Avviso sala rumorosa**: deve suonare subito un'anteprima → tocca **SALVA**.
  4. Torna alla Home e lasciala aperta.
  5. Telefono A: **P6** per il **tavolo 45** con **2** adulti → **P7**: **Carbonara** ×1 → **INVIA**.
  6. Telefono B: **⚙️ Configurazione** → **⚙️ Impostazioni** → **🔔 Suoneria e notifiche** → tocca **🔇 Nessuna suoneria (Solo avviso visivo)** → **SALVA** → torna alla Home.
  7. Telefono A: nel tavolo 45 aggiungi **Tiramisù** ×1 → **INVIA**.
- ✅ **Deve succedere**:
  - al passo 3 compare **✅ Impostazioni suoneria e notifiche salvate!**;
  - al passo 5 il Telefono B suona con la **sirena** (non più con il campanello) e mostra **Ordine tavolo 45 inviato**;
  - al passo 6 compare **🔇 Notifiche attive in modalità silenziosa!**;
  - al passo 7 il Telefono B **non suona** ma mostra lo stesso il riquadro con **Aggiornamento 1 ordine tavolo 45 inviato**.
- ❌ **Se non succede**: annota il suono sentito e fai uno screenshot (**P10**) della finestra **Suoneria e notifiche**. Prosegui con **Alla fine**.
- **Alla fine**: Telefono B: **🔔 Suoneria e notifiche** → rimetti la scelta annotata al passo 2 (es. **🔔 1. Campanello classico doppio (Default)**) e **🟢 Notifiche attive (Default)** → **SALVA**. Chiudi il tavolo 45 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**NOT-03 — Logo delle notifiche** *(C17)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root con la Root; Telefono B come **Titolare** (riceve la notifica); Telefono A come **Comanda** (invia). Il logo si vede **solo** nella notifica di Android, cioè quando l'app del Telefono B è in secondo piano.
- **Prima di iniziare**: sul Telefono Root un'immagine (es. il logo del ristorante) nella Galleria. Profilo **C17**: procedura **P5** → sezione **Scontrino, logo e QR** → **Logo delle notifiche** → **+ Aggiungi logo** → scegli l'immagine → **SALVA MODULI**. Tavolo **46** libero.
- **Passi**:
  1. Telefono B: **P11** (chiudi e riapri) → **P3** come **Titolare** → premi il tasto **Home** di Android (l'app resta aperta in secondo piano).
  2. Telefono A: **P6** per il **tavolo 46** con **2** adulti → **P7**: **Carbonara** ×1 → **INVIA**.
  3. Telefono B: guarda la barra in alto, poi scorri dall'alto verso il basso per aprire la tendina delle notifiche. Fai uno screenshot (**P10**).
  4. Telefono Root: **P5** → **Scontrino, logo e QR** → **Logo delle notifiche** → tocca **Rimuovi** (deve comparire "Nessun logo notifiche attivo.") → **SALVA MODULI**.
  5. Telefono B: **P11** → **P3** come **Titolare** → tasto **Home** di Android.
  6. Telefono A: nel tavolo 46 aggiungi **Tiramisù** ×1 → **INVIA**.
  7. Telefono B: apri la tendina delle notifiche e guarda l'icona.
- ✅ **Deve succedere**:
  - al passo 3 la notifica **🍽️ Aggiornamento Ristorante** / **Ordine tavolo 46 inviato** ha come icona piccola il **logo caricato dalla Root** (Android può mostrarlo come sagoma di un solo colore: va bene se si riconosce la forma);
  - al passo 7 l'icona è tornata quella **standard** (una "i" in un cerchio).
- ❌ **Se non succede**: screenshot (**P10**) della tendina delle notifiche e della pagina Root. Prosegui con **Alla fine**.
- **Alla fine**: chiudi il tavolo 46 con **P9**. Torna a C1 con **P12** (**Scontrino, logo e QR** tutto spento).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.11 Rete instabile (NET)

> **Come staccare e riattaccare la rete** (vale per NET-01, NET-02, NET-03)
>
> **Sull'emulatore (Pixel 10 Pro)**
> 1. Porta il mouse sul bordo **in alto** dello schermo del telefono virtuale, tieni premuto il tasto sinistro e trascina verso il basso: si apre la tendina. Trascina di nuovo verso il basso per aprire tutti i riquadri (Impostazioni rapide).
> 2. Tocca il riquadro **Modalità aereo** (in inglese **Airplane mode**, icona dell'aereo): diventa colorato e in alto compare l'aereo.
> 3. Controlla il riquadro **Internet**: deve dire che non è connesso. Se il Wi-Fi è ancora acceso, tocca **Internet** e spegni **Wi-Fi** e i dati mobili (la riga con il nome dell'operatore, es. **T-Mobile**).
> 4. Per riattaccare: riapri la tendina e tocca di nuovo **Modalità aereo** (e, se li avevi spenti, riaccendi **Wi-Fi** e dati da **Internet**).
> (L'emulatore usa la connessione del PC: **non** spegnere il Wi-Fi del PC.)
>
> **Sul telefono vero**
> 1. Scorri con un dito dal bordo **in alto** verso il basso, due volte, per aprire tutti i riquadri.
> 2. Tocca **Modalità aereo** (su alcuni telefoni **Modalità offline**). Controlla che le icone del Wi-Fi e delle tacche dei dati siano sparite; se il Wi-Fi resta acceso, tocca anche **Wi-Fi** per spegnerlo.
> 3. Per riattaccare tocca di nuovo **Modalità aereo** (e riaccendi **Wi-Fi** se lo avevi spento).
>
> **Come capire se l'app è offline**: nella Home dell'app, in alto a sinistra, la scritta passa da **Online · <ruolo>** a **Offline · <ruolo>** e il pallino diventa rosso. Può servire qualche secondo.
> **Importante**: mentre il telefono è offline **non chiudere l'app** dalle app recenti (niente **P11**) finché la rete non è tornata.

**NET-01 — Piatto senza Wi-Fi** *(ex 1.4, 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda** (è quello che stacchi dalla rete: va bene l'emulatore); Telefono B come **Preparazione** sullo schermo **Cucina** (resta in rete).
- **Prima di iniziare**: profilo **C1**; tavolo **50** libero.
- **Passi**:
  1. Telefono B: **P3** come **Preparazione** → **P8** → **Cucina**.
  2. Telefono A (in rete): **P3** come **Comanda** → **P6** per aprire il **tavolo 50** con **2** adulti → **P7**: **Carbonara** ×1 → **INVIA**. Controlla che sul Telefono B compaia **T 50** con la Carbonara.
  3. Telefono A: stacca la rete (vedi riquadro sopra). Torna alla Home dell'app e aspetta la scritta **Offline · Comanda**.
  4. Telefono A: tocca **Comanda** → tocca il chip del **tavolo 50** → **Dolci** → **+** su **Tiramisù** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTI** (o **INVIA**).
  5. Aspetta 5 secondi e guarda il Telefono A e il Telefono B.
  6. Telefono A: riattacca la rete. Aspetta fino a 30 secondi (in Home torna **Online · Comanda**).
  7. Guarda lo schermo **Cucina** del Telefono B.
- ✅ **Deve succedere**:
  - al passo 5, sul Telefono A, dopo circa 3 secondi compare l'avviso **📶 Connessione lenta o assente: la comanda è salvata sul telefono e arriverà agli altri appena torna la rete. Stampo adesso.**; il riquadro diventa **Aggiornamento 1** e il Tiramisù non torna in **Da inviare**;
  - al passo 5 il Telefono B **non** ha ancora il Tiramisù;
  - al passo 7, entro pochi secondi dal ritorno della rete, sul Telefono B compare il **Tiramisù** del tavolo 50, **una sola volta** (nessun piatto doppio, la Carbonara non si ripete).
- **Seconda parte — app chiusa mentre è senza rete** (correzione del 24/11):
  8. Telefono A: stacca di nuovo la rete e aspetta **Offline · Comanda**.
  9. Telefono A: tavolo 50 → **Dolci** → **+** su **Tiramisù** → **CONFERMA 1 PIATTO** → **INVIA 1 PIATTO**. Aspetta l'avviso **📶 Connessione lenta o assente…**.
  10. Telefono A: chiudi davvero l'app con **P11** (passi 1 e 2: **non** riaprirla ancora).
  11. Telefono A: riattacca la rete. Poi riapri l'app ed entra come **Comanda** (**P3**).
  12. Guarda lo schermo **Cucina** del Telefono B per 30 secondi.
- ✅ **Deve succedere** (seconda parte): dopo il passo 11, entro pochi secondi dall'accesso, sul Telefono B compare il **secondo Tiramisù** del tavolo 50 (**Aggiornamento 2**), una sola volta. L'invio fatto senza rete **non** si perde anche se l'app è stata chiusa.
- ❌ **Se non succede**: screenshot (**P10**) del Telefono A al passo 5 e del Telefono B ai passi 7 e 12; annota se il piatto è arrivato doppio, non è arrivato, o è arrivato solo dopo aver riaperto l'app. Prosegui con **Alla fine**.
- **Alla fine**: controlla che il Telefono A sia di nuovo in rete (niente modalità aereo). Chiudi il tavolo 50 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**NET-02 — Cassa offline**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa** (è quello che stacchi dalla rete: va bene l'emulatore); Telefono A come **Comanda** (resta in rete).
- **Prima di iniziare**: profilo **C1**; tavolo **51** libero.
- **Passi**:
  1. Telefono A: **P6** per aprire il **tavolo 51** con **2** adulti → **P7**: **Carbonara** ×1 → **INVIA**. Resta nella pagina **Comanda**: in alto c'è il chip del tavolo 51.
  2. Telefono B (in rete): **P3** come **Titolare** → **Gestione** → **Cassa** → scheda **Conto** → **Seleziona un tavolo** → **Tavolo 51** → scheda **Scontrino**.
  3. Telefono B: stacca la rete (riquadro sopra). Aspetta 10 secondi.
  4. Telefono B: in basso **CHIUDI CONTO** → nella finestra **Chiusura Conto · Tavolo 51** tocca **CHIUDI CONTO**.
  5. Guarda il Telefono B (scheda **Aperti**) e il Telefono A (chip in alto) per 30 secondi.
  6. Telefono B: riattacca la rete. Aspetta fino a 30 secondi.
  7. Guarda di nuovo il Telefono A; sul Telefono B apri la scheda **Storico**.
- ✅ **Deve succedere** (annota quale dei due comportamenti vedi):
  - **comportamento previsto dal codice**: al passo 4 sul Telefono B compare **Ordine tavolo 51 chiuso** e il tavolo sparisce da **Aperti** sul Telefono B; al passo 5 il Telefono A vede **ancora** il tavolo 51; al passo 7 il tavolo 51 sparisce anche dal Telefono A e nello **Storico** compare **una sola volta**;
  - **comportamento accettato**: compare la finestra **Chiusura non riuscita** ("… Il tavolo resta aperto: controlla la connessione e riprova.") e il tavolo resta aperto ovunque; in questo caso, tornata la rete, chiudi il conto di nuovo e controlla che nello Storico compaia una sola volta;
  - in nessun caso il tavolo deve risultare chiuso due volte o sparire senza finire nello Storico.
- ❌ **Se non succede**: screenshot (**P10**) dei due telefoni ai passi 5 e 7. Prosegui con **Alla fine**.
- **Alla fine**: controlla che il Telefono B sia di nuovo in rete. Se il tavolo 51 è ancora aperto, chiudilo con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**NET-03 — Cambio di rete durante il servizio**
- **Dove**: 📱 serve un **telefono vero** (serve passare davvero da una rete Wi-Fi all'altra o ai dati mobili).
- **Telefoni e ruoli**: Telefono A come **Comanda**: meglio un telefono vero con SIM e dati mobili attivi (sull'emulatore funziona lo stesso: spegnendo il Wi-Fi passa ai dati mobili simulati); Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo **C1**; Telefono A collegato al **Wi-Fi** e con i **dati mobili** accesi; tavolo **52** libero.
- **Passi**:
  1. Telefono B: **P3** come **Preparazione** → **P8** → **Cucina**.
  2. Telefono A: **P6** per aprire il **tavolo 52** con **2** adulti → **P7**: **Carbonara** ×1 → **INVIA**.
  3. Telefono A: apri la tendina in alto → spegni **solo** il **Wi-Fi** (i dati mobili restano accesi; **non** usare la modalità aereo). Aspetta 10 secondi.
  4. Telefono A: nel tavolo 52 aggiungi **Tiramisù** ×1 → **INVIA**.
  5. Telefono A: riaccendi il **Wi-Fi** e aspetta che si colleghi (icona Wi-Fi piena). Aspetta 10 secondi.
  6. Telefono A: nel tavolo 52 aggiungi **Bibite** → **Acqua naturale** ×1 → **INVIA**.
  7. Telefono A: torna alla Home dell'app e guarda la scritta in alto a sinistra.
- ✅ **Deve succedere**:
  - l'app **non si chiude** e non si blocca in nessun passo;
  - dopo ogni invio, entro pochi secondi, il Telefono B mostra il piatto nuovo del tavolo 52 (il Tiramisù dopo il passo 4; l'Acqua naturale non va in Cucina perché "non da preparare", ma sul Telefono A il riquadro diventa **Aggiornamento 2**);
  - al passo 7 la scritta è **Online · Comanda** (durante il cambio può comparire per pochi secondi **Offline**).
- ❌ **Se non succede**: annota il passo e il tempo di attesa; screenshot (**P10**). Se l'app si chiude da sola, annota l'ora esatta. Prosegui con **Alla fine**.
- **Alla fine**: Telefono A con Wi-Fi acceso. Chiudi il tavolo 52 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.12 Impostazioni del Titolare (IMP)

> Dove si trovano: app come **Titolare** → Home → **⚙️ Configurazione** → **⚙️ Impostazioni**. Nella pagina **Impostazioni** ci sono: **🧾 Dati ristorante e scontrino**, **🔔 Suoneria e notifiche**, **🕒 Fasce orarie**, **🗂️ Sezioni menu e ordinamento**, **📲 Installa l'app su un altro telefono**, gli aggiornamenti, **🛡️ Password, telefoni e turno**, **🧹 Pulizia menu (tutto o singola sezione)** e **⚠️ Cancella tutto e riparti da zero**.

**IMP-01 — Dati scontrino**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: profilo **C1**.
- **Passi**:
  1. Telefono B: **P3** come **Titolare** → **⚙️ Configurazione** → **⚙️ Impostazioni** → **🧾 Dati ristorante e scontrino**. Si apre la pagina **Dati scontrino** con l'anteprima in alto e i campi sotto.
  2. Fai uno screenshot (**P10**) dei campi: ti serve per rimetterli com'erano.
  3. Nel campo **Nome del ristorante** cambia una lettera (es. aggiungi " prova" in fondo) e guarda l'anteprima mentre scrivi.
  4. Compila (o controlla) **Ragione sociale**, **Indirizzo**, **Telefono**, **Partita IVA**, **Messaggio in fondo**.
  5. Svuota del tutto il campo **Ragione sociale** e guarda l'anteprima.
  6. Tocca **SALVA** → nella finestra **Conferma dati ristorante** tocca **SALVA DATI**.
  7. Tocca **INDIETRO**, poi riapri **🧾 Dati ristorante e scontrino**.
- ✅ **Deve succedere**:
  - l'anteprima si aggiorna **mentre scrivi** (il nome compare in MAIUSCOLO);
  - sotto l'anteprima c'è la scritta **Anteprima: si aggiorna mentre scrivi. Le righe vuote non si stampano.**;
  - al passo 5 la riga della ragione sociale **sparisce** dall'anteprima;
  - al passo 6 compare **DATI RISTORANTE SALVATI CON SUCCESSO!**; al passo 7 i campi hanno i valori salvati;
  - il preconto stampato in **CAS-08** riporta questi dati (serve la stampante cassa; senza stampante controlla solo l'anteprima).
- ❌ **Se non succede**: screenshot (**P10**) della pagina **Dati scontrino**. Prosegui con **Alla fine**.
- **Alla fine**: rimetti i campi come nello screenshot del passo 2 → **SALVA** → **SALVA DATI**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**IMP-02 — Fasce orarie dal Titolare**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono Root con la Root.
- **Prima di iniziare**: profilo **C1** (Pranzo 10:00–17:00, Cena fino alle 04:00).
- **Passi**:
  1. Telefono B: **⚙️ Configurazione** → **⚙️ Impostazioni** → **🕒 Fasce orarie** (a destra si leggono gli orari attuali).
  2. Nella finestra **Fasce orarie servizi**, sotto **☀️ PRANZO**, campo **Alle ore**: scrivi **16:30**. Guarda sotto **🌙 CENA** il campo **Dalle ore (auto)**.
  3. Tocca **SALVA**.
  4. Telefono Root: procedura **P4** → **Impostazioni app** → **Moduli** → **Funzioni, prenotazioni e carni** → guarda **Fasce orarie dei servizi** (se la pagina era già aperta, tocca **Aggiorna** in alto).
- ✅ **Deve succedere**:
  - al passo 2 **Dalle ore (auto)** della Cena diventa **16:31** da solo;
  - al passo 3 compare **✅ Fasce orarie salvate: Pranzo 10:00-16:30 • Cena 16:31-04:00** e la riga **🕒 Fasce orarie** mostra i nuovi orari;
  - al passo 4 la Root mostra Pranzo **10:00**–**16:30** e Cena **16:31**–**04:00** (riga riassuntiva "Pranzo 10:00-16:30 · Cena 16:31-04:00").
- ❌ **Se non succede**: screenshot (**P10**) del telefono e della pagina Root. Prosegui con **Alla fine**.
- **Alla fine**: Telefono B: **🕒 Fasce orarie** → Pranzo **Alle ore** **17:00** → **SALVA**. Controlla il messaggio **✅ Fasce orarie salvate: Pranzo 10:00-17:00 • Cena 17:01-04:00**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**IMP-03 — Installa l'app su un altro telefono**
- **Dove**: 🖥️ si fa sull'**emulatore**, ma sull'emulatore non c'è WhatsApp: vedrai solo il menu di condivisione di Android. L'invio vero su WhatsApp si prova su un telefono vero.
- **Telefoni e ruoli**: Telefono B come **Titolare** (telefono vero con WhatsApp o Gmail/Drive); un secondo telefono su cui installare (può essere il Telefono A o l'emulatore).
- **Prima di iniziare**: profilo **C1**.
- **Passi**:
  1. Telefono B: **⚙️ Configurazione** → **⚙️ Impostazioni** → **📲 Installa l'app su un altro telefono**.
  2. Si apre il menu di condivisione di Android con il titolo **📤 Condividi APK <nome app> con:**. Scegli **WhatsApp** (o Gmail / Drive / Quick Share) e mandalo a te stesso o al secondo telefono.
  3. Sul secondo telefono apri il messaggio: c'è il file **<nome app>.apk** con il testo **📲 Ecco l'app '<nome app>'! Tocca il file per installarla.**
  4. Tocca il file e installalo come nella procedura **P2** (se è già installata la stessa versione, Android propone di aggiornare/reinstallare: puoi annullare).
- ✅ **Deve succedere**:
  - non è un link né un QR: si condivide **il file dell'app** (APK) del ristorante;
  - il file si chiama come l'app del cliente (es. **Ristorante_Test.apk**) e si installa;
  - una volta aperta, l'app è quella del **Ristorante Test** (stessa icona, stesso nome, stessa versione del Telefono B).
- ❌ **Se non succede**: annota il messaggio di errore (es. **⚠️ Errore preparazione APK: …**) e fai uno screenshot (**P10**).
- **Alla fine**: niente da rimettere. Puoi cancellare il file dalla cartella **Download** del Telefono B.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**IMP-04 — Sezioni e ordine del Titolare**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** o **C18** (in C18 la Root ha spento **Crudi** e **Menu baby** e messo **Dolci** in cima).
- **Passi**:
  1. Telefono B: **⚙️ Configurazione** → **⚙️ Impostazioni** → **🗂️ Sezioni menu e ordinamento** (a destra "N di N attive ›").
  2. Si apre la finestra **Sezioni menu e ordinamento** con la frase **Spunta le sezioni che vuoi usare nel tuo locale e usa le frecce ⬆️ ⬇️ per decidere l'ordine in Comanda, Menu e Cassa:**. Fai uno screenshot (**P10**) dell'elenco.
  3. Togli la spunta da **🍔 Panini**.
  4. Sulla riga **🍕 Pizze** tocca **⬆️** più volte, finché Pizze diventa la numero **1**.
  5. Tocca **SALVA**.
  6. Telefono A: **P11** → **Comanda** → apri un tavolo (**P6**, **tavolo 53**, 2 adulti) e guarda l'ordine delle sezioni.
  7. Telefono B: **⚙️ Configurazione** → **📖 Menu e prezzi**: guarda l'ordine delle schede. Poi **Gestione** → **Cassa** → **Listino**.
  8. Telefono B: riapri **🗂️ Sezioni menu e ordinamento** → tocca **🔄 Ripristina ordine predefinito** → guarda l'elenco.
- ✅ **Deve succedere**:
  - al passo 5 compare **✅ Sezioni e ordinamento salvati!** e la riga diventa "N-1 di N attive";
  - in Comanda, in Menu e prezzi e nel Listino della Cassa **Pizze** è la prima sezione e **Panini** non c'è;
  - in **C18** nell'elenco della finestra **non compaiono** **Crudi** e **Menu baby** (spente dalla Root);
  - al passo 8 l'ordine torna quello standard (Antipasti, Angolo gastronomico, … ; in C18 quello deciso dalla Root);
  - se provi a togliere la spunta a tutte le sezioni, l'ultima non si toglie e compare **⚠️ Almeno una sezione deve rimanere attiva!**.
- ❌ **Se non succede**: screenshot (**P10**) della finestra e della Comanda. Prosegui con **Alla fine**.
- **Alla fine**: nella finestra rimetti la spunta a **🍔 Panini**, tocca **🔄 Ripristina ordine predefinito** → **SALVA**. Annulla il tavolo 53 (o chiudilo con **P9**).
- Ripeti in: C18.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**IMP-05 — Pulizia menu / Cancella tutto e riparti da zero** *(solo sul cliente di test, alla fine)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono C (o Telefono A) come **Preparazione** sullo schermo **Cucina**; Telefono A come **Comanda**.
- **Prima di iniziare**: **solo su Ristorante Test** e **come ultima prova del giro**: "Cancella tutto" cancella menu, sconti, Consigliati, storico conti, report, report comande e prenotazioni. Profilo **C1**. Tavolo **58** libero.
- **Passi**:
  1. **Pulizia menu** — Telefono B: **⚙️ Configurazione** → **⚙️ Impostazioni** → **🧹 Pulizia menu (tutto o singola sezione)**.
  2. Nella finestra **Pulizia menu** tocca **PROCEDI** senza scegliere nulla.
  3. Apri la tendina (**🔽 Seleziona voce...**) e scegli la sezione **Liquori** (riga "Solo Sezione: LIQUORI") → **PROCEDI** → leggi la finestra **Conferma eliminazione menu** → **SÌ, ELIMINA ORA**.
  4. **Preparazione per "Cancella tutto"** — Telefono A: **P6** per il **tavolo 58** con **2** adulti → **P7**: **Carbonara** ×1 e **Tiramisù** ×1 → **INVIA**.
  5. Telefono C: **P3** come **Preparazione** → **P8** → **Cucina** → tocca la riga della **Carbonara** del T 58 → **SEGNA FATTI (1)** → **CONFERMA FATTO** (il Tiramisù resta da fare).
  6. **Cancella tutto** — Telefono B: **⚙️ Impostazioni** → **⚠️ Cancella tutto e riparti da zero** → leggi la prima finestra **Cancella tutto e riparti da zero** → **AVANTI**.
  7. Seconda finestra **Ultima conferma reset totale** → **SÌ, PULISCI TUTTO**.
  8. Controlla: Telefono A → **Comanda** (chip dei tavoli); Telefono B → **Gestione** → **Cassa** → **Aperti** e **Storico**; Telefono C → schermo **Cucina**; Telefono B → **Menu e prezzi**, **Consigliati**, **Report**, **Prenotazioni**.
- ✅ **Deve succedere**:
  - al passo 2 compare **⚠️ Seleziona prima una voce dalla tendina!** e non si cancella nulla;
  - al passo 3 compare **🧹 SEZIONE MENU PULITA** ("… svuotata (1 voci rimosse).") e **Amaro** sparisce dal menu; le altre sezioni restano;
  - le conferme di "Cancella tutto" sono **due** e il testo della prima elenca: Menu e sconti, Consigliati, Storici ordini, Report (Cibi, Presenze, Ricavi e Comande), Prenotazioni;
  - al passo 7 compare **✅ PULIZIA TOTALE COMPLETATA** ("Menu, Consigliati, Storici, Report e Prenotazioni sono stati completamente azzerati!");
  - al passo 8: il **tavolo 58 è ancora aperto** (chip in Comanda, **Aperti** in Cassa) con i suoi piatti; in **Cucina** la Carbonara resta **fatta** (non torna "da fare") e il Tiramisù resta da fare; menu, Consigliati, Storico, Report e Prenotazioni sono vuoti; password, telefoni, stampanti e impostazioni della Root **non** sono cambiati.
- ❌ **Se non succede**: screenshot (**P10**) di ogni schermata del passo 8. Se compare **⚠️ PULIZIA NON RIUSCITA**, controlla la rete e annota (in quel caso non è stato cancellato nulla).
- **Alla fine**:
  1. Chiudi il tavolo 58 con **P9**.
  2. Ricrea il menu di prova della Sezione 0.4 (o importalo da file come in MEN-08, se hai il file).
  3. Ricrea i Consigliati (IMP-06) se servono ad altre prove.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**IMP-06 — Consigliati**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (Consigliati **acceso**); menu della Sezione 0.4.
- **Passi**:
  1. Telefono B: **P3** come **Titolare** → **Gestione** → **🌟 Consigliati**. Si apre la pagina **Consigliati** ("Cosa proporre per primo ai clienti") con il contatore **N / 10**. Annota cosa c'è già (ti serve alla fine).
  2. Tocca **+ AGGIUNGI DAL MENU** → nella tendina **Scegli la sezione del menu:** scegli **Primi piatti** → metti la spunta su **Carbonara** (accanto compare **Priorità #N**).
  3. Cambia sezione: **Secondi piatti** → spunta **Tagliata**; poi **Dolci** → spunta **Tiramisù**.
  4. Tocca **Torna all'elenco**: vedi le righe numerate con **▴**, **▾**, **✕**.
  5. Sulla riga **Tiramisù** tocca **▴** finché diventa la numero **1**.
  6. In basso tocca **SALVA** → finestra **Conferma Salvataggio Consigliati** → **Conferma**.
  7. Telefono A: **P3** come **Comanda** → **Comanda** → apri (o scegli) un tavolo (**P6**, **tavolo 54**, 2 adulti) → tocca **⭐ Consigliati**.
- ✅ **Deve succedere**:
  - il contatore sale a ogni spunta (es. da **0 / 10** a **3 / 10**); non si possono avere più di **10** consigliati (all'undicesimo il salvataggio dà **⚠️ Puoi consigliare al massimo 10 elementi contemporaneamente!**);
  - al passo 6 compare **Piatti consigliati salvati con successo!**;
  - al passo 7 il tasto **⭐ Consigliati** lampeggia e l'elenco ha gli stessi piatti **nello stesso ordine** (Tiramisù per primo) — vedi anche COM-16;
  - in **C14** (Consigliati spento) la card **🌟 Consigliati** in Gestione **non c'è** e in Comanda non c'è il tasto.
- ❌ **Se non succede**: screenshot (**P10**) della pagina **Consigliati** e dell'elenco in Comanda. Prosegui con **Alla fine**.
- **Alla fine**: se prima i Consigliati erano vuoti, tocca **SVUOTA** → **Svuota**; altrimenti rimetti l'elenco annotato al passo 1 → **SALVA**. Annulla il tavolo 54 (o chiudilo con **P9**). Dopo C14 torna a C1 con **P12**.
- Ripeti in: C14.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______


**IMP-07 — Formato unico del file menu (app)** *(operazioni 1.73)*
- **Dove**: 🖥️ emulatore; 📱 telefono vero con file da Excel PC, Excel telefono, Google Fogli.
- **Passi**: come la prova **1.73**. In più: vecchio modello a 12 colonne dell'app e vecchio `scaricaxls` a 14 colonne; CSV con virgola e prezzi tra virgolette; CSV con tabulazione; file senza riga dei nomi; *Sostituisci tutto*; Cucina e Griglia unificate; Solo pizza; pizzeria non prevista; CSV salvato in ANSI (gli accenti escono rovinati: è il caso spiegato nella guida, si risalva come CSV UTF-8).
- ✅ **Deve succedere**: colonne riconosciute per nome; i file vecchi danno gli stessi reparti di prima (il vecchio `DISPONIBILE` non accende più la pizzeria); sezioni sbagliate e `ALTRA_COMANDA` scartate; reparti non previsti sempre spenti; consigliato solo con priorità 1–10; celle vuote = predefinito (voce nuova) o invariato (voce esistente).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.12-bis Magazzino (MAG) *(nuovo, 28/11)*

Il Magazzino è un modulo della Root, **acceso di default**; il Titolare può spegnerlo dalle **Impostazioni**. Il Titolare sceglie nella card **📦 Magazzino** (in **Configurazione**) le voci da controllare e le quantità. Regole:
- la quantità scende all'**INVIA** della comanda, solo per la voce ordinata e per gli ingredienti aggiunti con **+ Ingrediente** (gli ingredienti contenuti nel piatto **non** si scalano);
- risale se il piatto inviato viene eliminato o cambiato; può andare sotto zero;
- in Comanda: grigio chiaro = controllata, **arancione** = sotto la soglia "Avvisa sotto", **rosso** = finita (si può scegliere lo stesso, dopo l'avviso **⛔ Scorta finita**);
- in Cassa, **AGGIUNGI** dal listino chiede se scalare dal magazzino.

**Preparazione della C.12-bis**: regole Firebase pubblicate con il file del 28/11 o successivo (contiene lo spazio **magazzino**); nel menu ci sono **Tiramisù** (Dolci), **Coca Cola** (Bibite), **Margherita** (Pizze), **Acqua naturale** e l'ingrediente **Rucola**.

**MAG-01 — Card, spunte e salvataggio**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: profilo **C1**.
- **Passi**:
  1. Telefono Root: **P5** → apri **Funzionalità** → guarda l'interruttore **Magazzino** e tocca la **i** accanto.
  2. Telefono B: **P3** come **Titolare** → **Configurazione** → card **📦 Magazzino**.
  3. Sezione **🍰 Dolci** → spunta **Tiramisù** → **Quantità** `2`, **Avvisa sotto** `1`.
  4. Sezione **🥤 Bibite** → spunta **Coca Cola** → **Quantità** `10` (lascia **Avvisa sotto**).
  5. Sezione **🧂 Ingredienti** → spunta **Rucola** → **Quantità** `1`, **Avvisa sotto** `0`.
  6. Spunta anche **Margherita** ma lascia **Quantità** vuota → **SALVA**.
  7. Scrivi `5` nella **Quantità** della Margherita, poi togli la spunta → **SALVA**.
  8. Cambia un numero qualsiasi e tocca **INDIETRO**.
  9. Nel campo **🔍 Cerca una voce...** scrivi `tir`.
- ✅ **Deve succedere**:
  - passo 1: **Magazzino** acceso; la **i** spiega colori, scarico all'invio e domanda in Cassa;
  - passo 2: sezioni a fisarmonica chiuse, **tutte** quelle del menu (anche Baby, Birre, Vini, Liquori…), **senza** Coperto e Saletta; **🧂 Ingredienti** in fondo; sotto ogni sezione **0 controllate su N**; una sezione senza voci mostra **Nessuna voce: aggiungile in Configurazione → Menu e prezzi**, una spenta dal titolare **Sezione spenta: ora non compare in Comanda** (le sezioni spente dalla Root compaiono solo se hanno voci);
  - passo 3: spuntando compaiono **Quantità** e **Avvisa sotto** (già `5`, il valore proposto in alto);
  - passo 6: **⚠️ Scrivi la quantità di 'Margherita'.** e non salva nulla;
  - passo 7: **✅ Magazzino salvato.**; i conteggi diventano **1 controllate su …** in Dolci, Bibite e Ingredienti;
  - passo 8: finestra **Modifiche non salvate** con **ESCI SENZA SALVARE** / **RESTA**;
  - passo 9: resta solo **🍰 Dolci**, aperta, con il Tiramisù.
- ❌ **Se non succede**: screenshot. Se compare **⚠️ Il magazzino non si può leggere…** le regole Firebase sono vecchie (fase F3).
- **Alla fine**: lascia i valori dei passi 3–5 per MAG-02.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-02 — Colori e avviso in Comanda**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** (card **📦 Magazzino** aperta).
- **Prima di iniziare**: MAG-01 fatto (Tiramisù 2/1, Coca Cola 10/5, Rucola 1/0).
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 61** con **2** adulti → **Dolci**, poi **Bibite**.
  2. Telefono B: **Coca Cola** → **Quantità** `4` → **SALVA**. Telefono A: guarda la card **Coca Cola** senza toccare nulla.
  3. Telefono B: **Tiramisù** → **Quantità** `0` → **SALVA**. Telefono A: **Dolci** → **+** accanto a **Tiramisù** → **ANNULLA**; di nuovo **+** → **SÌ, AGGIUNGI**.
  4. Telefono A: **Pizze** → **+** su **Margherita** → **+ Ingrediente**: guarda la card **+ Rucola**.
- ✅ **Deve succedere**:
  - passo 1: Tiramisù grigio chiaro con **📦 2**; Coca Cola grigio chiaro con **📦 10**; le altre card bianche come sempre;
  - passo 2: entro pochi secondi la Coca Cola diventa **arancione** con **⚠️ ne restano 4**;
  - passo 3: Tiramisù **rosso** con **⛔ esaurito**; finestra **⛔ Scorta finita**: con **ANNULLA** non si aggiunge, con **SÌ, AGGIUNGI** sì;
  - passo 4: **+ Rucola** grigio chiaro con **📦 1**; le rimozioni (**− Ingrediente**) restano senza colori.
- ❌ **Se non succede**: screenshot della Comanda e del Magazzino.
- **Alla fine**: togli dalla lista i piatti scelti e torna indietro senza inviare (tavolo 61 aperto per MAG-03). Telefono B: Tiramisù `2`, Coca Cola `10` → **SALVA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-03 — Scarico all'invio**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** (card **📦 Magazzino** aperta).
- **Prima di iniziare**: Tiramisù `2`, Coca Cola `10`, Rucola `1`; tavolo **61** aperto.
- **Passi**:
  1. Telefono A: aggiungi **1 Tiramisù**, **2 Coca Cola** e **1 Margherita** con **+ Rucola** → **CONFERMA** (non inviare). Telefono B: guarda le quantità.
  2. Telefono A: **INVIA 4 PIATTI**. Telefono B: guarda le quantità.
  3. Telefono A: **Dolci** → **+** su **Tiramisù**, poi un secondo **+**.
  4. Togli dalla lista i Tiramisù appena scelti e torna indietro senza inviare.
- ✅ **Deve succedere**:
  - passo 1: nulla cambia;
  - passo 2: **Tiramisù 1** (arancione), **Coca Cola 8**, **Rucola 0** (rossa); la Margherita non è controllata e non cambia nulla;
  - passo 3: il primo **+** aggiunge senza domande; il secondo apre **⛔ Scorta finita** ("ne restano 1 e in questa comanda ne hai già scelti 1").
- **Ripeti in: C10** con due telefoni Comanda che inviano insieme sullo stesso tavolo una Coca Cola ciascuno: la quantità scende di **2**, non di 1.
- ❌ **Se non succede**: annota i numeri a ogni passo e fai lo screenshot.
- **Alla fine**: niente (si prosegue con MAG-04).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-04 — Eliminazione e modifica dopo l'invio**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare**.
- **Prima di iniziare**: MAG-03 fatto (Tiramisù 1, Coca Cola 8, Rucola 0).
- **Passi**:
  1. Telefono A: **Rettifica** → **🗑️** sul **Tiramisù** → **CUCINA AVVISATA: ELIMINA** → **INVIA**. Telefono B: guarda il Tiramisù.
  2. Telefono A: **Rettifica** → **✏️** su una **Coca Cola** → **CUCINA AVVISATA: MODIFICA** → **Acqua naturale** (**↔**) → **SALVA MODIFICA** → **INVIA**. Telefono B: guarda la Coca Cola.
  3. Telefono A: **Rettifica** → **✏️** sulla **Margherita** → togli **+ Rucola** → **SALVA MODIFICA** → **INVIA**. Telefono B: guarda la Rucola.
  4. Telefono B: chiudi il tavolo 61 con **P9** e guarda il Magazzino.
- ✅ **Deve succedere**:
  - passo 1: Tiramisù torna a **2**;
  - passo 2: Coca Cola torna a **9** (l'Acqua non è controllata);
  - passo 3: Rucola torna a **1**;
  - passo 4: chiudere il conto **non** cambia nulla.
- ❌ **Se non succede**: annota i numeri e fai lo screenshot.
- **Alla fine**: Tiramisù `2`, Coca Cola `10`, Rucola `1` → **SALVA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-05 — Cassa: "Aggiornare il magazzino?"**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: Tiramisù `2`.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 62** con **2** adulti → **P7** con **Carbonara** → **INVIA 1 PIATTO**.
  2. Telefono B: **Cassa** → **Conto** → **Tavolo 62** → **Ordine dettagliato** → **AGGIUNGI** → **Dolci** → **Tiramisù** → quantità **1** → **AGGIUNGI AL CONTO** → **ANNULLA**; poi rifai il passo e tocca **NO, LASCIA IL MAGAZZINO COM'È**.
  3. Ripeti il passo 2 con quantità **2** e tocca **SÌ, SCALA 2 DAL MAGAZZINO**.
  4. Ripeti il passo 2 con **Acqua naturale**.
  5. Telefono A: sul tavolo 62 **Rettifica** → **🗑️** su uno dei Tiramisù aggiunti al passo 2 → **INVIA**; poi su uno di quelli del passo 3 → **INVIA**.
- ✅ **Deve succedere**:
  - passo 2: finestra **📦 Aggiornare il magazzino?** con la scorta attuale e tre pulsanti (**SÌ, SCALA…**, **NO, LASCIA IL MAGAZZINO COM'È**, **ANNULLA**); con **ANNULLA** compare **Aggiunta annullata: il conto e il magazzino non sono cambiati.** e nel conto non entra nulla; con **NO** il Tiramisù va nel conto e il Magazzino resta **2**;
  - passo 3: 2 Tiramisù nel conto, Magazzino **0** (rosso);
  - passo 4: **nessuna** domanda;
  - passo 5: eliminando quello del passo 2 il Magazzino **non** cambia (non era stato scalato); eliminando quello del passo 3 torna a **1**.
- ❌ **Se non succede**: screenshot della finestra e del Magazzino.
- **Alla fine**: chiudi il tavolo 62 con **P9**; Tiramisù `2` → **SALVA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-06 — Interruttori del Titolare e della Root**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: Tiramisù `2` controllato.
- **Passi**:
  1. Telefono B: **Configurazione** → **Impostazioni** → riga **📦 Magazzino** (sotto **Sezioni menu e ordinamento**) → **SPEGNI**.
  2. Telefono A: **P6** per il **tavolo 63** → **Dolci** → aggiungi un **Tiramisù** → **INVIA**.
  3. Telefono B: **Impostazioni** → **📦 Magazzino** → **ACCENDI** → **Configurazione** → card **📦 Magazzino**.
  4. Telefono Root: **P5** → **Funzionalità** → spegni **Magazzino** → **SALVA MODULI** → **SÌ, SALVA ORA**. Telefono B: guarda **Configurazione** e **Impostazioni**.
  5. Telefono Root: riaccendi **Magazzino** → **SALVA MODULI** → **SÌ, SALVA ORA**.
- ✅ **Deve succedere**:
  - passo 1: la riga diventa **Spento** e la card **📦 Magazzino** sparisce da **Configurazione**;
  - passo 2: nessun colore, nessun avviso; le quantità non cambiano;
  - passo 3: la card ricompare e il Tiramisù è ancora **2**;
  - passo 4: spariscono la card e la riga **📦 Magazzino** delle Impostazioni;
  - passo 5: tornano tutte e due.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: chiudi il tavolo 63 con **P9**. Nel Magazzino togli tutte le spunte → **SALVA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-07 — Sezioni del Magazzino e colori delle card** *(operazioni 1.56, passi 1–2)*
- **Dove**: 🖥️ emulatore e 📱 telefono vero (luce del giorno).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Passi**: come la prova **1.56**, passi 1–2. In più: Magazzino con una sezione vuota e una con molti articoli; scorri l'elenco.
- ✅ **Deve succedere**: card dei colori indicati nella 1.56, testo bianco leggibile anche sull'arancione; nel Magazzino le sezioni hanno un'intestazione chiaramente diversa dagli articoli, anche quando sono vuote; ricerca, aggiunta e scarico funzionano come prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**MAG-08 — AZZERA TUTTO IL MAGAZZINO** *(operazioni 1.74)*
- **Dove**: 🖥️ emulatore; ripeti con 2 telefoni (Comanda aperta su una voce controllata).
- **Passi**: come la prova **1.74**. In più: azzeramento senza rete (errore e nulla cambia), azzeramento con modifiche non salvate nella pagina, Cassa "Aggiornare il magazzino?" dopo l'azzeramento.
- ✅ **Deve succedere**: due conferme obbligatorie; si cancella solo il nodo `magazzino` (voci, quantità, avvisi, avviso proposto → 5); menu, tavoli, comande e report invariati; le eliminazioni di piatti inviati prima non rimettono quantità.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.12-ter Pianta della sala (PSA) *(nuovo, 28/11)*

Funzione del solo Titolare per preparare la sala in anticipo. **Non è collegata** a Comanda, Prenotazioni, Cassa o ai tavoli aperti. Modulo della Root **spento di default**; se acceso, il Titolare può spegnerlo dalle **Impostazioni**. Card **🪑 Pianta della sala** in **Configurazione**, con 4 linguette: **Sala** (forma, zone, arredi fissi), **Tavoli** (tipi posseduti), **Disponi** (tavoli e sedie con le dita), **Salvate** (massimo 10, condivisibili come immagine).

Regole dei colori: passaggi verdi da 90 cm, gialli 60–90, rossi sotto 60 (tra sedie, tavoli, pareti e arredi; sotto i 15 cm da parete o arredo il tavolo è "appoggiato" e non si segna). Sedie: 60 cm a persona normale, gialle sotto 55, rosse sotto 48.

**PSA-01 — Accensione, sala a L e arredi** *(operazioni 1.47, passi 1–8)*
- **Dove**: 🖥️ emulatore (va bene anche un tablet).
- **Telefoni e ruoli**: Telefono Root; Telefono B come **Titolare**.
- **Prima di iniziare**: regole Firebase con lo spazio **pianta_sala** (fase F3).
- **Passi**: come la prova **1.47**, passi 1–8. In più: seleziona la **zona** nella pianta e trascinala lungo la parete; seleziona il bancone e, con due dita sopra, ruotalo; tocca **ANNULLA** in basso dopo una modifica.
- ✅ **Deve succedere**: come nella 1.47; la zona trascinata vicino a una parete si attacca da sola; due dita sopra l'arredo lo ruotano (si aggancia ogni 45°); **ANNULLA** chiede "Annullare le modifiche?" e rimette la sala com'era all'ultimo salvataggio.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-02 — Tipi di tavolo** *(operazioni 1.47, passi 9–10)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.47**, passi 9–10. In più: tocca il disegno del rettangolare → **MISURE E POSTI** → posti `8` → **SALVA**; poi tocca il tondo → **ELIMINA QUESTO TIPO** → **ELIMINA** e riaggiungilo.
- ✅ **Deve succedere**: misure sotto i 40 cm o posti fuori da 1–40 non vengono accettati (messaggio ⚠️); mentre scrivi le misure il campo **Posti** propone una sedia ogni 60 cm; i totali in alto si aggiornano.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-03 — Disporre e unire** *(operazioni 1.48, passi 1–4 e 7–9)*
- **Dove**: 🖥️ emulatore; ripeti una volta su un **tablet** (o emulatore **Pixel Tablet**) per vedere che si usa bene anche a schermo grande.
- **Passi**: come la prova **1.48**, passi 1–4 e 7–9. In più:
  1. unisci a **L** un rettangolare e un quadrato (il quadrato sotto un'estremità del rettangolare): deve diventare un tavolo unico da **8** posti;
  2. unisci **3 rettangolari** in fila (tavolata da 480 cm): i posti si ricalcolano, una sedia ogni 60 cm di bordo libero (18 posti);
  3. ruota un tavolo di 90° e uniscilo a uno dritto: si unisce lo stesso;
  4. prova a unire un **tondo**: non si unisce (resta vicino);
  5. aggiungi più quadrati di quanti ne hai (10): in alto compare **⚠️**; toccalo: spiega quanti ne stai usando in più.
- ✅ **Deve succedere**: unione con vibrazione e messaggio "🔗 Tavoli uniti…"; due tavoli quasi allineati (entro 12 cm) si allineano da soli; linee delle distanze sempre aggiornate anche mentre trascini; i tasti **↔** e **▦** nascondono e mostrano distanze e griglia.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-04 — Sedie e posti** *(operazioni 1.48, passi 3, 5, 6, 10)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.48**, passi 3, 5, 6, 10. In più: tocca una sedia normale (senza tenerla premuta) → **Stacca e sposta**; poi **Togli sedia**; su un tavolo **−** fino a 0 posti e di nuovo **+**; sposta una sedia staccata vicino a un **altro** tavolo e lasciala.
- ✅ **Deve succedere**: la sedia spostata vicino a un altro tavolo passa a quel tavolo (i posti dei due tavoli cambiano di 1); i colori delle sedie seguono lo spazio a persona; il totale dei posti in alto è sempre la somma dei tavoli.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-05 — Salvate, limite di 10, uscita senza salvare** *(operazioni 1.49, passi 1–3, 5–6)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.49**, passi 1–3 e 5–6. In più: chiudi e riapri l'app (**P11**) e riapri la Pianta.
- ✅ **Deve succedere**: dopo la riapertura in **Disponi** c'è l'ultima disposizione salvata; in **Salvate** le card sono in ordine dalla più recente, con miniatura, tavoli, posti e data; la card della disposizione aperta dice **Aperta adesso**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-06 — Immagine su WhatsApp e interruttori** *(operazioni 1.49, passi 4, 7–8)*
- **Dove**: 📱 telefono vero con WhatsApp per il passo 4; il resto sull'emulatore.
- **Passi**: come la prova **1.49**, passi 4, 7 e 8. In più: condividi anche dal tasto **⤴** in alto nella linguetta **Disponi**.
- ✅ **Deve succedere**: l'immagine è nitida, con nome, data, tavoli e posti in alto, la pianta con arredi, sedie e numeri dei tavoli, e in fondo "Pianta della sala · nome del locale"; niente linee colorate; spegnere la funzione non cancella nulla.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-07 — Divanetti al posto delle sedie** *(operazioni 1.50)*
- **Dove**: 🖥️ emulatore (va bene anche un tablet).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Passi**: come la prova **1.50**. In più:
  1. accosta un divanetto al lato **lungo di una tavolata** (2 o 3 tavoli uniti) e un secondo divanetto accanto al primo sullo stesso lato;
  2. con un divanetto accostato tocca **+** e **−** dei posti **del tavolo**: le sedie si aggiungono e si tolgono solo sui lati senza divanetto;
  3. **Annulla** dopo aver accostato un divanetto: torna staccato; **Ripeti**: torna accostato;
  4. salva la disposizione, riaprila da **Salvate** e condividila su WhatsApp (telefono vero).
- ✅ **Deve succedere**: due divanetti sullo stesso lato si sommano entrambi al tavolo; i posti del tavolo con + e − cambiano di 1 alla volta; un tavolo tondo non usa divanetti (resta con le sue sedie); dopo la riapertura i divanetti sono al loro posto; nell'immagine i divanetti hanno i cuscini disegnati e i posti dei tavoli sono quelli giusti; le linee delle distanze non segnano il divanetto come ostacolo per il tavolo che serve, ma sì per gli altri tavoli.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-08 — Distanze degli oggetti (quote) e metro** *(operazioni 1.51)*
- **Dove**: 🖥️ emulatore; ripeti il passo del metro su un **tablet** (o emulatore **Pixel Tablet**).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Passi**: come la prova **1.51**. In più:
  1. seleziona un arredo **ruotato di 45°** e guarda le quote (si misurano dal riquadro che lo contiene);
  2. in una sala a **L**, metti un arredo davanti alla zona e controlla che la quota verso la zona arrivi alla parete in fondo alla zona;
  3. nel pannello scrivi una distanza **più grande** dello spazio libero (es. 2000): l'oggetto esce dalla sala e tutto diventa rosso; **ANNULLA** / **↶** lo riporta dentro;
  4. con il metro misura la larghezza della porta (da spigolo a spigolo): deve dare la misura inserita per la porta.
- ✅ **Deve succedere**: quote blu sempre aggiornate durante il trascinamento; i pulsanti spostano l'oggetto alla distanza scritta; il metro si aggancia agli spigoli (entro circa 1 cm di dito) e non sposta nulla; l'immagine condivisa su WhatsApp **non** contiene quote né metro.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-09 — Disponi a tutta pagina, "+ AGGIUNGI" e legenda** *(operazioni 1.52)*
- **Dove**: 🖥️ emulatore; ripeti i passi 1 e 8 su un **tablet** (o emulatore **Pixel Tablet**).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Passi**: come la prova **1.52**. In più:
  1. in una sala a **L**, guarda nell'angolo della zona e aggiungi un tavolo: deve comparire dentro la zona (non nel vuoto fuori dalla L);
  2. **+ AGGIUNGI** con tutti i tavoli di un tipo già usati: la voce dice "⚠️ già tutti usati" ma si può scegliere, e in alto compare **⚠️ tavoli**;
  3. tieni premuto ogni pulsante della barra: ognuno ha il suo fumetto; con TalkBack acceso i pulsanti vengono letti.
- ✅ **Deve succedere**: nessun tavolo aggiunto si sovrappone ad altri oggetti o esce dalla sala, salvo quando la sala è piena (allora va fuori, a destra, con l'avviso); con un oggetto scelto solo quote blu, senza scelta solo i passaggi colorati; le etichette dei numeri non si coprono.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-10 — Finestra Modifica e sedie tolte** *(operazioni 1.53)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Passi**: come la prova **1.53**. In più:
  1. tavolo **rotondo**: stacca una sedia, poi **+** e **−**;
  2. tavolata di 3 tavoli uniti con **← Sinistra** e **→ Destra** chiusi; poi **Separa** dalla finestra;
  3. tavolo con un divanetto accostato: chiudi il lato del divanetto e guarda i posti;
  4. finestra aperta, ruota il telefono (o l'emulatore) e poi **ANNULLA**;
  5. salva la disposizione con lati chiusi, posti vuoti e note, chiudi e riapri l'app (**P11**) e riapri la Pianta.
- ✅ **Deve succedere**: sul rotondo il posto staccato resta vuoto e le altre sedie non si muovono; **−** ridistribuisce; la tavolata separata torna a tavoli singoli senza lati chiusi; il divanetto davanti a un lato chiuso **conta ancora** i suoi posti; dopo la riapertura lati chiusi, posti vuoti e note sono al loro posto; **ANNULLA** riporta sempre allo stato di prima dell'apertura della finestra.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-11 — NUOVA: vuota o copia** *(operazioni 1.54)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.54**. In più: **NUOVA** → **Copia di questa** su una disposizione **mai salvata**.
- ✅ **Deve succedere**: la copia di una disposizione senza nome si chiama **Nuova disposizione**; la disposizione di partenza salvata non cambia mai; **↶** dopo la copia è spento.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-12 — Predisposizione automatica: risultato** *(operazioni 1.55, passi 1–4)*
- **Dove**: 🖥️ emulatore **Pixel Tablet** (e un telefono per il passo con lo schermo piccolo).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Passi**: come la prova **1.55**, passi 1–4. In più:
  1. prenotazioni **semplici** e prenotazioni **a tavoli** (prova entrambe le modalità, solo su Ristorante Test);
  2. sala a **L** con una **colonna**, una **porta** e un **divanetto fisso** con posti: guarda dove vanno i tavoli;
  3. **Pranzo** senza prenotazioni;
  4. sala non salvata o nessun tavolo nella linguetta **Tavoli**;
  5. dopo il risultato, sposta un tavolo, **↶**, poi **SALVA** con un nome.
- ✅ **Deve succedere**: legge le prenotazioni di tutte e due le modalità **senza cambiarle** (controlla in Prenotazioni che siano uguali); nessun tavolo sulla colonna, davanti alla porta o sovrapposto; un tavolo davanti al divanetto fisso usa i suoi posti; con 0 prenotazioni dice che non ce ne sono; con la sala o i tavoli mancanti dice cosa fare e dove; il risultato si modifica e si salva come una disposizione qualsiasi.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-13 — Predisposizione automatica: sala piena e opzione Root** *(operazioni 1.55, passi 5–7)*
- **Dove**: 🖥️ emulatore; Root.
- **Passi**: come la prova **1.55**, passi 5–7. In più: un gruppo da **30 persone**.
- ✅ **Deve succedere**: **nessuna prenotazione resta senza tavolo**: prima stringe passaggi e sedie, poi usa tavoli in più (segnalati), poi mette i tavoli fuori dalla piantina con **FUORI SALA · nome**; il resoconto elenca tutto; la tavolata da 30 è unita (fila, L o imperiale); il calcolo finisce in pochi secondi senza bloccare l'app; l'opzione **Predisposizione automatica** della Root è **accesa di default** e spegnerla toglie la linguetta.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-14 — Quota "dietro la sedia" e RICOMINCIA** *(operazioni 1.61)*
- **Dove**: 🖥️ emulatore e tablet.
- **Passi**: come la prova **1.61**. In più: tavolo **rotondo**, tavolata di 3 tavoli, tavolo con un lato senza sedie (↑ Sopra), tavolo con una sedia spostata lontano; RICOMINCIA su una disposizione salvata e poi **SALVA**.
- ✅ **Deve succedere**: "· N dietro la sedia" compare solo sui lati con le sedie vicine al tavolo (non per una sedia spostata lontano); le etichette non si coprono; RICOMINCIA svuota solo tavoli e divanetti, si annulla con ↶; salvando dopo RICOMINCIA la disposizione salvata resta vuota (stesso nome).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-15 — Automatica: ANNULLA e RITENTA** *(operazioni 1.62)*
- **Dove**: 🖥️ emulatore **Pixel Tablet**.
- **Passi**: come la prova **1.62**. In più: RITENTA 5 volte di fila; ANNULLA dopo 3 RITENTA; Automatica partendo da una pianta **vuota**; sala strapiena (30 prenotazioni) e RITENTA.
- ✅ **Deve succedere**: le proposte si alternano a giro e sono tutte buone uguali; ANNULLA torna sempre alla disposizione di **prima della prima** proposta; con la sala strapiena RITENTA può dire che non ci sono alternative; nessun blocco dell'app (attesa di qualche secondo con la rotellina).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-16 — Automatica: minimo dei tavoli con qualsiasi configurazione** *(operazioni 1.63)*
- **Dove**: 🖥️ emulatore.
- **Passi**: come la prova **1.63**, con almeno 3 configurazioni diverse della linguetta Tavoli (solo quadrati da 4; quadrati da 2 + rettangoli da 4; tondi da 6 + quadrati).
- ✅ **Deve succedere**: nessuna prenotazione riceve più tavoli del necessario quando c'è spazio e ci sono abbastanza tavoli adatti; i gruppi grandi sono uniti in fila, a L o imperiale; il resoconto segnala passaggi stretti e tavoli in più quando servono.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**PSA-17 — Impaginazione di scritte e misure** *(operazioni 1.65)*
- **Dove**: 📱 telefono piccolo, emulatore e tablet; zoom minimo, medio e massimo.
- **Passi**: come la prova **1.65**. In più: sala con nomi lunghi ("Famiglia Rossi Bianchi 21:15"), tavoli tondi, tavolate imperiali, pianta ruotata/spostata in modo che un tavolo scelto sia al bordo dello schermo; linguetta **Sala** con un arredo scelto vicino al bordo.
- ✅ **Deve succedere**: mai due scritte sovrapposte; mai scritte tagliate dallo schermo o sotto i pulsanti; le misure dell'oggetto scelto sempre visibili (spostate con la linea guida se serve); i nomi dentro il tavolo quando ci stanno, sotto altrimenti, accorciati solo nei tavoli piccoli; la pianta si muove fluida mentre si trascina (nessun rallentamento).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.13 Console Root (ROOT)

> ⚠️ **Leggi prima di iniziare questa sezione**
> - Nella Root ci sono **due** ristoranti: **Ristorante Test** (ID `testVittorio000`, è quello di prova) e **Gestione St James** (ID `fraBitonti001`, è il **cliente vero**, Francesco Bitonti).
> - Tutte le prove si fanno **solo su Ristorante Test**. Su **Gestione St James** puoi al massimo **guardare**: non toccare interruttori, non premere **SALVA MODULI**, **SALVA PASSWORD**, **RIPRISTINA IP**, **Sospendi**, **Blocca**, **Elimina**, **Chiudi turno**, **Svuota**, **Rimuovi cliente**. Ogni modifica arriverebbe subito sui telefoni del ristorante vero.
> - Prima di ogni prova guarda il titolo in alto: deve esserci **Ristorante Test** (o la scritta **Online · Root · Ristorante Test**). Se c'è **Gestione St James**, fermati e torna indietro.
> - I casi segnati con 🚀 avviano una compilazione (build) su GitHub. Falli **solo dopo l'unione del codice su `master`** (operazioni_manuali.md) e **solo per Ristorante Test**.
> - La Root è sul **Telefono Root**. Per vedere gli effetti nell'app del ristorante usa il **Telefono A** (o l'emulatore).

**ROOT-LOG-01 — Login con email** *(ex 5.2)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: hai l'email e la password della Root (quelle create in operazioni_manuali.md, Blocco 2.1). Se la Root ti fa entrare da sola, tocca **Esci** in alto a destra → **ESCI**.
- **Passi**:
  1. Tocca l'icona **Gestione ristoranti**. Compare la pagina **Console Root** ("Clienti, licenze e rilascio APK").
  2. Tocca il campo sotto **Email amministratore** (dentro c'è scritto **Email**) e scrivi l'email della Root.
  3. Tocca il campo sotto **Password** (dentro c'è scritto **Inserisci password...**) e scrivi la password della Root.
  4. Lascia **senza spunta** la casella **Rimani connesso** (la provi in ROOT-SYS-04).
  5. Tocca **ENTRA**.
  6. Nella Home tocca la card **Sistema e log** e scorri in fondo, fino al riquadro **Password della console**.
- ✅ **Deve succedere**:
  - dopo **ENTRA** si apre la Home con le 3 card **Ristoranti clienti**, **Cloud APK e rilascio**, **Sistema e log**;
  - in alto a sinistra c'è **Online · Root** (senza la parola "provvisorio");
  - nella Home **non** compare il riquadro arancione **⚠️ Accesso sicuro non ancora attivo: segui operazioni_manuali.md, Blocco 2.1**;
  - in **Sistema e log**, sopra il pulsante **Cambia password**, c'è un riquadro verde con **Il tuo UID Firebase: …** (UID = codice che identifica il tuo account) e accanto il pulsante **Copia**;
  - il codice è **uguale** a quello che hai incollato nel file `database.rules.root.json` (operazioni_manuali.md, Blocco 2.1). Tocca **Copia**: compare **📋 UID copiato: incollalo in database.rules.root.json**.
- ❌ **Se non succede**: screenshot (procedura **P10**) della Home o del riquadro arancione. Se l'UID è diverso o al suo posto c'è **Accesso sicuro non attivo (accesso provvisorio)…**, fermati: la sicurezza della Root non è attiva.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-LOG-02 — Password dimenticata** *(ex 5.2)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; la casella email della Root (sul telefono o sul PC).
- **Prima di iniziare**: sei nella pagina di accesso **Console Root** (se sei dentro: **Esci** → **ESCI**).
- **Passi**:
  1. Scrivi l'email della Root nel campo sotto **Email amministratore**.
  2. Tocca la scritta **Password dimenticata? Ricevi l'email di reset** (sotto **ENTRA**).
  3. Nella finestra **Recupero password Root** controlla che il campo **Email del tuo account Root** contenga la tua email (se è vuoto, scrivila).
  4. Tocca **INVIA EMAIL**.
  5. Apri la tua casella email e aspetta fino a 5 minuti. Controlla anche **Spam** / **Posta indesiderata**.
- ✅ **Deve succedere**:
  - compare la finestra **📧 Email inviata** con "Se l'indirizzo … corrisponde al tuo account, riceverai a breve il link per cambiare la password." → tocca **OK**;
  - arriva un'email di Firebase con un link per scegliere una nuova password.
- ❌ **Se non succede**: screenshot della finestra (es. **Utente non trovato**, **📡 Nessuna connessione**, **❌ Invio non riuscito**). Annota se l'email non arriva dopo 10 minuti.
- **Alla fine**: **non** devi per forza usare il link: se non lo apri, la password resta quella di prima. Se invece la cambi, annota la nuova password al posto della vecchia.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-LOG-03 — Password sbagliata**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: sei nella pagina di accesso **Console Root**.
- **Passi**:
  1. Scrivi la tua email della Root giusta e una password **sbagliata** (es. `Sbagliata123`) → tocca **ENTRA**.
  2. Leggi la finestra e tocca **RIPROVA**.
  3. Scrivi un'email **che non esiste** (es. `nessuno@example.com`) e una password qualsiasi → tocca **ENTRA**.
  4. Leggi la finestra e tocca il pulsante per chiuderla.
- ✅ **Deve succedere**:
  - al passo 1: finestra **Credenziali non valide** con **Email o password errate.** e il consiglio di usare **Password dimenticata?**; non entri;
  - al passo 3: non entri e il messaggio **non** dice che l'email "non esiste" o "non è registrata" (può comparire di nuovo **Credenziali non valide**, oppure **🔐 Accesso provvisorio non più disponibile**).
- ❌ **Se non succede**: screenshot della finestra. Se entri con la password sbagliata, fermati e segnalalo subito.
- **Alla fine**: rientra con email e password giuste.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-NAV-01 — Tutte le pagine** *(ex 1.12, 5.3)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: sei entrato nella Root (Home).
- **Passi** (per ogni pagina guarda il titolo grande e la riga del percorso sotto, che inizia con **‹**; poi tocca **INDIETRO** in basso e controlla dove torni):
  1. Home: titolo **Console Root**, nessun percorso.
  2. Tocca **Ristoranti clienti** → percorso **‹ Home › Ristoranti clienti** → tocca **INDIETRO** → torni alla Home.
  3. Di nuovo **Ristoranti clienti** → tocca il campo sotto **Scegli il ristorante** → nella finestra tocca **Ristorante Test** → aspetta la scritta verde **Connesso (accesso sicuro) a Ristorante Test …** → **Entra nel ristorante ›** → titolo **Ristorante Test**, percorso **‹ Home › Ristoranti › Ristorante Test**, 4 card.
  4. Tocca **Licenza e APK** → titolo **JSON, APK e licenza**, percorso **‹ Home › Ristorante Test › Licenza** → **INDIETRO** → torni alle 4 card.
  5. Tocca **Impostazioni app** → titolo **Impostazioni**, percorso **… › Impostazioni**, con **Moduli**, **Password ruoli**, **Telefoni e turni**, **Stampanti**.
  6. Tocca **Moduli** → percorso **… › Impostazioni › Moduli** → **INDIETRO** → torni a **Impostazioni** (senza salvare nulla).
  7. Tocca **Password ruoli** → percorso **… › Impostazioni › Password** → **INDIETRO**.
  8. Tocca **Telefoni e turni** → percorso **… › Impostazioni › Telefoni** → **INDIETRO**.
  9. Tocca **Stampanti** → percorso **… › Impostazioni › Stampanti** → **INDIETRO** → **INDIETRO** → torni alle 4 card.
  10. Tocca **Menu completo** → titolo **Menu completo**, percorso **… › Ristorante Test › Menu** → **INDIETRO**.
  11. Tocca **Importa da file** → titolo **Importa menu da file**, percorso **… › Ristorante Test › File CSV / XLS** → **INDIETRO** → **INDIETRO** → torni a **Ristoranti clienti** → **INDIETRO** → Home.
  12. Tocca **Cloud APK e rilascio** → percorso **‹ Home › Cloud APK** → **INDIETRO**.
  13. Tocca **Sistema e log** → percorso **‹ Home › Sistema e log** → **INDIETRO**.
  14. Prova anche una volta a toccare la riga del percorso (quella con **‹**) invece di **INDIETRO**, e una volta il tasto indietro di Android: devono fare la stessa cosa.
- ✅ **Deve succedere**: tutte le pagine si aprono senza errori né chiusure; titolo e percorso sono quelli scritti sopra; **INDIETRO** torna sempre alla pagina "madre" (Moduli/Password/Telefoni/Stampanti → Impostazioni; Licenza/Impostazioni/Menu/Importa → le 4 card; 4 card → Ristoranti clienti; il resto → Home).
- ❌ **Se non succede**: screenshot della pagina sbagliata; annota da dove venivi e cosa hai toccato.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-01 — Campi del cliente** *(ex 1.13)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: procedura **P4** (Root aperta su **Ristorante Test**, 4 card visibili).
- **Passi**:
  1. Tocca **Licenza e APK**.
  2. Guarda il riquadro **Identità, JSON e logo**.
- ✅ **Deve succedere**: sotto "Dati registrati e file google-services.json del cliente." c'è scritto su due righe **Titolare: Vittorio Test** e **ID: testVittorio000 · Logo presente** (o **Logo assente**). Nessuna parte dice **Non impostato**.
- ❌ **Se non succede**: se compare **Non impostato** è normale dopo la Fase 9: tocca **Modifica dati, JSON e logo**, compila **Nome Titolare** e **Cognome Titolare** (e, se vuoto, l'ID `testVittorio000`) → **Salva e sincronizza**. Se dopo il salvataggio è ancora vuoto, screenshot.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-02 — L'ID non cambia** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: procedura **P4** su **Ristorante Test**; il token GitHub è impostato (ROOT-APK-01). **Solo su Ristorante Test.**
- **Passi**:
  1. Tocca **Licenza e APK** → **Modifica dati, JSON e logo**.
  2. Nella finestra **Modifica dati, JSON e logo** guarda il campo sotto **ID cliente (calcolato in automatico)**: deve esserci `testVittorio000`.
  3. Tocca il campo **Cognome Titolare** e aggiungi `2` alla fine (es. da "Test" a "Test2").
  4. Ricontrolla il campo dell'ID: non deve essere cambiato.
  5. Tocca **Salva e sincronizza**.
  6. Aspetta i messaggi in basso (circa 10 secondi).
- ✅ **Deve succedere**:
  - mentre scrivi il cognome, l'ID resta `testVittorio000`;
  - compaiono **☁️ Cliente salvato! Avvio sync su GitHub...**, poi **☁️ Caricamento configurazione 'testVittorio000' su GitHub in corso...** e infine **✅ Cartella 'testVittorio000' sincronizzata su GitHub (ristorante-config-rilascio)!**;
  - nel riquadro **Identità, JSON e logo** il titolare ora è "Vittorio Test2" e l'ID è sempre `testVittorio000`.
- ❌ **Se non succede**: screenshot. Se compare **⚠️ Errore durante il caricamento su GitHub. Controlla il Token GitHub.**, annotalo e fai prima ROOT-APK-01.
- **Alla fine**: ripeti i passi 1–5 rimettendo il cognome com'era (togli il `2`).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-03 — Cambio cliente** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ In questa prova apri anche **Gestione St James** (`fraBitonti001`, cliente vero) **solo per guardare**: non cambiare nessun interruttore e **non confermare mai** il salvataggio.
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Titolare** di Ristorante Test.
- **Prima di iniziare**: profilo **C1** (Sezione 0.3). Sul Telefono A procedura **P3** come **Titolare**.
- **Passi**:
  1. Telefono Root: procedura **P4** su **Ristorante Test** → **Impostazioni app** → **Moduli**. In alto c'è **Moduli attivi · Ristorante Test**. Tocca **Funzioni, prenotazioni e carni** e annota gli orari del **Pranzo** (in C1: 10:00 e 17:00).
  2. Tocca **INDIETRO** tre volte fino a **Ristoranti clienti**.
  3. Tocca il campo sotto **Scegli il ristorante** → nella finestra tocca **Gestione St James** (`fraBitonti001`) → aspetta la scritta verde **Connesso … a Gestione St James …** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli**. In alto c'è **Moduli attivi · Gestione St James**. Apri **Funzioni, prenotazioni e carni** e annota gli orari del Pranzo. **Non toccare nient'altro.**
  4. Telefono A (Ristorante Test, Titolare): **Configurazione** → **Impostazioni** → **Fasce orarie** → nel **☀️ PRANZO** cambia **Alle ore** da 17:00 a **16:30** → **SALVA**.
  5. Telefono Root: resta sui Moduli di Gestione St James per 30 secondi e guarda gli orari del Pranzo.
  6. Telefono Root: tocca **SALVA MODULI** (in basso). Leggi il titolo della finestra che compare e poi tocca **ANNULLA**. **Non toccare SÌ, SALVA ORA.**
  7. Telefono Root: **INDIETRO** fino a **Ristoranti clienti** → scegli di nuovo **Ristorante Test** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli** → **Funzioni, prenotazioni e carni**.
- ✅ **Deve succedere**:
  - al passo 5 gli orari di Gestione St James **non** cambiano (la modifica è di Ristorante Test);
  - al passo 6 la finestra si chiama **Salva Moduli · Gestione St James**: cioè il salvataggio andrebbe sul cliente che stai guardando, non su un altro;
  - al passo 7 in Ristorante Test il Pranzo finisce alle **16:30** (la modifica del Telefono A è arrivata al cliente giusto);
  - se mai la Root si accorge che i dati mostrati sono di un cliente diverso da quello connesso, mostra **⛔ Cliente non corrispondente** con "Salvataggio annullato…" e non salva.
- ❌ **Se non succede**: screenshot dei Moduli di entrambi i clienti. Se per sbaglio hai confermato un salvataggio su Gestione St James, fermati e avvisami subito.
- **Alla fine**: Telefono A: **Fasce orarie** → rimetti **Alle ore** del Pranzo a **17:00** → **SALVA**. Nella Root lascia aperto **Ristorante Test**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-04 — Scarica / Condividi JSON**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: procedura **P4** su **Ristorante Test**.
- **Passi**:
  1. Tocca **Licenza e APK** → nel riquadro **Identità, JSON e logo** tocca **Scarica JSON**.
  2. Leggi la finestra e tocca **OK**.
  3. Tocca **Condividi JSON**.
  4. Nella finestra di Android **📤 Invia google-services_Ristorante_Test.json con:** guarda che il file sia allegato, poi tocca il tasto indietro di Android per **non** inviarlo (oppure mandalo solo a te stesso).
  5. Apri l'app **File** → **Download** e tocca il file `google-services_Ristorante_Test.json` (se chiede con cosa aprirlo, scegli un editor di testo o Chrome).
- ✅ **Deve succedere**:
  - al passo 1 compare **File JSON scaricato** con il percorso della cartella **Download** e il nome `google-services_Ristorante_Test.json`;
  - al passo 3 si apre la scelta delle app con il file allegato;
  - il file contiene la scritta `project_info` e l'ID del progetto di Ristorante Test (`ristorante-test-1`).
- ❌ **Se non succede**: screenshot del messaggio (es. **⚠️ Seleziona prima un ristorante con file JSON caricato!**).
- **Alla fine**: questo file contiene le chiavi del progetto: non mandarlo a nessuno. Puoi cancellarlo da **Download**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-05 — Aggiorna più volte** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: procedura **P4** su **Ristorante Test** (sei sulle 4 card: il pulsante **Aggiorna** in alto compare solo dentro le pagine di un ristorante).
- **Passi**:
  1. Tocca **Aggiorna** (in alto) 5 volte, con 2 secondi tra un tocco e l'altro.
  2. Tocca **Impostazioni app** → **Moduli** e apri una sezione qualsiasi: deve rispondere subito.
  3. **INDIETRO** fino a **Ristoranti clienti** → tocca il campo sotto **Scegli il ristorante**.
  4. Tocca **ANNULLA** nella finestra.
- ✅ **Deve succedere**: la Root non rallenta e non si blocca; nella finestra **Scegli il ristorante** c'è scritto **2 clienti salvati** e ci sono solo **Ristorante Test** e **Gestione St James**, una volta sola ciascuno.
- ❌ **Se non succede**: screenshot della finestra con i doppioni; annota dopo quanti tocchi è rallentata.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-06 — Nuovo cliente e Rimuovi cliente** *(con un cliente fittizio, alla fine)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ **Rimuovi cliente** toglie il ristorante **che è scelto in quel momento**. Non usarlo mai con **Gestione St James** o con **Ristorante Test** scelti: tocca sempre **ANNULLA**, a meno che non sia scelto il cliente fittizio della Parte C.
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: sei nella Home della Root.
- **Passi** — Parte A, l'ID automatico (senza salvare):
  1. Tocca **Cloud APK e rilascio** → nel riquadro **Nuovo cliente** tocca **+ Nuovo cliente**.
  2. Nella finestra **Nuovo cliente** tocca **Nome Titolare (es. Francesco)** e scrivi `Mario`.
  3. Tocca **Cognome Titolare (es. Bitonti)** e scrivi `Rossi`.
  4. Guarda il campo sotto **ID cliente (calcolato in automatico)**.
  5. Tocca **Annulla**.
- **Passi** — Parte B, la conferma di Rimuovi (senza rimuovere):
  6. Home → **Ristoranti clienti** → scegli **Ristorante Test**.
  7. Tocca **Rimuovi cliente** (in fondo alla pagina).
  8. Leggi la finestra e tocca **ANNULLA**.
- **Passi** — Parte C, facoltativa (solo se hai il `google-services.json` di un **terzo** progetto Firebase fatto apposta per le prove, **non** quello di Ristorante Test né quello di Bitonti):
  9. **Cloud APK e rilascio** → **+ Nuovo cliente** → Nome `Mario`, Cognome `Rossi`, **Nome App sul Telefono** `Prova Fittizia` → **Carica file JSON** e scegli il file del terzo progetto → **Salva e sincronizza**.
  10. **Ristoranti clienti** → scegli **Prova Fittizia** → controlla che la scritta verde dica **Prova Fittizia** → **Rimuovi cliente** → **ELIMINA**.
- ✅ **Deve succedere**:
  - Parte A: l'ID diventa **marRossi** + il numero successivo a quelli esistenti (con `testVittorio000` e `fraBitonti001` deve essere `marRossi002`); dopo **Annulla** non è stato creato nulla;
  - Parte B: compare **Rimuovi Ristorante dal Cloud Root** con "Vuoi eliminare 'Ristorante Test' dal tuo elenco clienti? (Il database Firebase del ristorante non verrà toccato)."; dopo **ANNULLA** Ristorante Test c'è ancora;
  - Parte C: dopo il salvataggio compare **☁️ Cliente salvato! Avvio sync su GitHub...** e Prova Fittizia appare nella finestra dei ristoranti; dopo **ELIMINA** sparisce solo Prova Fittizia; gli altri due restano. Il suo database Firebase resta com'era.
- ❌ **Se non succede**: screenshot. Se Ristorante Test o Gestione St James spariscono, fermati e avvisami.
- **Alla fine**: dopo la Parte C, su GitHub (repository `ristorante-config-rilascio`) resta la cartella `marRossi002`: cancellala a mano dal sito GitHub. Se non hai fatto la Parte C, niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-08 — Scelta del ristorante** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root (stretto, in verticale) e, se puoi, la Root su un telefono largo o sull'emulatore; altrimenti ripeti la prova con il telefono in orizzontale.
- **Prima di iniziare**: sei nella Home della Root.
- **Passi**:
  1. Tocca **Ristoranti clienti**.
  2. Guarda il campo sotto **Scegli il ristorante** (I clienti salvati nel tuo Firebase Root).
  3. Tocca il campo.
  4. Guarda la finestra, poi tocca **Ristorante Test**.
  5. Ripeti i passi 3–4 sull'altro schermo (largo o in orizzontale).
- ✅ **Deve succedere**:
  - si apre la finestra **Scegli il ristorante** con sotto **2 clienti salvati** e il pulsante **ANNULLA**;
  - ogni cliente è su due righe: in grassetto **🍽️ nome** (es. **🍽️ Ristorante Test**), sotto in grigio **ID · titolare** (es. `testVittorio000 · Vittorio Test`); nessuna scritta è tagliata;
  - il cliente già scelto ha il bordo blu;
  - dopo il tocco la finestra si chiude, il campo mostra **🍽️ Ristorante Test** con sotto ID e titolare, e compare la scritta verde **Connesso (accesso sicuro) a Ristorante Test · ristorante-test-1**.
- ❌ **Se non succede**: screenshot della finestra su entrambi gli schermi.
- **Alla fine**: lascia scelto **Ristorante Test**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-CLI-07 — Account tecnico** *(ex 1.15, 5.2)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; PC con il browser.
- **Prima di iniziare**: nessuna.
- **Passi**:
  1. Telefono Root: procedura **P4** su **Ristorante Test** (così la Root si collega al progetto del cliente).
  2. Sulle 4 card controlla che **non** ci sia un riquadro arancione che parla di "accesso sicuro" o di "Email/password".
  3. PC: apri `https://console.firebase.google.com` → entra con il tuo account Google → tocca il progetto **ristorante-test-1**.
  4. Nel menu a sinistra **Build** → **Authentication** → scheda **Users** (Utenti).
- ✅ **Deve succedere**: nell'elenco c'è l'utente **console-root@example.com** (è l'account con cui la Root entra nel database del cliente). La scritta verde nella Root è **Connesso (accesso sicuro) a Ristorante Test …**.
- ❌ **Se non succede**: screenshot dell'elenco utenti e del riquadro arancione della Root (es. "⚠️ Nel progetto Firebase di questo cliente non è attivo l'accesso Email/password: operazioni_manuali.md, Blocco 2.2").
- **Alla fine**: non cancellare quell'utente.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-01 — Ogni sezione dei Moduli salva e ricarica**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda** (o Titolare).
- **Prima di iniziare**: profilo **C1** (Sezione 0.3). Procedura **P4** su **Ristorante Test** → **Impostazioni app** → **Moduli**. Controlla che in alto ci sia **Moduli attivi · Ristorante Test**.
- **Passi** (tocca il titolo di ogni sezione per aprirla; a destra del titolo c'è il riepilogo, es. **6 di 9 attivi**: annotalo prima e dopo):
  1. **Reparti e smistamento**: nel blocco **Cucina** spegni **Raggruppa piatti uguali**.
  2. **Cassa**: spegni **Stampante cassa**.
  3. **Funzioni, prenotazioni e carni**: spegni **Consigliati**.
  4. **Scontrino, logo e QR**: accendi **Personalizza scontrino**.
  5. **Sezioni del menu**: spegni **Menu fisso**.
  6. **Ordine delle sezioni**: sulla riga **Crudi** tocca **▲** una volta (va sopra **Angolo gastronomico**).
  7. **Formato comande**: scegli **Tabellare**.
  8. **Report e grafici**: spegni **Grafici nei report**.
  9. Tocca **SALVA MODULI** → nella finestra **Salva Moduli · Ristorante Test** tocca **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  10. Tocca **INDIETRO** fino a **Ristoranti clienti** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli** e riapri le 8 sezioni.
  11. Telefono A: procedura **P11** (chiudi e riapri l'app) → procedura **P6** per aprire il **tavolo 41** con **2** adulti → guarda le pillole delle sezioni.
- ✅ **Deve succedere**:
  - al passo 10 tutti gli 8 cambiamenti ci sono ancora;
  - i riepiloghi a destra dei titoli sono cambiati di conseguenza (es. **Cassa** da **1 di 1 attivi** a **0 di 1 attivi**; **Sezioni del menu** da **22 di 22 attive** a **21 di 22 attive**; **Formato comande** mostra **Tabellare**);
  - al passo 11 nella Comanda la pillola **Menu fisso** non c'è più e **Crudi** viene prima di **Angolo gastronomico** (se i gruppi sono spenti).
- ❌ **Se non succede**: screenshot della sezione che non ha tenuto il valore; annota quale.
- **Alla fine**: Telefono A: chiudi il **tavolo 41** con **P9**. Root: procedura **P12** (rimetti C1: in particolare Raggruppa acceso, Stampante cassa accesa, Consigliati acceso, Personalizza scontrino spento, Menu fisso acceso, **Ripristina ordine standard**, Formato **Normale**, Grafici accesi) → **SALVA MODULI**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-02 — Modifiche non salvate**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: profilo **C1**. Procedura **P4** su **Ristorante Test** → **Impostazioni app** → **Moduli**.
- **Passi**:
  1. Apri **Cassa** e spegni **Stampante cassa**. **Non** toccare **SALVA MODULI**.
  2. Tocca **INDIETRO**.
  3. Annota se compare un avviso.
  4. Tocca di nuovo **Moduli** e apri **Cassa**.
- ✅ **Deve succedere**: la Root **non** mostra avvisi (oggi non è previsto); quando riapri **Moduli**, **Stampante cassa** è di nuovo **accesa**: la modifica non salvata è stata scartata e non è arrivata al ristorante.
- ❌ **Se non succede**: se riaprendo l'interruttore è ancora spento, controlla sul Telefono A (Titolare → **Gestione** → **Cassa**) se la stampante cassa risulta spenta: in quel caso la modifica è stata scritta senza salvare. Screenshot e annota.
- **Alla fine**: se l'interruttore è rimasto spento, riaccendi **Stampante cassa** → **SALVA MODULI** → **SÌ, SALVA ORA**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-03 — Regole automatiche**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: profilo **C1** (modalità **Cucina + griglia**). Procedura **P4** su **Ristorante Test** → **Impostazioni app** → **Moduli** → apri **Reparti e smistamento**. In questa prova **non** salvi nulla.
- **Passi**:
  1. Nel blocco **Cucina** spegni **Schermo cucina**, poi prova a spegnere anche **Stampante cucina**.
  2. In **Smistamento ordini (una sola scelta)** tocca **Cucina e griglia unificate**, poi **Solo al reparto di competenza**.
  3. In alto tocca **Solo pizza**.
  4. Tocca **Dettagli** sotto ognuno dei 4 pulsanti **Solo cucina**, **Solo griglia**, **Cucina + griglia**, **Solo pizza**; leggi e chiudi ogni finestra.
  5. Guarda come sono disposti i 4 pulsanti.
- ✅ **Deve succedere**:
  - al passo 1 la **Stampante cucina** non si spegne: resta accesa subito e compare **⚠️ Almeno uno tra Schermo Cucina e Stampante Cucina deve rimanere attivo!** (vale anche per Griglia e Pizza);
  - al passo 2 resta accesa solo l'ultima toccata (**Solo al reparto di competenza**), le altre 3 si spengono;
  - al passo 3 **+ Reparto Pizza** è acceso, grigio e non si può spegnere; i blocchi **Cucina** e **Griglia** e lo **Smistamento ordini** spariscono;
  - al passo 4 ogni spiegazione corrisponde al suo pulsante;
  - i 4 pulsanti stanno su 2 righe (2 + 2), senza scritte tagliate *(ex 1.17)*.
- ❌ **Se non succede**: screenshot del punto che non va.
- **Alla fine**: tocca **INDIETRO** senza salvare (le modifiche vengono scartate). Riapri **Moduli** e controlla che ci sia di nuovo **Cucina + griglia**; se no, procedura **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-04 — Sezioni del menu e gruppi**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (tutte le sezioni accese, gruppi spenti).
- **Passi**:
  1. Telefono Root: procedura **P5**: **Sezioni del menu** → spegni **Crudi** e, sotto **Gruppi di sezioni**, accendi **🥤 Bevande** → **SALVA MODULI** → **SÌ, SALVA ORA**.
  2. Tocca il pulsante informazioni (ℹ️) accanto a **Gruppi di sezioni**, leggi e chiudi.
  3. Telefono A: esegui **COM-02** e **COM-03** (tavolo **42**).
- ✅ **Deve succedere**: la spiegazione dei gruppi è chiara; nell'app **Crudi** non c'è più e le bevande sono in un'unica pillola **🥤 Bevande** con dentro le sotto-schede Bibite, Birre, Vini, Liquori (esiti di COM-02 e COM-03).
- ❌ **Se non succede**: screenshot della Comanda.
- **Alla fine**: chiudi il tavolo 42 con **P9**. Procedura **P5**: riaccendi **Crudi**, spegni **🥤 Bevande** → **SALVA MODULI**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-05 — Ordine delle sezioni**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: profilo **C1**. Procedura **P4** → **Impostazioni app** → **Moduli**.
- **Passi**:
  1. Apri **Sezioni del menu** e spegni **Panini** (non salvare).
  2. Apri **Ordine delle sezioni**.
  3. Controlla le frecce **▲** e **▼** sulla prima e sull'ultima riga.
  4. Sulla riga **Pizze** tocca **▲** due volte.
  5. Tocca **Ripristina ordine standard** (in fondo all'elenco).
- ✅ **Deve succedere**:
  - nell'elenco ci sono solo le sezioni accese: **Panini** non c'è;
  - sulla prima riga **▲** è grigia e non funziona; sull'ultima riga **▼** è grigia;
  - al passo 4 **Pizze** sale di due posti e i numeri a sinistra si aggiornano;
  - al passo 5 compare **🔄 Ordine standard ripristinato (premi SALVA MODULI per confermare).** e l'ordine torna quello di partenza (Antipasti, Angolo gastronomico, Crudi, Primi piatti, Pizze, …).
- ❌ **Se non succede**: screenshot dell'elenco.
- **Alla fine**: tocca **INDIETRO** senza salvare (Panini torna acceso). Riaprendo **Moduli** controlla che **Panini** sia acceso.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-06 — Sposta voci in pizzeria…** *(ex 1.18, Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: profilo **C7** (Solo cucina + **+ Reparto Pizza**) **salvato** con **SALVA MODULI**; nel menu ci sono le pizze **Margherita** e **Diavola** (Sezione 0.4).
- **Passi**:
  1. Procedura **P4** → **Impostazioni app** → **Moduli** → **Reparti e smistamento** → nel blocco **Pizza** tocca **Sposta voci in pizzeria…**.
  2. Guarda l'elenco nella finestra **Sposta voci in pizzeria**, poi tocca **AVANTI**.
  3. Nella finestra **Confermi lo spostamento?** tocca **SÌ, SPOSTA**.
  4. Tocca **OK**. Poi **INDIETRO** fino alle 4 card → **Menu completo** → nel campo **Sezione del menu** scegli **Pizze** → tocca ✎ su **Margherita** e guarda gli interruttori; poi tocca **Annulla**.
  5. Seconda parte: procedura **P5** per tornare a **C1** (Cucina + griglia, **+ Reparto Pizza** spento) e salva. Poi in **Reparti e smistamento** accendi **+ Reparto Pizza** **senza salvare** → tocca **Sposta voci in pizzeria…**.
- ✅ **Deve succedere**:
  - al passo 2 c'è l'elenco delle sezioni del menu con **Pizze · 2 voci** già spuntata, le altre senza spunta; Bibite, Birre, Vini, Liquori, coperti e ingredienti **non** ci sono;
  - al passo 3 la finestra dice "2 voci (Pizze) di Ristorante Test andranno SOLO in pizzeria" con Va al reparto pizza = SÌ, Invia in Cucina = NO, Invia alla Griglia = NO;
  - poi compare **Voci spostate in pizzeria** ("2 voci aggiornate nel menu di Ristorante Test.");
  - al passo 4 Margherita ha **Va al reparto pizza** acceso e **Invia in Cucina** / **Invia alla Griglia** spenti;
  - al passo 5 compare **Reparto Pizza non ancora salvato** con "Attiva "+ Reparto Pizza" (o "Solo pizza"), premi SALVA MODULI…" e nessuna voce viene cambiata.
- ❌ **Se non succede**: screenshot delle finestre.
- **Alla fine**: tocca **HO CAPITO** → **INDIETRO** senza salvare. Il menu resta con le pizze "Va al reparto pizza": è giusto così per i profili con la Pizza; in C1 la Pizza è spenta e il valore non conta. Torna a **C1** con **P12** se non l'hai già fatto.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-07 — Opzioni nuove: modalità di rettifica, Predisposizione automatica, logo delle notifiche** *(operazioni 1.55 passo 6 e 1.56 passi 4–5)*
- **Dove**: Root, **solo su Ristorante Test**.
- **Passi**: apri i moduli; guarda **ModificaRettificaEraOra / ModificaRettificaNuovoPiatto** e **Predisposizione automatica**; cambia ciascuna, **SALVA MODULI**, esci e rientra; poi rimetti i valori predefiniti. Nella sezione immagini, su un cliente senza logo delle notifiche, guarda la proposta del logo.
- ✅ **Deve succedere**: predefiniti **EraOra** e **Predisposizione automatica accesa**; le due modalità di rettifica si escludono; i valori si salvano e si ricaricano; i pulsanti ⓘ spiegano le opzioni; il logo dell'app è proposto come logo delle notifiche e viene scritto solo con **SALVA MODULI**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MOD-08 — "Cosa stampano i reparti con una rettifica"** *(operazioni 1.66, passo 6)*
- **Dove**: Root, **solo su Ristorante Test**.
- **Passi**: apri i moduli → Formato comande; guarda il valore iniziale (cliente mai impostato); scegli ogni voce → **SALVA MODULI** → esci e rientra; tocca ⓘ.
- ✅ **Deve succedere**: valore iniziale **1 · Solo la rettifica**; le 4 voci si escludono; il valore si salva e si ricarica; con 3 e 4 EraOra / NuovoPiatto è grigio; la descrizione sotto cambia con la scelta.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-PWD-01 — Password ruoli**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root (e i telefoni indicati in LOG-06).
- **Prima di iniziare**: procedura **P4** su **Ristorante Test** (⚠️ mai su Gestione St James: cambiare una password lì disconnette i dipendenti del ristorante vero).
- **Passi**:
  1. Tocca **Impostazioni app** → **Password ruoli**.
  2. Guarda la pagina **Password dei ruoli**: campi **Titolare (Admin e Cassa)**, **Preparazione (Cucina/Griglia/Pizza)**, **Comanda (Camerieri)** e il pulsante **SALVA PASSWORD** in basso.
  3. Esegui il caso **LOG-06** (parte dalla Root).
- ✅ **Deve succedere**: sotto i campi c'è la scritta **Cambiare una password disconnette i telefoni di quel ruolo.**; gli esiti di LOG-06 sono rispettati.
- ❌ **Se non succede**: screenshot della pagina.
- **Alla fine**: come scritto in LOG-06 (annota le password nuove nella Sezione 0.2).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-TEL-01 — Telefoni e turni**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root (e i telefoni indicati in LOG-03, LOG-07, LOG-08).
- **Prima di iniziare**: procedura **P4** su **Ristorante Test** (⚠️ mai **Chiudi turno**, **Riposo oggi**, **Blocca** o **Elimina** su Gestione St James).
- **Passi**:
  1. Tocca **Impostazioni app** → **Telefoni e turni**.
  2. Guarda il riquadro **Turno collaboratori** e l'elenco **Telefoni registrati**.
  3. Esegui i casi **LOG-03**, **LOG-07** e **LOG-08**.
- ✅ **Deve succedere**: per ogni telefono registrato vedi il nome (es. "Telefono A"), il modello con **Utente: COMANDA / PREPARAZIONE / …**, la riga **App v1.1.0 · ultimo accesso gg/mm/aaaa hh:mm** e i pulsanti **In servizio**, **Riposo oggi**, **Blocca**, **Elimina**; gli esiti dei tre casi LOG sono rispettati.
- ❌ **Se non succede**: screenshot dell'elenco (se la versione è **App v?**, annota quale telefono).
- **Alla fine**: come scritto in LOG-07 e LOG-08 (turno riaperto, telefoni sbloccati).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-STA-01 — Cassaforte IP e RIPRISTINA IP**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Titolare**.
- **Prima di iniziare**: procedura **P4** su **Ristorante Test**. Sul Telefono A (Titolare) imposta una stampante Cucina finta: **Configurazione** → **Stampanti** → card **Cucina** → **Modifica** → in **Indirizzo IP Wi-Fi / LAN e Porta** scrivi `192.168.1.200` e porta `9100` → **SALVA TUTTE**. (Non serve una stampante vera: la prova controlla solo l'indirizzo.)
- **Passi**:
  1. Root: **Impostazioni app** → **Stampanti**. In alto, sotto **Stampanti del ristorante**, controlla che ci sia **Cucina: 192.168.1.200:9100**.
  2. Tocca **Copia questi indirizzi nella Cassaforte** → il campo **Stampante Cucina** si riempie con `192.168.1.200:9100`.
  3. Tocca **Salva nella Cassaforte** → aspetta **☁️ IP Stampanti salvati nella tua Cassaforte Cloud!**.
  4. Telefono A: se nelle prove delle stampanti hai imparato a mettere la Cucina **in pausa** o **deviata**, fallo ora e annota lo stato. Poi **Stampanti** → **Cucina** → **Modifica** → cambia l'indirizzo in `192.168.1.99` → **SALVA TUTTE**.
  5. Root: nel campo **Stampante Cucina** della Cassaforte cancella `:9100` (resta `192.168.1.200`).
  6. Root: tocca **RIPRISTINA IP** (pulsante verde in basso) → nella finestra **Ripristina Stampanti sul Ristorante** tocca **RIPRISTINA ORA**.
  7. Telefono A: riapri **Stampanti** → card **Cucina**.
- ✅ **Deve succedere**:
  - al passo 6 compare **✅ Stampanti ripristinate con successo sul ristorante!**;
  - nell'app la Cucina ha di nuovo l'indirizzo **192.168.1.200:9100** (la porta `:9100` è stata aggiunta da sola) e il nome **Stampante Ripristinata da Root**;
  - se la Cucina era in pausa o deviata, lo è ancora; il formato carta è quello di prima;
  - **RIPRISTINA IP** invia tutti gli indirizzi **pieni** della Cassaforte (Cucina, Griglia, Pizza, Cassa); quelli vuoti non vengono toccati.
- ❌ **Se non succede**: screenshot della pagina Stampanti della Root e della card Cucina nell'app.
- **Alla fine**: Telefono A: togli pausa/deviazione se le avevi messe; **Stampanti** → **Cucina** → **Modifica** → **Rimuovi** → **SALVA TUTTE** (torna "Nessuna stampante scelta"). Root: svuota il campo **Stampante Cucina** della Cassaforte → **Salva nella Cassaforte**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MENU-01 — Menu completo: nuova voce**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo **C1** (Cucina + griglia). Procedura **P4** su **Ristorante Test**.
- **Passi**:
  1. Tocca **Menu completo**.
  2. Tocca il campo sotto **Sezione del menu** e scegli **Primi**. Il titolo del modulo diventa **Nuova voce · Primi**.
  3. Tocca **Nome piatto o ingrediente** e scrivi `Prova Root`.
  4. Tocca **Prezzo €** e scrivi `9`.
  5. Guarda gli interruttori: **Invia in Cucina** e **Invia alla Griglia** (**Va al reparto pizza** compare solo se la Pizza è attiva). Lascia **Invia in Cucina** acceso e **Invia alla Griglia** spento.
  6. Tocca **Salva voce**.
  7. Telefono A: procedura **P6** per aprire il **tavolo 43** con **2** adulti → sezione **Primi**.
- ✅ **Deve succedere**:
  - compare **✅ 'Prova Root' salvato nel menu di Ristorante Test!** e la voce appare in **Voci presenti · Primi** con **€ 9,00** e il pulsante **Disponibile**;
  - nell'app, entro pochi secondi, in **Primi** c'è **Prova Root** a 9,00 €; se la invii (procedura **P7**) arriva solo alla **Cucina**.
- ❌ **Se non succede**: screenshot del modulo e della Comanda.
- **Alla fine**: non cancellare la voce: serve per ROOT-MENU-02, che la elimina. Chiudi il tavolo 43 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MENU-02 — Modifica / elimina / Non disponibile oggi / Non usabile come aggiunta**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono A come **Comanda** con il **tavolo 44** aperto (procedura **P6**, 2 adulti) sulla sezione **Primi**.
- **Prima di iniziare**: esiste la voce **Prova Root** in **Primi** (ROOT-MENU-01).
- **Passi**:
  1. Root: **Menu completo** → **Sezione del menu** = **Primi** → sulla riga **Prova Root** tocca **✎**. Il titolo diventa **Modifica · Prova Root**.
  2. Cambia **Prezzo €** in `9.50` e accendi **Non usabile come aggiunta** → tocca **Aggiorna voce**. Guarda il Telefono A.
  3. Root: sulla riga **Prova Root** tocca il pulsante **Disponibile**. Guarda il Telefono A.
  4. Root: tocca di nuovo il pulsante (ora **Esaurito**). Guarda il Telefono A.
  5. Root: sulla riga **Prova Root** tocca **✕** → finestra **Eliminare la voce?** ("'Prova Root' verrà eliminata definitivamente dal menu di Ristorante Test.") → **Elimina**. Guarda il Telefono A.
- ✅ **Deve succedere** (sul Telefono A, senza riaprire l'app, entro pochi secondi):
  - passo 2: il prezzo diventa 9,50 €; Prova Root non compare più tra gli ingredienti aggiungibili;
  - passo 3: il pulsante nella Root diventa rosso **Esaurito** e nell'app il piatto risulta non disponibile;
  - passo 4: torna **Disponibile** in entrambe;
  - passo 5: Prova Root sparisce dalla Root e dall'app.
- ❌ **Se non succede**: screenshot della Comanda; annota il passo e quanti secondi hai aspettato.
- **Alla fine**: chiudi il tavolo 44 con **P9**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MENU-03 — Pizza di default**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: profilo **C6** (Solo pizza) salvato; poi ripeti con **C7** (Solo cucina + **+ Reparto Pizza**). In questa prova **non** salvi le voci.
- **Passi**:
  1. Procedura **P4** → **Menu completo** → **Sezione del menu** = **Pizze**: guarda gli interruttori del modulo **Nuova voce · Pizze**.
  2. Scegli **Ingredienti**: guarda gli interruttori.
  3. Scegli **Primi**: guarda gli interruttori.
  4. Scegli **Bibite**: guarda gli interruttori.
  5. Cambia profilo in **C7** (procedura **P5**) e ripeti i passi 1–4.
- ✅ **Deve succedere**:
  - **Pizze** (C6 e C7): **Va al reparto pizza** acceso; **Invia in Cucina** / **Invia alla Griglia** spenti o nascosti;
  - **Ingredienti** (C6 e C7): **Va al reparto pizza** acceso;
  - **Primi** in **C6**: **Va al reparto pizza** acceso (in Solo pizza tutto ciò che si prepara va in pizzeria); in **C7**: **Invia in Cucina** acceso e **Va al reparto pizza** spento;
  - **Bibite**: tutto spento (non si preparano).
- ❌ **Se non succede**: screenshot del modulo con il nome della sezione visibile.
- **Alla fine**: non toccare **Salva voce**. Torna al profilo **C1** con **P12**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MENU-04 — Importa da file** *(ex 5.1)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; PC con Excel (o LibreOffice).
- **Prima di iniziare**: procedura **P4** su **Ristorante Test**. ⚠️ Non importare il modello così com'è: contiene voci d'esempio (es. Coperto Adulti, Margherita) che cambierebbero il menu di prova.
- **Passi**:
  1. Tocca **Importa da file** → nel passo **1 Scarica il modello** tocca **CSV** (e poi **Excel (.xls)**).
  2. Controlla il messaggio **📥 Salvato in …Modello_Menu_Ristorante.csv** (e **…Modello_Menu_Con_Combo.xls**).
  3. Copia `Modello_Menu_Ristorante.csv` sul PC (cavo USB o Drive) e aprilo con Excel.
  4. Controlla che l'ultima colonna sia **INVIA_PIZZA**.
  5. Cancella tutte le righe d'esempio (lascia solo la prima riga con i titoli) e scrivi 2 righe:
     - riga 2: SEZIONE `PRIMO`, NOME `Prova Import`, PREZZO `8.00`, USABILE_AGGIUNTA `SI`, INVIA_CUCINA `SI`, INVIA_GRIGLIA `NO`, DISPONIBILE `SI`, CONSIGLIATO `NO`, INVIA_PIZZA `NO` (le altre colonne vuote);
     - riga 3: SEZIONE `PRIMO`, NOME vuoto, PREZZO `5.00` (riga sbagliata apposta).
  6. Salva come **CSV (separato da punto e virgola)** con nome `prova_import.csv` e copialo nella cartella **Download** del Telefono Root.
  7. Root: nel passo **2 Carica il file compilato** tocca **Scegli file .xls o .csv** → scegli `prova_import.csv`.
  8. Ripeti il passo 7 con lo **stesso file** una seconda volta.
  9. Tocca **INDIETRO** → **Menu completo** → **Sezione del menu** = **Primi**.
- ✅ **Deve succedere**:
  - al passo 7: **✅ Import su Ristorante Test: 1 nuove voci, 0 aggiornate, 1 righe scartate!**;
  - al passo 8: **0 nuove voci, 1 aggiornate** (con le righe scartate): nessun doppione;
  - in **Primi** c'è **una sola** voce **Prova Import** a € 8,00; se la Pizza è attiva, ha **Va al reparto pizza** spento come scritto nella colonna **INVIA_PIZZA**.
- ❌ **Se non succede**: screenshot del messaggio e dell'elenco Primi; tieni il file usato.
- **Alla fine**: in **Primi** elimina **Prova Import** con **✕** → **Elimina**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MENU-05 — Importa da file: formato unico e sezioni controllate** *(operazioni 1.73, passo 5)*
- **Dove**: Root, **solo su Ristorante Test**.
- **Passi**: importa i 4 file di `documentazione/manuali` (modello ed esempio, CSV e XLS); un file con una sezione sbagliata; un .xlsx; un file con le colonne in ordine diverso.
- ✅ **Deve succedere**: stessi risultati dell'app (stesse voci, stessi reparti); il messaggio finale conta le righe con sezione non valida; .xlsx rifiutato con istruzioni; il modello scaricato dalla Root ha la tendina delle sezioni.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-BCK-01 — Esporta backup completo**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: procedura **P4** su **Ristorante Test**.
- **Passi**:
  1. Tocca **Licenza e APK** → scorri fino al riquadro **Backup del database** → tocca **Esporta backup completo**.
  2. Nella finestra **Esporta backup completo** tocca **Esporta**.
  3. Aspetta (il pulsante mostra **Esportazione in corso...**).
  4. Nella finestra **Backup salvato** leggi nome e dimensione, poi tocca **Chiudi**.
  5. App **File** → **Download** → apri il file `backup_testVittorio000_<data>_<ora>.json` con un editor di testo o Chrome.
- ✅ **Deve succedere**:
  - la finestra **Backup salvato** mostra percorso, dimensione e numero di "nodi principali";
  - sotto il pulsante compare **Ultimo backup: backup_testVittorio000_… · …**;
  - il file si apre e contiene, tra l'altro, le parole `configurazione`, `impostazioni_app`, `utenti_app`.
- ❌ **Se non succede**: screenshot del messaggio (es. **Backup non riuscito: …**).
- **Alla fine**: il file contiene anche le password dei ruoli: non mandarlo a nessuno; spostalo sul PC in una cartella sicura o cancellalo.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-MEM-01 — Memoria**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: sei nella Home della Root.
- **Passi**:
  1. In alto, nel riquadro scuro, leggi la prima riga **💾 Database della Console Root** (scritta per intero, su due righe se serve) con il pulsante **Calcola** a destra, e sotto **Memoria non ancora calcolata · tocca Calcola** (se è già stata calcolata vedi la barra e i numeri).
  2. Tocca **Calcola**.
  3. Mentre calcola, prova a toccare una card: la Root deve rispondere.
  4. Torna alla Home, poi procedura **P4** su **Ristorante Test**: il riquadro ora dice **💾 Database di Ristorante Test** → tocca **Calcola**.
- ✅ **Deve succedere**:
  - il nome del database si legge **per intero**, senza puntini;
  - compare **Calcolo della memoria in corso...** e dopo pochi secondi una **barra orizzontale** (verde; gialla oltre il 60%, rossa oltre l'85%) e sotto la riga **Y KB (o MB) su 1024 MB (X%) · calcolato il gg/mm hh:mm**;
  - la Root non si blocca.
- ❌ **Se non succede**: screenshot (es. **Calcolo della memoria non riuscito: …**).
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-LIC-01 — Licenza**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ **Sospendi** blocca subito tutti i telefoni del ristorante. Fallo **solo** con **Ristorante Test** scelto; mai con Gestione St James.
- **Telefoni e ruoli**: Telefono Root; Telefono A (come in LOG-09).
- **Prima di iniziare**: procedura **P4** su **Ristorante Test** → **Licenza e APK**.
- **Passi**:
  1. Guarda il riquadro **Licenza**: deve esserci la pillola verde **● Licenza attiva**.
  2. Esegui il caso **LOG-09** (pulsanti **Sospendi** → **Sospendi**, poi **Riattiva** → **Riattiva**).
  3. Dopo **Sospendi** e dopo **Riattiva** guarda la pillola.
- ✅ **Deve succedere**: dopo **Sospendi** compare **⛔ Licenza sospesa per Ristorante Test!** e la pillola diventa rossa **● Licenza sospesa · app bloccata**; dopo **Riattiva** compare **✅ Licenza riattivata con successo!** e torna verde **● Licenza attiva**. Il pulsante utile in quel momento è evidenziato, l'altro è sbiadito. Gli esiti di LOG-09 sono rispettati.
- ❌ **Se non succede**: screenshot della pagina e del Telefono A.
- **Alla fine**: la licenza deve essere **attiva** (pillola verde).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-APK-01 — Token** *(ex 1.14)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: sei nella Home della Root.
- **Passi**:
  1. Tocca **Cloud APK e rilascio** → guarda il riquadro **Repository GitHub**.
  2. Tocca **Leggi da GitHub** e aspetta.
  3. Tocca **Imposta token** → nella finestra **Chiave di Accesso GitHub (PAT)** lascia il campo **vuoto** → tocca **SALVA TOKEN**.
- ✅ **Deve succedere**:
  - al passo 1 c'è **Token attivo ·** seguito da puntini e dalle **ultime 4 cifre** del token (il resto è nascosto);
  - al passo 2 compare **🔄 Lettura cartelle clienti da 'ristorante-config-rilascio' in corso...** e poi **✅ Sincronizzati 2 clienti completi (Dati + JSON + Logo) da GitHub!**, senza finestre d'errore; nell'elenco **Clienti e APK** ci sono i 2 clienti;
  - al passo 3: nel campo c'è scritto **Attuale: ••••… · incolla il nuovo token**; dopo **SALVA TOKEN** compare **ℹ️ Nessuna modifica: resta attivo il token …** e il token non cambia.
- ❌ **Se non succede**: screenshot. Se c'è **Token non impostato · premi Imposta token**, imposta il token (operazioni_manuali.md) e ripeti.
- **Alla fine**: niente da rimettere. Non scrivere mai il token in chat.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-APK-02 — Selezione dei clienti**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: **Cloud APK e rilascio** aperto. In questa prova **non** tocchi **AVVIA BUILD**.
- **Passi**:
  1. Tocca **Solo test** → guarda il pulsante in fondo e la riga sopra l'elenco.
  2. Tocca **Tutti** → guarda.
  3. Tocca **Nessuno** → guarda.
  4. Tocca **AVVIA BUILD (0)** (con 0 clienti non parte nulla).
  5. Tocca il campo **Cerca ristorante, titolare o ID** e scrivi `test` → poi cancellalo.
  6. Tocca di nuovo **Solo test**.
- ✅ **Deve succedere**:
  - passo 1: spuntato solo **Ristorante Test**; pulsante **AVVIA BUILD (1)**; riga **2 di 2 clienti mostrati · 1 spuntati**;
  - passo 2: spuntati tutti e due; **AVVIA BUILD (2)**;
  - passo 3: nessuno; **AVVIA BUILD (0)** sbiadito;
  - passo 4: **⚠️ Spunta almeno un cliente nella lista!**, nessuna build;
  - passo 5: resta solo Ristorante Test; **1 di 2 clienti mostrati**.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: lascia **Solo test** (mai lasciare **Tutti** spuntato).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-APK-03 — AVVIA BUILD** 🚀 *(solo dopo l'unione su `master`, ex Blocco 3.4)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ Avvia una build vera su GitHub. Solo dopo l'unione su `master` e solo con **AVVIA BUILD (1)** e **Ristorante Test** spuntato. Mai con Gestione St James spuntato.
- **Telefoni e ruoli**: Telefono Root (e quelli indicati in OTA-01).
- **Prima di iniziare**: l'unione su `master` è fatta (operazioni_manuali.md). **Cloud APK e rilascio** → **Solo test**.
- **Passi**:
  1. Controlla che il pulsante dica **AVVIA BUILD (1)** e che sia spuntato solo **Ristorante Test**.
  2. Esegui il caso **OTA-01**. Nella finestra **Avvia compilazione Cloud APK** controlla che l'elenco contenga **solo** `testVittorio000` prima di toccare **AVVIA COMPILAZIONE**.
- ✅ **Deve succedere**: compare **Compilazione Avviata su GitHub!** con il solo `testVittorio000` e "Obbligatorio: NO (Rimandabile)"; gli esiti di OTA-01 sono rispettati.
- ❌ **Se non succede**: screenshot (es. **❌ Errore GitHub Actions (HTTP …)**).
- **Alla fine**: come in OTA-01.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-APK-04 — Riga del cliente**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root (telefono vero con WhatsApp: l'emulatore di solito non ce l'ha).
- **Prima di iniziare**: per **Ristorante Test** esiste già un APK su GitHub (almeno una build fatta). **Cloud APK e rilascio** aperto.
- **Passi**:
  1. Sulla riga **Ristorante Test** tocca il nome (o la freccetta a destra): sotto compaiono **Scarica**, **WhatsApp**, **Dati e logo**.
  2. Tocca **Scarica** e aspetta.
  3. Tocca **WhatsApp**.
  4. Nella scelta **📤 Invia APK_testVittorio000.apk con:** tocca **WhatsApp** → scegli **te stesso** (la chat con il tuo numero) o una persona di fiducia. **Mai** il gruppo o il numero del cliente vero.
- ✅ **Deve succedere**:
  - passo 2: **⏳ Download di 'APK_testVittorio000.apk' dal Cloud GitHub in corso...** e poi **APK Scaricata in Download!** con il percorso;
  - passo 4: WhatsApp si apre con il **file** `APK_testVittorio000.apk` allegato (non un link) e il testo **📲 Ecco l'app aggiornata per Ristorante Test (APK_testVittorio000.apk)! Tocca il file per installarla.**
- ❌ **Se non succede**: screenshot (es. **APK non ancora presente su GitHub**).
- **Alla fine**: puoi cancellare l'APK da **Download**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-APK-05 — Aggiornamento obbligatorio** 🚀
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ Build vera su GitHub: solo dopo l'unione su `master`, solo **Ristorante Test**. Dopo questa build l'app di prova resta bloccata finché non viene aggiornata.
- **Telefoni e ruoli**: Telefono Root (e quelli indicati in OTA-04).
- **Prima di iniziare**: **Cloud APK e rilascio** → **Solo test** → **AVVIA BUILD (1)**.
- **Passi**:
  1. In fondo, nel riquadro **Rilascio**, accendi **Aggiornamento obbligatorio** ("Se attivo, l'app resta bloccata finché non viene aggiornata").
  2. Esegui il caso **OTA-04**. Nella finestra **Avvia compilazione Cloud APK** controlla **Obbligatorio: SÌ (Bloccante)** e che ci sia solo `testVittorio000`.
- ✅ **Deve succedere**: gli esiti di OTA-04.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: spegni **Aggiornamento obbligatorio**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-SYS-01 — Log e diagnostica**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ **Svuota** cancella subito i log, senza chiedere conferma. Usalo solo con la sorgente **Ristorante Test** o **Console Root**, mai con **Gestione St James**.
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: Home della Root → **Sistema e log**.
- **Passi**:
  1. Nel riquadro **Log e diagnostica** guarda il badge a destra.
  2. Tocca il campo sotto **Sorgente** → scegli **Ristorante Test (ristorante-test-1)**.
  3. Tocca **Copia**.
  4. Tocca **Svuota**.
  5. Scegli la sorgente **Console Root (rete e Firebase Root)**.
- ✅ **Deve succedere**:
  - il badge dice **Connesso** (verde);
  - al passo 2 compare **Log di Ristorante Test [ristorante-test-1]** con **Ultimo aggiornamento: hh:mm** e le righe di log del ristorante;
  - passo 3: **✅ Log della vista corrente copiato negli appunti!**;
  - passo 4: **🧹 Log del ristorante selezionato svuotati!** e il riquadro mostra **Log azzerati per il ristorante [ristorante-test-1].**;
  - passo 5: compare **Log Console Root** con righe come **=== AVVIO GESTIONE RISTORANTI (ROOT) ===**.
- ❌ **Se non succede**: screenshot (es. **⛔ Permesso negato dal database del cliente…**).
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-SYS-02 — APK della Console Root**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: **Sistema e log** aperto.
- **Passi**:
  1. Nel riquadro **APK della Console Root** tocca **Salva APK** → leggi la finestra → **OK**.
  2. Tocca **Condividi** → guarda la scelta delle app → tasto indietro di Android per non inviare (o invialo solo a te stesso).
- ✅ **Deve succedere**: passo 1: finestra **APK Root salvato in Download** con il percorso e il file `RistoranteRootApp.apk`; passo 2: si apre la scelta delle app con il file allegato e il testo **👑 Ecco l'APK aggiornato di Gestione Ristoranti (Console Root)!**.
- ❌ **Se non succede**: screenshot (es. **⚠️ Errore esportazione APK Root: …**).
- **Alla fine**: puoi cancellare `RistoranteRootApp.apk` da **Download**. Non mandarlo a nessuno: è la tua console.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-SYS-03 — Password della console** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
> ⚠️ La parte 3 (**Compila su GitHub** → **AVVIA BUILD ROOT**) avvia una build vera 🚀: falla solo dopo l'unione su `master`. Prima di allora tocca **ANNULLA**.
- **Telefoni e ruoli**: Telefono Root; la casella email della Root.
- **Prima di iniziare**: sei entrato nella Root **con l'email** (ROOT-LOG-01). Hai un posto dove annotare la nuova password.
- **Passi** — Parte 1, cambio password:
  1. **Sistema e log** → scorri al riquadro **Password della console** ("La password con cui entri nella Root. Il token GitHub è in Cloud APK"). Controlla che qui **non** ci siano campi per il token GitHub.
  2. Tocca **Cambia password** → nella finestra **Cambia password** ("Ti invio un'email a … con il link per scegliere la nuova password.") tocca **INVIA EMAIL** → **📧 Email inviata** → **OK**.
  3. Apri l'email di Firebase (controlla anche lo Spam) → tocca il link → scrivi una nuova password → salva.
  4. Root: in alto a destra **Esci** → **ESCI** → accedi con email e **password nuova** → **ENTRA**.
- **Passi** — Parte 2, dov'è il token:
  5. Home → **Cloud APK e rilascio** → nel riquadro **Repository GitHub** c'è il pulsante **Imposta token**.
- **Passi** — Parte 3, note della versione Root:
  6. **Sistema e log** → in alto il riquadro **Versione Console Root** → tocca **Compila su GitHub**.
  7. Nella finestra **Compila nuova versione RootApp** leggi il testo e guarda il campo **Note della nuova versione (facoltative)**.
  8. Prima dell'unione su `master`: tocca **ANNULLA**. Dopo l'unione (solo se vuoi davvero pubblicare una nuova Root): scrivi una nota breve → **AVVIA BUILD ROOT**.
- ✅ **Deve succedere**:
  - parte 1: con la password nuova entri; con quella vecchia no;
  - parte 2: il token si gestisce solo da **Cloud APK e rilascio** → **Imposta token**;
  - parte 3: la finestra dice "Avvia su GitHub la compilazione e la pubblicazione di RistoranteRootApp (v1.1.0). Le note compaiono nella finestra di aggiornamento. Prima il codice deve essere già su GitHub." e ha il campo per le note; se avvii, le note compaiono poi nella finestra di aggiornamento della Root (OTA).
- ❌ **Se non succede**: screenshot della finestra; se la nuova password non funziona, usa **Password dimenticata?** (ROOT-LOG-02).
- **Alla fine**: annota la nuova password della Root al posto della vecchia (su carta, mai in chat).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**ROOT-SYS-04 — Rimani connesso** *(Fase 10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root.
- **Prima di iniziare**: sei nella pagina di accesso **Console Root** (se sei dentro: **Esci** → **ESCI**, poi procedura **P11** per chiudere e riaprire).
- **Passi**:
  1. Guarda la casella **Rimani connesso**: deve essere **senza** spunta.
  2. Scrivi email e password della Root → **metti la spunta** su **Rimani connesso** → **ENTRA**.
  3. Procedura **P11**: chiudi davvero la Root e riaprila.
  4. Tocca **Esci** (in alto a destra) → nella finestra **Disconnessione Console Root** tocca **ESCI**.
  5. Procedura **P11**: chiudi e riapri la Root.
- ✅ **Deve succedere**:
  - passo 1: all'avvio la spunta è spenta;
  - passo 3: la Root si apre direttamente sulla Home, senza chiedere email e password;
  - passo 4: torni alla pagina di accesso;
  - passo 5: la Root chiede di nuovo email e password e la casella **Rimani connesso** è senza spunta.
- ❌ **Se non succede**: screenshot; annota a quale passo.
- **Alla fine**: entra normalmente (con o senza spunta, come preferisci).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______


### C.14 Aggiornamento automatico (OTA) — *dopo l'unione su `master`* (ex Blocco 4 e Tappa 4)

> **Cos'è l'aggiornamento automatico (OTA = "over the air", cioè via Internet).** Dalla Root premi un pulsante; GitHub (il sito dove sta il codice) prepara da solo il nuovo file `.apk` e lo mette in un archivio pubblico (`ristorante-apk-rilascio`). I telefoni, quando apri l'app, controllano quell'archivio: se trovano una versione più nuova te la propongono e la installano **sopra** quella vecchia, senza disinstallare e senza perdere il login.
>
> **Prima di tutto il gruppo OTA**:
> - la Tappa 3 è fatta: `sviluppo-004` è unito su `master` (i pulsanti di build della Root usano il codice di `master`);
> - **la versione la alzo io** (1.1.1, poi 1.1.2 per OTA-04) e ti scrivo "versione alzata e push fatto". Non iniziare un caso prima di quel messaggio;
> - sul PC sei collegato a GitHub con l'utente `vittorio1985git` (apri https://github.com: in alto a destra devi vedere la tua foto/iniziale, non **Sign in**). Se vedi **Sign in**, cliccalo ed entra;
> - la Root ha il token GitHub attivo: Home → **Cloud APK e rilascio** → card **Repository GitHub** → deve esserci la scritta **Token attivo · ••••••••xxxx** (le ultime 4 lettere cambiano). Se non c'è, prima fai ROOT-APK-01.
>
> **Come leggere la pagina "Actions" di GitHub** (vale per tutti i casi OTA):
> - in alto c'è l'elenco delle "esecuzioni" (ogni volta che premi un pulsante di build ne compare una nuova, **in cima**);
> - accanto a ognuna c'è un simbolo: **pallino giallo che gira** = sta lavorando; **spunta verde ✓** = finita bene; **X rossa** = fallita;
> - sotto il titolo c'è una scritta tipo "#12: Repository dispatch triggered by vittorio1985git" e a destra da quanto tempo è partita (es. "1 minute ago");
> - la pagina non si aggiorna sempre da sola: premi **F5** sulla tastiera per ricaricarla.

**OTA-01 — Build del cliente di test**
- **Dove**: 📱 serve un **telefono vero** (l'aggiornamento va provato con l'app ufficiale; si può usare anche l'emulatore **Pixel 10** se l'app è installata da `APK_PROVA`, non il Pixel 10 Pro che ha la versione di Android Studio).
- **Telefoni e ruoli**: **Telefono Root** con la Root (**Gestione ristoranti**); **PC** con il browser (Chrome o Edge).
- **Prima di iniziare**:
  - ti ho scritto che la versione è **1.1.1** e il push è fatto;
  - le condizioni del riquadro "Prima di tutto il gruppo OTA" qui sopra sono vere.
- **Passi**:
  1. Telefono Root: tocca l'icona **Gestione ristoranti** → (se chiede l'accesso: email e password della Root, **Accedi**) → nella Home tocca **Cloud APK e rilascio**.
  2. Guarda la card **Repository GitHub**: ci deve essere **Token attivo · ••••••••xxxx**.
  3. Scorri fino alla card **Clienti e APK** e tocca **Solo test** (il primo dei tre pulsanti **Solo test** / **Tutti** / **Nessuno**).
  4. Controlla le spunte: la riga **Ristorante Test** (sotto: **Vittorio Test · testVittorio000**) è **spuntata**; la riga **Gestione St James** (**Francesco Bitonti · fraBitonti001**) **non** è spuntata. Sopra le righe c'è scritto **… clienti mostrati · 1 spuntati**.
  5. Scorri in fondo fino alla card **Rilascio**: l'interruttore **Aggiornamento obbligatorio** deve essere **spento**. Se è acceso, toccalo per spegnerlo.
  6. (Facoltativo) tocca il campo **Note di rilascio (facoltative)** e scrivi "Prova aggiornamento 1.1.1". Queste note compaiono sui telefoni nella finestra dell'aggiornamento.
  7. Tocca il pulsante verde in basso **AVVIA BUILD (1)**.
  8. Si apre la finestra **Avvia compilazione Cloud APK**. Controlla che dica "• testVittorio000" e **Obbligatorio: NO (Default)**. Tocca **AVVIA COMPILAZIONE**.
  9. Dopo qualche secondo compare la finestra **Compilazione Avviata su GitHub!** (dice "Tra circa 2-3 minuti…": in realtà servono 5–10 minuti). Tocca **PERFETTO**.
  10. PC: apri https://github.com/vittorio1985git/RistoranteApp_V2/actions
  11. In cima all'elenco deve esserci una nuova esecuzione **Compila e Pubblica APK Clienti**, partita da meno di un minuto, con il **pallino giallo**. Se dopo 2 minuti (e un **F5**) non c'è, vedi ❌.
  12. Aspetta 5–10 minuti, premendo **F5** ogni tanto, finché il pallino diventa una **spunta verde ✓**.
  13. Clicca sul titolo dell'esecuzione → nella pagina che si apre clicca il riquadro **build-apks** → compare l'elenco dei passi numerati da 1 a 9, ognuno con la sua spunta.
  14. Clicca il passo **7. Compila APK firmati per i clienti selezionati** per aprirlo. Scorri il testo (oppure scrivi `Impronta` nel campo **Search logs** in alto a destra).
  15. Controlla che ci siano le righe **Versione da pubblicare: 1.1.1**, **Impronta certificato di firma (testVittorio000):** e **✅ Generato APK_testVittorio000.apk (v1.1.1)**.
  16. Controllo finale della pubblicazione: apri nel browser https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/versione_testVittorio000.json — è il "cartellino" che leggono i telefoni. Deve contenere `"versionName": "1.1.1"` e `"obbligatorio": false`. Se vedi ancora la versione vecchia, aspetta 5 minuti e premi **F5** (GitHub tiene una copia vecchia per qualche minuto).
- ✅ **Deve succedere**:
  - sulla Root: le finestre **Avvia compilazione Cloud APK** e poi **Compilazione Avviata su GitHub!**, senza messaggi rossi;
  - su GitHub, dopo 5–10 minuti, la **spunta verde** sull'esecuzione **Compila e Pubblica APK Clienti**;
  - nel passo 7 c'è "Impronta certificato di firma", **senza** la scritta "firmato con una chiave diversa da quella ufficiale";
  - il file `versione_testVittorio000.json` dice `"versionName": "1.1.1"`.
- ❌ **Se non succede**:
  - sulla Root compare **❌ Errore GitHub Actions (HTTP …). Verifica il Token GitHub.** oppure **❌ Errore rete verso GitHub**: fai screenshot (P10), controlla il token (ROOT-APK-01) e Internet, poi riprova dal passo 7;
  - sulla Root compare **⚠️ Spunta almeno un cliente nella lista!**: torna al passo 3;
  - su GitHub la **X rossa**: clicca l'esecuzione → **build-apks** → apri il passo con la X rossa → fai screenshot delle righe rosse e mandamelo. Righe tipiche:
    - "**firmato con una chiave diversa da quella ufficiale**" → i segreti del Blocco 1.7 non sono giusti;
    - "**più vecchia di quella già pubblicata**" → la versione non è stata alzata: scrivimelo;
    - "**Cartella 'testVittorio000' non trovata**" → la configurazione del cliente su GitHub manca: scrivimelo;
  - **spunta verde** ma nel passo 7 c'è un avviso giallo "**versione 1.1.1 uguale a quella già pubblicata**" → i telefoni non vedranno nessun aggiornamento: scrivimelo prima di fare OTA-02;
  - nessuna esecuzione nuova su GitHub dopo 2 minuti → screenshot della pagina Actions e della Root; fermati.
- **Alla fine**: niente da rimettere (l'interruttore **Aggiornamento obbligatorio** è rimasto spento).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**OTA-02 — Aggiornamento dell'app senza disinstallare**
- **Dove**: 📱 serve un **telefono vero** (l'aggiornamento va provato con l'app ufficiale; si può usare anche l'emulatore **Pixel 10** se l'app è installata da `APK_PROVA`, non il Pixel 10 Pro che ha la versione di Android Studio).
- **Telefoni e ruoli**: **Telefono A** (o l'emulatore: l'aggiornamento funziona anche lì) come **Titolare**. Poi ripeti su **Telefono B** e su ogni altro telefono del Ristorante Test.
- **Prima di iniziare**:
  - OTA-01 è **OK** (il file `versione_testVittorio000.json` dice 1.1.1);
  - sul telefono c'è l'app **Ristorante Test** versione **1.1.0** installata da `APK_PROVA` (Sezione 0.1): nella schermata di accesso, in basso, c'è **Versione 1.1.0**;
  - sei entrato come **Titolare** (P3) con la spunta **Ricorda l'accesso su questo telefono** attiva (serve a verificare che dopo l'aggiornamento resti collegato);
  - il telefono è collegato a Internet (Wi-Fi o dati).
- **Passi**:
  1. Telefono A: procedura **P11** (chiudi davvero l'app e riaprila). L'app, all'apertura, controlla da sola se c'è una versione nuova.
  2. Aspetta fino a 30 secondi. Devono comparire:
     - nella tendina delle notifiche (scorri dall'alto) la notifica **🚀 Aggiornamento disponibile (v1.1.1)**;
     - sullo schermo la finestra **Nuovo aggiornamento (v1.1.1)** con il testo "È disponibile la nuova versione v1.1.1 dell'app '…' (versione attuale: v1.1.0)" e le note di rilascio.
  3. Se la finestra **non** compare: tocca **Configurazione** → **Impostazioni** → scorri fino al titolo **AGGIORNAMENTI SOFTWARE** → tocca **Controlla**. (Senza essere entrato, la stessa cosa si fa dal pulsante in alto a sinistra della schermata di accesso, che diventa giallo con scritto **🔄 Aggiorna a v1.1.1**.)
  4. Nella finestra **Nuovo aggiornamento (v1.1.1)** tocca **AGGIORNA ORA** (non **PIÙ TARDI**).
  5. **Solo la prima volta** compare la finestra **Permesso di installazione**:
     1. tocca **APRI IMPOSTAZIONI**;
     2. si apre una pagina di Android dedicata a questa app: attiva l'interruttore **Consenti da questa fonte**;
     3. tocca la freccia **indietro** di Android: torni nell'app;
     4. tocca di nuovo l'aggiornamento: **Configurazione** → **Impostazioni** → **AGGIORNAMENTI SOFTWARE** → **Aggiorna ora** (il pulsante ora si chiama così).
  6. Compare la finestra **Download aggiornamento** con "Scaricati … KB su … KB (…%)". Aspetta che arrivi al 100% (meno di un minuto con il Wi-Fi).
  7. Si apre la finestra di Android che chiede se vuoi aggiornare l'app: tocca **Aggiorna** (su alcuni telefoni si chiama **Installa**).
     - Se compare un avviso di **Play Protect**: tocca **Altri dettagli** → **Installa comunque**.
  8. Quando Android dice che l'app è installata/aggiornata, tocca **Apri** (oppure riapri l'app dalla sua icona).
  9. Controlla che sei **ancora collegato**: in alto a sinistra **Online · Titolare (Admin)**, senza che ti abbia chiesto la password.
  10. Tocca **Configurazione** → **Impostazioni** → **AGGIORNAMENTI SOFTWARE**: deve esserci **Versione installata: v1.1.1** e **✅ L'applicazione è aggiornata all'ultima versione**.
  11. Torna alla Home, tocca **Esci** → **ESCI**: nella schermata di accesso, in basso, c'è **Versione 1.1.1** e in alto a sinistra il pulsante grigio **🔄 v1.1.1**.
  12. Rientra come Titolare (P3).
  13. Ripeti i passi 1–12 su **Telefono B** e su **ogni** altro telefono che usi per il Ristorante Test (anche l'emulatore). Serve anche per il gruppo SIC: dopo le regole nuove, un telefono con un'app vecchia non entra più.
- ✅ **Deve succedere**:
  - compare la notifica **🚀 Aggiornamento disponibile (v1.1.1)** e la finestra **Nuovo aggiornamento (v1.1.1)**;
  - l'app si aggiorna **senza disinstallare**;
  - dopo l'aggiornamento sei ancora collegato (nessuna password richiesta);
  - **Versione installata: v1.1.1** nelle Impostazioni e **Versione 1.1.1** in basso nella schermata di accesso;
  - tavoli, menu e impostazioni sono quelli di prima.
- ❌ **Se non succede**:
  - se Android dice **"App non installata"** o **"il pacchetto è in conflitto"**: **fermati**, fai screenshot (P10) e mandamelo. Non disinstallare;
  - se compare **Aggiornamento non riuscito** con "**Sul Cloud c'è ancora la versione precedente: riprova tra qualche minuto.**": non è un errore, aspetta 5 minuti e rifai dal passo 3;
  - se compare **Aggiornamento non riuscito** con un altro messaggio: screenshot del messaggio; puoi provare **APRI NEL BROWSER** (scarica il file con Chrome e installalo come in P2) e scrivermi com'è andata;
  - se **Controlla** risponde **✅ L'app è già aggiornata all'ultima versione (v1.1.0)!** o **✅ Nessun nuovo aggiornamento presente sul Cloud (v1.1.0).**: ricontrolla il file `versione_testVittorio000.json` (OTA-01, passo 16); se dice 1.1.1, aspetta 5 minuti e riprova; se ancora niente, screenshot e fermati.
- **Alla fine**: tutti i telefoni del Ristorante Test hanno la 1.1.1 e sei entrato con il ruolo che usavi prima.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**OTA-03 — Aggiornamento della Root**
- **Dove**: 📱 serve un **telefono vero** (come OTA-02, per la Root).
- **Telefoni e ruoli**: **Telefono Root** con la Root; **PC** con il browser.
- **Prima di iniziare**:
  - ti ho scritto che anche la versione della **Root** è **1.1.1** e il push è fatto;
  - sul Telefono Root c'è la Root **1.1.0** installata da `APK_PROVA` (Sezione 0.1);
  - la Root ha il token GitHub attivo (riquadro "Prima di tutto il gruppo OTA").
- **Passi**:
  1. Telefono Root: apri **Gestione ristoranti** → nella Home tocca **Sistema e log**.
  2. In cima c'è la card **Versione Console Root** con la scritta **Aggiornata · v1.1.0 (codice 10100)**. Tocca **Compila su GitHub**.
  3. Si apre la finestra **Compila nuova versione RootApp** con il campo **Note della nuova versione (facoltative)**. Il testo dice "(v1.1.0)": è la versione **installata adesso**, va bene così. (Facoltativo) scrivi una nota, es. "Prova aggiornamento Root 1.1.1".
  4. Tocca **AVVIA BUILD ROOT**.
  5. Compare la finestra **Compilazione RootApp Avviata!**. Tocca **PERFETTO**.
  6. PC: apri https://github.com/vittorio1985git/RistoranteRootApp_V2/actions
  7. In cima deve esserci una nuova esecuzione **Compila e Pubblica APK Root** con il **pallino giallo**. Aspetta 5–10 minuti (premi **F5** ogni tanto) finché diventa una **spunta verde ✓**.
  8. Clicca l'esecuzione → riquadro **build-root** → apri il passo **6. Compila la Console Root firmata** → controlla le righe **Impronta certificato di firma (Root):** e **✅ Generato RistoranteRootApp.apk (v1.1.1)**.
  9. Controllo della pubblicazione: apri https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/versione_root.json → deve contenere `"versionName": "1.1.1"`. Se no, aspetta 5 minuti e premi **F5**.
  10. Telefono Root: procedura **P11** sulla Root (chiudila davvero e riaprila).
  11. Deve comparire la finestra **Aggiornamento Console Root (v1.1.1)** con "È disponibile la nuova versione v1.1.1 della Console Root (versione installata: v1.1.0)". Tocca **Scarica e installa ora**.
      - Se la finestra non compare: Home → **Sistema e log** → nella card **Versione Console Root** tocca **Controlla** (se la nuova versione è già stata trovata, la card dice **Nuova v1.1.1 disponibile · installata v1.1.0** e il pulsante si chiama **Installa v1.1.1**: toccalo).
  12. **Solo la prima volta**: finestra **Permesso di installazione** → **APRI IMPOSTAZIONI** → attiva **Consenti da questa fonte** → freccia **indietro** → nella card **Versione Console Root** tocca **Installa v1.1.1**.
  13. Finestra **Download aggiornamento** → aspetta il 100% → nella finestra di Android tocca **Aggiorna** (o **Installa**; con Play Protect: **Altri dettagli** → **Installa comunque**).
  14. Apri la Root. Se chiede l'accesso, entra con email e password della Root.
  15. Home → **Sistema e log**: la card **Versione Console Root** deve dire **Aggiornata · v1.1.1 (codice 10101)**.
- ✅ **Deve succedere**:
  - su GitHub la **spunta verde** su **Compila e Pubblica APK Root**, con "Impronta certificato di firma (Root)" e senza "firmato con una chiave diversa";
  - la Root propone la **1.1.1** (finestra **Aggiornamento Console Root (v1.1.1)**) e si aggiorna **senza disinstallare**;
  - dopo l'aggiornamento la Root vede l'elenco dei clienti come prima e la card dice **Aggiornata · v1.1.1**.
- ❌ **Se non succede**:
  - Android dice **"App non installata"** o **"il pacchetto è in conflitto"**: fermati e mandami lo screenshot (non disinstallare);
  - X rossa su GitHub: screenshot del passo rosso, come in OTA-01;
  - sulla Root **❌ Errore GitHub Actions (HTTP …)** o **⚠️ Imposta prima il Token GitHub (PAT)!**: controlla il token (ROOT-APK-01) e riprova dal passo 2.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**OTA-04 — Aggiornamento obbligatorio** *(sul test)*
- **Dove**: 📱 serve un **telefono vero** (come OTA-02).
- **Telefoni e ruoli**: **Telefono Root** con la Root; **Telefono A** (o emulatore) con **Ristorante Test** come **Titolare**; **PC** con il browser.
- **Prima di iniziare**:
  - OTA-02 è **OK**: Telefono A ha la **1.1.1**;
  - ti ho scritto che la versione è **1.1.2** e il push è fatto;
  - solo sul cliente di test: **mai** spuntare Bitonti in questa prova.
- **Passi**:
  1. Telefono Root: Home → **Cloud APK e rilascio** → card **Clienti e APK** → tocca **Solo test** → controlla che sia spuntato solo **Ristorante Test** (**… · 1 spuntati**).
  2. Scorri fino alla card **Rilascio** → tocca l'interruttore **Aggiornamento obbligatorio** per **accenderlo** (sotto c'è scritto "Se attivo, l'app resta bloccata finché non viene aggiornata").
  3. Tocca **AVVIA BUILD (1)**.
  4. Nella finestra **Avvia compilazione Cloud APK** controlla che ci sia **Obbligatorio: SÌ (Bloccante)** → tocca **AVVIA COMPILAZIONE** → nella finestra **Compilazione Avviata su GitHub!** tocca **PERFETTO**.
  5. PC: come in OTA-01, passi 10–15, aspetta la **spunta verde** su https://github.com/vittorio1985git/RistoranteApp_V2/actions (nel passo 7 deve esserci **✅ Generato APK_testVittorio000.apk (v1.1.2)**).
  6. Apri https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/versione_testVittorio000.json: deve dire `"versionName": "1.1.2"` e `"obbligatorio": true`.
  7. Telefono A: procedura **P11** (chiudi e riapri l'app). Se non compare nulla entro 30 secondi: **Configurazione** → **Impostazioni** → **AGGIORNAMENTI SOFTWARE** → **Controlla**.
  8. Deve comparire la finestra **🔒 Aggiornamento obbligatorio (v1.1.2)**, con la frase "⚠️ Questo aggiornamento è OBBLIGATORIO per continuare a usare l'applicazione." e un **solo** pulsante: **⬇️ SCARICA E INSTALLA ORA**.
  9. Prova a chiuderla: tocca fuori dalla finestra; poi premi la freccia **indietro** di Android. La finestra deve restare.
  10. Premi il tasto **Home** di Android e riapri l'app dalla sua icona: la finestra deve ricomparire.
  11. Tocca **⬇️ SCARICA E INSTALLA ORA** → completa l'installazione come in OTA-02, passi 6–8.
  12. Controlla **Configurazione** → **Impostazioni** → **AGGIORNAMENTI SOFTWARE**: **Versione installata: v1.1.2**.
- ✅ **Deve succedere**:
  - compare **🔒 Aggiornamento obbligatorio (v1.1.2)**, che **non** si può chiudere (né toccando fuori né con indietro) e non ha **PIÙ TARDI**;
  - l'app resta bloccata su quella finestra finché non viene aggiornata;
  - dopo **⬇️ SCARICA E INSTALLA ORA** l'app passa alla 1.1.2 senza disinstallare e la finestra non compare più.
- ❌ **Se non succede**:
  - la finestra si chiude con indietro o ha il pulsante **PIÙ TARDI**: screenshot (P10) e annota se il file `.json` diceva `"obbligatorio": true`;
  - errori di installazione: come in OTA-02.
- **Alla fine**:
  - Telefono Root: **Cloud APK e rilascio** → card **Rilascio** → controlla che **Aggiornamento obbligatorio** sia **spento** (se è acceso, toccalo). La prossima build normale sarà di nuovo "non obbligatoria";
  - aggiorna alla 1.1.2 **anche** Telefono B e gli altri telefoni del test (finché c'è questa versione obbligatoria, un telefono non aggiornato resta bloccato sulla finestra).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**OTA-05 — Allineamento di `fraBitonti001`** *(ex Tappa 6)*
- **Dove**: 📱 serve un **telefono vero** (sono i telefoni del ristorante Gestione St James).
- **Telefoni e ruoli**: **Telefono Root** con la Root; **i telefoni del ristorante di Bitonti** (Gestione St James); **PC** con il browser.
- **Prima di iniziare**:
  - OTA-01, OTA-02 e OTA-03 sono **OK**;
  - hai concordato con il titolare un momento a locale **chiuso** (durante la reinstallazione i telefoni non funzionano per qualche minuto);
  - hai l'elenco dei suoi telefoni e sai quale ruolo usa ciascuno (Titolare, Comanda o Preparazione). Le password dei ruoli le conosce il titolare: non scriverle da nessuna parte;
  - ogni telefono è collegato a Internet.
- **Passi**:
  1. Telefono Root: Home → **Cloud APK e rilascio** → card **Clienti e APK** → tocca **Nessuno** (toglie tutte le spunte).
  2. Tocca la casella di spunta sulla riga **Gestione St James** (sotto: **Francesco Bitonti · fraBitonti001**). Sopra le righe deve esserci **… · 1 spuntati** e **Ristorante Test** non deve essere spuntato.
  3. Card **Rilascio**: **Aggiornamento obbligatorio** **spento**.
  4. Tocca **AVVIA BUILD (1)** → nella finestra **Avvia compilazione Cloud APK** controlla "• fraBitonti001" → **AVVIA COMPILAZIONE** → **PERFETTO**.
  5. PC: https://github.com/vittorio1985git/RistoranteApp_V2/actions → aspetta la **spunta verde** → passo **7. Compila APK firmati per i clienti selezionati**: ci devono essere **Impronta certificato di firma (fraBitonti001):** e **✅ Generato APK_fraBitonti001.apk (v…)**.
  6. Su **ogni** telefono di Bitonti, uno alla volta:
     1. tieni premuta l'icona dell'app del ristorante → **Disinstalla** → **OK**. Va fatto **solo questa volta**: l'app vecchia è firmata con un'altra chiave. I dati sono su Firebase e non si perdono;
     2. installa l'app nuova in uno dei due modi:
        - apri **Chrome** sul telefono e vai a `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_fraBitonti001.apk` → se Chrome avvisa che il file potrebbe essere dannoso, tocca **Scarica comunque** → tocca la notifica del download, poi segui la procedura **P2** dal punto "se compare non consentito…";
        - oppure dalla Root: **Cloud APK e rilascio** → sulla riga **Gestione St James** tocca **Invia APK su WhatsApp** → invialo al telefono → sul telefono apri la chat, tocca il file e installalo come in **P2**;
     3. apri l'app → procedura **P3** con il ruolo di quel telefono → se compare **Registrazione operatore**, scrivi il nome del telefono (es. "Cassa", "Cucina") → **SALVA E CONTINUA**;
     4. esci (**Esci** → **ESCI**) solo per controllare in basso nella schermata di accesso **Versione 1.1.x** (quella appena compilata), poi rientra con P3 e la spunta **Ricorda l'accesso su questo telefono**.
  7. Telefono Root: procedura **P4**, ma nella finestra **Scegli il ristorante** tocca **Gestione St James** (fraBitonti001) → **Entra nel ristorante ›** → controlla i campi del cliente come in **ROOT-CLI-01**.
  8. Sempre nella Root: **Impostazioni app** → **Telefoni e turni** → nell'elenco **Telefoni registrati** ogni telefono di Bitonti deve mostrare **App v1.1.x** (non "App v?").
- ✅ **Deve succedere**:
  - tutto come per il cliente di test: build verde, installazione riuscita, login con i ruoli giusti, campi pieni nella Root;
  - in **Telefoni e turni** ogni telefono ha la versione nuova;
  - dalla build successiva i telefoni di Bitonti si aggiornano da soli con la finestra **Nuovo aggiornamento**, senza disinstallare.
- ❌ **Se non succede**: screenshot dell'errore (P10) e annota su quale telefono; se un telefono non riesce a installare, lascialo così e scrivimi prima di riprovare.
- **Alla fine**: nella Root torna sul **Ristorante Test** (P4), così le prove successive non toccano Bitonti.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.15 Regole di sicurezza (SIC) — *dopo OTA* (ex Blocco 6 e Tappa 5)

> **Cosa sono le regole.** Ogni database Firebase ha una scheda **Regole** che decide chi può leggere e scrivere i dati. Oggi le regole dicono "tutti possono tutto". Le regole nuove le ho già scritte io in due file del progetto: tu **copi un file intero e lo incolli** al posto del testo attuale. I dati non cambiano: le regole decidono solo chi entra.
>
> **Ordine obbligatorio**: prima il progetto di test (`ristorante-test-1`, cliente `testVittorio000`), poi 1–2 giorni di uso, poi Bitonti (`Ristorante-Francesco_Bitonti`, cliente `fraBitonti001`), per ultima la Root (`mia-console-root-ristoranti`).
>
> **Dove sono le cose**:
> - console di Firebase: https://console.firebase.google.com (entra con l'account Google proprietario dei progetti). Nella pagina iniziale c'è una card per ogni progetto;
> - dentro un progetto, nella barra a sinistra, gruppo **Build** (o **Crea** / **Creazione**) → **Realtime Database**. In alto ci sono le schede **Dati**, **Regole**, **Backup**, **Utilizzo**. Se la barra a sinistra è chiusa, clicca le tre lineette ☰ in alto a sinistra;
> - file delle regole del **cliente**: `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\database.rules.cliente.json`;
> - file delle regole della **Root**: `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2\firebase\database.rules.root.json`;
> - cartella dove salvi le regole vecchie: `C:\chiavi-ristorante` (la stessa della chiave di firma, Blocco 1).

**SIC-01 — Controlli prima della pubblicazione (cliente di test)**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: tutti i telefoni del Ristorante Test; **Telefono Root**; **PC** con il browser.
- **Prima di iniziare**: il gruppo OTA è **OK** (OTA-01…04).
- **Passi**:
  1. **Versione dei telefoni**: su ogni telefono del Ristorante Test (A, B, C, emulatore) guarda la schermata di accesso, in basso: deve esserci **Versione 1.1.0** o più alta. Se sei già dentro come Titolare: **Configurazione** → **Impostazioni** → **AGGIORNAMENTI SOFTWARE** → **Versione installata: v1.1.x**.
  2. Controllo dalla Root: procedura **P4** (Ristorante Test) → **Impostazioni app** → **Telefoni e turni** → nell'elenco **Telefoni registrati** ogni telefono che usi deve avere **App v1.1.x**. Un telefono con **App v?** ha un'app vecchia: aggiornalo (OTA-02) oppure, se non lo usi più, tocca **Elimina** su quella riga.
  3. **Account tecnico della Root**: PC → https://console.firebase.google.com → card del progetto di test (`ristorante-test-1`) → a sinistra **Build** → **Authentication** → scheda **Utenti** (Users): nell'elenco deve esserci `console-root@example.com` (vedi ROOT-CLI-07).
     - Se non c'è: apri la Root, entra nel Ristorante Test (P4), aspetta 10 secondi, poi ricarica la pagina della console (**F5**). Se ancora non c'è, **fermati** e scrivimelo.
  4. Nella stessa pagina **Authentication** → scheda **Metodo di accesso** (Sign-in method): **Anonimo** e **Email/password** devono essere **Attivati** (Blocco 2.2).
  5. **Copia delle regole attuali** (il tuo "pulsante di emergenza", Blocco 6.1):
     1. a sinistra **Build** → **Realtime Database** → scheda **Regole**. Vedi un riquadro con un testo simile a `{"rules": {".read": true, ".write": true}}`;
     2. clicca dentro il riquadro → premi **Ctrl+A** (seleziona tutto) → **Ctrl+C** (copia);
     3. sul PC apri il **Blocco note** (tasto Windows → scrivi "Blocco note" → Invio);
     4. nel Blocco note premi **Ctrl+V** (incolla): deve comparire lo stesso testo della console;
     5. menu **File** → **Salva con nome** → a sinistra scegli **Questo PC** → **Disco locale (C:)** → cartella **chiavi-ristorante** → in **Nome file** scrivi `regole-vecchie-test.txt` → in **Salva come** scegli **Tutti i file** → **Codifica**: **UTF-8** → **Salva**;
     6. chiudi il Blocco note e riapri il file `C:\chiavi-ristorante\regole-vecchie-test.txt` con un doppio clic: il testo deve esserci tutto.
- ✅ **Deve succedere** (spunta ogni voce):
  - [ ] Tutti i telefoni del cliente hanno l'app **1.1.0 o successiva**.
  - [ ] In Authentication del progetto c'è `console-root@example.com` (ROOT-CLI-07).
  - [ ] Le regole attuali sono salvate in `C:\chiavi-ristorante\regole-vecchie-test.txt` (Blocco 6.1).
- ❌ **Se non succede**: se manca anche una sola delle tre voci, **non** passare a SIC-02. Screenshot della pagina (P10 sul telefono; sul PC tasto **Stamp** o **Windows+Maiusc+S**) e scrivimi.
- **Alla fine**: niente da rimettere (non hai cambiato nulla).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**SIC-02 — Pubblicazione sul test**: Blocco 6.2 (copia e incolla di `database.rules.cliente.json`, poi **Pubblica**).
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **PC** con il browser.
- **Prima di iniziare**: SIC-01 **OK** (tutte e tre le voci spuntate); nessuno sta usando il Ristorante Test per un servizio vero.
- **Passi**:
  1. PC: apri **Esplora file** → vai in `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase`.
  2. Clic destro sul file `database.rules.cliente.json` → **Apri con** → **Blocco note** (se non c'è nell'elenco: **Scegli un'altra app** → **Blocco note**).
  3. Nel Blocco note premi **Ctrl+A** → **Ctrl+C**. **Non** modificare nulla. Chiudi il Blocco note; se chiede di salvare, tocca **Non salvare**.
  4. Torna nel browser: console Firebase → progetto di test (`ristorante-test-1`) → **Build** → **Realtime Database** → scheda **Regole**.
  5. Clicca dentro il riquadro delle regole → **Ctrl+A** (seleziona il testo vecchio) → **Ctrl+V** (lo sostituisce con quello nuovo).
  6. Controlla l'inizio del testo: deve cominciare con `{` e poi `"rules": {`; scorrendo in fondo deve finire con `}`. A sinistra delle righe **non** devono esserci segni rossi (✖) di errore.
  7. Clicca **Pubblica** (Publish) in alto.
  8. Aspetta qualche secondo.
- ✅ **Deve succedere**:
  - nessun errore in rosso;
  - il messaggio "Regole pubblicate" (o, a seconda della versione della console, il pulsante **Pubblica** torna grigio e in alto compare la data/ora della pubblicazione appena fatta).
- ❌ **Se non succede**: se compaiono errori in rosso **non** pubblicare: screenshot e mandamelo. Se hai già pubblicato e qualcosa non va, fai subito il ritorno indietro (SIC-07, prima parte / Blocco 6.4).
- **Alla fine**: passa subito a SIC-03 e SIC-04.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**SIC-03 — Giro completo con le regole attive** *(ex 6.3)*: rifai, sul test, **LOG-01, LOG-02, LOG-06, LOG-08, LOG-09, TAV-02, COM-04, COM-23 (in C7), REP-03, CAS-12, PRE-02, RPT-02, MEN-01, ROOT-MOD-01, ROOT-MENU-01, ROOT-STA-01, STA-18, STA-19**.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: come indicato in ciascun caso (in genere Telefono A Comanda/Titolare, Telefono B Preparazione/Cassa, Telefono Root).
- **Prima di iniziare**: SIC-02 **OK**; su ogni telefono fai **P11** (chiudi e riapri l'app) così riparte con le regole nuove; profilo **C1** (P12).
- **Passi**:
  1. Esegui i casi nell'ordine scritto sopra, ognuno con i suoi passi e il suo **Alla fine**. Per **COM-23** imposta prima il profilo **C7** (Sezione B) con **P5** e alla fine rimetti **C1** con **P12**.
  2. Mentre lo fai, tieni d'occhio i "segnali di problema" elencati in ❌.
  3. Accanto a ogni codice scrivi OK o KO in Note.
- ✅ **Deve succedere**: tutto funziona **come prima** delle regole nuove; in particolare:
  - login con tutti e 3 i ruoli; una password sbagliata dà l'errore di password (LOG-02);
  - il Titolare cambia la password di **Comanda** → il telefono del cameriere esce subito (LOG-06);
  - dalla Root blocchi un telefono → esce; lo sblocchi → rientra (LOG-08);
  - dalla Root sospendi la licenza → tutti i telefoni escono; la riattivi → rientrano (LOG-09);
  - nella Root Moduli, menu e cassaforte IP si leggono e si salvano come prima.
- ❌ **Se non succede** — segnali di problema: schermate vuote, "Permesso negato" o "Permission denied", login che gira all'infinito, Root senza dati → **subito** Blocco 6.4 (rimetti le regole vecchie: vedi SIC-07, prima parte) e mandami lo screenshot (P10) con il codice del caso in cui è successo.
- **Alla fine**: ogni caso rimette le sue impostazioni (password, blocco, licenza, profilo); controlla che il profilo sia **C1** (P12).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**SIC-04 — Prova dal browser**: sul PC apri `https://<indirizzo del database del test>/.json`, cioè l'indirizzo che vedi nella scheda Dati con `/.json` in fondo.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **PC** con il browser.
- **Prima di iniziare**: SIC-02 **OK**.
- **Passi**:
  1. Console Firebase → progetto di test → **Build** → **Realtime Database** → scheda **Dati**.
  2. In alto nel riquadro dei dati c'è l'indirizzo del database, che comincia con `https://` e finisce con `firebasedatabase.app` (per il test è simile a `https://ristorante-test-1-default-rtdb.europe-west1.firebasedatabase.app`). Selezionalo con il mouse (o clicca l'icona di copia accanto) e copialo con **Ctrl+C**.
  3. Apri una **nuova scheda** del browser (**Ctrl+T**) → clicca nella barra degli indirizzi → **Ctrl+V** → aggiungi in fondo `/.json` (barra, punto, json; senza spazi) → **Invio**.
- ✅ **Deve succedere**: la pagina mostra solo `{"error" : "Permission denied"}`. Significa che da fuori, senza la nostra app e senza password, nessuno legge più nulla.
- ❌ **Se non succede**: se vedi i dati del ristorante (tavoli, menu, password…) le regole nuove **non** sono attive: ripeti SIC-02 e controlla di aver cliccato **Pubblica**. Se vedi un altro errore, screenshot.
- **Alla fine**: chiudi la scheda.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**SIC-05 — Uso reale di 1–2 giorni sul test**: nessun problema → ripeti SIC-01…04 su `Ristorante-Francesco_Bitonti`.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: telefoni del Ristorante Test per 1–2 giorni; poi i telefoni di Bitonti, **Telefono Root**, **PC**.
- **Prima di iniziare**: SIC-02, SIC-03 e SIC-04 **OK** sul test; OTA-05 **OK** (tutti i telefoni di Bitonti hanno l'app nuova).
- **Passi**:
  1. Per 1–2 giorni usa normalmente il Ristorante Test (apri tavoli, ordini, cassa, report). Annota qualunque cosa strana.
  2. Se non c'è stato nessun problema, scegli con il titolare di Bitonti un momento a locale **chiuso**.
  3. Ripeti **SIC-01** sul progetto `Ristorante-Francesco_Bitonti` (cliente **Gestione St James**, fraBitonti001), salvando le regole vecchie nel file `C:\chiavi-ristorante\regole-vecchie-bitonti.txt`.
  4. Ripeti **SIC-02** sul progetto `Ristorante-Francesco_Bitonti` (stesso file `database.rules.cliente.json`).
  5. Ripeti **SIC-03** sui telefoni di Bitonti. Le prove che cambiano qualcosa (password di Comanda, blocco di un telefono, licenza sospesa) vanno rimesse com'erano subito dopo, come scritto nei casi: avvisa prima il titolare. Per i tavoli usa un numero che il ristorante non usa (es. **99**) e chiudilo subito con **P9**.
  6. Ripeti **SIC-04** con l'indirizzo del database di Bitonti (scheda **Dati** di quel progetto) + `/.json`.
- ✅ **Deve succedere**: nei 1–2 giorni di prova nessun problema; su Bitonti le stesse risposte del test (regole pubblicate senza errori, tutto funziona come prima, `{"error" : "Permission denied"}` dal browser).
- ❌ **Se non succede**: al primo segnale di problema su Bitonti rimetti subito le sue regole vecchie (SIC-07, prima parte, con `regole-vecchie-bitonti.txt`) e scrivimi.
- **Alla fine**: password, blocchi e licenza di Bitonti come prima; nella Root torna sul Ristorante Test (P4).
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**SIC-06 — Database della Root**: pubblica `database.rules.root.json` (con il tuo UID già inserito).
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**; **PC** con il browser.
- **Prima di iniziare**:
  - SIC-05 **OK**;
  - sul Telefono Root la Root è **1.1.0 o successiva** ed entri con **email e password**;
  - nella Home della Root **non** compare l'avviso arancione **⚠️ Accesso sicuro non ancora attivo: segui operazioni_manuali.md, Blocco 2.1**;
  - Root → Home → **Sistema e log** → card **Password della console**: c'è la riga **Il tuo UID Firebase: …** (il tuo codice utente, una serie di lettere e numeri). Tienila aperta: ti serve al passo 4.
- **Passi**:
  1. PC: console Firebase → progetto **mia-console-root-ristoranti** → **Build** → **Realtime Database** → scheda **Regole**.
  2. Salva le regole attuali come in SIC-01, passo 5, ma con il nome `C:\chiavi-ristorante\regole-vecchie-root.txt`.
  3. Esplora file → `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2\firebase` → clic destro su `database.rules.root.json` → **Apri con** → **Blocco note**.
  4. Controlla il testo: tra apici `'…'` c'è un codice che deve essere **uguale** a quello della riga **Il tuo UID Firebase** sul Telefono Root (e a quello della colonna **UID utente** del tuo utente in Firebase → progetto Root → **Authentication** → **Utenti**). Se nel file leggi `INSERISCI_QUI_IL_TUO_UID` o un codice diverso, **non pubblicare**: chiudi e scrivimi.
  5. **Ctrl+A** → **Ctrl+C** → chiudi il Blocco note senza salvare (**Non salvare**).
  6. Console → riquadro delle regole del progetto Root → **Ctrl+A** → **Ctrl+V** → controlla che non ci siano segni rossi → **Pubblica**.
  7. Telefono Root: procedura **P11** sulla Root (chiudi e riapri) → entra con email e password se le chiede.
  8. Controlla: la Home si apre, **Ristoranti clienti** mostra l'elenco dei clienti, **Cloud APK e rilascio** mostra **Token attivo · ••••••••xxxx**, e con **P4** apri il Ristorante Test senza errori.
  9. PC: nuova scheda → `https://mia-console-root-ristoranti-default-rtdb.europe-west1.firebasedatabase.app/.json` (oppure l'indirizzo della scheda **Dati** del progetto Root + `/.json`) → **Invio**.
  10. Nei giorni successivi controlla la posta dell'account Google: le email di Firebase "il tuo database non è sicuro" (Insecure rules) devono smettere. Se ne arriva ancora una, guarda **di quale progetto** parla.
- ✅ **Deve succedere**:
  - la Root entra e vede l'elenco dei clienti;
  - `https://<database root>/.json` risponde "Permission denied";
  - smettono le email di Firebase che dicono che il database non è sicuro (possono servire alcuni giorni).
- ❌ **Se non succede**: se la Root non entra più o non vede i clienti → **subito** rimetti `regole-vecchie-root.txt` (SIC-07, prima parte, sul progetto Root) e mandami lo screenshot.
- **Alla fine**: niente da rimettere se tutto è OK.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

**SIC-07 — Ritorno indietro** *(prova a freddo, facoltativa)*: ripristina le regole vecchie dal file salvato, poi ripubblica le nuove.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **PC** con il browser (e un cronometro: va bene quello del telefono).
- **Prima di iniziare**: SIC-02 **OK** sul test; il file `C:\chiavi-ristorante\regole-vecchie-test.txt` esiste. Fai la prova **solo sul progetto di test**, a locale chiuso.
- **Passi**:
  - **Prima parte — ritorno alle regole vecchie** (è anche la procedura di emergenza del Blocco 6.4, valida per ogni progetto con il suo file):
    1. avvia il cronometro;
    2. Esplora file → `C:\chiavi-ristorante` → doppio clic su `regole-vecchie-test.txt` (si apre nel Blocco note) → **Ctrl+A** → **Ctrl+C**;
    3. console Firebase → progetto di test → **Build** → **Realtime Database** → scheda **Regole** → clicca nel riquadro → **Ctrl+A** → **Ctrl+V** → **Pubblica**;
    4. ferma il cronometro e annota il tempo;
    5. (controllo) nuova scheda → indirizzo del database + `/.json`: ora si vedono di nuovo i dati (le regole vecchie lasciano entrare tutti).
  - **Seconda parte — ripubblicare le regole nuove**:
    6. riavvia il cronometro;
    7. ripeti SIC-02, passi 1–7 (copia di `database.rules.cliente.json` e **Pubblica**);
    8. ferma il cronometro e annota il tempo;
    9. ripeti SIC-04: deve tornare `{"error" : "Permission denied"}`.
- ✅ **Deve succedere**: entrambe le operazioni riescono in meno di 1 minuto, senza errori in rosso; alla fine il test ha di nuovo le regole **nuove**.
- ❌ **Se non succede**: screenshot dell'errore; se resti con le regole vecchie, scrivimelo (i telefoni funzionano lo stesso, ma il database è di nuovo aperto a tutti).
- **Alla fine**: controlla con SIC-04 che sul test siano attive le regole **nuove**.
- [ ] OK  - [ ] KO  - [ ] N/A   Note: ______

### C.16 Regressione finale (REG)

Da fare **dopo l'ultima correzione**, su C1 e poi su C9, con 2 telefoni, simulando un servizio completo di circa 30 minuti.

**REG-01 — Servizio simulato**
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono A** come **Comanda** (il cameriere); **Telefono B** come **Titolare**, che usa sia gli schermi di reparto (**Gestione** → card **Cucina**, **Griglia**, **Pizza**) sia la **Cassa**. Se hai anche l'emulatore, usalo come terzo telefono in **Preparazione** sullo schermo **Cucina** (P8), così B fa solo Griglia/Pizza e Cassa.
- **Prima di iniziare**:
  - il primo giro è con il profilo **C1** (procedura **P12**); il secondo giro con il profilo **C9** (Sezione B: **Cucina + griglia** + **+ Reparto Pizza**, Smistamento **Solo al reparto di competenza**; impostalo con **P5**);
  - il menu di prova della Sezione 0.4 è completo e il **Tiramisù** è disponibile;
  - stampante di **Cucina** e di **Cassa** accese e collegate (Sezione 0.5);
  - lo sconto di giornata di **CAS-05** (10% sulla **Carbonara**, senza date) è attivo;
  - Telefono B: **Report** → **Presenze e ricavi**: annota presenze e incasso di **oggi** prima di iniziare (ti servono al passo 7);
  - nessun altro tavolo aperto. Tavoli da usare: **51, 52, 53, 54** per C1; **55, 56, 57, 58** per C9.
- **Passi**:
  1. Apri 4 tavoli (uno con bambini e saletta). Telefono A: procedura **P6** per:
     - **tavolo 51** con **2** adulti;
     - **tavolo 52** con **2** adulti, **2** bambini, **1** in saletta;
     - **tavolo 53** con **4** adulti;
     - **tavolo 54** con **3** adulti.
  2. Su ogni tavolo ordina almeno 1 voce di ogni sezione, con variazioni, una carne a peso e un menu fisso. Telefono A, per ogni tavolo, procedura **P7** con:
     - una voce per ogni sezione del menu (es. Bruschetta, Tagliere, Carpaccio, Carbonara, Margherita, Tagliata, Costata, Hamburger, Patate al forno, Bowl vegana, Pasta al pomodoro baby, Acqua naturale, Coca Cola, Birra media, Calice rosso, Amaro, Tiramisù);
     - variazioni: sulla **Carbonara** **− Ingrediente** → **Pancetta**; sulla **Margherita** **+ Ingrediente** → **Rucola**; sul **Tiramisù** una **Nota** ("senza cacao");
     - la **Costata** come carne a peso (grammi come in COM-12, oppure dopo l'invio con **PESI (1)** come in COM-13);
     - un **Menu pranzo** composto come in COM-14.
  3. Invia, rettifica 1 piatto ed eliminane 1:
     1. su ogni tavolo tocca **INVIA N PIATTI** (fine di P7);
     2. tavolo **51**: nel riquadro dell'invio tocca **Rettifica** → ✏️ sulla **Carbonara** → aggiungi **+ Ingrediente** → **Mozzarella** → conferma → **INVIA** → **Chiudi rettifica** (come in COM-18);
     3. tavolo **53**: **Rettifica** → 🗑️ sulle **Patate al forno** → conferma → **INVIA** → **Chiudi rettifica**.
  4. In cucina, griglia e pizza usa Produzione e segna fatti; dalla sala usa Chiama portata:
     1. Telefono B (o emulatore): procedura **P8** sullo schermo **Cucina** → scheda **Produzione** → seleziona i piatti → **SEGNA FATTI (n)**;
     2. stessa cosa sullo schermo **Griglia** (e, nel giro C9, sullo schermo **Pizza**);
     3. Telefono A: apri il tavolo **52** → **📣 Chiama portata o piatti** → tocca il pulsante **P2 · Primi** (o la portata che c'è) → controlla sugli schermi la striscia **📣 1° CHIAMATA · ora · nome**.
  5. Metti in pausa una stampante, invia, riattivala e ristampa dalla coda:
     1. Telefono B come Titolare, in uno schermo di reparto: tocca il **pallino della stampante** in alto → **METTI IN PAUSA** (come in STA-18);
     2. Telefono A: sul tavolo **54** aggiungi un **Tiramisù** → **INVIA**;
     3. Telefono B: pallino della stampante → **Attiva**;
     4. pallino della stampante → coda → **🖨️ RISTAMPA TUTTE (n)** → conferma (come in STA-19).
  6. In Cassa applica uno sconto, dividi un conto, stampa i preconti, chiudi i 4 conti:
     1. Telefono B: **Gestione** → **Cassa** → scheda **Conto** → **Seleziona un tavolo** → **Tavolo 51**: la Carbonara costa **9,90** (sconto di giornata);
     2. su ogni tavolo stampa il preconto (CAS-08);
     3. tavolo **53**: **DIVIDI PER PAGANTI** → **Alla romana**, persone che pagano **4** → **GENERA** (come in CAS-11);
     4. chiudi i 4 conti con la procedura **P9** (tavoli 51, 52, 53, 54). Annota il totale di ciascuno.
  7. Report: presenze e incasso tornano con quanto incassato. Telefono B: **Report** → **Presenze e ricavi** → confronta con i numeri annotati prima di iniziare.
  8. Rifai i passi 1–7 con il profilo **C9** e i tavoli **55, 56, 57, 58**.
- ✅ **Deve succedere**:
  - nessun crash, nessun piatto perso o doppio;
  - i totali di Cassa e dei Report coincidono (l'incasso di oggi è aumentato esattamente della somma dei 4 conti; le presenze sono aumentate dei coperti dei 4 tavoli);
  - le stampe sono corrette (comande ai reparti giusti, preconti, ristampe con "*** RISTAMPA delle hh:mm");
  - schermi vuoti alla fine;
  - nessun tavolo "fantasma" (in Comanda nessun chip, in Cassa **Aperti (0)**).
- ❌ **Se non succede**: annota il passo e il tavolo, screenshot (P10) di entrambi i telefoni; per un crash annota l'ora esatta. Puoi proseguire con gli altri passi, ma segna il KO come gravità **Alta** (Sezione D.2).
- **Alla fine**: togli lo sconto di giornata sulla Carbonara (Titolare → **Menu e prezzi** → scheda **Sconti**); rimetti il profilo **C1** (P12); stampanti tutte **Attive**.
- [ ] OK @C1  - [ ] OK @C9

**REG-02 — Riavvio di tutto**: a metà di REG-01 chiudi e riapri l'app su tutti i telefoni.
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: tutti i telefoni di REG-01.
- **Prima di iniziare**: sei in REG-01, subito dopo il passo 3 (tavoli inviati, nessun conto chiuso).
- **Passi**:
  1. Annota cosa vedi: in Comanda i chip dei tavoli aperti; sugli schermi di reparto il numero in alto "N piatti · M tavoli"; in Cassa il numero di **Aperti (N)**.
  2. Su **ogni** telefono procedura **P11** (chiudi davvero l'app e riaprila).
  3. Rientra se richiesto (P3) e torna nelle stesse schermate (Comanda, schermi di reparto con P8, Cassa).
  4. Confronta con quanto annotato al passo 1, poi prosegui REG-01 dal passo 4.
- ✅ **Deve succedere**: tavoli, comande e schermi si ricaricano uguali (stessi tavoli, stessi piatti, stesse rettifiche ed eliminazioni, stessi coperti).
- ❌ **Se non succede**: screenshot prima e dopo il riavvio dello stesso schermo; annota cosa manca o è in più.
- **Alla fine**: niente; prosegui con REG-01.
- [ ] OK  - [ ] KO

---

## Sezione D — Criteri finali "esente da bug" e riepilogo

### D.1 Criteri di uscita
Puoi dichiarare app e Root pronte per i clienti quando **tutte** queste condizioni sono vere:
- [ ] **Tutti** i casi della Sezione C in **C1** sono **OK** (o N/A motivato).
- [ ] Per ogni profilo C2…C20, i casi indicati nella sua scheda sono **OK**.
- [ ] **Nessun KO aperto** di gravità alta: dati persi, conto sbagliato, comanda non arrivata al reparto, crash, stampa sul reparto sbagliato, problema di sicurezza.
- [ ] Eventuali KO di gravità bassa (grafica, testi) sono annotati e accettati da te.
- [ ] **OTA-01…03** OK: l'aggiornamento automatico funziona per app e Root.
- [ ] **SIC-02…06** OK su test, Bitonti e Root; non arrivano più le email "database non sicuro".
- [ ] **REG-01 e REG-02** OK su C1 e C9 dopo l'ultima correzione.
- [ ] Backup della chiave di firma verificato (Blocco 1.6) e backup JSON del cliente fatto (ROOT-BCK-01).

### D.2 Gravità dei KO

| Gravità | Esempi | Cosa si fa |
|---|---|---|
| **Alta** | crash, piatto perso o doppio, totale sbagliato, comanda al reparto sbagliato, stampa che blocca il cameriere, dati di un cliente su un altro, "Permission denied" con le regole | Si corregge **prima** di consegnare |
| **Media** | funzione che non si comporta come descritto ma ha un'alternativa | Si corregge nel rilascio successivo, a tua scelta |
| **Bassa** | testo tagliato, colore, dicitura poco chiara | Si annota e si raccoglie in un giro di ritocchi |

### D.3 Modulo riepilogo (compilalo e mandamelo)

Come si compila: per ogni gruppo conta le caselle spuntate nella Sezione C (**OK**, **KO**, **N/A**) e scrivi i numeri nella riga. In **Note** scrivi i codici dei KO (es. "COM-18, STA-14"). Nella seconda tabella, per ogni profilo, scrivi la data della prova e l'esito.

| Gruppo | Casi | OK | KO | N/A | Note |
|---|---|---|---|---|---|
| LOG | 11 | | | | |
| TAV | 8 | | | | |
| COM | 40 | | | | |
| REP | 12 | | | | |
| CAS | 26 | | | | |
| STA | 26 | | | | |
| MEN | 10 | | | | |
| PRE | 4 | | | | |
| RPT | 11 | | | | |
| NOT | 3 | | | | |
| NET | 3 | | | | |
| IMP | 7 | | | | |
| MAG | 8 | | | | |
| PSA | 17 | | | | |
| ROOT | 40 | | | | |
| OTA | 5 | | | | |
| SIC | 7 | | | | |
| REG | 2 | | | | |
| **Totale** | **240** | | | | |

| Profilo | Data | Esito (tutti OK / n KO) | KO principali |
|---|---|---|---|
| C1 | | | |
| C2 | | | |
| C3 | | | |
| C4 | | | |
| C5a | | | |
| C5b | | | |
| C6 | | | |
| C7 | | | |
| C8 | | | |
| C9 | | | |
| C10 | | | |
| C11 | | | |
| C12 | | | |
| C13 | | | |
| C14 | | | |
| C15 | | | |
| C16 | | | |
| C17 | | | |
| C18 | | | |
| C19 | | | |
| C20 | | | |

---

## Sezione E — Dove sono finite le prove già richieste

| Prova vecchia (`operazioni_manuali.md`) | Nuovo codice |
|---|---|
| Tappa 1 · 1.1 Login dei ruoli | LOG-01, LOG-02 |
| 1.2 Tavolo da 2 telefoni | COM-27 |
| 1.3 Chiusura conto | CAS-12, REP-07 |
| 1.4 Senza Internet | NET-01 |
| 1.5 Stampante non disponibile | STA-14 |
| 1.6 Prosegui senza stampare | STA-17 |
| 1.7 Pausa e deviazione | STA-18 |
| 1.8 Prova connessione IP | STA-03 |
| 1.9 Reparto Pizza | COM-23 (C7), REP-04 |
| 1.10 Produzione | REP-03 |
| 1.11 Chiama portata | COM-26 |
| 1.12 Root, pagine | ROOT-NAV-01, ROOT-MOD-01 |
| 1.13 Root, campi cliente | ROOT-CLI-01 |
| 1.14 Root, token | ROOT-APK-01 |
| 1.15 Account tecnico | ROOT-CLI-07 |
| 1.16 Stampa € | STA-05 |
| 1.17 Reparti Root | ROOT-MOD-03 |
| 1.18 Sposta voci in pizzeria | ROOT-MOD-06 |
| 1.19 Pulizia report | RPT-07, RPT-08 |
| 1.20 Coperto e Saletta | MEN-05 |
| 1.21 Apri nuovo tavolo | TAV-01, TAV-02, TAV-03 |
| 1.22 Gruppi di sezioni | COM-03…06, CAS-06 |
| 1.23 Coperto non è un piatto | MEN-05 |
| 1.24 Storico separato dai report | RPT-09 |
| 1.25 Ordine di arrivo (Per tavolo) | REP-01 |
| 1.26 Chiama portata: nomi | COM-26 |
| 1.27 Chiama portata: schermi | COM-26 |
| 1.28 Smistamento con la Pizza | COM-31 |
| 1.29 Root: Rimani connesso | ROOT-SYS-04 |
| 1.30 Chiamata: Root | ROOT-MOD-03, COM-33 |
| 1.31 Chiamata dei singoli piatti | COM-32 |
| 1.32 Numero della chiamata | COM-32 |
| 1.33 Chiamata in stampa | COM-33 |
| 1.34 Bevande senza ingredienti | COM-34 |
| 1.35 Rettifica sullo schermo | REP-10 |
| 1.36 Eliminato con la spunta | REP-11 |
| 1.37 Chiamata senza piatti fatti | COM-35 |
| 1.38 Root: Sistema, scelta ristorante, Nuovo cliente | ROOT-SYS-03, ROOT-CLI-06, ROOT-CLI-08 |
| 1.39 Minuti di attesa dopo mezzanotte | REP-12 |
| Blocco 5.1 — stesso tavolo da 2 telefoni | COM-27 |
| 5.1 — peso cambiato in Cassa | COM-28 |
| 5.1 — chiudi conto con il tavolo aperto | CAS-12 |
| 5.1 — fatti + rettifica | REP-09, COM-18 |
| 5.1 — Aggiungi dal listino, tutte le sezioni | CAS-06 |
| 5.1 — Wi-Fi spento | NET-01 |
| 5.1 — stesso numero di tavolo insieme | TAV-07 |
| 5.1 — Storico / Ripristina / riapertura | REP-07 |
| 5.1 — prezzo cambiato | COM-29 |
| 5.1 — due notifiche ravvicinate | NOT-01 |
| 5.1 — CSV due volte | MEN-08 |
| 5.1 — report con i giorni vecchi | RPT-04 |
| 5.1 Root — cambio cliente A/B | ROOT-CLI-03 |
| 5.1 Root — Aggiorna più volte | ROOT-CLI-05 |
| 5.1 Root — l'ID non cambia | ROOT-CLI-02 |
| 5.1 Root — CSV due volte | ROOT-MENU-04 |
| 5.2 Sicurezza (avviso, UID, password dimenticata, account tecnico) | ROOT-LOG-01, ROOT-LOG-02, ROOT-CLI-07 |
| 5.3 Grafica Root | ROOT-NAV-01, ROOT-MOD-01 |
| 5.4 Reparto Pizza (spenta + 4 configurazioni) | COM-23 in C1, C6, C7, C8, C9 |
| 5.5 Stampanti (carta, spenta, pausa/deviata, coda) | STA-20, STA-14, STA-18, STA-19 |
| 5.6 Piatti comuni (Produzione, FATTE, Chiama portata) | REP-03, COM-26 |
| Blocco 4.1–4.3 OTA | OTA-01, OTA-02, OTA-03 |
| Blocco 6.3 Regole (ruoli, password errata, funzioni, cambio password, blocco, licenza) | SIC-03 (con LOG-01, 02, 06, 08, 09) |
| Blocco 6.5 Bitonti e Root | SIC-05, SIC-06 |
| Blocco 7 Stampanti IP fisso | STA-02, STA-03, STA-04, STA-09, STA-21, STA-22 |
| Blocco 8 Bluetooth | STA-BT |
| Tappa 6 fraBitonti001 | OTA-05 |
