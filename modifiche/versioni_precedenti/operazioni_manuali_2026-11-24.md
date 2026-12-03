# Operazioni manuali — cosa devi fare tu, passo passo

Questo file raccoglie **tutte e sole** le operazioni che devi fare tu a mano (PC, GitHub, Firebase, telefoni, ristorante). Tutto il resto (codice, workflow, documentazione, regole Firebase) lo preparo io.
Per il "perché" di ogni operazione vedi `fasi.md`; qui c'è solo il "come", clic per clic.

**Come usarlo**
- Esegui i blocchi **nell'ordine** indicato e spunta le caselle `[ ]` → `[x]` man mano. Puoi modificare questo file con il Blocco note, oppure tenere una copia stampata.
- Alla fine di ogni blocco c'è il riquadro **📨 Mandami**: sono le informazioni che mi servono per proseguire.
- Se un passaggio non corrisponde a quello che vedi sullo schermo (nomi diversi, pulsanti spostati, errori), **fermati** e mandami una foto o uno screenshot. Non improvvisare: nessuno di questi passaggi va fatto "a intuito".
- ⚠️ Non scrivere mai password o token in questo file né in chat. Il token GitHub va solo nei campi indicati.

**Quando fare cosa**

| Blocco | Cosa | Quando |
|---|---|---|
| 1 | Chiave di firma degli APK | **Subito** |
| 2 | Attivare l'autenticazione Firebase | **Subito** (non cambia nulla per le app di oggi) |
| 3 | Token GitHub nuovo | **Subito** |
| 4 | Primo rilascio firmato e prova di aggiornamento | Quando ti avviso (fine Fase 1) |
| 5 | Prove sul telefono dopo ogni fase | Quando ti avviso (fine di ogni fase) |
| 6 | Pubblicare le regole di sicurezza Firebase | Quando ti avviso (fine Fase 3) |
| 7 | Stampanti di rete con IP fisso | Presso ogni ristorante, quando ti avviso (fine Fase 6) |
| 8 | Stampanti Bluetooth | Presso ogni ristorante che le usa |
| 9 | Nuovo cliente (onboarding) | Ogni volta che acquisisci un cliente |
| 10 | Manutenzione periodica | Ogni mese / ogni anno |

👉 **Dal 17/11/2026 segui la sezione «⭐ Percorso finale» qui sotto**: mette in ordine i blocchi che restano e indica gli esiti attesi.

---

## ⭐ Percorso finale: dalle prove alla consegna, con gli esiti attesi

Qui trovi **l'ordine completo** di tutto quello che resta da fare, dal 17/11/2026 in poi. Per ogni passo sono indicati il blocco con il dettaglio clic per clic e **cosa deve succedere**. Se succede altro, fermati e mandami uno screenshot.

| Tappa | Cosa | Chi | Stato |
|---|---|---|---|
| 0 | Chiave, autenticazione, token (Blocchi 1–3) | 👤 | ✅ fatto |
| 1 | Prove funzionali con gli APK di `APK_PROVA` | 👤 | ⏳ adesso |
| 2 | Correzioni dei KO e nuovi APK | 🤖 | dopo la Tappa 1 |
| 3 | Push e unione di `sviluppo-004` su `master` | 👤🤖 | quando la Tappa 1 è tutta OK |
| 4 | Prova dell'aggiornamento automatico (app e Root) | 👤🤖 | dopo la Tappa 3 |
| 5 | Regole di sicurezza Firebase | 👤 | dopo la Tappa 4 |
| 6 | Allineamento di `fraBitonti001` | 👤 | insieme alla Tappa 5 |
| 7 | Stampanti presso il ristorante | 👤 | al ristorante |
| 8 | Consegna e manutenzione | 👤 | sempre |

### Prima di tutto: cosa sono le "regole" di Firebase
- Ogni database Firebase ha una scheda **Regole** (Realtime Database → Regole). Le regole decidono **chi può leggere e scrivere** i dati.
- **Oggi** i tre database (Root, `testVittorio000`, `fraBitonti001`) hanno questa regola: `{"rules":{".read":true,".write":true}}`. Significa "tutti possono leggere e scrivere tutto".
  - L'indirizzo del database è scritto dentro ogni APK. Chi lo trova, senza app e senza password, può leggere le password dei ruoli, gli incassi e le prenotazioni con nomi e telefoni. Può anche **cancellare tutto**.
  - Le password che inserisci nell'app oggi bloccano solo le schermate dell'app, non il database.
- **Le regole nuove le ho già scritte io.** Tu non devi scrivere nulla: copi un file intero e lo incolli al posto del testo attuale (Blocco 6). I dati non cambiano.
  - **Database dei clienti**, file `RistoranteApp_V2\firebase\database.rules.cliente.json`:
    - entra solo un telefono con la nostra app che ha fatto login con una password giusta di un ruolo, non è bloccato e ha la licenza attiva;
    - alcune cose, come password e impostazioni, le può cambiare solo il Titolare;
    - la licenza la cambia solo la Root;
    - la Root entra con il suo account tecnico `console-root@example.com`, che crea da sola.
  - **Database della Root**, file `RistoranteRootApp_V2\firebase\database.rules.root.json`: entri **solo tu**, con il tuo UID (già inserito).
- ⚠️ Una volta pubblicate le regole, le app **vecchie** (versione 1.0.x) non riescono più a entrare. Per questo prima si installano le app nuove su tutti i telefoni (Tappe 1, 4 e 6) e solo dopo si pubblicano le regole (Tappa 5).

---

### Tappa 1 — Prove funzionali (adesso)
**Dove**: sul telefono di prova, con gli APK di `APK_PROVA` già installati, cliente `testVittorio000`. In alternativa sull'emulatore: trascina l'APK sulla finestra dell'emulatore. Le stampanti però vanno provate su un telefono vero.
L'elenco completo è nel Blocco 5. Queste sono le prove principali, con gli esiti attesi:

| # | Prova | Come | ✅ Esito atteso |
|---|---|---|---|
| 1.1 | Login dei ruoli | Esci e rientra come Titolare, Comanda e Preparazione; poi prova una password sbagliata | Entri con ciascun ruolo; con la password sbagliata compare "Password errata" |
| 1.2 | Tavolo da 2 telefoni | Apri lo stesso tavolo da 2 dispositivi (o 2 emulatori) e aggiungi piatti da entrambi, poi invia | Alla fine ci sono **tutti** i piatti, nessuno sparisce |
| 1.3 | Chiusura conto | Chiudi il conto in Cassa mentre l'altro telefono ha il tavolo aperto | Il tavolo **non** ricompare; riaprendo lo stesso numero, nessun piatto risulta già "fatto" |
| 1.4 | Senza Internet | Spegni il Wi-Fi, aggiungi un piatto, riaccendi | Il piatto arriva in cucina appena torna la rete |
| 1.5 | Stampante non disponibile | Imposta una stampante con un IP inesistente (es. `192.168.1.250`) o spegnila, poi invia una comanda | Compare **una** finestra con la causa, la soluzione e **Riprova / Stampa su altra stampante / Prosegui senza stampare**. L'ordine è **già** sullo schermo della cucina, qualunque cosa scegli |
| 1.6 | Prosegui senza stampare | Nella finestra della 1.5 scegli "Prosegui senza stampare" e conferma | Nessun errore; la comanda risulta "non stampata" e compare nella **coda di ristampa** |
| 1.7 | Pausa e deviazione | Da Titolare metti una stampante **In pausa**, poi **Deviata** verso un'altra | In pausa: nessun tentativo di stampa e nessun errore, la comanda va in coda. Deviata: stampa sull'altra stampante |
| 1.8 | Prova connessione IP | Stampanti → inserisci l'IP della stampante vera → **Prova connessione** | Con la stampante accesa: messaggio verde. Con la stampante spenta o l'IP errato: messaggio con la spiegazione, senza blocchi dell'app |
| 1.9 | Reparto Pizza | Root → `testVittorio000` → Moduli → "+ Reparto Pizza" → SALVA MODULI; poi nell'app una comanda con pizze e primi | Le pizze arrivano **solo** su schermo e stampante della Pizza, i primi solo in cucina |
| 1.10 | Produzione | Ordina lo stesso piatto da 3 tavoli, uno con una variazione; in cucina apri la scheda **Produzione** | Una card con il totale diviso per variazione; **✔ FATTE** le segna fatte in tutti i tavoli |
| 1.11 | Chiama portata | Dalla Comanda premi **📣 Chiama portata o piatti** | In cucina la portata chiamata compare tra quelle "Da fare ora" |
| 1.12 | Root, pagine | Apri ogni pagina della Root (Moduli, Password, Telefoni, Stampanti, Menu, CSV, Cloud APK, Log) | Tutte si aprono; dopo SALVA e una nuova apertura i dati restano |
| 1.13 | Root, campi cliente | Apri la scheda di `testVittorio000` | I campi sono pieni. Se qualcuno è vuoto, compilalo e salva: è normale, perché prima alcuni valori erano scritti fissi nel codice |
| 1.14 | Root, token | **Cloud APK & Rilascio** → **🔄 Sincronizza dal repo** (non AVVIA BUILD) | Compaiono i 2 clienti senza errori |
| 1.15 | Account tecnico | Console Firebase → progetto **ristorante-test-1** → Authentication → Utenti | C'è l'utente `console-root@example.com` (lo crea la Root quando apri il cliente) |
| 1.16 | Stampa € (Fase 10) | Stampanti → Modifica una stampante → tocca ℹ️ accanto a "Stampa € e lettere accentate" → poi **Stampa di prova** | La spiegazione è chiara; sulla carta la riga "Caratteri" mostra € e à è é ì ò ù corretti |
| 1.17 | Reparti Root (Fase 10) | Root → Moduli → Reparti e smistamento | I 4 pulsanti sono su 2 righe (Solo cucina, Solo griglia / Cucina + griglia, Solo pizza), nessuna scritta tagliata |
| 1.18 | Sposta voci in pizzeria (Fase 10) | Root → con il Reparto Pizza salvato → **Sposta voci in pizzeria…** | Compare l'elenco delle sezioni con il numero di voci, Pizze già spuntata; dopo la conferma le voci scelte vanno solo in pizzeria |
| 1.19 | Pulizia report (Fase 10) | Report → **PULISCI MEMORIA** → "Più vecchi di 30 giorni" | Nessuna spunta. Spariscono dai report (cibi, bevande, presenze, incassi) solo i giorni più vecchi di 30; lo **Storico conti in Cassa resta intatto**. "Azzera tutto" chiede **due** conferme |
| 1.20 | Coperto e Saletta (Fase 10) | Menu e prezzi → schede **Coperto** e **Saletta** | Niente "+ Nuovo piatto"; per ogni voce mancante una riga gialla "⚠️ non impostato · tocca" che apre il prezzo da inserire |
| 1.21 | Apri nuovo tavolo (Fase 10) | Comanda → **+** | Oltre agli adulti ci sono "Coperti bambini" e "di cui in saletta" (se attivi); i valori arrivano nei contatori del tavolo. Se la saletta supera i bambini viene abbassata con un avviso |
| 1.22 | Gruppi di sezioni (Fase 10) | Root → Moduli → Sezioni del menu → accendi i gruppi → SALVA MODULI; poi Comanda | Compare una pillola **Bevande ›** (e Antipasti, Secondi). Dentro ci sono le sotto-schede: scegli un piatto in Birre, passa a Vini, scegline un altro, poi CONFERMA → **entrambi** nel tavolo e in cucina/stampa come prima. Spegnendo i gruppi tutto torna come prima |
| 1.23 | Coperto non è un piatto | Menu e prezzi → Coperto → tocca "Coperto Adulti"; poi Saletta | Titolo "Modifica coperto" / "Modifica saletta", tasto "SALVA COPERTO" / "SALVA SALETTA" |
| 1.24 | Storico separato dai report | 1) Report → Presenze: annota presenze e incassi di oggi. 2) Home → Pulizia archivi → Storico conti → spunta il mese → ELIMINA SELEZIONATI. 3) Torna al Report | L'avviso giallo dice "Cancella solo l'elenco dei conti chiusi. I report non vengono toccati." Dopo la cancellazione lo Storico conti in Cassa è vuoto, ma **presenze, incassi, cibi e bevande nel Report sono identici** a prima |
| 1.25 | Ordine di arrivo (Per tavolo) | Apri T5, poi T1, poi T4 e invia; dopo un minuto aggiungi un piatto a T1 e invia. Schermo Cucina/Griglia → Per tavolo | Ordine dall'alto: T5, T1 (Ordine iniziale), T4, T1 (Aggiornamento 1). Chi ha ordinato prima è in alto |
| 1.26 | Chiama portata: nomi | Tavolo con antipasti (P1), poi aggiungi una carbonara (P2) e una cotoletta (P3) e invia → 📣 Chiama portata o piatti | Niente "Altro": "P1 · Antipasti", "P2 · Primi", "P3 · Secondi", e sotto ogni pulsante i nomi dei piatti |
| 1.27 | Chiama portata: schermi | Dallo stesso tavolo chiama **P2**. Guarda lo schermo in Per tavolo e in Produzione | Il 📣 è **solo** sulla carbonara (P2); gli antipasti P1 restano "Da fare ora" senza 📣. In Per tavolo la card ha la striscia arancione lampeggiante "📣 1° CHIAMATA · ora · nome" e la carbonara il badge "📣 1° chiamata" |
| 1.28 | Smistamento con la Pizza | Root → Moduli → Reparti e smistamento → **Solo griglia** + "+ Reparto Pizza": compare il riquadro **Smistamento con la Pizza**. Per ognuna delle 3 scelte: SALVA MODULI, poi una comanda con 1 margherita, 1 tagliata e 1 acqua | **Pizza da sola**: pizzeria solo margherita, griglia solo tagliata. **La pizzeria vede tutto**: pizzeria margherita + tagliata (con GRI), griglia solo tagliata. **Tutti vedono tutto**: pizzeria margherita + tagliata, griglia tagliata + margherita (con PIZ). L'**acqua** non arriva mai a nessuno. Con Cucina + griglia + Pizza il riquadro compare sotto "Smistamento ordini"; con **Solo pizza** non compare |
| 1.29 | Root: Rimani connesso | Login della Root con **Rimani connesso** spuntato → chiudi la Root (anche dalle app recenti) → riaprila. Poi **Esci** e riaprila | Alla riapertura entra direttamente nella Home, senza email e password. Dopo **Esci** le chiede di nuovo e la spunta è tolta. Senza spunta le chiede sempre |
| 1.30 | Chiamata: Root | Root → Moduli → Reparti e smistamento → riquadro **📣 Chiamata piatti dalla sala**. Prova a spegnere tutti gli schermi, poi tutte le stampanti di reparto | Di default "Chiamata sugli schermi" accesa e "Chiamata in stampa" spenta. Senza schermi di reparto la prima diventa grigia con "⚠️ Nessuno schermo di reparto attivo"; senza stampanti di reparto la seconda con "⚠️ Nessuna stampante di reparto attiva". Con tutte e due spente (SALVA MODULI), in Comanda il pulsante 📣 non compare |
| 1.31 | Chiamata dei singoli piatti | Tavolo con 2 carbonare e 1 tagliata, poi un aggiornamento con 1 cacio e pepe → 📣 Chiama portata o piatti → **☑️ Scegli i singoli piatti…** → spunta **una** carbonara e la cacio e pepe → CHIAMA | L'elenco mostra solo i piatti non ancora fatti, divisi in ORDINE INIZIALE e AGGIORNAMENTO 1, con P e reparto. Sugli schermi il 📣 è solo su una carbonara e sulla cacio e pepe; la striscia dice "📣 1° CHIAMATA" |
| 1.32 | Numero della chiamata | Dallo stesso tavolo chiama ancora (portata o piatti), poi una terza volta | Il banner dice "2° chiamata", poi "3° chiamata". I piatti chiamati prima restano col 📣 finché non sono fatti; ognuno ha il suo badge ("📣 1° chiamata", "📣 2° chiamata"). Chiudendo il conto e riaprendo il tavolo si riparte da 1° |
| 1.33 | Chiamata in stampa | Root: accendi **Chiamata in stampa** → SALVA MODULI. Con **Tutto a entrambi i reparti** chiama una carbonara; poi con **Solo al reparto di competenza** chiama una carbonara e una tagliata | Esce uno scontrino con "N° CHIAMATA" e "TAVOLO N" in grande, ora e cameriere, poi i piatti come nella comanda (reparto su piatto e aggiunte, ORDINE INIZIALE / AGGIORNAMENTO N). Con "Tutto a entrambi" la carbonara esce in cucina **e** in griglia; con "Solo al reparto di competenza" la carbonara solo in cucina, la tagliata solo in griglia. Un piatto già segnato fatto in un reparto non esce in quel reparto. Con la stampante spenta compare la finestra RIPROVA / ALTRA STAMPANTE / PROSEGUI |
| 1.34 | Bevande senza ingredienti | Comanda → Bevande: aggiungi una coca cola, una birra, un vino e un liquore; poi un dolce | Sulle 4 bevande **non** ci sono "+ Ingrediente" e "− Ingrediente", c'è solo **Nota**. Il dolce ha solo Nota. Gli altri piatti hanno tutti e tre i pulsanti |
| 1.35 | Rettifica sullo schermo | Ordine con 1 antipasto della casa **+ cotoletta** e 1 carbonara → INVIA. **Rettifica** → modifica l'antipasto (togli la cotoletta) → INVIA; modificalo di nuovo (+ salsiccia piccante) → INVIA. Sullo schermo della griglia segna fatto solo l'antipasto nuovo | Prima del fatto: le righe MODIFICATO sono **subito sopra** l'antipasto nuovo, barrate, con il piatto per intero ("+ cotoletta" sulla prima) e la scritta "⬇ sostituito dal piatto qui sotto". Dopo il fatto dell'antipasto nuovo le righe MODIFICATO spariscono, anche se la carbonara è ancora da fare |
| 1.36 | Eliminato con la spunta | Ordine con 2 piatti dello stesso reparto → INVIA → **Rettifica** → elimina uno dei due → INVIA. Sullo schermo spunta la riga ELIMINATO → SEGNA FATTI. Poi Storico → ↩️ Ripristina | La riga ELIMINATO ha la sua casella (rossa) e mostra il piatto per intero. Con SEGNA FATTI sparisce e nello Storico compare "❌ … eliminato, visto"; Ripristina la rimette. Se non la spunti sparisce comunque quando l'invio è finito. Se modifichi un piatto di griglia in un piatto di cucina, sullo schermo griglia la riga MODIFICATO ha la casella e dice "➜ ora: … (non per questo reparto)" |
| 1.37 | Chiamata senza piatti fatti | Root: **Tutto a entrambi i reparti**. Ordine con 2 antipasti e 1 carbonara. Sullo schermo Griglia segna fatti i 2 antipasti → Comanda → 📣 Chiama portata o piatti | Non c'è il pulsante P1 (gli antipasti sono fatti: basta un reparto qualsiasi) e in "Scegli i singoli piatti" non compaiono. La carbonara c'è. Sullo schermo Cucina gli antipasti restano finché non li segna la Cucina |
| 1.38 | Root: Sistema, scelta ristorante, Nuovo cliente | Root → **Sistema e log**; poi **Ristoranti clienti** → tocca il campo del ristorante; poi **Cloud APK & Rilascio** | Sistema: la card della versione non ha più il campo note; **Compila su GitHub** apre la conferma con il campo **Note della nuova versione**. La card **Password della console** ha solo **Cambia password** (con accesso email: conferma e invio dell'email). Il ristorante si sceglie da una finestra: nome in grassetto e sotto ID e titolare, niente tagliato; il campo mostra il ristorante attivo. **+ Nuovo cliente** c'è solo in Cloud APK; in Ristoranti clienti resta **Rimuovi cliente**. Il token GitHub si cambia solo in Cloud APK (card Repository GitHub) |
| 1.39 | Minuti di attesa dopo mezzanotte | Un tavolo aperto e inviato la sera prima (o prima di mezzanotte) e non ancora fatto: guarda lo schermo del reparto il giorno dopo | La card mostra i minuti veri dall'invio (es. "803 min", bordo rosso) e non più "0 min". Un invio di pochi minuti fa segna i suoi minuti come prima |

> 📨 **Mandami**: il numero della prova con OK o KO. Per ogni KO uno screenshot e due righe su cosa hai fatto.

### Tappa 2 — Correzioni (le faccio io)
- Correggo i KO e ti rigenero gli APK in `APK_PROVA`.
- Tu li reinstalli **sopra** quelli che hai, senza disinstallare: la chiave è la stessa.
- Rifai solo le prove che erano KO.
- ✅ Esito atteso: tutte le prove della Tappa 1 OK.

### Tappa 3 — Push e unione su `master`
Serve perché i pulsanti di build della Root fanno lavorare GitHub sul codice di `master`.
- [ ] Scrivimi **"fai commit, push e unione"**: lo faccio io su entrambi i repository e ti mando il risultato.
- Se preferisci unire tu dal sito, dopo il mio push, ripeti questi passi su `RistoranteApp_V2` e poi su `RistoranteRootApp_V2`:
  1. apri https://github.com/vittorio1985git/RistoranteApp_V2 → scheda **Pull requests** → **New pull request**;
  2. in alto: **base: master** ← **compare: sviluppo-004**;
  3. clicca **Create pull request** → di nuovo **Create pull request**;
  4. clicca **Merge pull request** → **Confirm merge**.
- ✅ Esito atteso: su GitHub la pagina del repository mostra `master` con l'ultimo commit "sviluppo-004". Nella scheda **Actions** non parte nulla da solo: è normale, le build partono solo dalla Root o a mano.

### Tappa 4 — Prova dell'aggiornamento automatico (Blocco 4.2 e 4.3)
- Io porto le versioni a **1.1.1** e faccio push su `master`.
- **App**:
  - [ ] Root → **Cloud APK & Rilascio** → spunta **solo** `testVittorio000` → **AVVIA BUILD**.
  - [ ] Apri https://github.com/vittorio1985git/RistoranteApp_V2/actions e attendi 5–10 minuti.
    - ✅ Pallino verde. Aprendo l'esecuzione, nel passo 7 c'è la riga "Impronta certificato di firma" senza errori rossi.
    - ❌ Se è rosso con "firmato con una chiave diversa da quella ufficiale", i segreti del Blocco 1.7 non sono giusti: mandami lo screenshot.
  - [ ] Sul telefono chiudi e riapri l'app.
    - ✅ Compare "Aggiornamento disponibile 1.1.1" → **Aggiorna** → la prima volta consenti "Installa app sconosciute" → **Aggiorna/Installa**.
    - ✅ L'app si aggiorna **senza disinstallare**, sei ancora collegato e in basso nel login c'è "Versione 1.1.1".
    - ❌ Se Android dice "App non installata" o "il pacchetto è in conflitto", fermati e mandami lo screenshot.
- **Root**:
  - [ ] Root → **Sistema** → **Compila APK Root**.
  - [ ] Controlla il pallino verde su https://github.com/vittorio1985git/RistoranteRootApp_V2/actions.
  - [ ] Riapri la Root.
    - ✅ Ti propone la 1.1.1 e si aggiorna senza disinstallare.

### Tappa 5 — Regole di sicurezza (Blocco 6)
**Ordine obbligatorio**: prima `ristorante-test-1` (testVittorio000), poi 1–2 giorni di uso normale, poi `Ristorante-Francesco_Bitonti` (fraBitonti001), per ultima la Root (`mia-console-root-ristoranti`).

**Controlli prima di pubblicare su un progetto cliente**:
- [ ] Tutti i telefoni di quel cliente hanno l'app **1.1.0 o successiva**: lo vedi in basso nella schermata di login.
- [ ] Nel progetto, in Authentication → Utenti, c'è `console-root@example.com`.
- [ ] Hai salvato le regole attuali in un file (Blocco 6.1). Sono il tuo "ritorno indietro".

**Pubblicazione**: Blocco 6.2, copia e incolla del file intero, poi **Pubblica**.
- ✅ La console accetta senza errori in rosso e mostra "Regole pubblicate".

**Esiti attesi dopo la pubblicazione** (Blocco 6.3):
- ✅ App: login con tutti e 3 i ruoli; comande, cucina, cassa, prenotazioni e report funzionano **come prima**.
- ✅ Il Titolare cambia la password di Comanda → il telefono del cameriere esce subito.
- ✅ Root → blocca un telefono → il telefono esce. Sblocca → rientra.
- ✅ Root → sospendi la licenza → tutti i telefoni escono. Riattiva → rientrano.
- ✅ Root: Moduli, menu e password del cliente si leggono e si salvano come prima.
- ❌ **Segnali di problema**: schermate vuote, "Permesso negato" o "Permission denied", login che gira all'infinito, Root senza dati del cliente. → **Subito** Blocco 6.4: rimetti le regole vecchie (30 secondi) e mandami lo screenshot. Nessun dato si perde.

**Root (per ultima)**: incolla `database.rules.root.json`. Il tuo UID è già dentro.
- ✅ La Root entra con la tua email e vede l'elenco dei clienti.
- ✅ Prova di sicurezza: apri nel browser del PC `https://<indirizzo-database-root>/.json`, cioè l'indirizzo che vedi in alto nella scheda Dati del Realtime Database con `/.json` aggiunto in fondo. Deve rispondere `Permission denied`. Fai la stessa prova con gli indirizzi dei due database cliente: anche lì deve rispondere `Permission denied`.

### Tappa 6 — Allineamento di `fraBitonti001`
- [ ] Root → **Cloud APK & Rilascio** → spunta `fraBitonti001` → **AVVIA BUILD** → pallino verde su GitHub.
- [ ] Su **ogni** telefono di quel cliente:
  1. disinstalla l'app vecchia (**solo questa volta**);
  2. installa da `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_fraBitonti001.apk`, oppure con il pulsante 📤 WhatsApp della Root;
  3. fai il login.
- [ ] Root → scheda di `fraBitonti001` → controlla che i campi siano pieni.
- [ ] Poi Tappa 5 sul suo progetto.
- ✅ Esito atteso: come per `testVittorio000`. Gli aggiornamenti successivi arrivano da soli.

### Tappa 7 — Stampanti presso il ristorante (Blocco 7 e 8)
- [ ] Stampa la pagina di prova della stampante (tasto FEED all'accensione) e leggi IP e MAC.
- [ ] Fai "ricordare" l'IP al router (Blocco 7.2), oppure imposta l'IP fisso nella stampante (7.3).
- [ ] App → Stampanti → **Cerca stampanti in rete** oppure inserisci l'IP → **Prova connessione** → **Stampa di prova**.
- ✅ Esiti attesi:
  - **Cerca** trova la stampante;
  - **Prova connessione** è verde;
  - la stampa di prova esce con caratteri ed € corretti;
  - **dopo aver spento e riacceso il router e la stampante**, l'IP è lo stesso e si stampa ancora;
  - il pallino della stampante nell'app è verde.

### Tappa 8 — Consegna e manutenzione
- [ ] Il Titolare cambia subito le 3 password iniziali: Impostazioni → Password.
- [ ] Da qui in poi: Blocco 10 (controllo mensile e annuale). Per i clienti nuovi: Blocco 9.

### L'app consegnata funziona per sempre, finché non la blocco io?
**Sì, nel senso pratico**: l'app installata continua a funzionare da sola. Non dipende dal tuo PC né da GitHub e non scade: GitHub serve solo per installare e aggiornare. Si ferma quando tu, dalla Root, sospendi la licenza o blocchi un telefono.

Ci sono però alcune cose esterne che possono fermarla o renderla difettosa. Per questo esiste il controllo del Blocco 10:

| Cosa | Cosa succede | Cosa fare |
|---|---|---|
| **Limiti gratuiti di Firebase (Spark)** per ogni cliente: 1 GB di dati salvati, 10 GB al mese di dati scaricati, 100 telefoni collegati insieme | Se un ristorante li supera, Firebase può fermare il suo database fino al mese successivo. Con un uso normale di un ristorante si resta molto sotto: è il motivo delle ottimizzazioni della Fase 8 | Contatore memoria nella Root ogni mese; leggi le email di Firebase |
| **Account Google** proprietario dei progetti | Se viene chiuso o bloccato, si fermano tutti i database | Tienilo attivo, con verifica in due passaggi e un recapito di recupero aggiornato |
| **Librerie Firebase e versioni di Android** | Le app installate continuano a funzionare, ma negli anni Google smette di supportare le librerie molto vecchie e arrivano Android nuovi | Un aggiornamento di manutenzione ogni 1–2 anni: lo preparo io, tu premi AVVIA BUILD |
| **Verifica sviluppatori di Google** | Google ha annunciato che, gradualmente dal 2026–2027, anche le app installate fuori dal Play Store dovranno venire da uno sviluppatore registrato. Le app già installate continuano a funzionare; potrebbero essere bloccate nuove installazioni e aggiornamenti | Quando arriverà in Italia, una registrazione una tantum nella console sviluppatori Android: ti avviso e ti preparo i passaggi |
| **Chiave di firma** (Blocco 1.6) | Se la perdi, l'app funziona ancora ma non può più essere aggiornata | Backup su chiavetta e cloud, controllo annuale |
| **Token GitHub** (scade dopo 1 anno) | L'app dei clienti **non** è toccata; dalla Root non puoi più compilare | Rinnovo annuale (Blocco 10) |
| **Rete e hardware del locale** | Senza Wi-Fi l'app lavora offline e sincronizza al ritorno della rete. Le stampanti di rete vanno anche senza Internet, purché ci sia il Wi-Fi del locale | IP della stampante fissato (Tappa 7) |

---

## Blocco 1 — Chiave di firma degli APK (subito, circa 20 minuti)

> ✅ **Impronte ricevute il 16/11/2026.** La SHA-256 è inserita nei workflow come controllo. Ricordale per il Blocco 9.4:
> - SHA-256 `3F:B4:C8:1E:CF:F4:DD:CD:0D:A7:55:B7:A5:6C:C7:26:E5:C4:AF:4D:9E:F9:39:CE:24:F6:10:68:43:A6:7E:09`
> - SHA-1 `A6:97:A2:97:E7:17:D3:17:86:89:9B:51:E4:43:24:90:9F:02:F4:6D` (letta direttamente dalla chiave: la `83DA04…` ricevuta non è di questa chiave e non va usata)
>
> Se non l'hai già fatto, completa i punti 1.6 (backup), 1.7–1.8 (segreti GitHub) e 1.9 (`keystore.properties`).

Serve perché i telefoni accettino gli aggiornamenti. Se ti fermi a metà non succede nulla: puoi riprendere da dove eri.

### 1.1 Crea la cartella delle chiavi
- [ ] Premi **tasto Windows + E**: si apre Esplora file.
- [ ] A sinistra clicca **Questo PC**, poi fai doppio clic su **Disco locale (C:)**.
- [ ] Clic destro in uno spazio vuoto → **Nuovo** → **Cartella**.
- [ ] Scrivi esattamente `chiavi-ristorante` e premi **Invio**.
- [ ] Controlla che il percorso in alto sia `C:\chiavi-ristorante`.
- ⚠️ Questa cartella **non** deve stare dentro `Documenti\app personali` né dentro nessun progetto.

### 1.2 Apri PowerShell
- [ ] Premi il **tasto Windows**, scrivi `PowerShell` e clicca **Windows PowerShell** (non serve "Esegui come amministratore").
- [ ] Si apre una finestra con una riga che finisce con `>` e il cursore che lampeggia.
- Come incollare un comando: copialo da questo file (seleziona → Ctrl+C), poi nella finestra di PowerShell **clic destro** (incolla) e premi **Invio**.

### 1.3 Verifica che lo strumento delle chiavi esista
- [ ] Incolla questo comando e premi Invio:
  ```powershell
  Test-Path "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe"
  ```
- [ ] Deve comparire `True`. Se compare `False`, fermati e scrivimelo.

### 1.4 Crea la chiave
- [ ] Copia **tutte e quattro le righe insieme**, incollale e premi Invio:
  ```powershell
  & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v `
    -keystore "C:\chiavi-ristorante\ristorante-release.jks" `
    -alias ristorante -keyalg RSA -keysize 2048 -validity 10000
  ```
- [ ] **Password del keystore**: scegline una di almeno 12 caratteri **senza spazi** (lettere, numeri, trattini). **Mentre scrivi non compare nulla: è normale.** Premi Invio.
- [ ] **Ripeti la password** uguale e premi Invio.
- [ ] Rispondi alle domande seguenti, premendo Invio dopo ognuna:
  - **Nome e cognome**: il tuo nome (es. `Vittorio Pugliese`);
  - **Unità organizzativa**: `Sviluppo`;
  - **Nome organizzazione**: `Gestione Ristoranti`;
  - **Località**: la tua città;
  - **Provincia**: la sigla, es. `MI`;
  - **Codice paese**: `IT`.
- [ ] Alla domanda *"È corretto?"* scrivi `sì` (oppure `yes` se è in inglese) e premi Invio.
- [ ] Se chiede la **password della chiave**, premi solo **Invio**: così usa la stessa password.
- [ ] Alla fine compare una riga con *"Memorizzazione di C:\chiavi-ristorante\ristorante-release.jks"* (o *"Storing..."*).

### 1.5 Controlla la chiave e copia l'impronta
- [ ] Incolla questo comando e premi Invio:
  ```powershell
  & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -J-Duser.language=en -list -v -keystore "C:\chiavi-ristorante\ristorante-release.jks" -alias ristorante
  ```
- [ ] Inserisci la password e premi Invio.
- [ ] Cerca le righe che iniziano con `SHA1:` e `SHA256:`.
- [ ] Selezionale con il mouse, premi **Invio** per copiarle (in PowerShell Invio copia la selezione) e incollale in un messaggio per me. Sono impronte pubbliche, non segrete.

### 1.6 Backup della chiave (FONDAMENTALE)
- [ ] Inserisci una chiavetta USB, apri `C:\chiavi-ristorante` e copia `ristorante-release.jks` sulla chiavetta.
- [ ] Copia lo stesso file anche nel tuo cloud personale (Google Drive / OneDrive), in una cartella privata non condivisa.
- [ ] Salva la password in un gestore di password, oppure scritta su carta custodita, comunque **in un posto diverso dal file**.
- ⚠️ Se perdi il file o la password, **nessun telefono potrà più ricevere aggiornamenti**: andrebbe disinstallata l'app ovunque.
- ⚠️ Non mandarla mai via WhatsApp o email e non metterla in nessun progetto Git.

### 1.7 Inserisci la chiave nei segreti di GitHub (repository dell'app)
- [ ] In PowerShell incolla questo comando e premi Invio (non compare nulla: il testo è negli appunti):
  ```powershell
  [Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\chiavi-ristorante\ristorante-release.jks")) | Set-Clipboard
  ```
- [ ] Nel browser vai su https://github.com/vittorio1985git/RistoranteApp_V2. Se non sei collegato, clicca **Sign in** in alto a destra.
- [ ] Clicca la scheda **Settings** (ingranaggio) nella barra sotto il nome del repository. Se non la vedi, clicca `…` e poi Settings.
- [ ] Nel menu a sinistra, sezione **Security** → **Secrets and variables** → **Actions**.
- [ ] Verifica di essere nella scheda **Secrets** (non Variables).
- [ ] Clicca il pulsante verde **New repository secret**, poi:
  - **Name**: `RELEASE_KEYSTORE_BASE64`;
  - **Secret**: clic nel riquadro e **Ctrl+V**;
  - clicca **Add secret**.
- [ ] Clicca **New repository secret**: **Name** `RELEASE_KEYSTORE_PASSWORD`, **Secret** = la password della chiave → **Add secret**.
- [ ] Clicca **New repository secret**: **Name** `RELEASE_KEY_ALIAS`, **Secret** = `ristorante` → **Add secret**.
- [ ] Clicca **New repository secret**: **Name** `RELEASE_KEY_PASSWORD`, **Secret** = la stessa password → **Add secret**.
- [ ] Controlla che nella lista ci siano **5 segreti**: i 4 nuovi più `GH_PAT`, che c'è già.

### 1.8 Stessa cosa sul repository della Root
- [ ] In PowerShell ripeti il comando del punto 1.7, così il testo torna negli appunti.
- [ ] Vai su https://github.com/vittorio1985git/RistoranteRootApp_V2 → **Settings** → **Secrets and variables** → **Actions**.
- [ ] Crea gli stessi 4 segreti del punto 1.7, con gli stessi nomi e valori.
- [ ] Il segreto `GH_PAT` qui lo crei nel Blocco 3.

### 1.9 File `keystore.properties` sul PC (serve per le build fatte da Android Studio)
- [ ] Apri **Blocco note**: tasto Windows → scrivi `Blocco note` → Invio.
- [ ] Incolla queste 4 righe e sostituisci `LA_TUA_PASSWORD` con la password vera. Nel percorso le barre devono essere `/` e non `\`:
  ```
  storeFile=C:/chiavi-ristorante/ristorante-release.jks
  storePassword=LA_TUA_PASSWORD
  keyAlias=ristorante
  keyPassword=LA_TUA_PASSWORD
  ```
- [ ] Clicca **File → Salva con nome**:
  - cartella `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2`;
  - in basso **Salva come** → scegli **Tutti i file (\*.\*)**;
  - **Nome file**: `keystore.properties`;
  - clicca **Salva**.
- [ ] Ripeti identico salvando nella cartella `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2`.
- [ ] Controlla in Esplora file che il nome sia `keystore.properties` e **non** `keystore.properties.txt`. Per vedere le estensioni: in Esplora file **Visualizza → Mostra → Estensioni nomi file**.
- ⚠️ **Non fare commit né push di questo file.** Io lo aggiungo all'elenco dei file ignorati da Git prima che tu lo crei, e lo verifico.

> 📨 **Mandami**: le righe `SHA1` e `SHA256` (punto 1.5) e la conferma "segreti creati su entrambi i repository".

---

## Blocco 2 — Attivare l'autenticazione Firebase (subito, circa 15 minuti)

Attivarla adesso **non cambia nulla** per le app di oggi. Serve solo a preparare la Fase 3.

> ✅ **UID ricevuto il 17/11/2026** (`ocXjX6n7YHW1E1WJK3Y9Om3IMl82`), già inserito in `RistoranteRootApp_V2/firebase/database.rules.root.json`.
> Progetti cliente: `fraBitonti001` → **Ristorante-Francesco_Bitonti**, `testVittorio000` → **ristorante-test-1**.
> Controlla di aver fatto il punto 2.2 (Anonimo + Email/password attivati) su **entrambi** i progetti cliente.

### 2.1 Progetto della Root
- [ ] Vai su https://console.firebase.google.com ed entra con l'account Google che possiede i progetti.
- [ ] Clicca la card del progetto **mia-console-root-ristoranti**.
- [ ] In basso a sinistra controlla che sia indicato il piano **Spark** (gratuito). Se ti viene proposto "Blaze" o "Upgrade", **non accettare**.
- [ ] Nel menu a sinistra clicca **Build** (o **Crea**). Se il menu è chiuso, clicca le tre lineette in alto a sinistra.
- [ ] Clicca **Authentication**, poi **Inizia** (Get started). Se vedi già le schede, salta questo clic.
- [ ] Scheda **Metodo di accesso** (Sign-in method) → riquadro **Provider nativi** → **Email/password**:
  - attiva **solo il primo** interruttore ("Email/password") e lascia spento "Link email";
  - clicca **Salva**;
  - nell'elenco deve comparire *Email/password — Attivato*.
- [ ] Scheda **Utenti** (Users) → **Aggiungi utente** (Add user):
  - **Email**: la tua email vera, che leggi (serve per il recupero password);
  - **Password**: almeno 12 caratteri, **diversa** da quella della chiave di firma, da salvare nel gestore di password;
  - clicca **Aggiungi utente**.
- [ ] Nella tabella, colonna **UID utente**, passa il mouse sul codice → clicca l'icona di copia → incollalo in un messaggio per me.

### 2.2 Progetto del cliente di test (`testVittorio000`) e di `fraBitonti001`
Ripeti questi passaggi **per ciascuno dei due progetti**:
- [ ] Console Firebase → torna all'elenco progetti (logo Firebase in alto a sinistra) → clicca la card del progetto del cliente.
- [ ] Controlla il piano **Spark** in basso a sinistra.
- [ ] **Build** → **Authentication** → **Inizia**.
- [ ] Scheda **Metodo di accesso** → **Anonimo** (Anonymous) → attiva l'interruttore → **Salva**.
- [ ] Clicca **Aggiungi nuovo provider** (Add new provider) → **Email/password** → attiva **solo** il primo interruttore → **Salva**.
- [ ] Controlla che nell'elenco ci siano *Anonimo — Attivato* ed *Email/password — Attivato*.
- [ ] **Non** creare utenti in questi progetti: l'utente `root` lo creerà la Root in automatico.
- [ ] **Non** toccare la scheda Regole del Realtime Database.

> 📨 **Mandami**: il tuo **UID** (punto 2.1), i nomi esatti dei due progetti cliente come compaiono nella console, e la conferma "Anonimo ed Email/password attivati".

---

## Blocco 3 — Token GitHub nuovo (subito, circa 15 minuti)

Il token attuale è rimasto leggibile nel database della Root, quindi va sostituito.

### 3.1 Crea il token nuovo
- [ ] Vai su https://github.com e accedi.
- [ ] Clicca la tua foto in alto a destra → **Settings**.
- [ ] Nel menu a sinistra scorri fino in fondo → **Developer settings**.
- [ ] A sinistra clicca **Personal access tokens** → **Fine-grained tokens** → **Generate new token**. Se chiede password o codice di verifica, inseriscili.
- [ ] **Token name**: `ristorante-root-2026`.
- [ ] **Expiration**: **Custom** → scegli una data tra **un anno**. Mettiti un promemoria in agenda una settimana prima della scadenza (vedi Blocco 10).
- [ ] **Description**: `Root app + workflow build APK`.
- [ ] **Resource owner**: `vittorio1985git`.
- [ ] **Repository access**: **Only select repositories** → nel menu spunta tutti e 4:
  - `RistoranteApp_V2`
  - `RistoranteRootApp_V2`
  - `ristorante-config-rilascio`
  - `ristorante-apk-rilascio`
- [ ] **Permissions** → **Repository permissions**:
  - **Contents** → scegli **Read and write**;
  - **Metadata** → resta **Read-only** (impostato in automatico);
  - tutto il resto resta **No access**.
- [ ] In fondo clicca **Generate token** e conferma.
- [ ] Il token (inizia con `github_pat_`) compare **una sola volta**: clicca l'icona di copia e incollalo temporaneamente in un Blocco note **senza salvarlo**.

### 3.2 Mettilo nei due repository
- [ ] Vai su https://github.com/vittorio1985git/RistoranteApp_V2 → **Settings** → **Secrets and variables** → **Actions**.
- [ ] Nella riga **GH_PAT** clicca la **matita** → **enter a new value** → incolla il token → **Update secret**.
- [ ] Vai su https://github.com/vittorio1985git/RistoranteRootApp_V2 → **Settings** → **Secrets and variables** → **Actions**.
- [ ] Clicca **New repository secret**:
  - **Name**: `GH_PAT`;
  - **Secret**: il token;
  - clicca **Add secret**.

### 3.3 Mettilo nella Root
- [ ] Apri l'app Root sul telefono → **Cloud APK & Rilascio** → **Configura token** → incolla il token → salva.

### 3.4 Prova il token nuovo
- [ ] Nella Root premi **🔄 Sincronizza dal repo**: devono comparire i clienti senza errori.
- [ ] Nella Root spunta **solo** `testVittorio000` → **AVVIA BUILD**. ⚠️ Questa prova si fa solo **dopo l'unione di `sviluppo-004` su `master`**: prima, GitHub compilerebbe il codice vecchio. Fino ad allora basta la prova con "Sincronizza dal repo".
- [ ] Apri https://github.com/vittorio1985git/RistoranteApp_V2/actions: in cima deve comparire una nuova esecuzione con il pallino giallo (in corso), che poi diventa verde ✅.
  - Se diventa rossa ❌: clicca sull'esecuzione → clicca **build-apks** → fai uno screenshot delle righe rosse e mandamelo.

### 3.5 Revoca il token vecchio (solo dopo che la prova 3.4 è andata bene)
- [ ] GitHub → foto profilo → **Settings** → **Developer settings** → **Personal access tokens**.
- [ ] Apri **Tokens (classic)**: se c'è un token, è quello vecchio → cliccalo → **Delete** → conferma.
- [ ] Apri **Fine-grained tokens**: elimina tutti quelli che **non** si chiamano `ristorante-root-2026`.
- [ ] Chiudi il Blocco note con il token **senza salvare**.

> 📨 **Mandami**: "token sostituito, build di prova ✅ (o ❌ con screenshot), token vecchio revocato".

---

## Blocco 4 — Primo rilascio firmato e prova di aggiornamento (quando ti avviso: fine Fase 1)

Ti serve un **telefono Android di prova**.

> ⚠️ **Finché `sviluppo-004` non è unito su `master`, non usare "AVVIA BUILD" né "Compila APK Root" dalla Root.** GitHub esegue quei comandi con il codice di `master`, cioè la versione vecchia, firmata con la chiave sbagliata. Prima si prova con gli APK compilati sul PC (punto 4.0), poi si unisce, poi si prova l'aggiornamento automatico (4.1–4.3).

### 4.0 Prova via cavo con gli APK già pronti (adesso, senza GitHub)
Gli APK sono in `C:\Users\pvittorio\Documents\app personali\APK_PROVA`:
- `APK_testVittorio000_1.1.0.apk`: app del cliente di test;
- `RistoranteRootApp_1.1.0.apk`: Root.

Sono firmati con la chiave ufficiale.
- [ ] Sul telefono **disinstalla** "Ristorante Test" e la Root, se ci sono. Va fatto **una sola volta**: le vecchie sono firmate con un'altra chiave. I dati sono su Firebase e non si perdono, rifarai solo il login.
- [ ] Copia i due APK sul telefono: col cavo USB (modalità "Trasferimento file", poi trascinali nella cartella Download) oppure via Google Drive.
- [ ] Sul telefono apri **File → Download** e tocca ciascun APK. Per "Consenti da questa fonte" e l'avviso di Play Protect fai come al punto 4.1.
- [ ] Root: accedi con l'email e la password create al punto 2.1. Apri `testVittorio000` e controlla che i dati si vedano.
- [ ] App: login come Titolare, poi le prove del Blocco 5.
- ℹ️ Il tasto ▶ Run di Android Studio installa invece la versione *debug*, firmata con un'altra chiave: va bene per provare al volo, ma prima di installare un APK di `APK_PROVA` devi disinstallare quella versione.

### 4.1 Installa la prima versione firmata (dopo l'unione su `master`)
- [ ] Quando ti avviso, apri la Root → **Cloud APK & Rilascio** → spunta solo `testVittorio000` → **AVVIA BUILD**.
- [ ] Controlla il ✅ su https://github.com/vittorio1985git/RistoranteApp_V2/actions (circa 5–10 minuti).
- [ ] Sul telefono di prova, se c'è già l'app **Ristorante Test**: tieni premuta l'icona → **Disinstalla** → OK. Va fatto **solo questa volta**, perché la vecchia è firmata con la chiave sbagliata.
- [ ] Sul telefono apri **Chrome** e vai a:
  `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_testVittorio000.apk`
- [ ] Parte il download. Se Chrome avvisa che *"il file potrebbe essere dannoso"*, tocca **Scarica comunque**.
- [ ] Tocca la notifica del download, oppure apri l'app **File** → **Download**, e tocca `APK_testVittorio000.apk`.
- [ ] Se compare *"Per motivi di sicurezza non è consentito installare app sconosciute da questa fonte"*:
  1. tocca **Impostazioni**;
  2. attiva **Consenti da questa fonte**;
  3. torna indietro e tocca **Installa**.
- [ ] Se compare un avviso di **Play Protect** ("App non verificata"), tocca **Altri dettagli** → **Installa comunque**. Succede con tutte le app installate fuori dal Play Store.
- [ ] Apri l'app, fai il login come **Titolare** con la spunta "Ricorda l'accesso", poi chiudi l'app.

### 4.2 Prova dell'aggiornamento automatico
- [ ] Quando ti avviso che ho alzato la versione, lancia di nuovo la build per `testVittorio000` dalla Root e aspetta il ✅.
- [ ] Riapri l'app sul telefono: deve comparire il popup **"Aggiornamento disponibile"**. Tocca **Aggiorna**.
- [ ] La prima volta Android chiede di consentire *"Installa app sconosciute"* per l'app Ristorante Test: tocca **Impostazioni** → attiva → torna indietro.
- [ ] Tocca **Aggiorna** o **Installa**.
- [ ] **Risultato atteso**:
  - l'app si aggiorna **senza disinstallare**;
  - sei ancora collegato;
  - la versione in fondo alla schermata di login è quella nuova.

### 4.3 Stessa prova per la Root
- [ ] Quando ti avviso, nella Root → **Sistema** → **Compila APK Root**.
- [ ] Controlla il ✅ su https://github.com/vittorio1985git/RistoranteRootApp_V2/actions.
- [ ] Disinstalla la Root dal telefono (solo questa volta) e installa la nuova da:
  `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/RistoranteRootApp.apk`
- [ ] Rifai la prova di aggiornamento del punto 4.2 con la Root.

> 📨 **Mandami**: "aggiornamento app OK / KO" e "aggiornamento Root OK / KO", con uno screenshot di eventuali errori.

---

## Blocco 5 — Prove sul telefono dopo ogni fase (quando ti avviso)

Le prove le fai sempre sul cliente di test `testVittorio000`, aggiornando l'app con il pulsante **Aggiorna** come nel Blocco 4.
Ti consiglio **2 telefoni**: uno da cameriere, l'altro come cucina e cassa. Ti manderò la lista precisa delle prove a fine fase; qui c'è lo schema.

### 5.1 Fase 2 (bug sui dati)
- [ ] Apri lo stesso tavolo da 2 telefoni e aggiungi piatti da entrambi: alla fine devono esserci **tutti** i piatti.
- [ ] Con il tavolo aperto in Comanda su un telefono, cambia un peso in Cassa dall'altro: il cameriere deve vederlo subito.
- [ ] Chiudi il conto in Cassa mentre il cameriere ha il tavolo aperto: il tavolo **non** deve ricomparire.
- [ ] Segna dei piatti come fatti in cucina, poi fai una rettifica dalla Comanda: i piatti fatti devono restare fatti.
- [ ] In Cassa → Aggiungi dal listino: devono comparire tutte le sezioni attive (Pizze, Panini, ecc.).
- [ ] Spegni il Wi-Fi del telefono, aggiungi un piatto, riaccendi il Wi-Fi: il piatto deve arrivare.
- [ ] Apri **lo stesso numero di tavolo** da 2 telefoni quasi insieme: deve risultare **un solo** tavolo, con i coperti di chi lo ha aperto per primo.
- [ ] In Cucina segna fatti alcuni piatti, poi vai nella scheda **Storico** e premi **↩️ Ripristina** su uno: deve tornare tra quelli da preparare. Chiudi il conto del tavolo: lo Storico di quel tavolo si svuota.
- [ ] Chiudi il conto e poi riapri lo **stesso numero di tavolo**: nessun piatto deve risultare già "fatto" in cucina.
- [ ] Da Titolare cambia il prezzo di un piatto che è già in un tavolo aperto: deve cambiare **solo** nelle righe non ancora inviate.
- [ ] Manda due notifiche ravvicinate (es. due invii in cucina a pochi secondi): devono arrivare **entrambe**.
- [ ] Importa due volte lo stesso file CSV del menu: le voci non devono raddoppiare.
- [ ] Report presenze e Report comande: devono mostrare anche i giorni registrati prima dell'aggiornamento.
- **Root**:
  - [ ] Seleziona il cliente A, poi il cliente B. Da un altro telefono cambia un'impostazione di A: nella pagina Moduli di B **non** deve cambiare nulla, e **SALVA MODULI** deve scrivere su B.
  - [ ] Premi **Aggiorna** più volte: la Root non deve rallentare né mostrare dati doppi.
  - [ ] Modifica nome o cognome di un cliente esistente: l'**ID cliente non deve cambiare**.
  - [ ] Importa due volte lo stesso CSV dalla Root: nessun duplicato. Il messaggio finale indica quante voci sono nuove, aggiornate e scartate.

### 5.2 Fase 3 (sicurezza)
- Prima di pubblicare le regole (Blocco 6) controlla che tutto funzioni come prima:
  - [ ] **Root**: se il Blocco 2.1 **non** è ancora fatto, la Root entra con le credenziali di oggi e mostra in Home un avviso arancione *"Accesso sicuro non ancora attivo"*. Nel campo Email scrivi lo **username di oggi** (es. `admin`, senza "@"). Dopo il Blocco 2.1 entri con **la tua email e la password** create in Firebase.
  - [ ] **Root → Sistema**: compare *"Il tuo UID Firebase"* con il pulsante **COPIA**. È lo stesso UID del Blocco 2.1, che puoi mandarmi da lì.
  - [ ] **Root → Password dimenticata?**: arriva un'email di reset alla tua casella.
  - [ ] **Root → cliente**: se nel progetto del cliente non hai fatto il Blocco 2.2, compare un avviso arancione ma tutto continua a funzionare. Dopo il Blocco 2.2, nella console Firebase del cliente → **Authentication → Utenti** deve comparire l'utente `console-root@example.com`, creato in automatico dalla Root.
- Le prove con le regole attive sono nel Blocco 6.

### 5.3 Fase 4 (grafica Root)
- [ ] Apri **ogni** pagina della Root e verifica che funzioni come prima: selezione cliente, Moduli (salva e ricarica), Password, Telefoni, Stampanti, Menu, CSV, Cloud APK, Log.

### 5.4 Fase 5 (Reparto Pizza)
- [ ] **Pizza spenta**: comande, stampe e schermi identici a prima.
- [ ] Nella Root prova le 4 configurazioni (*Solo Pizza*, *Cucina + Pizza*, *Griglia + Pizza*, *Cucina + Griglia + Pizza*). Per ciascuna:
  - comanda con pizze, primi e grigliate;
  - le pizze devono arrivare **solo** su schermo e stampante della Pizza.

### 5.5 Fase 6 (stampanti)
- [ ] Togli la carta durante il servizio: deve comparire la finestra con la soluzione. Prova tutti e 3 i pulsanti (Riprova / Altra stampante / Prosegui senza stampare).
- [ ] Spegni la stampante e invia una comanda: deve comparire il messaggio "La stampante non risponde"; l'ordine deve comunque essere sullo schermo della cucina.
- [ ] Da Titolare metti una stampante **In pausa** e poi **Deviata**: verifica il comportamento.
- [ ] Ristampa dalla **coda di ristampa**.

### 5.6 Fase 7 (Piatti comuni)
- [ ] Ordina lo stesso piatto da 3 tavoli diversi, con una variazione su uno: nella scheda **Produzione** deve comparire una card con il totale diviso per variazione.
- [ ] Premi **✔ FATTE**: le porzioni devono risultare fatte in tutti i tavoli.
- [ ] Prova **📣 Chiama portata** dalla Comanda.

> 📨 **Mandami**: per ogni prova OK / KO; per i KO uno screenshot e due righe su cosa hai fatto.

---

## Blocco 6 — Pubblicare le regole di sicurezza Firebase (quando ti avviso: fine Fase 3)

⚠️ Fallo **solo dopo** che ti ho confermato che app e Root nuove sono rilasciate e le hai installate (Blocco 5). Il tempo massimo per tornare indietro è di **30 secondi** (punto 6.4).

### 6.1 Salva le regole attuali (il tuo "pulsante di emergenza")
- [ ] Console Firebase → progetto di **test** → **Build** → **Realtime Database** → scheda **Regole** (Rules).
- [ ] Clicca nel riquadro del testo → **Ctrl+A** → **Ctrl+C**.
- [ ] Apri il Blocco note → **Ctrl+V** → **File → Salva con nome** → `C:\chiavi-ristorante\regole-vecchie-test.txt` (Salva come: Tutti i file).

### 6.2 Pubblica le regole nuove sul test
- [ ] **Prima di tutto controlla l'account della Root nel progetto del cliente.** Console Firebase → progetto del cliente → **Build → Authentication → scheda Utenti**: deve esserci l'utente `console-root@example.com`.
  - Se **non** c'è, apri la Root, seleziona quel cliente e attendi qualche secondo: la Root lo crea da sola. Poi ricarica la pagina della console.
  - Se ancora non compare, **fermati** e scrivimelo: senza quell'utente, dopo le regole la Root non potrebbe più gestire il cliente.
- [ ] Apri con il Blocco note il file `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\database.rules.cliente.json` (è già pronto) → **Ctrl+A** → **Ctrl+C**.
- [ ] Torna nella console → clicca nel riquadro delle regole → **Ctrl+A** → **Ctrl+V**.
- [ ] Clicca **Pubblica** (Publish). Se compaiono errori in rosso, **non** pubblicare: mandami uno screenshot.

### 6.3 Prova completa sul test (1–2 giorni di uso)
- [ ] Login con tutti e 3 i ruoli (Titolare, Comanda, Preparazione).
- [ ] Una password sbagliata deve dare "Password errata".
- [ ] Comanda, cucina, cassa, prenotazioni, report: tutto deve funzionare come prima.
- [ ] Da Titolare cambia la password di **Comanda**: il telefono del cameriere deve uscire subito.
- [ ] Dalla Root blocca un telefono: deve uscire. Poi sbloccalo.
- [ ] Dalla Root **sospendi la licenza**: tutti i telefoni devono uscire. Poi **riattivala**.

### 6.4 Se qualcosa non funziona (ritorno indietro in 30 secondi)
- [ ] Console → progetto → **Realtime Database** → **Regole** → **Ctrl+A**.
- [ ] Apri `regole-vecchie-…txt` → copia tutto → incolla nel riquadro → **Pubblica**.
- [ ] Mandami cosa non funzionava.

### 6.5 Estensione agli altri progetti
- [ ] Ripeti 6.1 → 6.3 per `fraBitonti001` (file salvato: `regole-vecchie-bitonti.txt`).
- [ ] Ripeti 6.1 → 6.3 per il progetto della **Root**, usando il file `RistoranteRootApp_V2\firebase\database.rules.root.json` (file salvato: `regole-vecchie-root.txt`).
  - ✅ Il tuo UID (`ocXjX6n7YHW1E1WJK3Y9Om3IMl82`) è già nel file. Se nel file leggi ancora `INSERISCI_QUI_IL_TUO_UID`, **non pubblicare**.
  - Prima di pubblicare verifica che la Root entri già con **email e password** e che **non** compaia l'avviso arancione *"Accesso sicuro non ancora attivo"*.
  - Dopo la pubblicazione verifica che la Root entri regolarmente e veda l'elenco dei clienti.

> 📨 **Mandami**: OK / KO per ogni progetto.

---

## Blocco 7 — Stampanti di rete con IP fisso (presso ogni ristorante)

**In parole semplici**: in una rete ogni apparecchio ha un "numero civico", l'**indirizzo IP** (es. `192.168.1.200`). L'app manda la comanda a quel numero. Se il router cambia il numero alla stampante (succede dopo uno spegnimento o un blackout), l'app "bussa alla porta sbagliata" e la stampa non esce. Con l'**IP fisso** la stampante ha un numero che non cambia mai. Si imposta **una volta per stampante**.

Cosa ti serve: la stampante accesa e collegata al router (cavo di rete o Wi-Fi), un telefono o PC collegato al Wi-Fi del locale e la password di amministrazione del router (etichetta sotto il router, oppure il titolare o il tecnico).

### 7.1 Leggi IP e MAC dalla stampante
- [ ] Spegni la stampante.
- [ ] Tieni premuto il tasto **FEED** (quello che fa avanzare la carta) e, **sempre tenendolo premuto**, accendi la stampante.
- [ ] Dopo 2–3 secondi rilascia FEED: esce un foglio di **autotest**.
  - Se non esce nulla, mandami **marca e modello** (scritti sotto la stampante) e ti dico come fare.
- [ ] Sul foglio trova e scrivi:
  - **IP Address**: ______________
  - **MAC Address**: ______________
  - **DHCP**: Enabled / Disabled
- [ ] Fai una foto del foglio e mandamela.

### 7.2 Metodo A (consigliato) — Fai "ricordare" l'IP al router
- [ ] Collega il telefono o il PC al Wi-Fi del locale.
- [ ] Nel browser scrivi l'indirizzo del router e premi Invio:
  - in genere `192.168.1.1`; se non si apre prova `192.168.0.1`, poi `192.168.1.254`;
  - sui FRITZ!Box scrivi `fritz.box`;
  - l'indirizzo giusto è spesso stampato sotto il router.
- [ ] Inserisci la password di amministrazione del router.
- [ ] Cerca la sezione degli indirizzi. Il nome cambia secondo il router; tra quelli comuni:
  - **Rete locale / LAN → DHCP → Indirizzi riservati / Assegnazione statica / DHCP Reservation** (router TIM, Vodafone, WindTre, TP-Link);
  - **FRITZ!Box**: **Rete domestica → Rete → Collegamenti di rete** → clicca la **matita** accanto alla stampante → spunta **"Assegna sempre a questo dispositivo di rete lo stesso indirizzo IPv4"** → **OK**.
  - Se non trovi la voce, fai foto dei menu del router e mandamele.
- [ ] Trova la stampante nell'elenco dei dispositivi, riconoscendola dal **MAC Address** del punto 7.1. Se non è nell'elenco, crea una nuova regola scrivendo MAC e IP.
- [ ] Come IP lascia quello attuale della stampante.
- [ ] Clicca **Salva** o **Applica**.
- [ ] Spegni e riaccendi la stampante e ristampa l'autotest (punto 7.1): l'IP deve essere lo stesso.

### 7.3 Metodo B — IP fisso nella stampante (solo se non puoi entrare nel router)
- [ ] Da un PC collegato al Wi-Fi del locale apri il browser e scrivi l'IP letto al punto 7.1 (es. `http://192.168.1.87`).
  - Se si apre una pagina della stampante, prosegui.
  - Se non si apre nulla, mandami marca e modello e ti indico il programma del produttore.
- [ ] Vai nella sezione **Network** / **TCP/IP** (la password è spesso indicata nel manuale; a volte è vuota o `admin`).
- [ ] Imposta **DHCP** = **Disabled** (o "Static" / "Manual").
- [ ] Imposta l'**IP Address**: ti dico io quale usare dopo che mi hai mandato la foto dell'autotest. Deve essere un numero che il router non assegna ad altri.
- [ ] **Subnet Mask**: `255.255.255.0`.
- [ ] **Gateway**: l'indirizzo del router (es. `192.168.1.1`).
- [ ] Salva, riavvia la stampante e ristampa l'autotest per controllare.

### 7.4 Controlli sulla rete del locale
- [ ] I telefoni del personale devono essere collegati al **Wi-Fi principale** del locale, **non** alla rete "Ospiti" / "Guest", che di solito non permette di vedere la stampante.
- [ ] Se nel router c'è l'opzione **"Isolamento client"** / **"AP isolation"**, deve essere **disattivata** per la rete del personale.
- [ ] Sul telefono: **Impostazioni → Wi-Fi** → tocca la rete del locale → guarda l'**indirizzo IP** del telefono. I primi tre numeri devono essere uguali a quelli della stampante (es. telefono `192.168.1.34`, stampante `192.168.1.200`).

### 7.5 Configura la stampante nell'app
- [ ] Sul telefono del **Titolare**: app → **Configurazione** → **Stampanti** → card del reparto (Cucina, Griglia, Pizza o Cassa).
- [ ] Tipo **Rete (IP)** → scrivi l'IP e la porta `9100`, oppure tocca **Cerca stampanti in rete** e scegli quella giusta.
- [ ] Tocca **Prova connessione**: deve comparire ✅ *Raggiungibile*.
- [ ] Tocca **Stampa di prova**: deve uscire il foglio.
- [ ] **Salva**.
- [ ] Ripeti **Prova connessione** su **ogni** telefono che stamperà (camerieri, cassa). Se un telefono dà ❌, controlla il punto 7.4 su quel telefono.
- [ ] Nella Root: cliente → **Impostazioni** → **Stampanti** → **Copia gli IP attuali nella Cassaforte** → **Salva nella Cassaforte Cloud**.

> 📨 **Mandami**: la foto dell'autotest e l'esito di "Prova connessione" da ogni telefono.

---

## Blocco 8 — Stampanti Bluetooth (solo se il ristorante le usa)

- [ ] Accendi la stampante Bluetooth.
- [ ] Su **ogni telefono** che deve stampare (non solo su quello del Titolare): **Impostazioni → Bluetooth** (o Dispositivi connessi) → attiva il Bluetooth → **Associa nuovo dispositivo**.
- [ ] Tocca il nome della stampante. Se chiede un PIN, prova `0000` oppure `1234` (oppure quello indicato nel manuale).
- [ ] Apri l'app del ristorante. Se chiede il permesso **"Dispositivi nelle vicinanze"**, tocca **Consenti**.
- [ ] Da Titolare: **Stampanti** → card del reparto → tipo **Bluetooth** → scegli la stampante → **Prova connessione** → **Stampa di prova** → **Salva**.
- [ ] Ripeti **Prova connessione** su ogni telefono.

---

## Blocco 9 — Nuovo cliente (ogni volta che acquisisci un ristorante)

*(Diventa definitivo dopo le Fasi 1 e 3: te lo confermerò.)*

### 9.1 Crea il progetto Firebase del cliente
- [ ] https://console.firebase.google.com → **Aggiungi progetto** (Create a project).
- [ ] **Nome**: `rist-<cognome>-<città>` (es. `rist-rossi-milano`) → **Continua**.
- [ ] Se chiede di accettare i termini, spunta e continua.
- [ ] **Google Analytics**: **disattiva** l'interruttore → **Crea progetto** → attendi → **Continua**.
- [ ] Controlla il piano **Spark** in basso a sinistra.

### 9.2 Crea il database
- [ ] **Build → Realtime Database → Crea database**.
- [ ] **Posizione**: **Belgio (europe-west1)** → **Avanti**.
- [ ] Scegli **Avvia in modalità bloccata** (locked mode). **MAI** "modalità di prova", che scade dopo 30 giorni.
- [ ] Clicca **Attiva**.
- [ ] Scheda **Regole** → incolla il file delle regole cliente (vedi Blocco 6.2) → **Pubblica**.

### 9.3 Attiva l'autenticazione
- [ ] **Build → Authentication → Inizia**:
  - **Anonimo** → attiva → **Salva**;
  - **Aggiungi nuovo provider** → **Email/password** → attiva solo il primo interruttore → **Salva**.

### 9.4 Registra l'app Android e scarica `google-services.json`
- [ ] Clicca l'**ingranaggio** accanto a "Panoramica del progetto" → **Impostazioni progetto** → scheda **Generali**.
- [ ] In fondo, **Le tue app** → **Aggiungi app** → icona **Android**.
- [ ] **Nome pacchetto Android**: `com.example.ristoranteapp.` seguito dall'ID cliente **in minuscolo e senza simboli**. Esempio: ID `marRossi001` → `com.example.ristoranteapp.marrossi001`. Se non conosci ancora l'ID, chiedimelo: lo calcolo io, ed è quello che genera la Root (prime 3 lettere del nome + cognome + numero).
- [ ] **Nickname**: nome del ristorante.
- [ ] **Certificato SHA-1** (facoltativo): incolla la riga SHA1 della tua chiave (Blocco 1.5). Oggi le app non lo usano: servirebbe solo per l'accesso con Google o tramite SMS. Per questo su `fraBitonti001` e `testVittorio000` non va aggiunto.
- [ ] **Registra app** → **Scarica google-services.json** (finisce in Download) → **Avanti** → **Avanti** → **Continua alla console**.

### 9.5 Registra il cliente nella Root
- [ ] Root → **Cloud APK & Rilascio** → **+ Nuovo cliente**.
- [ ] Compila nome e cognome del titolare e il nome del ristorante (il nome che comparirà sotto l'icona).
- [ ] Box **1**: carica `google-services.json` dalla cartella Download.
- [ ] Box **2**: carica il logo PNG, possibilmente quadrato e di almeno 512×512 pixel.
- [ ] **Salva** → controlla che compaia l'ID generato e annotalo.

### 9.6 Configura e compila
- [ ] Root → cliente → **Moduli** → imposta reparti, cassa, funzionalità, scontrino, sezioni → **SALVA MODULI**.
- [ ] Root → **Cloud APK & Rilascio** → spunta il cliente → **AVVIA BUILD** → controlla il ✅ su GitHub Actions.
- [ ] Invia l'APK al titolare con il pulsante **📤 WhatsApp** della riga del cliente.

### 9.7 Installazione presso il cliente
- [ ] Su ogni telefono: installa l'APK come nel Blocco 4.1 (Consenti da questa fonte → Installa).
- [ ] Primo login come **Titolare** con la password iniziale, che ti mostrerà la Root.
- [ ] Il Titolare cambia subito le password dei 3 ruoli: **Impostazioni → Password**.
- [ ] Configura le stampanti (Blocco 7 o 8).
- [ ] Ogni collaboratore fa il primo accesso e inserisce Nome e Cognome.

---

## Blocco 10 — Manutenzione periodica

### Ogni mese
- [ ] Root → per ogni cliente → **Esporta backup** (disponibile dopo la Fase 8) → copia i file da `Download/` del telefono al tuo cloud personale.
- [ ] Controlla la tua email per messaggi di Firebase (avvisi su regole o consumi) e di GitHub (build fallite). Inoltrameli se non sono chiari.
- [ ] Root → **Contatore memoria** di ogni cliente: se supera il 60%, avvisami.

### A ogni rilascio di una versione nuova
- [ ] Prima prova sempre sul cliente di test (Blocco 4.2), poi rilascia agli altri clienti.
- [ ] Spunta "aggiornamento obbligatorio" solo se te lo indico io.

### Ogni anno
- [ ] **Una settimana prima** della scadenza del token GitHub, ripeti il Blocco 3 (crea `ristorante-root-2027`, sostituiscilo nei 2 repository e nella Root, prova, revoca il vecchio).
- [ ] Controlla che il backup della chiave di firma (Blocco 1.6) sia ancora leggibile sulla chiavetta e nel cloud.

---

## Cosa NON devi mai fare
- ❌ Perdere o condividere il file `ristorante-release.jks` o la sua password.
- ❌ Creare database Firebase in "modalità di prova".
- ❌ Passare un progetto Firebase al piano **Blaze** (a pagamento) senza avermene parlato.
- ❌ Rendere **privato** il repository `ristorante-apk-rilascio`: i telefoni non riceverebbero più gli aggiornamenti.
- ❌ Rendere **pubblici** i repository `RistoranteApp_V2`, `RistoranteRootApp_V2` e `ristorante-config-rilascio`.
- ❌ Modificare le regole Firebase a mano, al di fuori del Blocco 6.
- ❌ Usare la rete Wi-Fi "Ospiti" per i telefoni di servizio.
