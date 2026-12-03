# Operazioni manuali — cosa devi fare tu, passo passo

Questo file raccoglie **tutte e sole** le operazioni che devi fare tu a mano (PC, GitHub, Firebase, telefoni, ristorante). Tutto il resto (codice, workflow, documentazione, regole Firebase) lo preparo io.
Per il "perché" di ogni operazione vedi `fasi.md`; qui c'è solo il "come", clic per clic.

**Come usarlo**
- Esegui i blocchi **nell'ordine** indicato e spunta le caselle `[ ]` → `[x]` man mano. Puoi modificare questo file con il Blocco note (scrivi una `x` tra le parentesi quadre), oppure tenere una copia stampata e spuntare a penna.
- Alla fine di ogni blocco c'è il riquadro **📨 Mandami**: sono le informazioni che mi servono per proseguire.
- Se un passaggio non corrisponde a quello che vedi sullo schermo (nomi diversi, pulsanti spostati, errori), **fermati** e mandami una foto o uno screenshot (procedura **P10**). Non improvvisare: nessuno di questi passaggi va fatto "a intuito".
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

👉 **Dal 24/11/2026 segui la sezione «🚀 INIZIO FASE FINALE» qui sotto**: mette in ordine tutto quello che resta (Firebase, prove, unione, aggiornamento, cliente vero, stampanti, consegna). Le Tappe e i Blocchi più sotto sono il dettaglio a cui rimanda.

---

# 🚀 INIZIO FASE FINALE

Da qui in poi segui **solo questa sezione**, dall'alto verso il basso. Contiene **tutto** quello che resta da fare, nell'ordine giusto: configurazione di Firebase, preparazione del ristorante di prova, prove, unione del codice, aggiornamento automatico, cliente vero, stampanti, consegna. Ogni passo dice dove cliccare e cosa devi vedere. Quando un passo rimanda a un'altra parte di questo file o di `piano_test_completo.md`, lo trovi indicato con il titolo esatto.

**Regole per tutta la fase finale**
- Fai un passo alla volta e spunta la casella `[ ]` → `[x]` solo quando hai visto l'esito indicato con ✅.
- Se vedi qualcosa di diverso da ✅, **fermati**: fai uno screenshot (procedura **P10** più sotto) e mandamelo con il numero del passo (es. "F2.9").
- Non scrivere mai password, token, email o UID in chat o in questo file.
- Le procedure **P1…P12** (accendere l'emulatore, installare un APK, entrare con un ruolo, aprire la Root, cambiare un Modulo, aprire un tavolo, inviare, chiudere il conto, screenshot…) sono descritte nella sezione **"Procedure di base (P1…P12)"**, poco sotto, prima della Tappa 1. Stampale o tienile aperte.

**Ordine delle fasi**

| Fase | Cosa | Chi | Tempo |
|---|---|---|---|
| **F1** | Installare le app aggiornate (emulatore e telefoni di prova) | 👤 tu | 15 min |
| **F2** | Firebase: regole di sicurezza del progetto **Root** | 👤 tu | 20 min |
| **F3** | Firebase: regole di sicurezza del **ristorante di prova** | 👤 tu | 30 min |
| **F4** | Preparare il ristorante di prova per le prove (configurazione, menu, stampanti) | 👤 tu | 1 ora e mezza |
| **F5** | Prove principali 1.1 → 1.77 | 👤 tu | 1–2 giornate |
| **F6** | Prove complete del piano (giro C1, profili C2…C20) | 👤 tu | 3–4 giornate |
| **F7** | Correzioni dei KO e nuove prove dei soli KO | 🤖 io, poi 👤 tu | dipende |
| **F8** | Unione del codice su `master` | 🤖 io (o 👤 tu dal sito) | 15 min |
| **F9** | Prova dell'aggiornamento automatico (versione 1.1.1) | 👤🤖 | 1 ora |
| **F10** | Cliente vero **Gestione St James**: app nuova sui telefoni, poi regole Firebase | 👤 tu | mezza giornata |
| **F11** | Stampanti presso il ristorante | 👤 tu | 1 ora per stampante |
| **F12** | Consegna e manutenzione | 👤 tu | sempre |

> ⚠️ **Cosa NON fare in questa fase**: non pubblicare le regole sul progetto di **Gestione St James** prima della fase **F10** (i suoi telefoni hanno ancora l'app vecchia e si fermerebbero). Non premere **AVVIA BUILD** nella Root prima della fase **F8**.

---

## F1 — Installare le app aggiornate

Le app in `C:\Users\pvittorio\Documents\app personali\APK_PROVA` contengono tutte le correzioni fino al 24/11/2026.

**Sul telefono virtuale (Pixel 10 Pro)**
- [ ] F1.1 Procedura **P1**: accendi il Pixel 10 Pro.
- [ ] F1.2 Le versioni di prova aggiornate al 24/11 le ho già installate io sul Pixel 10 Pro. Non devi fare altro su di lui.
  - ✅ Apri **Ristorante Test**: in basso nella schermata di accesso c'è **Versione 1.1.0**.

**Su ogni telefono vero che userai per le prove** (Telefono A, Telefono B…)
- [ ] F1.3 Procedura **P2** con il file `APK_testVittorio000_1.1.0.apk`.
- [ ] F1.4 Se Android dice **"App non installata"** o **"il pacchetto è in conflitto"**: tieni premuta l'icona **Ristorante Test** → **Disinstalla** → **OK**, poi ripeti F1.3. (Succede se su quel telefono c'era una versione con un'altra firma. I dati sono su Firebase e non si perdono: rifarai solo l'accesso.)
- [ ] F1.5 Sul telefono dove usi la Root: procedura **P2** con il file `RistoranteRootApp_1.1.0.apk` (stessa regola di F1.4 se dà errore).
- ✅ Esito della fase F1: su tutti i dispositivi di prova l'app **Ristorante Test** mostra **Versione 1.1.0** e la Root (**Gestione ristoranti**) si apre.

> ⚠️ Dopo la fase **F3** un telefono con un'app **più vecchia della 1.1.0** non riuscirà più a entrare nel ristorante di prova. Per questo la fase F1 va fatta **prima**.

---

## F2 — Firebase: regole di sicurezza del progetto Root

**A cosa serve.** Oggi chiunque conosca l'indirizzo del database della Root può leggerlo, perché le regole sono aperte. Le regole nuove (già pronte nel file del progetto) fanno entrare **solo te**. La Root continua a funzionare come prima perché entri già con email e password.

**Prima di cominciare: controlli**
- [ ] F2.1 Sul telefono apri la Root (**Gestione ristoranti**). Se chiede l'accesso, entra con **email** e password. In Home **non** deve esserci l'avviso arancione **"Accesso sicuro non ancora attivo"**.
  - ❌ Se l'avviso c'è, **fermati** e scrivimelo: vuol dire che la Root non sta usando il tuo utente Firebase.
- [ ] F2.2 Sul PC crea, se non esiste già, la cartella `C:\chiavi-ristorante` (Esplora file → **Questo PC** → **Disco locale (C:)** → clic destro → **Nuovo** → **Cartella** → scrivi `chiavi-ristorante` → Invio). Ci salverai le regole vecchie, per poter tornare indietro.

**Apri le regole del progetto Root**
- [ ] F2.3 Sul PC apri il browser (Chrome o Edge) e vai su `https://console.firebase.google.com`. Entra con l'account Google proprietario dei progetti.
  - ✅ Vedi le card dei progetti, tra cui **mia-console-root-ristoranti**.
- [ ] F2.4 Clicca la card **mia-console-root-ristoranti**.
- [ ] F2.5 Nel menu a sinistra apri **Build** (in italiano può essere **Crea** o **Creazione**; se il menu è chiuso, clicca le tre lineette ☰ in alto a sinistra) → clicca **Realtime Database**.
- [ ] F2.6 In alto clicca la scheda **Regole** (in inglese **Rules**).
  - ✅ Vedi un riquadro con un testo che comincia con `{` e contiene `"rules"`. Oggi c'è scritto più o meno `".read": true, ".write": true`.

**Salva le regole vecchie (il tuo "ritorno indietro")**
- [ ] F2.7 Clicca dentro il riquadro del testo → premi **Ctrl+A** (seleziona tutto) → **Ctrl+C** (copia).
- [ ] F2.8 Apri il **Blocco note** (tasto Windows → scrivi `Blocco note` → Invio) → **Ctrl+V** (incolla).
- [ ] F2.9 Nel Blocco note: **File** → **Salva con nome** → cartella `C:\chiavi-ristorante` → in basso **Salva come**: **Tutti i file (\*.\*)** → **Nome file**: `regole-vecchie-root.txt` → **Salva**. Chiudi il Blocco note.
  - ✅ In `C:\chiavi-ristorante` c'è il file `regole-vecchie-root.txt`.

**Copia le regole nuove**
- [ ] F2.10 In Esplora file apri la cartella `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2\firebase`.
- [ ] F2.11 Clic destro sul file `database.rules.root.json` → **Apri con** → **Blocco note**.
- [ ] F2.12 Controlla il testo: deve contenere una lunga sequenza di lettere e numeri (il tuo UID) e **non** deve contenere la scritta `INSERISCI_QUI_IL_TUO_UID`.
  - Per sicurezza confronta l'UID: sul telefono, Root → **Sistema e log** → riquadro **Password della console** → riga **Il tuo UID Firebase: …**. Le due sequenze devono essere **identiche**.
  - ❌ Se sono diverse o c'è `INSERISCI_QUI_IL_TUO_UID`, **fermati** e scrivimelo (senza mandarmi l'UID in chiaro).
- [ ] F2.13 Nel Blocco note: **Ctrl+A** → **Ctrl+C**. Chiudi il Blocco note **senza salvare**.

**Pubblica**
- [ ] F2.14 Torna nel browser, scheda **Regole** del progetto **mia-console-root-ristoranti**. Clicca dentro il riquadro → **Ctrl+A** → **Ctrl+V** (il testo vecchio viene sostituito).
- [ ] F2.15 Clicca il pulsante **Pubblica** (in inglese **Publish**), in alto sopra il riquadro.
  - ✅ Compare un messaggio di conferma (es. "Regole pubblicate") e nessuna scritta rossa.
  - ❌ Se compaiono errori in rosso, **non** insistere: fai uno screenshot e mandamelo.

**Verifica**
- [ ] F2.16 Nel browser clicca la scheda **Dati** (in inglese **Data**). In alto vedi l'indirizzo del database, del tipo `https://mia-console-root-ristoranti-default-rtdb.europe-west1.firebasedatabase.app/`.
- [ ] F2.17 Apri una **nuova scheda** del browser e scrivi quell'indirizzo aggiungendo in fondo `.json` (es. `https://mia-console-root-ristoranti-default-rtdb.europe-west1.firebasedatabase.app/.json`) → Invio.
  - ✅ La pagina mostra `{"error" : "Permission denied"}` (o simile). Vuol dire che da fuori nessuno legge più nulla.
- [ ] F2.18 Sul telefono **chiudi davvero** la Root (procedura **P11**) e riaprila.
  - ✅ Entri (con email e password, oppure da solo se avevi spuntato **Rimani connesso**).
- [ ] F2.19 Root → **Ristoranti clienti** → tocca il campo sotto **Scegli il ristorante**.
  - ✅ Compaiono **Gestione St James** e **Ristorante Test**.
- [ ] F2.20 Root → **Cloud APK e rilascio**.
  - ✅ Nella card **Repository GitHub** lo stato del token è verde (token valido) e l'elenco dei clienti si vede.

**Pulizia dei vecchi dati di accesso della Root**
- [ ] F2.21 Nel browser, progetto **mia-console-root-ristoranti** → **Realtime Database** → scheda **Dati**.
- [ ] F2.22 Nell'albero clicca la freccia accanto a `configurazione_accesso_root` per aprirlo.
- [ ] F2.23 Se ci sono le voci `username`, `password` e `pinRecupero`: per ognuna passa il mouse sopra la riga → clicca l'icona del **cestino** (🗑️, **Elimina**) → conferma.
  - ⚠️ **Non** cancellare `githubToken` e `passwordTecnicaClienti`: servono alla Root.
  - ✅ In `configurazione_accesso_root` restano solo `githubToken` e `passwordTecnicaClienti`.
- [ ] F2.24 Sul telefono chiudi e riapri la Root (**P11**): deve entrare come prima.

**Se qualcosa non va (ritorno indietro in 30 secondi)**
1. Browser → progetto **mia-console-root-ristoranti** → **Realtime Database** → **Regole** → clic nel riquadro → **Ctrl+A**.
2. Apri `C:\chiavi-ristorante\regole-vecchie-root.txt` con il Blocco note → **Ctrl+A** → **Ctrl+C** → torna nel browser → **Ctrl+V** → **Pubblica**.
3. Mandami lo screenshot di cosa non funzionava. Nessun dato si perde: le regole decidono solo chi entra.

✅ **Esito della fase F2**: la pagina `/.json` della Root risponde **Permission denied** e la Root funziona come prima.

---

## F3 — Firebase: regole di sicurezza del ristorante di prova

**A cosa serve.** Le regole nuove fanno entrare nel database del ristorante solo i telefoni con l'app che hanno fatto l'accesso con una password giusta, non bloccati e con la licenza attiva, più la Root con il suo account tecnico. Facendolo adesso sul ristorante di prova, tutte le prove della fase F5 e F6 si fanno già con le regole vere.

Il ristorante di prova (`testVittorio000`) ha il progetto Firebase **ristorante-test-1**.

> ⚠️ **Aggiornamento del 28/11**: il file delle regole ora contiene anche gli spazi **magazzino** (card 📦 Magazzino) e **pianta_sala** (card 🪑 Pianta della sala). Se avevi già pubblicato le regole prima dell'ultima versione del file, rifai solo i passi **F3.6 → F3.11** e poi **F3.18**: senza questo aggiornamento le due card mostrano un avviso sulle regole Firebase.

**Prima di cominciare: controlli**
- [ ] F3.1 Fase **F1** finita: tutti i telefoni che userai per le prove hanno l'app **1.1.0**.
- [ ] F3.2 Controlla le versioni dei telefoni registrati: Root → **Ristoranti clienti** → **Ristorante Test** → **Entra nel ristorante ›** → **Impostazioni app** → **Telefoni e turni**. Accanto a ogni telefono c'è **App v…**.
  - Un telefono con una versione più vecchia o con **App v?** non potrà più entrare: se ti serve per le prove, aggiornalo prima (fase F1); se non ti serve, ignoralo.
- [ ] F3.3 Browser → `https://console.firebase.google.com` → clicca la card **ristorante-test-1**.
- [ ] F3.4 Menu a sinistra → **Build** → **Authentication** → scheda **Metodo di accesso** (in inglese **Sign-in method**).
  - ✅ Nell'elenco ci sono **Anonimo — Attivato** ed **Email/password — Attivato**.
  - ❌ Se uno dei due non è attivato: cliccalo → attiva **solo il primo** interruttore → **Salva**.
- [ ] F3.5 Scheda **Utenti** (in inglese **Users**).
  - ✅ C'è l'utente `console-root@example.com` (è l'account tecnico della Root). Ci sono anche righe senza email: sono i telefoni, è normale.
  - ❌ Se `console-root@example.com` **non** c'è: sul telefono apri la Root → **Ristoranti clienti** → scegli **Ristorante Test** → aspetta 10 secondi → nel browser ricarica la pagina (F5). Se ancora non c'è, **fermati** e scrivimelo: senza quell'utente, dopo le regole la Root non potrebbe più gestire il ristorante.

**Salva le regole vecchie**
- [ ] F3.6 Menu a sinistra → **Build** → **Realtime Database** → scheda **Regole**.
- [ ] F3.7 Clic nel riquadro → **Ctrl+A** → **Ctrl+C** → apri il **Blocco note** → **Ctrl+V** → **File** → **Salva con nome** → cartella `C:\chiavi-ristorante` → **Tutti i file (\*.\*)** → nome `regole-vecchie-test.txt` → **Salva**. Chiudi il Blocco note.
  - ✅ In `C:\chiavi-ristorante` c'è il file `regole-vecchie-test.txt`.

**Copia e pubblica le regole nuove**
- [ ] F3.8 Esplora file → `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase` → clic destro su `database.rules.cliente.json` → **Apri con** → **Blocco note** → **Ctrl+A** → **Ctrl+C** → chiudi **senza salvare**.
- [ ] F3.9 Browser, scheda **Regole** di **ristorante-test-1** → clic nel riquadro → **Ctrl+A** → **Ctrl+V** → **Pubblica**.
  - ✅ Conferma senza scritte rosse.
  - ❌ Errori in rosso: non insistere, screenshot e mandamelo.

**Verifica dal browser**
- [ ] F3.10 Scheda **Dati**: copia l'indirizzo in alto (del tipo `https://ristorante-test-1-default-rtdb.europe-west1.firebasedatabase.app/`).
- [ ] F3.11 Nuova scheda del browser → incolla l'indirizzo e aggiungi `.json` in fondo → Invio.
  - ✅ `{"error" : "Permission denied"}`.

**Verifica sulle app (10 minuti)**
- [ ] F3.12 Root: **Ristoranti clienti** → **Ristorante Test** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli**.
  - ✅ I Moduli si aprono con i valori di sempre (nessun avviso arancione, nessun "Permesso negato").
- [ ] F3.13 Root: **Impostazioni app** → **Password ruoli**: annota su carta le 3 password (servono per le prove). Tocca **INDIETRO** senza salvare.
- [ ] F3.14 Su un telefono di prova: procedura **P3** come **Titolare**.
  - ✅ Entri e vedi la Home con **Online · Titolare (Admin)**.
- [ ] F3.15 Esci (**Esci** → **ESCI**) e prova a entrare come **Comanda** con una password **sbagliata** (es. `xxx`).
  - ✅ Compare **Password errata per l'utente 'comanda'!** (o simile) e non entri.
- [ ] F3.16 Entra come **Comanda** con la password giusta (**P3**) → **Comanda** → apri il **tavolo 90** con **2** adulti (**P6**) → aggiungi **un piatto qualsiasi** e **INVIA** (**P7**).
  - ✅ Il piatto si invia senza errori.
- [ ] F3.17 Chiudi il conto del tavolo 90 con **P9** (come **Titolare**).
  - ✅ Il tavolo sparisce.
- [ ] F3.18 Sempre come **Titolare**: **Configurazione** → card **📦 Magazzino**.
  - ✅ Si apre la pagina con le sezioni del menu e **non** compare "⚠️ Il magazzino non si può leggere". Tocca **INDIETRO** senza cambiare nulla.

**Se qualcosa non va (ritorno indietro in 30 secondi)**
1. Browser → **ristorante-test-1** → **Realtime Database** → **Regole** → **Ctrl+A**.
2. Apri `C:\chiavi-ristorante\regole-vecchie-test.txt` → **Ctrl+A** → **Ctrl+C** → torna nel browser → **Ctrl+V** → **Pubblica**.
3. Mandami lo screenshot. I segnali di problema tipici sono: l'app gira all'infinito all'accesso, "Permesso negato" o "Permission denied" sui telefoni, la Root non vede i dati del ristorante.

✅ **Esito della fase F3**: la pagina `/.json` del ristorante di prova risponde **Permission denied**; app e Root funzionano come prima.

> Le prove complete sulla sicurezza sono i casi **SIC-01…SIC-07** di `piano_test_completo.md` (sezione **C.15**): con le regole già pubblicate sul ristorante di prova le fai nella fase **F6**, insieme alle altre.

---

## F4 — Preparare il ristorante di prova per le prove

Si fa **una volta sola**. Tutti i passi sono in `piano_test_completo.md`, **Sezione 0 — Preparazione**: aprilo e segui, nell'ordine:
- [ ] F4.1 **0.1 App e versioni** (già fatta con la fase F1: controlla solo le caselle).
- [ ] F4.2 **0.2 Password e ruoli** (già fatta al passo F3.13: controlla solo le caselle).
- [ ] F4.3 **0.3 Configurazione di partenza (profilo C1)**: imposti dalla Root tutti i Moduli del ristorante di prova come indicato, poi **SALVA MODULI** → **SÌ, SALVA ORA**.
  - ✅ Compare **✅ Configurazione salvata sul Firebase di Ristorante Test!**
- [ ] F4.4 **0.4 Menu di prova minimo**: crei ingredienti e piatti con i nomi indicati (servono a tutte le prove) e prepari il file CSV.
- [ ] F4.5 **0.5 Stampanti**: se hai una stampante termica di rete, la configuri; se non ce l'hai, segna N/A nelle prove di stampa.

✅ **Esito della fase F4**: il ristorante di prova ha la configurazione C1 e il menu di prova.

---

## F5 — Prove principali 1.1 → 1.77

- [ ] F5.1 Leggi in questo file la sezione **"Prima di iniziare la Tappa 1"** (dopo le Procedure di base).
- [ ] F5.2 Esegui le prove **1.1 → 1.77** della **Tappa 1** in questo file, una alla volta, nell'ordine. Ogni prova ha i passi, cosa deve succedere e come rimettere a posto alla fine.
- [ ] F5.3 Segna accanto a ogni prova **OK**, **KO** oppure **N/A** (non applicabile, es. senza stampante).
- [ ] F5.4 Mandami l'elenco (es. `1.1 OK`, `1.2 KO`) con, per ogni KO, uno screenshot (**P10**), due righe su cosa hai fatto e l'ora approssimativa.

---

## F6 — Prove complete del piano

- [ ] F6.1 Apri `piano_test_completo.md` e leggi **"Come usare questo documento"**.
- [ ] F6.2 **Giro C1**: con la configurazione della fase F4, esegui tutti i casi della **Sezione C** (da LOG-01 in poi), compresi **SIC-01…SIC-07** (regole già pubblicate in F3). Salta per ora **OTA** (fase F9).
- [ ] F6.3 **Profili C2…C20**: per ognuno segui la sua scheda nella **Sezione B** (come impostarlo dalla Root e quali casi rifare); alla fine di ogni profilo torna a C1 con **P12**.
- [ ] F6.4 Compila il **modulo riepilogo** della **Sezione D.3** e mandamelo.

---

## F7 — Correzioni dei KO

- [ ] F7.1 Io correggo i KO delle fasi F5 e F6 e ti preparo APK nuovi in `APK_PROVA`.
- [ ] F7.2 Tu li installi **sopra** quelli che hai (procedura **P2**, senza disinstallare).
- [ ] F7.3 Rifai **solo** le prove che erano KO e mandami il nuovo esito.
- ✅ Si passa alla fase F8 solo quando tutte le prove sono OK (o N/A).

---

## F8 — Unione del codice su `master`

Serve perché la Root, quando premi **AVVIA BUILD**, fa compilare a GitHub il codice del ramo `master`.
- [ ] F8.1 Scrivimi in chat esattamente: **"fai commit, push e unione"**. Lo faccio io su entrambi i progetti e ti scrivo l'esito.
- [ ] F8.2 Se preferisci farlo tu dal sito GitHub, segui la **Tappa 3** in questo file (passi clic per clic).
- ✅ Esito: su GitHub, nella pagina di `RistoranteApp_V2` e di `RistoranteRootApp_V2`, il ramo `master` mostra come ultimo commit l'unione da `sviluppo-004`.

---

## F9 — Prova dell'aggiornamento automatico

- [ ] F9.1 Io porto le versioni a **1.1.1** e le metto su `master`; ti avviso io.
- [ ] F9.2 Esegui la **Tappa 4** di questo file e i casi **OTA-01…OTA-05** di `piano_test_completo.md` (sezione **C.14**).
  - ⚠️ Va fatta su un **telefono vero** con l'app installata da `APK_PROVA` (firma ufficiale). Il Pixel 10 Pro ha versioni compilate da Android Studio, con un'altra firma: non si aggiornano da sole.
- ✅ Esito: app e Root propongono l'aggiornamento 1.1.1 e si aggiornano senza disinstallare, restando collegate.

---

## F10 — Cliente vero: Gestione St James

**Solo dopo le fasi F8 e F9.**
- [ ] F10.1 Esegui la **Tappa 6** di questo file: compili l'app di `fraBitonti001` dalla Root e la installi su **ogni** telefono del ristorante (questa volta, una sola volta, disinstallando la vecchia).
- [ ] F10.2 Su ogni telefono del ristorante: in basso nella schermata di accesso c'è **Versione 1.1.1**.
- [ ] F10.3 Root → **Ristoranti clienti** → **Gestione St James** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli**: controlla i suoi interruttori (in particolare **Grafici nei report** e le modalità dei reparti) e che siano quelli che vuole il cliente.
  - **Magazzino** (in **Funzionalità**) è **acceso di default**: il titolare vedrà la card **📦 Magazzino**, ma finché non spunta nessuna voce in Comanda non cambia nulla. Se il cliente non lo vuole, spegnilo qui → **SALVA MODULI**.
  - **Pianta della sala** (in **Funzionalità**) è **spenta di default**: accendila solo se il cliente la vuole.
- [ ] F10.4 Pubblica le regole sul suo progetto **Ristorante-Francesco_Bitonti** con **gli stessi passi della fase F3** (da F3.3 a F3.17), sostituendo:
  - il progetto **ristorante-test-1** con **Ristorante-Francesco_Bitonti**;
  - il nome del file salvato `regole-vecchie-test.txt` con `regole-vecchie-bitonti.txt`;
  - il tavolo 90 con un tavolo libero che il titolare ti indica, da chiudere subito.
  - ⚠️ Fallo a **locale chiuso** e d'accordo con il titolare.
- ✅ Esito: la pagina `/.json` del suo database risponde **Permission denied** e il ristorante lavora come prima.

---

## F11 — Stampanti presso il ristorante

- [ ] F11.1 Esegui la **Tappa 7** di questo file (con i Blocchi 7 e 8 per i dettagli): IP fisso della stampante, configurazione nell'app, prova di connessione da ogni telefono, stampa di prova.
- [ ] F11.2 Root → **Ristoranti clienti** → il ristorante → **Impostazioni app** → **Stampanti** → **Copia questi indirizzi nella Cassaforte** → **Salva nella Cassaforte**.

---

## F12 — Consegna e manutenzione

- [ ] F12.1 Esegui la **Tappa 8** di questo file: il titolare cambia subito le 3 password iniziali.
- [ ] F12.2 Consegna al titolare la **Guida per il ristorante** (`documentazione/manuali/Guida_ristorante_utente.docx`).
- [ ] F12.3 Da qui in poi: **Blocco 10 — Manutenzione periodica** (controllo mensile e annuale).

---

## ⭐ Percorso finale: dalle prove alla consegna, con gli esiti attesi

> **📍 Dove sei adesso**
> - ✅ **Tappa 0 — fatta**: chiave di firma, autenticazione Firebase e token GitHub (Blocchi 1–3).
> - ⏳ **Tappa 1 — da fare adesso** 👤 (tu): le prove **1.1 → 1.77** qui sotto, sul ristorante di prova `testVittorio000`. Poi mi mandi l'elenco OK / KO.
> - **Tappa 2** 🤖 (io): correggo i KO e ti preparo APK nuovi; 👤 tu li installi e rifai solo le prove KO.
> - **Tappa 3** 👤🤖 (io, oppure tu dal sito GitHub): porto il codice nuovo su `master`, il ramo da cui GitHub compila le app.
> - **Tappa 4** 👤🤖: io alzo la versione a 1.1.1; tu avvii la compilazione dalla Root e controlli che app e Root si aggiornino da sole, senza disinstallare.
> - **Tappa 5** 👤 (tu, nella console Firebase): regole di sicurezza. Root e ristorante di prova si fanno **subito**, nelle fasi **F2** e **F3** di «🚀 INIZIO FASE FINALE»; qui resta solo `fraBitonti001` (fase **F10**).
> - **Tappa 6** 👤 (tu): installi l'app nuova sui telefoni di `fraBitonti001` (insieme alla Tappa 5).
> - **Tappa 7** 👤 (tu, al ristorante): fissi l'indirizzo IP delle stampanti e le provi.
> - **Tappa 8** 👤 (tu e il Titolare): consegna (il Titolare cambia le password) e poi manutenzione periodica.

Qui trovi **l'ordine completo** di tutto quello che resta da fare, dal 17/11/2026 in poi. Per ogni passo sono indicati il blocco con il dettaglio clic per clic e **cosa deve succedere**. Se succede altro, fermati e mandami uno screenshot (procedura **P10**).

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

👤 = lo fai tu · 🤖 = lo faccio io · 👤🤖 = insieme (ti dico io quando).

### Prima di tutto: cosa sono le "regole" di Firebase
- Ogni database Firebase ha una scheda **Regole** (Realtime Database → Regole). Le regole decidono **chi può leggere e scrivere** i dati.
- **Oggi** i tre database (Root, `testVittorio000`, `fraBitonti001`) hanno questa regola: `{"rules":{".read":true,".write":true}}`. Significa "tutti possono leggere e scrivere tutto".
  - L'indirizzo del database è scritto dentro ogni APK (il file di installazione dell'app). Chi lo trova, senza app e senza password, può leggere le password dei ruoli, gli incassi e le prenotazioni con nomi e telefoni. Può anche **cancellare tutto**.
  - Le password che inserisci nell'app oggi bloccano solo le schermate dell'app, non il database.
- **Le regole nuove le ho già scritte io.** Tu non devi scrivere nulla: copi un file intero e lo incolli al posto del testo attuale (Blocco 6). I dati non cambiano.
  - **Database dei clienti**, file `RistoranteApp_V2\firebase\database.rules.cliente.json`:
    - entra solo un telefono con la nostra app che ha fatto login con una password giusta di un ruolo, non è bloccato e ha la licenza attiva;
    - alcune cose, come password e impostazioni, le può cambiare solo il Titolare;
    - la licenza la cambia solo la Root;
    - la Root entra con il suo account tecnico `console-root@example.com`, che crea da sola.
  - **Database della Root**, file `RistoranteRootApp_V2\firebase\database.rules.root.json`: entri **solo tu**, con il tuo UID (il codice che identifica il tuo utente Firebase; è già inserito).
- ⚠️ Una volta pubblicate le regole, le app **vecchie** (versione 1.0.x) non riescono più a entrare. Per questo prima si installano le app nuove su tutti i telefoni (Tappe 1, 4 e 6) e solo dopo si pubblicano le regole (Tappa 5).

---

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


### Prima di iniziare la Tappa 1

Fai questi controlli **una volta sola**, prima della prova 1.1. Ci vogliono circa 30–60 minuti.

**1. Dispositivi che ti servono**
- [ ] **PC** con **Android Studio** (per l'emulatore, cioè il telefono virtuale **Pixel 10 Pro**) e con un browser (per la console Firebase nella prova 1.15).
- [ ] **Almeno un telefono Android vero**. Serve per le prove con la stampante (1.5–1.8, 1.16, 1.33) e per la prova senza Internet (1.4).
- [ ] (Consigliato) un **secondo telefono vero** o un tablet: così puoi tenere aperti insieme cameriere, schermo di reparto e cassa.
- [ ] (Per le prove 1.5–1.8, 1.16, 1.33) una **stampante termica di rete** accesa, collegata al router del Wi-Fi a cui sono collegati i telefoni.
- Nomi usati nelle prove:
  - **Telefono A** = il cameriere (ruolo **Comanda**) o il **Titolare**;
  - **Telefono B** = lo schermo di reparto (ruolo **Preparazione**) e la **Cassa** (ruolo **Titolare**);
  - **Telefono Root** = il dispositivo dove usi la **Root** (l'app **Gestione ristoranti**); può essere lo stesso Telefono A.
- **Se hai solo un telefono vero + l'emulatore**: Telefono A = **emulatore**, Telefono B = **telefono vero**. Quando una prova chiede un terzo ruolo (per esempio la Cassa mentre B fa da Cucina), cambia ruolo sullo stesso telefono con la procedura **P3** nel punto indicato. Nelle prove con la stampante il cameriere deve essere il **telefono vero**: la prova te lo ricorda.

**2. Accendi l'emulatore**
- [ ] Procedura **P1**: Android Studio → **Device Manager** → ▶ accanto a **Pixel 10 Pro** → aspetta la schermata Home.

**3. Installa le app**
- [ ] **Emulatore**: ci sono già l'app **Ristorante Test** e la Root **Gestione ristoranti**, installate da Android Studio. Per la Tappa 1 vanno bene così: **non** installare nient'altro sull'emulatore.
- [ ] **Telefono vero (A e/o B)**: procedura **P2** con il file `APK_testVittorio000_1.1.0.apk` della cartella `C:\Users\pvittorio\Documents\app personali\APK_PROVA`.
- [ ] **Telefono Root** (solo se la Root non la usi sull'emulatore): procedura **P2** con `RistoranteRootApp_1.1.0.apk`, stessa cartella.
- [ ] Controlla: apri l'app **Ristorante Test**; nella schermata di accesso, in basso, c'è la scritta **Versione 1.1.0**.
- ⚠️ Se durante l'installazione Android dice **"App non installata"** o **"il pacchetto è in conflitto"**, sul telefono c'è una versione firmata in un altro modo: segui la parte finale di **P2** (disinstalla e reinstalla). I dati sono su Firebase e non si perdono: rifarai solo il login.

**4. Annota le password dei ruoli (su carta)**
- [ ] Procedura **P4** (apri la Root sul **Ristorante Test**).
- [ ] Tocca **Impostazioni app** → **Password ruoli**.
- [ ] Leggi i 3 campi **Titolare (Admin e Cassa)**, **Preparazione (Cucina/Griglia/Pizza)**, **Comanda (Camerieri)** e scrivili **su un foglio di carta**. Mai in chat, mai in questo file.
- [ ] **Non** cambiare nulla in questa pagina: tocca **INDIETRO**.
- Da qui in poi, quando una prova dice "la password del Titolare", intende quella che hai scritto sul foglio.

**5. Metti la configurazione di partenza nella Root**
- [ ] Apri il file `piano_test_completo.md` (cartella `documentazione`) ed esegui la **Sezione 0.3** (profilo **C1**, tutte le voci, poi **SALVA MODULI**). È la configurazione da cui partono tutte le prove.
- [ ] Nello stesso file esegui la **Sezione 0.4**: crea il **menu di prova** (Carbonara, Amatriciana, Margherita, Diavola, Tagliata, Hamburger, Bruschetta, Acqua naturale, Coca Cola, Birra media, Calice rosso, Amaro, Tiramisù, Coperto Adulti, Coperto Bambini, Saletta bambini, gli ingredienti Mozzarella, Pancetta, Rucola…). Le prove usano questi nomi.
- [ ] Controlla i reparti delle voci: Root → **Menu completo** → scegli la sezione in **Sezione del menu** → tocca **✎** sulla voce → guarda gli interruttori → **Annulla**. Devono essere così: **Bruschetta** e **Tagliata**, **Costata**, **Hamburger** con **Invia alla Griglia** acceso; **Carbonara**, **Amatriciana**, **Patate al forno**, **Tiramisù** con **Invia in Cucina** acceso; **Acqua naturale** e le altre bevande con tutti gli interruttori spenti. Se una voce è diversa, correggila e tocca **Salva voce**.
- [ ] Controlla nella Root che le **fasce orarie** siano Pranzo **10:00–17:00** e Cena fino alle **04:00**: fuori da questi orari **non si possono aprire tavoli**. Fai le prove tra le 10:00 e le 04:00.
- ℹ️ Molte prove cambiano un'opzione della Root. Il passo **Alla fine** di ogni prova ti dice come rimetterla. Se ti perdi, la procedura **P12** rimette tutto come nella Sezione 0.3.

**6. Stampanti (solo per le prove con la stampante)**
- Nel profilo C1 le stampanti di Cucina, Griglia e Cassa sono **accese nella Root**. Se nell'app non hai ancora scritto l'indirizzo di una stampante, a ogni **INVIA** comparirà la finestra **🖨️ Comanda NON stampata**.
- [ ] **Se hai una stampante**: Telefono vero come **Titolare** (P3) → **Configurazione** → **Stampanti** → card **Cucina** → **Modifica** → **Termica (58/80mm)** → nel campo dell'indirizzo scrivi l'IP della stampante (lo leggi sul foglio di autotest, Blocco 7.1) e la porta `9100` → in basso **SALVA TUTTE** → nella finestra **Salva configurazione stampanti** di nuovo **SALVA TUTTE**. Ripeti per **Griglia** e **Cassa** con lo **stesso** IP (una stampante sola va bene per tutte: leggerai il reparto stampato in cima al foglio).
- [ ] **Se non hai una stampante**: nelle prove che **non** riguardano la stampa, quando compare **🖨️ Comanda NON stampata** tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**. Non è un errore. Per le prove 1.5–1.8, 1.16 e 1.33 scrivi **N/A** (non applicabile).

**7. Come segnare gli esiti**
- Sotto ogni prova ci sono le caselle `- [ ] OK  - [ ] KO`. Metti una `x` in quella giusta (con il Blocco note o a penna sulla copia stampata).
- **OK** = è successo **tutto** quello scritto in ✅ **Deve succedere**. Anche una sola cosa diversa = **KO**.
- Se una prova non si può fare (es. non hai la stampante), scrivi **N/A** accanto a "Note".
- Per ogni KO, **subito**: fai uno screenshot (procedura **P10**) o una foto della stampa, e annota l'**ora** (serve per cercare nei registri della Root, in **Sistema e log**).
- Dopo un KO **continua** con la prova successiva, salvo quando la prova dice di fermarti.

**8. Cosa mandarmi alla fine della Tappa 1**
- Un messaggio con l'elenco di tutte le prove, una per riga, così: `1.1 OK`, `1.2 KO`, `1.5 N/A`…
- Per **ogni KO**: lo screenshot (o la foto della stampa), 2–3 righe su cosa hai fatto e cosa ti aspettavi, e l'ora approssimativa.

---

#### Emulatore o telefono vero?

Ogni prova ha una riga **Dove**:
- 🖥️ si fa tutta sull'**emulatore**;
- 🖥️🖨️ l'app va bene sull'emulatore, ma per controllare il foglio stampato serve una **stampante vera** (prove **1.7**, **1.8**, **1.16**, **1.33**; senza stampante segna **N/A** le parti sulla carta).

Nessuna prova della Tappa 1 richiede per forza un telefono vero. Quando una prova usa **Telefono A** e **Telefono B** puoi usare **due emulatori**: il **Pixel 10 Pro** e il **Pixel 10** (procedura **P1**, al passo 3 scegli il secondo; poi installa le app con **P2**).

### Tappa 1 — Prove funzionali (adesso)
**Dove**: sul telefono di prova, con gli APK di `APK_PROVA` già installati, cliente `testVittorio000`. In alternativa sull'emulatore (le app sono già installate). Le stampanti però vanno provate su un telefono vero.
L'elenco completo è nel Blocco 5 e, riordinato, in `piano_test_completo.md`. Queste sono le prove principali, con gli esiti attesi. Accanto al titolo trovi il codice della stessa prova in `piano_test_completo.md`.

#### 1.1 — Login dei ruoli *(piano: LOG-01, LOG-02)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: solo il **Telefono A**.
- **Prima di iniziare**: hai il foglio con le 3 password (punto 4 di "Prima di iniziare la Tappa 1").
- **Passi**:
  1. Telefono A: apri l'app **Ristorante Test**. Se vedi già la Home, tocca **Esci** in alto a destra → **ESCI**.
  2. Nella schermata **Chi sta usando questo telefono?** tocca **Titolare** → tocca il campo **Inserisci password...** → scrivi la password del Titolare → tocca **ENTRA**.
  3. Se compare **Registrazione operatore**, scrivi `Telefono A` → **SALVA E CONTINUA**.
  4. Guarda la Home: in alto a sinistra e le card al centro.
  5. Tocca **Esci** → **ESCI**.
  6. Tocca **Comanda** → scrivi la password della Comanda → **ENTRA** (se chiede la registrazione, come al passo 3). Guarda la Home.
  7. Tocca **Esci** → **ESCI**.
  8. Tocca **Preparazione** → scrivi la password della Preparazione → **ENTRA**. Guarda la Home.
  9. Tocca **Esci** → **ESCI**.
  10. Tocca **Comanda** → nel campo password scrivi `sbagliata` → **ENTRA**.
- ✅ **Deve succedere**:
  - passo 4: in alto a sinistra **Online · Titolare (Admin)**; al centro le 4 card **Configurazione**, **Gestione**, **Pulizia**, **Report**;
  - passo 6: in alto **Online · Comanda**; si vede solo la card **📋 Comanda** (niente Configurazione, Pulizia, Report);
  - passo 8: in alto **Online · Preparazione**; si vedono solo le card degli schermi di reparto accesi (nel profilo C1: **Cucina** e **Griglia**);
  - passo 10: in alto compare l'avviso **❌ ACCESSO NEGATO** con **Password errata per l'utente 'Comanda'!**; non si entra e l'app **non** si chiude.
- ❌ **Se non succede**: screenshot (P10) della schermata sbagliata; annota quale ruolo. Prosegui con la prova 1.2.
- **Alla fine**: entra di nuovo come **Comanda** con la password giusta (procedura **P3**): serve per la prova 1.2.
- [ ] OK  - [ ] KO   Note: ______

#### 1.2 — Tavolo da 2 telefoni *(piano: COM-27)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; un **secondo dispositivo** come **Comanda** (il Telefono B, oppure l'emulatore se A è un telefono vero). Telefono B (o il terzo dispositivo) come **Preparazione** sullo schermo **Cucina**, se ce l'hai.
- **Prima di iniziare**: profilo C1 (Sezione 0.3). Nessun tavolo 12 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 12** con **2** adulti (bambini 0, saletta 0).
  2. Secondo dispositivo: procedura **P3** come **Comanda** → tocca **Comanda** → nella fila dei numeri in alto tocca **12** (il tavolo appena aperto).
  3. Telefono A: procedura **P7**: sezione **Primi** → **+** accanto a **Carbonara** una volta → **CONFERMA 1 PIATTO**. **Non** inviare ancora.
  4. Secondo dispositivo: procedura **P7**: sezione **Secondi** → **+** accanto a **Tagliata** una volta → **CONFERMA 1 PIATTO**. **Non** inviare ancora.
  5. Guarda il riquadro **Da inviare** su tutti e due i dispositivi.
  6. Telefono A: tocca **INVIA** in basso a destra (la scritta dice quanti piatti invia).
  7. Secondo dispositivo: aggiungi **1 Amatriciana** (sezione **Primi**) → **CONFERMA 1 PIATTO** → **INVIA**.
  8. Guarda il tavolo 12 su tutti e due i dispositivi e, se l'hai, lo schermo **Cucina** (procedura **P8**).
- ✅ **Deve succedere**:
  - al passo 5 su **tutti e due** i dispositivi ci sono sia la Carbonara sia la Tagliata;
  - alla fine nel tavolo 12 ci sono **tutti e 3** i piatti (Carbonara, Tagliata, Amatriciana) su tutti e due i dispositivi: nessuno sparisce e nessuno è doppio;
  - sullo schermo Cucina compaiono tutti i piatti inviati (nel profilo C1 "Tutto a entrambi i reparti", anche la Tagliata).
- ❌ **Se non succede**: screenshot del tavolo 12 su **entrambi** i dispositivi, con l'ora.
- **Alla fine**: chiudi il conto del tavolo 12 con la procedura **P9** (Titolare, su un qualsiasi dispositivo).
- [ ] OK  - [ ] KO   Note: ______

#### 1.3 — Chiusura conto *(piano: CAS-12, REP-07)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B prima come **Preparazione** sullo schermo **Cucina**, poi come **Titolare** per la **Cassa** (cambi ruolo con **P3** al passo 5). Se hai un terzo dispositivo, usalo per la Cassa e lascia B sulla Cucina.
- **Prima di iniziare**: profilo C1. Nessun tavolo 13 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 13** con **2** adulti.
  2. Telefono A: procedura **P7**: **1 Carbonara** (sezione **Primi**) → **CONFERMA 1 PIATTO** → **INVIA**. Resta sulla pagina del tavolo 13: **non** uscire.
  3. Telefono B: procedura **P8** → **Cucina** → scheda **Per tavolo** → nella card **T 13** tocca la riga della Carbonara (si spunta) → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
  4. Telefono B: scheda **Storico**: c'è la riga **✔ T 13 · Ordine iniziale** con la Carbonara.
  5. Telefono B: procedura **P3** come **Titolare** (oppure usa il terzo dispositivo).
  6. Telefono B: procedura **P9** sul **tavolo 13**, mentre il Telefono A è ancora sulla pagina del tavolo 13.
  7. Guarda il Telefono A per 30 secondi.
  8. Telefono A: procedura **P6** per aprire **di nuovo il tavolo 13** con **2** adulti → **1 Carbonara** → **CONFERMA 1 PIATTO** → **INVIA**.
  9. Telefono B: procedura **P3** come **Preparazione** → **P8** → **Cucina** → guarda **Per tavolo** e **Storico**.
- ✅ **Deve succedere**:
  - al passo 7 il tavolo 13 sparisce dal Telefono A (dai numeri in alto) e **non ricompare** da solo;
  - al passo 8 il tavolo 13 si apre normalmente, come nuovo;
  - al passo 9 la nuova Carbonara del tavolo 13 è **da fare** in **Per tavolo** (non risulta già "fatta"); nello **Storico** non c'è più la riga vecchia del tavolo 13.
- ❌ **Se non succede**: screenshot del Telefono A dopo la chiusura e dello schermo Cucina, con l'ora.
- **Alla fine**: chiudi il conto del tavolo 13 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.4 — Senza Internet *(piano: NET-01)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A = **telefono vero** come **Comanda**; Telefono B (o l'emulatore) come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo C1. Nessun tavolo 14 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 14** con **2** adulti.
  2. Telefono B: procedura **P8** → **Cucina** → scheda **Per tavolo**.
  3. Telefono A: scorri dall'alto verso il basso per aprire la tendina delle impostazioni rapide → attiva **Modalità aereo** (icona dell'aereo). Così si spengono sia il Wi-Fi sia i dati mobili. Se il Wi-Fi si riaccende da solo, toccalo per spegnerlo.
  4. Telefono A: guarda in alto a sinistra la scritta dello stato.
  5. Telefono A: procedura **P7**: **1 Carbonara** → **CONFERMA 1 PIATTO** → **INVIA**. Se compare **🖨️ Comanda NON stampata** (senza rete la stampante non si raggiunge) tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**.
  6. Telefono B: guarda lo schermo Cucina per 1 minuto.
  7. Telefono A: disattiva **Modalità aereo** e controlla che il Wi-Fi si ricolleghi.
  8. Telefono B: guarda lo schermo Cucina per 1 minuto.
- ✅ **Deve succedere**:
  - al passo 4 lo stato non è più **Online**; l'app non si chiude;
  - al passo 6 la Carbonara del tavolo 14 **non** è ancora in Cucina (è normale: il telefono è senza rete);
  - al passo 8, entro pochi secondi dal ritorno della rete, la Carbonara del tavolo 14 compare in Cucina, **una sola volta** (non doppia); sul Telefono A lo stato torna **Online**.
- ❌ **Se non succede**: screenshot dei due telefoni dopo 2 minuti dal ritorno della rete, con l'ora.
- **Alla fine**: controlla che sul Telefono A la **Modalità aereo** sia spenta. Chiudi il conto del tavolo 14 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.5 — Stampante non disponibile *(piano: STA-14)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **telefono vero** come **Titolare** (per impostare la stampante), poi come **Comanda**; Telefono B (o l'emulatore) come **Preparazione** sullo schermo **Griglia**.
- **Prima di iniziare**: profilo C1 (Stampante griglia **accesa** nella Root). Nessun tavolo 15 aperto. Annota su carta l'indirizzo che c'è adesso nella stampante **Griglia** dell'app (ti serve per rimetterlo).
- **Passi**:
  1. Telefono vero: procedura **P3** come **Titolare** → **Configurazione** → **Stampanti** → card **Griglia** → **Modifica**.
  2. Scegli **Termica (58/80mm)**. Nel campo dell'indirizzo (sotto **Indirizzo IP Wi-Fi / LAN e Porta**) scrivi `192.168.1.250` e come porta `9100`. È un indirizzo dove non c'è nessuna stampante. (In alternativa lascia l'IP della stampante vera e **spegnila**.)
  3. Tocca **SALVA TUTTE** in basso → nella finestra **Salva configurazione stampanti** tocca di nuovo **SALVA TUTTE**.
  4. Telefono B: procedura **P8** → **Griglia** → scheda **Per tavolo**.
  5. Telefono vero: procedura **P3** come **Comanda** → procedura **P6** per aprire il **tavolo 15** con **2** adulti → procedura **P7**: **1 Tagliata** (sezione **Secondi**) → **CONFERMA 1 PIATTO** → **INVIA**.
  6. Aspetta fino a 20 secondi e guarda la finestra che compare sul telefono vero.
  7. Senza toccare nulla sul telefono vero, guarda lo schermo Griglia sul Telefono B.
  8. Telefono vero: **non chiudere** la finestra e passa subito alla prova 1.6.
- ✅ **Deve succedere**:
  - compare **una sola** finestra intitolata **🖨️ Comanda NON stampata**, con la frase **L'ordine è già stato inviato ed è visibile sugli schermi.**;
  - nella finestra c'è la causa (per esempio **La stampante non risponde**) con i passi per risolvere;
  - in basso ci sono i pulsanti **🔄 RIPROVA**, **✍️ PROSEGUI SENZA STAMPARE** e, se hai configurato un'altra stampante (es. Cucina), **🖨️ STAMPA SU ALTRA STAMPANTE**;
  - al passo 7 la Tagliata del tavolo 15 è **già** sullo schermo Griglia, anche se non hai ancora scelto nulla nella finestra.
- ❌ **Se non succede**: screenshot della finestra (o dell'errore) e dello schermo Griglia.
- **Alla fine**: si prosegue nella prova 1.6 (lì rimetti l'indirizzo giusto).
- [ ] OK  - [ ] KO   Note: ______

#### 1.6 — Prosegui senza stampare *(piano: STA-17)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: come nella prova 1.5.
- **Prima di iniziare**: la finestra **🖨️ Comanda NON stampata** della prova 1.5 è ancora aperta. Se l'hai chiusa, rifai i passi 5–6 della prova 1.5 con il **tavolo 16**.
- **Passi**:
  1. Telefono vero: nella finestra tocca **✍️ PROSEGUI SENZA STAMPARE**.
  2. Leggi la finestra di conferma **Proseguire senza stampare?** e tocca **SÌ, PROSEGUO**.
  3. Guarda il messaggio che compare in alto e la parte alta della pagina del tavolo.
  4. Tocca la riga grigia **🖨️ … stampa in attesa — tocca per vedere la coda** (oppure tocca l'icona **🖨️** con i pallini in alto → **📋 CODA RISTAMPE**).
- ✅ **Deve succedere**:
  - al passo 2 la finestra di conferma dice che la comanda **NON** è stata stampata in Griglia e che dovrai comunicarla o trascriverla a penna;
  - dopo **SÌ, PROSEGUO** nessun errore e l'app resta aperta; compare il messaggio **✍️ Comanda Griglia da comunicare a voce o a penna. È nella coda di ristampa.**;
  - al passo 4 nella coda c'è la comanda del tavolo 15 (o 16) per la Griglia.
- ❌ **Se non succede**: screenshot della finestra o del messaggio.
- **Alla fine**:
  1. Titolare (P3) → **Configurazione** → **Stampanti** → card **Griglia** → **Modifica** → rimetti l'indirizzo che avevi annotato (o riaccendi la stampante) → **SALVA TUTTE** → nella finestra di conferma di nuovo **SALVA TUTTE**.
  2. Chiudi il conto del tavolo 15 (e 16) con la procedura **P9**: i lavori in coda di quel tavolo spariscono da soli.
- [ ] OK  - [ ] KO   Note: ______

#### 1.7 — Pausa e deviazione *(piano: STA-18)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Titolare** e poi come **Comanda**.
- **Prima di iniziare**: profilo C1. Le stampanti **Griglia** e **Cucina** hanno un indirizzo nell'app (anche lo stesso IP della stampante vera). Nessun tavolo 17 aperto.
- **Passi**:
  1. Telefono vero: procedura **P3** come **Titolare** → **Gestione** → **Comanda**.
  2. In alto tocca l'icona **🖨️** con i pallini colorati: si apre la finestra **🖨️ Stampanti**.
  3. Nella card **Griglia** tocca **Pausa** → nella finestra **Pausa stampante Griglia** lascia il motivo `Carta finita` → **METTI IN PAUSA**.
  4. Procedura **P6** per aprire il **tavolo 17** con **2** adulti → procedura **P7**: **1 Tagliata** → **CONFERMA 1 PIATTO** → **INVIA**.
  5. Guarda cosa compare (finestre, messaggi, pallini in alto).
  6. Tocca di nuovo **🖨️** → card **Griglia** → **Devia…** → nella finestra **Devia Griglia su…** tocca **Cucina**.
  7. Aggiungi **1 Hamburger** (sezione **Panini**) → **CONFERMA 1 PIATTO** → **INVIA**.
  8. Guarda la stampante.
  9. Tocca **🖨️** → card **Griglia** → **Attiva** → **CHIUDI**.
  10. Procedura **P3** come **Comanda** → **Comanda** → tocca **🖨️** in alto.
- ✅ **Deve succedere**:
  - passo 5: **nessuna** finestra di errore e nessun tentativo di stampa; c'è il riquadro giallo **⏸️ Stampante Griglia in pausa: la comanda è sugli schermi e nella coda di ristampa.** e accanto al pallino della Griglia il simbolo **⏸**;
  - passo 7–8: la comanda della Griglia esce sulla stampante della **Cucina**, con l'intestazione **GRIGLIA → stampato su …**; in alto c'è il riquadro **↪ Stampe Griglia deviate su Cucina.** e il simbolo **↪** sul pallino;
  - passo 10: con il ruolo Comanda la finestra **🖨️ Stampanti** **non** ha i pulsanti Attiva / Pausa / Devia… e dice **Solo il Titolare può mettere in pausa o deviare una stampante.**
- ❌ **Se non succede**: screenshot della finestra Stampanti e foto della stampa.
- **Alla fine**: controlla che la Griglia sia **▶️ Attiva** (passo 9). Chiudi il conto del tavolo 17 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.8 — Prova connessione IP *(piano: STA-03)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Titolare**, collegato al Wi-Fi a cui è collegata la stampante.
- **Prima di iniziare**: stampante di rete accesa; conosci il suo IP (foglio di autotest, Blocco 7.1).
- **Passi**:
  1. Telefono vero: procedura **P3** come **Titolare** → **Configurazione** → **Stampanti** → card **Cucina** → **Modifica** → **Termica (58/80mm)**.
  2. Scrivi l'IP della stampante vera e la porta `9100`.
  3. Tocca **🔌 Prova connessione** e aspetta qualche secondo.
  4. Leggi la finestra → **CHIUDI**.
  5. Spegni la stampante (oppure scrivi l'IP `192.168.1.250`) → tocca di nuovo **🔌 Prova connessione** e aspetta fino a 20 secondi.
  6. Leggi la finestra → **CHIUDI**.
- ✅ **Deve succedere**:
  - passo 4: finestra **✅ Stampante raggiungibile** con il tempo di risposta (es. "Risponde in 35 ms") e lo stato della carta;
  - passo 6: finestra **❌ Stampante non raggiungibile** con la spiegazione di cosa controllare, il pulsante **🔎 CERCA STAMPANTI IN RETE** e **CHIUDI**; l'app **non** si blocca e non si chiude.
- ❌ **Se non succede**: screenshot delle due finestre.
- **Alla fine**: riaccendi la stampante, rimetti l'IP giusto e tocca **SALVA TUTTE** → di nuovo **SALVA TUTTE** nella conferma (se avevi cambiato l'IP).
- [ ] OK  - [ ] KO   Note: ______

#### 1.9 — Reparto Pizza *(piano: COM-23 nel profilo C7, REP-04)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** (schermo **Pizza**, poi **Cucina**); **Telefono Root**.
- **Prima di iniziare**:
  - profilo C1;
  - nella Root → **Menu completo** → sezione **Pizze** → **Margherita** deve avere **Va al reparto pizza** acceso e **Invia in Cucina** / **Invia alla Griglia** spenti. Se non è così, fai prima la prova **1.18** (sposta le pizze in pizzeria) e poi torna qui.
  - Nessun tavolo 19 aperto.
- **Passi**:
  1. Telefono Root: procedura **P5**: **Reparti e smistamento** → accendi **+ Reparto Pizza** → controlla che sotto **Pizza** siano accesi **Schermo pizza** e **Stampante pizza** → **SALVA MODULI**.
  2. Telefono A e Telefono B: procedura **P11** (chiudi e riapri l'app).
  3. Telefono A: procedura **P6** per aprire il **tavolo 19** con **2** adulti → procedura **P7**: **1 Margherita** (sezione **Pizze**) e **1 Carbonara** (sezione **Primi**) → **INVIA**. (Se non hai configurato la stampante Pizza nell'app compare **🖨️ Comanda NON stampata** per la Pizza: tocca **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**.)
  4. Telefono B: procedura **P8** → **Pizza** → guarda la card **T 19**.
  5. Telefono B: torna indietro → **Cucina** → guarda la card **T 19**.
  6. Se hai la stampante: guarda i fogli usciti.
- ✅ **Deve succedere**:
  - passo 4: sullo schermo Pizza c'è **solo** la Margherita (niente Carbonara);
  - passo 5: in Cucina c'è la Carbonara e **non** c'è la Margherita;
  - passo 6: la Margherita esce **solo** sul foglio della Pizza; la Carbonara sul foglio della Cucina (e, con "Tutto a entrambi i reparti" del profilo C1, anche su quello della Griglia: è normale).
- ❌ **Se non succede**: screenshot dei due schermi.
- **Alla fine**:
  1. Chiudi il conto del tavolo 19 con la procedura **P9**.
  2. Se continui con le prove 1.10–1.17 senza la Pizza: procedura **P5**: **Reparti e smistamento** → spegni **+ Reparto Pizza** → **SALVA MODULI**. (Le prove 1.18 e 1.28 la riaccendono.)
- [ ] OK  - [ ] KO   Note: ______

#### 1.10 — Produzione *(piano: REP-03)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo C1 (Rimozione ingredienti accesa; la Carbonara ha l'ingrediente Pancetta, Sezione 0.4). Nessun tavolo 20, 21, 22 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 20** con **2** adulti → **P7**: **1 Carbonara** → **CONFERMA 1 PIATTO** → **INVIA**.
  2. Telefono A: procedura **P6** per aprire il **tavolo 21** con **2** adulti → sezione **Primi** → **+** accanto a **Carbonara** → nella riga in basso tocca **− Ingrediente** → nella finestra tocca **+** accanto a **− senza Pancetta** → **FATTO** → **CONFERMA 1 PIATTO** → **INVIA**.
  3. Telefono A: procedura **P6** per aprire il **tavolo 22** con **2** adulti → **P7**: **1 Carbonara** → **CONFERMA 1 PIATTO** → **INVIA**.
  4. Telefono B: procedura **P8** → **Cucina** → scheda **Produzione** → tocca il filtro **Tutte**.
  5. Guarda la card della Carbonara.
  6. Nella card, sotto, tocca **✔ FATTE 3** → nella finestra **✔ carbonara: fatte 3?** tocca **✔ FATTE 3**.
  7. Tocca la scheda **Per tavolo** e poi la scheda **Storico**.
- ✅ **Deve succedere**:
  - passo 5: **una sola** card **3 × CARBONARA**, con il totale diviso per variazione: **2 normali** e **1** con la Pancetta tolta (scritta come **− Pancetta** o simile); sotto, i chip dei tavoli (T20, T21, T22) con i minuti di attesa;
  - passo 6: la finestra dice che segna 3 porzioni partendo dai tavoli che aspettano da più tempo; dopo la conferma compare **✔ 3 × carbonara spostati nello Storico!**;
  - passo 7: in **Per tavolo** le Carbonare dei tavoli 20, 21, 22 **non** ci sono più; nello **Storico** ci sono tutte e tre.
- ❌ **Se non succede**: screenshot della scheda Produzione prima e dopo.
- **Alla fine**: chiudi i conti dei tavoli 20, 21 e 22 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.11 — Chiama portata *(piano: COM-26)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: profilo C1 (**Chiamata sugli schermi** accesa). Nessun tavolo 23 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 23** con **2** adulti.
  2. Procedura **P7**: **1 Bruschetta** (sezione **Antipasti**, portata **P1**), **1 Carbonara** (**Primi**, **P2**), **1 Tagliata** (**Secondi**, **P3**) → **INVIA**.
  3. Telefono A: sopra il riquadro dell'invio tocca il pulsante arancione **📣 Chiama portata o piatti**.
  4. Nella finestra **📣 Chiama · Tavolo 23** tocca il pulsante **P2 · Primi**.
  5. Telefono B: procedura **P8** → **Cucina** → scheda **Produzione** → filtro **● Da fare ora**.
- ✅ **Deve succedere**:
  - passo 4: sul Telefono A compare il messaggio **📣 Tavolo 23: 1° chiamata (portata P2)**;
  - passo 5: in **● Da fare ora** c'è la Carbonara del tavolo 23 con il simbolo **📣**; la Bruschetta (P1, non ancora fatta) c'è ma **senza** 📣; la Tagliata (P3) non è tra quelle da fare ora.
- ❌ **Se non succede**: screenshot della finestra della chiamata e della scheda Produzione.
- **Alla fine**: chiudi il conto del tavolo 23 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.12 — Root, pagine *(piano: ROOT-NAV-01, ROOT-MOD-01)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**.
- **Prima di iniziare**: nessuna.
- **Passi**:
  1. Procedura **P4** (Root sul Ristorante Test).
  2. Tocca **Impostazioni app** → **Moduli**. Apri e chiudi ogni sezione toccandone il titolo: **Reparti e smistamento**, **Cassa**, **Funzioni, prenotazioni e carni**, **Scontrino, logo e QR**, **Sezioni del menu**, **Ordine delle sezioni**, **Formato comande**, **Report e grafici**. Tocca **INDIETRO**.
  3. Tocca **Password ruoli** (guarda e **non** cambiare nulla) → **INDIETRO**.
  4. Tocca **Telefoni e turni** → **INDIETRO**.
  5. Tocca **Stampanti** → **INDIETRO** → **INDIETRO** (torni alle 4 card del ristorante).
  6. Tocca **Menu completo** → **INDIETRO**. Tocca **Importa da file** (la pagina dei file CSV / XLS) → **INDIETRO**. Tocca **Licenza e APK** → **INDIETRO**.
  7. Torna alla Home della Root (tocca **INDIETRO** finché vedi le card **Ristoranti clienti**, **Cloud APK e rilascio**, **Sistema e log**). Tocca **Cloud APK e rilascio** → **INDIETRO**. Tocca **Sistema e log** → **INDIETRO**.
  8. Prova di salvataggio: procedura **P5**: **Report e grafici** → spegni **Grafici nei report** → **SALVA MODULI**.
  9. Torna alla Home della Root, rientra nel ristorante (**P4**) → **Impostazioni app** → **Moduli** → **Report e grafici**.
- ✅ **Deve succedere**:
  - ogni pagina si apre senza errori e senza chiudere la Root; in alto il percorso (es. **‹ Home › Ristorante Test › Impostazioni › Moduli**) corrisponde alla pagina; **INDIETRO** torna alla pagina precedente;
  - passo 8: compare **✅ Configurazione salvata sul Firebase di Ristorante Test!**;
  - passo 9: **Grafici nei report** è ancora **spento** (il dato è rimasto).
- ❌ **Se non succede**: screenshot della pagina che non si apre o del valore sbagliato.
- **Alla fine**: procedura **P5**: **Report e grafici** → riaccendi **Grafici nei report** → **SALVA MODULI**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.13 — Root, campi cliente *(piano: ROOT-CLI-01)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**.
- **Prima di iniziare**: nessuna.
- **Passi**:
  1. Procedura **P4** → tocca **Licenza e APK**.
  2. Guarda la card **Identità, JSON e logo**: la riga **Titolare: …** e sotto **ID: …**.
  3. Solo se un campo è vuoto (vedi **--**): tocca **Modifica dati, JSON e logo** → compila i campi vuoti (nome e cognome del titolare, nome dell'app) → tocca **Salva e sincronizza**.
- ✅ **Deve succedere**:
  - la riga dice **Titolare: <nome e cognome>** e **ID: testVittorio000**, senza **--**;
  - se hai dovuto compilare: dopo **Salva e sincronizza** i campi restano pieni anche uscendo e rientrando. È normale doverli compilare una volta: prima alcuni valori erano scritti fissi nel codice.
- ❌ **Se non succede**: screenshot della card.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO   Note: ______

#### 1.14 — Root, token *(piano: ROOT-APK-01)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**.
- **Prima di iniziare**: nessuna. ⚠️ In questa prova **non** toccare **AVVIA BUILD**: prima dell'unione su `master` (Tappa 3) GitHub compilerebbe il codice vecchio.
- **Passi**:
  1. Apri la Root → nella Home tocca **Cloud APK e rilascio**.
  2. Guarda la card **Repository GitHub**: la riga dello stato del token.
  3. Tocca **Leggi da GitHub** e aspetta qualche secondo.
  4. Guarda l'elenco **Clienti e APK**.
- ✅ **Deve succedere**:
  - passo 2: **Token attivo · ••••••••xxxx** (solo le ultime cifre in chiaro, le altre nascoste);
  - passo 4: compaiono i **2 clienti** (`fraBitonti001` e `testVittorio000`, con la scritta **2 di 2 clienti mostrati**), senza messaggi di errore.
- ❌ **Se non succede**: screenshot dell'errore (in rosso o nel messaggio in basso).
- **Alla fine**: niente da rimettere. Non premere **AVVIA BUILD**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.15 — Account tecnico *(piano: ROOT-CLI-07)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root** e **PC** con il browser.
- **Prima di iniziare**: nella Root hai aperto almeno una volta il Ristorante Test (procedura **P4**): è in quel momento che la Root crea l'account tecnico.
- **Passi**:
  1. Sul PC apri https://console.firebase.google.com ed entra con l'account Google proprietario dei progetti.
  2. Clicca la card del progetto **ristorante-test-1**.
  3. Nel menu a sinistra clicca **Build** (o **Crea**) → **Authentication**.
  4. Clicca la scheda **Utenti** (Users).
  5. Cerca nella colonna **Identificatore** (Identifier) l'indirizzo `console-root@example.com`.
- ✅ **Deve succedere**: nell'elenco c'è l'utente `console-root@example.com`.
- ❌ **Se non succede**: rifai la procedura **P4** sul telefono, aspetta 10 secondi, ricarica la pagina del browser (tasto **F5**). Se ancora non c'è, screenshot della pagina Utenti.
- **Alla fine**: **non** cancellare né modificare quell'utente. Chiudi la scheda del browser.
- [ ] OK  - [ ] KO   Note: ______

#### 1.16 — Stampa € (Fase 10) *(piano: STA-05)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Titolare**.
- **Prima di iniziare**: stampante termica di rete accesa; il suo IP è già nella stampante **Cucina** dell'app ("Prima di iniziare la Tappa 1", punto 6).
- **Passi**:
  1. Telefono vero: procedura **P3** come **Titolare** → **Configurazione** → **Stampanti** → card **Cucina** → **Modifica**.
  2. Cerca la casella **Stampa € e lettere accentate (à è ì ò ù)** e controlla che sia **spuntata**.
  3. Tocca la **ℹ️** a destra della casella → leggi la finestra **€ e lettere accentate** → **HO CAPITO**.
  4. Tocca **SALVA TUTTE** in basso → nella finestra **Salva configurazione stampanti** di nuovo **SALVA TUTTE** (va bene anche se non hai cambiato nulla).
  5. Nella card **Cucina** tocca **Stampa di prova** e aspetta il foglio (e la finestra **✅ Stampa di prova Cucina** → **HO CAPITO**).
  6. Sul foglio cerca la riga che inizia con **Caratteri:**.
- ✅ **Deve succedere**:
  - passo 3: la spiegazione dice di lasciarla accesa, di guardare la riga «Caratteri» della stampa di prova e di spegnerla solo se escono simboli strani (allora le lettere escono con l'apostrofo, es. a' e', ed € come «EUR»);
  - passo 6: la riga è **Caratteri: àèéìòù ÀÈÉ € 12,50**, con **€** e tutte le lettere accentate scritte giuste.
- ❌ **Se non succede**: foto del foglio (soprattutto della riga Caratteri) e marca/modello della stampante.
- **Alla fine**: lascia la casella **spuntata** (salvo che la riga Caratteri esca sbagliata: in quel caso toglila, tocca **SALVA TUTTE** → di nuovo **SALVA TUTTE**, e scrivimelo).
- [ ] OK  - [ ] KO   Note: ______

#### 1.17 — Reparti Root (Fase 10) *(piano: ROOT-MOD-03, ultimo punto)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root** (meglio se è un telefono stretto; ripetila anche sull'emulatore se puoi).
- **Prima di iniziare**: nessuna.
- **Passi**:
  1. Procedura **P4** → **Impostazioni app** → **Moduli**.
  2. Tocca il titolo **Reparti e smistamento** per aprirlo.
  3. Guarda i 4 pulsanti dei reparti in alto.
- ✅ **Deve succedere**: i 4 pulsanti sono su **2 righe**: sopra **Solo cucina** e **Solo griglia**, sotto **Cucina + griglia** e **Solo pizza**. Nessuna scritta è tagliata o va a capo a metà parola.
- ❌ **Se non succede**: screenshot della sezione.
- **Alla fine**: tocca **INDIETRO** senza salvare (non hai cambiato nulla).
- [ ] OK  - [ ] KO   Note: ______

#### 1.18 — Sposta voci in pizzeria (Fase 10) *(piano: ROOT-MOD-06)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**; Telefono A come **Comanda** e Telefono B come **Preparazione** per il controllo finale.
- **Prima di iniziare**:
  - profilo C1 (Pizza **spenta**);
  - nella Root → **Menu completo** → **Sezione del menu**: **Pizze** → tocca **✎** su **Margherita** e annota su carta quali interruttori sono accesi (**Invia in Cucina**, **Invia alla Griglia**, **Va al reparto pizza**); fai lo stesso per **Diavola**; poi **Annulla**. Ti serve per rimettere tutto com'era.
  - Nessun tavolo 18 aperto.
- **Passi**:
  1. Procedura **P5**: **Reparti e smistamento** → tocca **Sposta voci in pizzeria…** **prima** di accendere la Pizza.
  2. Leggi la finestra → **HO CAPITO**.
  3. Accendi **+ Reparto Pizza** → **SALVA MODULI** → **SÌ, SALVA ORA** → aspetta **✅ Configurazione salvata sul Firebase di Ristorante Test!**.
  4. Riapri **Reparti e smistamento** e tocca **Sposta voci in pizzeria…**.
  5. Guarda l'elenco nella finestra **Sposta voci in pizzeria**.
  6. Lascia spuntata solo **Pizze** → tocca **AVANTI**.
  7. Nella finestra **Confermi lo spostamento?** leggi il riepilogo → tocca **SÌ, SPOSTA**.
  8. Leggi la finestra **Voci spostate in pizzeria** → **OK**.
  9. Torna alle card del ristorante → **Menu completo** → **Pizze** → tocca **✎** su **Margherita** e guarda gli interruttori → **Annulla**.
  10. Telefono A e B: procedura **P11**. Telefono A: procedura **P6** per aprire il **tavolo 18** con **2** adulti → **P7**: **1 Margherita** e **1 Carbonara** → **INVIA** (se compare **🖨️ Comanda NON stampata** per la Pizza: **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**).
  11. Telefono B: procedura **P8** → schermo **Pizza**, poi schermo **Cucina**.
- ✅ **Deve succedere**:
  - passo 2: finestra **Reparto Pizza non ancora salvato**, che chiede di attivare "+ Reparto Pizza" e premere SALVA MODULI;
  - passo 5: l'elenco delle sezioni con il numero di voci (es. **Pizze · 2 voci**), con **Pizze già spuntata**; bevande, coperti e ingredienti **non** ci sono;
  - passo 7: il riepilogo dice che le voci andranno **SOLO** in pizzeria (Va al reparto pizza = SÌ, Invia in Cucina = NO, Invia alla Griglia = NO);
  - passo 8: **Voci spostate in pizzeria** con il numero di voci aggiornate;
  - passo 9: **Va al reparto pizza** acceso, **Invia in Cucina** e **Invia alla Griglia** spenti;
  - passo 11: la Margherita è **solo** sullo schermo Pizza; in Cucina c'è solo la Carbonara.
- ❌ **Se non succede**: screenshot della finestra o dell'interruttore sbagliato.
- **Alla fine**:
  1. Chiudi il conto del tavolo 18 con la procedura **P9**.
  2. Se fai subito anche le prove 1.9 e 1.28 lascia così; altrimenti procedura **P5**: **Reparti e smistamento** → spegni **+ Reparto Pizza** → **SALVA MODULI**.
  3. Quando spegni la Pizza: Root → **Menu completo** → **Pizze** → **✎** su **Margherita** e su **Diavola** → rimetti gli interruttori come li avevi annotati → **Salva voce**. (Con la Pizza spenta, una pizza che ha acceso solo "Va al reparto pizza" non arriverebbe a nessun reparto.)
- [ ] OK  - [ ] KO   Note: ______

#### 1.19 — Pulizia report (Fase 10) *(piano: RPT-07, RPT-08)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: solo sul ristorante di prova. ⚠️ I dati dei report più vecchi di 30 giorni verranno cancellati davvero (non tornano). Annota su carta quanti conti chiusi ci sono in **Gestione** → **Cassa** → **Storico** → **Tutti**.
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Report** → **Report cibi e bevande più consumati**.
  2. Scorri in fondo e tocca **PULISCI MEMORIA**.
  3. Guarda la finestra: la frase in alto e le 3 scelte.
  4. Tocca **🧹 Pulisci più vecchi di 30 giorni** → nella finestra **Pulire i dati più vecchi di 30 giorni?** tocca **SÌ, PULISCI**.
  5. Guarda i report: **Report cibi e bevande più consumati** (scheda **Sempre**) e **Report presenze e ricavi**.
  6. Torna alla Home → **Gestione** → **Cassa** → scheda **Storico** → **Tutti**: conta i conti.
  7. Torna in **Report** → **Report cibi e bevande più consumati** → **PULISCI MEMORIA** → tocca **🗑️ Azzera tutto**.
  8. Nella finestra **Azzerare tutto?** tocca **CONTINUA**.
  9. Nella seconda finestra **Ultima conferma** tocca **ANNULLA** (così non cancelli i report).
- ✅ **Deve succedere**:
  - passo 3: **nessuna casella da spuntare**; la frase dice che cancella i dati dei report (cibi, bevande, presenze e incassi) e che **lo storico conti e le prenotazioni non vengono toccati**; le scelte sono **🧹 Pulisci più vecchi di 60 giorni**, **🧹 Pulisci più vecchi di 30 giorni**, **🗑️ Azzera tutto**;
  - passo 5: spariscono solo i giorni più vecchi di 30; quelli degli ultimi 30 giorni ci sono ancora;
  - passo 6: lo **Storico** della Cassa ha lo **stesso numero** di conti di prima;
  - passi 8–9: **Azzera tutto** chiede **due** conferme (**Azzerare tutto?** e **Ultima conferma**); con **ANNULLA** non si cancella nulla.
- ❌ **Se non succede**: screenshot delle finestre e del report.
- **Alla fine**: niente da rimettere (i dati vecchi cancellati non tornano: è il ristorante di prova).
- [ ] OK  - [ ] KO   Note: ______

#### 1.20 — Coperto e Saletta (Fase 10) *(piano: MEN-05)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: profilo C1 (Coperto bambini e Saletta baby sitter accesi). **Nessun tavolo aperto** (togli prima i coperti, poi li rimetti). Nel menu ci sono **Coperto Adulti 2,00**, **Coperto Bambini 1,00**, **Saletta bambini 5,00** (Sezione 0.4).
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Configurazione** → **Menu e prezzi**.
  2. Nella fila delle schede in alto scorri fino a **Coperto** e toccala. Guarda la parte bassa della pagina.
  3. Tocca **Coperto Bambini** → in alto tocca **🗑️** → conferma l'eliminazione.
  4. Guarda la scheda **Coperto**.
  5. Tocca la riga gialla **👶 Coperto bambini** → nel modulo **Nuovo coperto** il nome è già **Coperto Bambini**: scrivi il prezzo `1,00` → **SALVA**.
  6. Tocca la scheda **Saletta**. Tocca **Saletta bambini** → **🗑️** → conferma.
  7. Guarda la scheda **Saletta**.
  8. Tocca la riga gialla **🧸 Saletta bambini** → nel modulo **Nuova saletta** scrivi il nome `Saletta bambini` e il prezzo `5,00` → **SALVA**.
- ✅ **Deve succedere**:
  - in **Coperto** e **Saletta** non c'è il pulsante **+ NUOVO PIATTO**;
  - passo 4: compare la riga gialla **👶 Coperto bambini** con a destra **⚠️ non impostato · tocca**;
  - passo 5: toccandola si apre il modulo per inserire il prezzo; dopo **SALVA** la riga gialla sparisce e c'è di nuovo **Coperto Bambini € 1,00**;
  - passo 7: compare la riga gialla **🧸 Saletta bambini · ⚠️ non impostato · tocca**; dopo il passo 8 sparisce e c'è di nuovo la voce.
- ❌ **Se non succede**: screenshot della scheda.
- **Alla fine**: controlla che ci siano **Coperto Adulti 2,00**, **Coperto Bambini 1,00** e **Saletta bambini 5,00**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.21 — Apri nuovo tavolo (Fase 10) *(piano: TAV-01, TAV-02, TAV-03)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** (Cassa); **Telefono Root** per il passo 7.
- **Prima di iniziare**: profilo C1 (Coperto bambini e Saletta accesi). Nessun tavolo 24, 25, 26 aperto.
- **Passi**:
  1. Telefono A: procedura **P3** come **Comanda** → **Comanda** → tocca **+** in alto.
  2. Guarda la finestra **Apri nuovo tavolo**: quali campi ci sono.
  3. Scrivi: **Numero del tavolo da aprire** `25`, **Coperti adulti** `2`, **Coperti bambini** `2`, **di cui in saletta** `1` → **APRI TAVOLO**. Guarda i contatori **Adulti**, **Bambini**, **Saletta** sotto i numeri dei tavoli.
  4. Telefono B: **Gestione** → **Cassa** → scheda **Conto** → **Seleziona un tavolo** → **Tavolo 25** → guarda le righe dei coperti.
  5. Telefono A: **+** → tavolo `26`, adulti `2`, bambini `1`, saletta `3` → **APRI TAVOLO**. Guarda il messaggio in basso e il contatore **Saletta**.
  6. Telefono A: **+** → tavolo `24`, adulti `3`, bambini `0`, saletta `0` → **APRI TAVOLO**.
  7. Telefono Root: procedura **P5**: **Funzioni, prenotazioni e carni** → spegni **Coperto bambini** e **Saletta baby sitter** → **SALVA MODULI**. Telefono A: procedura **P11** → **Comanda** → **+**: guarda i campi → **ANNULLA**.
- ✅ **Deve succedere**:
  - passo 2: oltre a **Coperti adulti** ci sono **Coperti bambini** e **di cui in saletta**;
  - passo 3: il tavolo 25 è aperto con **Adulti 2**, **Bambini 2**, **Saletta 1**;
  - passo 4: il conto ha **2** coperti adulti, **2** coperti bambini e **1** saletta, con i prezzi del menu (2,00 / 1,00 / 5,00);
  - passo 5: compare il messaggio **ℹ️ Saletta portata a 1: non può superare i coperti bambini.** e il tavolo 26 ha **Saletta 1**;
  - passo 6: il tavolo 24 si apre con **Adulti 3**, **Bambini 0**, **Saletta 0**;
  - passo 7: nella finestra c'è **solo** **Coperti adulti**, e sotto i numeri dei tavoli non ci sono più i contatori Bambini e Saletta.
- ❌ **Se non succede**: screenshot della finestra e dei contatori.
- **Alla fine**:
  1. Telefono Root: procedura **P5**: **Funzioni, prenotazioni e carni** → riaccendi **Coperto bambini** e **Saletta baby sitter** → **SALVA MODULI**.
  2. Chiudi i conti dei tavoli 24, 25 e 26 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.22 — Gruppi di sezioni (Fase 10) *(piano: COM-03, COM-04, COM-05, COM-06, CAS-06)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**; Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Griglia**.
- **Prima di iniziare**: profilo C1 (Gruppi di sezioni tutti spenti). Nessun tavolo 27 aperto.
- **Passi**:
  1. Telefono Root: procedura **P5**: **Sezioni del menu** → sotto **Gruppi di sezioni** accendi **🥤 Bevande**, **🥟 Antipasti** e **🥩 Secondi** → **SALVA MODULI**.
  2. Telefono A: procedura **P11** → procedura **P6** per aprire il **tavolo 27** con **2** adulti. Guarda le pillole delle sezioni.
  3. Tocca **Bevande ›**. Guarda il titolo della pagina e le sotto-schede in alto.
  4. Sotto-scheda **Birre** → **+** accanto a **Birra media** una volta. Guarda la sotto-scheda **Birre**.
  5. Tocca la sotto-scheda **Vini** → **+** accanto a **Calice rosso** una volta.
  6. Tocca **CONFERMA 2 PIATTI**.
  7. Tocca **Secondi ›** → sotto-scheda **Secondi** → **+** accanto a **Tagliata** → **CONFERMA 1 PIATTO**.
  8. Tocca **INVIA**.
  9. Telefono B: procedura **P8** → **Griglia** → guarda la card **T 27**.
  10. Telefono Root: procedura **P5**: **Sezioni del menu** → spegni i 3 gruppi → **SALVA MODULI**. Telefono A: procedura **P11** → apri il tavolo 27 → guarda le pillole.
- ✅ **Deve succedere**:
  - passo 2: ci sono le pillole **Bevande ›**, **Antipasti ›** e **Secondi ›** al posto delle singole sezioni;
  - passo 3: il titolo è **🥤 Bevande** e in alto ci sono le sotto-schede **Bibite**, **Birre**, **Vini**, **Liquori**;
  - passo 4: la sotto-scheda diventa **Birre · 1**;
  - passo 6: **entrambe** le bevande (Birra media e Calice rosso) sono nel riquadro **Da inviare**: passando da Birre a Vini non si è perso nulla;
  - passo 9: sullo schermo Griglia c'è la Tagliata come sempre; le bevande **non** ci sono (non vanno né in cucina né in griglia, come senza gruppi). Se hai la stampante, il foglio è come prima;
  - passo 10: tornano le pillole normali (**Bibite**, **Birre**, **Vini**, **Liquori**, **Antipasti**, **Secondi**…), senza **›**.
- ❌ **Se non succede**: screenshot delle pillole e della pagina Bevande.
- **Alla fine**: i gruppi sono già spenti (passo 10). Chiudi il conto del tavolo 27 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.23 — Coperto non è un piatto *(piano: MEN-05)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: le voci **Coperto Adulti** e **Saletta bambini** esistono (prova 1.20).
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Configurazione** → **Menu e prezzi** → scheda **Coperto**.
  2. Tocca **Coperto Adulti**. Guarda il titolo in alto e il pulsante verde in basso. Tocca **ANNULLA**.
  3. Scheda **Saletta** → tocca **Saletta bambini**. Guarda titolo e pulsante. Tocca **ANNULLA**.
- ✅ **Deve succedere**:
  - passo 2: titolo **Modifica coperto**, pulsante **SALVA COPERTO**;
  - passo 3: titolo **Modifica saletta**, pulsante **SALVA SALETTA**;
  - in nessuno dei due compare la parola "piatto".
- ❌ **Se non succede**: screenshot del modulo.
- **Alla fine**: niente da rimettere (hai annullato).
- [ ] OK  - [ ] KO   Note: ______

#### 1.24 — Storico separato dai report *(piano: RPT-09)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Titolare**.
- **Prima di iniziare**: solo sul ristorante di prova. ⚠️ Lo storico conti del mese scelto verrà cancellato davvero. Ci devono essere conti chiusi questo mese (li hai fatti nelle prove precedenti).
- **Passi**:
  1. Telefono A: procedura **P3** come **Titolare** → **Report** → **Report presenze e ricavi** → scrivi su carta, per oggi, le **presenze** e l'**incasso** (riquadro **Totale giornata finora**).
  2. Torna a **Report** → **Report cibi e bevande più consumati** → scheda **Sempre**: scrivi su carta **Piatti ordinati** e **Valore**; poi scheda **Bevande**, stessi due numeri.
  3. Torna alla Home → **Pulizia** → scheda **Storico conti**.
  4. Leggi il riquadro giallo con **⚠️**.
  5. In **Mesi presenti nello storico conti:** spunta il mese di oggi (es. **Novembre 2026**) → **ELIMINA SELEZIONATI** → conferma.
  6. Home → **Gestione** → **Cassa** → scheda **Storico** → **Tutti**.
  7. Torna ai due report dei passi 1 e 2 e confronta i numeri con quelli scritti.
- ✅ **Deve succedere**:
  - passo 4: il riquadro dice **Cancella solo l’elenco dei conti chiusi. I report non vengono toccati.**;
  - passo 6: lo Storico conti della Cassa per quel mese è **vuoto**;
  - passo 7: presenze, incassi, cibi e bevande sono **identici** a prima.
- ❌ **Se non succede**: screenshot del report prima e dopo.
- **Alla fine**: niente da rimettere (lo storico cancellato non torna: è il ristorante di prova).
- [ ] OK  - [ ] KO   Note: ______

#### 1.25 — Ordine di arrivo (Per tavolo) *(piano: REP-01)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (o **Griglia**).
- **Prima di iniziare**: profilo C1. Nessun tavolo 41, 44, 45 aperto. Nessun altro tavolo con piatti da fare (se ce ne sono, chiudili con **P9**).
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 45** con **2** adulti → **P7**: **1 Carbonara** → **INVIA**.
  2. Procedura **P6** per aprire il **tavolo 41** con **2** adulti → **P7**: **1 Carbonara** → **INVIA**.
  3. Procedura **P6** per aprire il **tavolo 44** con **2** adulti → **P7**: **1 Carbonara** → **INVIA**.
  4. Aspetta almeno **1 minuto**.
  5. Tocca il numero **41** in alto → **P7**: **1 Amatriciana** → **INVIA** (diventa **Aggiornamento 1**).
  6. Telefono B: procedura **P8** → **Cucina** → scheda **Per tavolo**. Leggi le card dall'alto in basso.
- ✅ **Deve succedere**: l'ordine dall'alto è **T 45** (Ordine iniziale), **T 41** (Ordine iniziale), **T 44** (Ordine iniziale), **T 41** (**Aggiornamento 1**). Chi ha ordinato prima è più in alto, anche se ha il numero di tavolo più alto.
- ❌ **Se non succede**: screenshot dello schermo (scorri se serve e fai più screenshot).
- **Alla fine**: chiudi i conti dei tavoli 41, 44 e 45 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.26 — Chiama portata: nomi *(piano: COM-26)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo C1. Nessun tavolo 28 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 28** con **2** adulti.
  2. Procedura **P7**: **1 Bruschetta** (sezione **Antipasti**, P1) → **INVIA**.
  3. Aggiungi **1 Carbonara** (sezione **Primi**, P2) e **1 Tagliata** (sezione **Secondi**, P3) → **INVIA** (è l'**Aggiornamento 1**).
  4. Tocca **📣 Chiama portata o piatti**.
  5. Leggi i pulsanti della finestra **📣 Chiama · Tavolo 28** → tocca **ANNULLA**.
- ✅ **Deve succedere**:
  - i pulsanti sono **P1 · Antipasti**, **P2 · Primi**, **P3 · Secondi**, ognuno con tra parentesi quanti piatti e, sotto, i nomi dei piatti (Bruschetta / Carbonara / Tagliata);
  - **nessun** pulsante dice "Altro", nemmeno per i piatti aggiunti dopo il primo invio;
  - in fondo ci sono **☑️ Scegli i singoli piatti…** e **ANNULLA**.
- ❌ **Se non succede**: screenshot della finestra.
- **Alla fine**: lascia aperto il tavolo 28: serve per la prova 1.27.
- [ ] OK  - [ ] KO   Note: ______

#### 1.27 — Chiama portata: schermi *(piano: COM-26)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: il tavolo 28 della prova 1.26 è aperto, con nessun piatto già fatto.
- **Passi**:
  1. Telefono A: sul tavolo 28 tocca **📣 Chiama portata o piatti** → tocca **P2 · Primi**.
  2. Telefono B: procedura **P8** → **Cucina** → scheda **Per tavolo**: guarda le card del tavolo 28.
  3. Telefono B: scheda **Produzione** → filtro **● Da fare ora**.
- ✅ **Deve succedere**:
  - il **📣** è **solo** sulla Carbonara (P2);
  - la Bruschetta (P1) resta tra quelle **Da fare ora**, ma **senza** 📣;
  - in **Per tavolo** la card con la Carbonara ha la striscia arancione lampeggiante **📣 1° CHIAMATA · ora · nome** (l'ora della chiamata e il nome di chi ha chiamato) e la Carbonara ha il badge **📣 1° chiamata**;
  - in **Produzione** la card della Carbonara ha il 📣.
- ❌ **Se non succede**: screenshot di Per tavolo e di Produzione.
- **Alla fine**: chiudi il conto del tavolo 28 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.28 — Smistamento con la Pizza *(piano: COM-31)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**; Telefono A come **Comanda**; Telefono B come **Preparazione** sugli schermi **Pizza** e **Griglia** (passi da uno all'altro con il tasto indietro).
- **Prima di iniziare**:
  - la **Margherita** ha acceso **solo** **Va al reparto pizza** (prova 1.18, passo 9); la **Tagliata** ha **Invia alla Griglia**; l'**Acqua naturale** ha tutti gli interruttori spenti;
  - nessun tavolo 37, 38, 39 aperto.
- **Passi**:
  1. Telefono Root: procedura **P4** → **Impostazioni app** → **Moduli** → **Reparti e smistamento** → tocca **Solo griglia** → accendi **+ Reparto Pizza** (con **Schermo pizza** acceso).
  2. Guarda se compare il riquadro **Smistamento con la Pizza (una sola scelta)**.
  3. Nel riquadro tocca **Pizza da sola** → **SALVA MODULI** (→ **SÌ, SALVA ORA** se richiesto) → aspetta **✅ Configurazione salvata…**.
  4. Telefono A e B: procedura **P11**. Telefono A: procedura **P6** per aprire il **tavolo 37** con **2** adulti → **P7**: **1 Margherita**, **1 Tagliata**, **1 Acqua naturale** → **INVIA** (se compare **🖨️ Comanda NON stampata**: **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**).
  5. Telefono B: procedura **P8** → **Pizza** → guarda la card **T 37**; poi **Griglia** → guarda la card **T 37**.
  6. Ripeti i passi 3–5 scegliendo **La pizzeria vede tutto** e usando il **tavolo 38**.
  7. Ripeti i passi 3–5 scegliendo **Tutti vedono tutto** e usando il **tavolo 39**.
  8. Telefono Root: in **Reparti e smistamento** tocca **Cucina + griglia** (Pizza ancora accesa) e guarda dove compare il riquadro **Smistamento con la Pizza**. Poi tocca **Solo pizza** e guarda di nuovo. **Non** salvare.
- ✅ **Deve succedere**:
  - passo 2: il riquadro **Smistamento con la Pizza** compare;
  - **Pizza da sola** (tavolo 37): Pizza = **solo Margherita**; Griglia = **solo Tagliata**;
  - **La pizzeria vede tutto** (tavolo 38): Pizza = **Margherita + Tagliata** (la Tagliata con l'etichetta del reparto Griglia); Griglia = **solo Tagliata**;
  - **Tutti vedono tutto** (tavolo 39): Pizza = **Margherita + Tagliata**; Griglia = **Tagliata + Margherita** (la Margherita con l'etichetta del reparto Pizza);
  - in **tutti e tre** i casi l'**Acqua naturale non arriva a nessuno** schermo;
  - passo 8: con **Cucina + griglia** + Pizza il riquadro compare sotto **Smistamento ordini (una sola scelta)**; con **Solo pizza** il riquadro **non** compare.
- ❌ **Se non succede**: screenshot dei due schermi, annotando quale delle 3 scelte era salvata.
- **Alla fine**:
  1. Telefono Root: **Reparti e smistamento** → **Cucina + griglia** → **Smistamento con la Pizza**: **Pizza da sola** → spegni **+ Reparto Pizza** → controlla che in **Smistamento ordini** sia acceso **Tutto a entrambi i reparti** → **SALVA MODULI**.
  2. Rimetti gli interruttori di **Margherita** e **Diavola** come li avevi annotati nella prova 1.18 (Root → **Menu completo** → **Pizze** → **✎** → **Salva voce**).
  3. Chiudi i conti dei tavoli 37, 38 e 39 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.29 — Root: Rimani connesso *(piano: ROOT-SYS-04)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**.
- **Prima di iniziare**: conosci l'email e la password con cui entri nella Root (Blocco 2.1).
- **Passi**:
  1. Apri la Root. Se sei già dentro, tocca **Esci** in alto a destra (e conferma se te lo chiede).
  2. Nella schermata **Console Root** guarda la casella **Rimani connesso**: è spuntata o no?
  3. Scrivi email (campo sotto **Email amministratore**) e **Password** → spunta **Rimani connesso** → **ENTRA**.
  4. Procedura **P11** sulla Root (chiudila dalle app recenti e riaprila).
  5. Tocca **Esci** in alto a destra (conferma se richiesto). Guarda la casella **Rimani connesso**.
  6. Entra **senza** spuntare **Rimani connesso** → **ENTRA** → procedura **P11** sulla Root.
- ✅ **Deve succedere**:
  - passo 2: la prima volta la casella è **senza spunta**;
  - passo 4: la Root si apre **direttamente nella Home**, senza chiedere email e password;
  - passo 5: torna la schermata di accesso e la spunta **è tolta**;
  - passo 6: alla riapertura la Root **chiede di nuovo** email e password.
- ❌ **Se non succede**: screenshot della schermata che vedi alla riapertura.
- **Alla fine**: entra nella Root come preferisci (con o senza spunta).
- [ ] OK  - [ ] KO   Note: ______

#### 1.30 — Chiamata: Root *(piano: nessun caso dedicato; collegata a COM-33 e ROOT-MOD-03)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root**; Telefono A come **Comanda**.
- **Prima di iniziare**: profilo C1 (Cucina + griglia, schermi e stampanti accesi, Pizza spenta). Nessun tavolo 40 aperto.
- **Passi**:
  1. Telefono Root: procedura **P4** → **Impostazioni app** → **Moduli** → **Reparti e smistamento** → scorri fino al riquadro **📣 Chiamata piatti dalla sala**.
  2. Guarda i due interruttori **Chiamata sugli schermi** e **Chiamata in stampa** e la frase sotto ciascuno.
  3. Più su, spegni **Schermo cucina** e **Schermo griglia**. Torna a guardare il riquadro 📣. **Non** salvare.
  4. Riaccendi **Schermo cucina** e **Schermo griglia**. Spegni **Stampante cucina** e **Stampante griglia**. Guarda il riquadro 📣. **Non** salvare.
  5. Riaccendi **Stampante cucina** e **Stampante griglia**.
  6. Spegni **Chiamata sugli schermi** e lascia spenta **Chiamata in stampa** → **SALVA MODULI** (→ **SÌ, SALVA ORA** se richiesto).
  7. Telefono A: procedura **P11** → procedura **P6** per aprire il **tavolo 40** con **2** adulti → **P7**: **1 Carbonara** → **INVIA**. Guarda sopra il riquadro dell'invio.
- ✅ **Deve succedere**:
  - passo 2 (valori di partenza): **Chiamata sugli schermi** accesa e **Chiamata in stampa** spenta;
  - passo 3: **Chiamata sugli schermi** diventa grigia e sotto c'è **⚠️ Nessuno schermo di reparto attivo.**;
  - passo 4: **Chiamata in stampa** diventa grigia e sotto c'è **⚠️ Nessuna stampante di reparto attiva.**;
  - passo 7: con tutte e due le chiamate spente, nel tavolo 40 il pulsante **📣 Chiama portata o piatti** **non** compare.
- ❌ **Se non succede**: screenshot del riquadro 📣 e del tavolo.
- **Alla fine**:
  1. Telefono Root: procedura **P5**: **Reparti e smistamento** → riaccendi **Chiamata sugli schermi** (lascia spenta **Chiamata in stampa**) → controlla che schermi e stampanti di Cucina e Griglia siano accesi → **SALVA MODULI**.
  2. Telefono A: procedura **P11** → apri il tavolo 40: il pulsante 📣 è tornato. Chiudi il conto del tavolo 40 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.31 — Chiamata dei singoli piatti *(piano: COM-32)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina** (e **Griglia**).
- **Prima di iniziare**: profilo C1 (**Chiamata sugli schermi** accesa). Nessun tavolo 31 aperto. Al posto della "cacio e pepe" usiamo l'**Amatriciana** del menu di prova.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 31** con **3** adulti.
  2. Procedura **P7**: **2 Carbonara** (tocca **+** due volte) e **1 Tagliata** → **INVIA** (è l'**Ordine iniziale**).
  3. Aggiungi **1 Amatriciana** → **INVIA** (è l'**Aggiornamento 1**).
  4. Tocca **📣 Chiama portata o piatti** → **☑️ Scegli i singoli piatti…**.
  5. Guarda l'elenco della finestra **☑️ Scegli i piatti · Tavolo 31**.
  6. Tocca **📣 CHIAMA I PIATTI SCELTI** senza spuntare nulla.
  7. Spunta **una** delle due righe **Carbonara** e la riga **Amatriciana** → **📣 CHIAMA I PIATTI SCELTI**.
  8. Telefono B: procedura **P8** → **Cucina** → **Per tavolo**: guarda le card del tavolo 31. Poi **Griglia**.
- ✅ **Deve succedere**:
  - passo 5: ci sono solo i piatti **non ancora fatti**, ogni porzione su una riga (2 righe Carbonara), divisi sotto **ORDINE INIZIALE** e **AGGIORNAMENTO 1**; ogni riga ha la portata e la sigla del reparto (es. **Carbonara · P2 · CUC**, **Tagliata · P3 · GRI**);
  - passo 6: compare l'avviso **Spunta almeno un piatto da chiamare.** e non parte nessuna chiamata;
  - passo 7: sul Telefono A compare **📣 Tavolo 31: 1° chiamata (2 piatti)**;
  - passo 8: il badge **📣 1° chiamata** è **solo** su **una** Carbonara e sull'Amatriciana (non sull'altra Carbonara né sulla Tagliata); le card del tavolo hanno la striscia **📣 1° CHIAMATA · ora · nome**.
- ❌ **Se non succede**: screenshot dell'elenco e dello schermo.
- **Alla fine**: **non** chiudere il tavolo 31: serve per la prova 1.32.
- [ ] OK  - [ ] KO   Note: ______

#### 1.32 — Numero della chiamata *(piano: COM-32)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: come nella prova 1.31.
- **Prima di iniziare**: il tavolo 31 della prova 1.31 è aperto, con la 1° chiamata fatta.
- **Passi**:
  1. Telefono A: tavolo 31 → **📣 Chiama portata o piatti**. Leggi la riga in alto (**Ultima: …**) → tocca **P3 · Secondi**.
  2. Leggi il messaggio in alto sul Telefono A.
  3. Telefono B: **Cucina** e **Griglia** → **Per tavolo**: guarda badge e strisce.
  4. Telefono A: **📣 Chiama portata o piatti** → **☑️ Scegli i singoli piatti…** → spunta la **Carbonara** non ancora chiamata → **📣 CHIAMA I PIATTI SCELTI**. Leggi il messaggio.
  5. Telefono A: **📣 Chiama portata o piatti** → tocca **Togli le chiamate dagli schermi**. Guarda lo schermo sul Telefono B.
  6. Chiudi il conto del tavolo 31 con la procedura **P9**.
  7. Telefono A: procedura **P6** per aprire di nuovo il **tavolo 31** con **2** adulti → **P7**: **1 Carbonara** → **INVIA** → **📣 Chiama portata o piatti** → **P2 · Primi**. Leggi il messaggio.
- ✅ **Deve succedere**:
  - passo 1: in alto c'è **Ultima: 1° chiamata alle hh:mm …**;
  - passo 2: **📣 Tavolo 31: 2° chiamata (portata P3)**;
  - passo 3: la Tagliata ha il badge **📣 2° chiamata**; la Carbonara e l'Amatriciana chiamate prima **restano** con **📣 1° chiamata** (finché non sono fatte); la striscia della card dice **📣 2° CHIAMATA**;
  - passo 4: **📣 Tavolo 31: 3° chiamata (1 piatto)**, e quella Carbonara ha **📣 3° chiamata**;
  - passo 5: spariscono tutti i 📣 del tavolo 31 dagli schermi;
  - passo 7: dopo la chiusura del conto la numerazione **riparte**: **📣 Tavolo 31: 1° chiamata (portata P2)**.
- ❌ **Se non succede**: screenshot del messaggio e dello schermo.
- **Alla fine**: chiudi il conto del tavolo 31 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.33 — Chiamata in stampa *(piano: COM-33)*
- **Dove**: 🖥️🖨️ l'app va bene sull'**emulatore**, ma per controllare il **foglio stampato** serve una **stampante vera** collegata alla stessa rete. Senza stampante segna **N/A** le parti sulla carta.
- **Telefoni e ruoli**: **telefono vero** come **Comanda** (deve raggiungere la stampante); **Telefono Root**; Telefono B (o l'emulatore) come **Preparazione** sullo schermo **Griglia**.
- **Prima di iniziare**: profilo C1 (**Tutto a entrambi i reparti**). Stampanti **Cucina** e **Griglia** configurate nell'app (anche con lo stesso IP: in cima a ogni foglio leggerai **REPARTO: Cucina** o **REPARTO: Griglia**). Nessun tavolo 33 e 34 aperto.
- **Passi**:
  1. Telefono Root: procedura **P5**: **Reparti e smistamento** → riquadro **📣 Chiamata piatti dalla sala** → accendi **Chiamata in stampa** → **SALVA MODULI**.
  2. Telefono vero: procedura **P11** → procedura **P6** per aprire il **tavolo 33** con **2** adulti → **P7**: **1 Carbonara** e **1 Tagliata** → **INVIA**. Ritira i fogli della comanda.
  3. **📣 Chiama portata o piatti** → **☑️ Scegli i singoli piatti…** → spunta solo la **Carbonara** → **📣 CHIAMA I PIATTI SCELTI**. Guarda i fogli che escono.
  4. Telefono Root: procedura **P5**: **Reparti e smistamento** → in **Smistamento ordini (una sola scelta)** tocca **Solo al reparto di competenza** → **SALVA MODULI**.
  5. Telefono vero: procedura **P11** → **P6** per aprire il **tavolo 34** con **2** adulti → **P7**: **1 Carbonara** e **1 Tagliata** → **INVIA**.
  6. **📣 Chiama portata o piatti** → **☑️ Scegli i singoli piatti…** → spunta **Carbonara** e **Tagliata** → **📣 CHIAMA I PIATTI SCELTI**. Guarda i fogli.
  7. Telefono B: procedura **P8** → **Griglia** → segna fatta la **Tagliata** del tavolo 34 (spunta → **SEGNA FATTI (1)** → **CONFERMA FATTO**). Telefono vero: **📣 Chiama portata o piatti** e guarda i pulsanti → **ANNULLA**.
  8. Spegni la stampante. Telefono vero: **📣 Chiama portata o piatti** → **P2 · Primi**. Aspetta fino a 20 secondi.
  9. Leggi la finestra → **✍️ PROSEGUI SENZA STAMPARE** → **SÌ, PROSEGUO**. Riaccendi la stampante.
- ✅ **Deve succedere**:
  - passo 3: escono **2** fogli (Cucina **e** Griglia), ognuno con in grande **1° CHIAMATA** e **TAVOLO 33**, poi **Ora:** e **Chiamata da:** (il cameriere), poi **>>>> ORDINE INIZIALE <<<<** e la Carbonara scritta come nella comanda (con l'etichetta del reparto sul piatto e sulle aggiunte);
  - passo 6: la Carbonara esce **solo** sul foglio della Cucina e la Tagliata **solo** su quello della Griglia;
  - passo 7: la Tagliata, già fatta in Griglia, non si può più chiamare (non c'è il pulsante **P3 · Secondi**): quindi non esce più in nessun reparto;
  - passo 8–9: compare la finestra **🖨️ 2° chiamata NON stampata** con **La chiamata è già registrata ed è visibile sugli schermi.** e i pulsanti **🔄 RIPROVA**, **🖨️ STAMPA SU ALTRA STAMPANTE** (se c'è un'altra stampante) e **✍️ PROSEGUI SENZA STAMPARE**;
  - le bevande non escono mai sui fogli della chiamata.
- ❌ **Se non succede**: foto dei fogli e screenshot della finestra.
- **Alla fine**:
  1. Telefono Root: procedura **P5**: **Reparti e smistamento** → spegni **Chiamata in stampa** → in **Smistamento ordini** tocca **Tutto a entrambi i reparti** → **SALVA MODULI**.
  2. Chiudi i conti dei tavoli 33 e 34 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.34 — Bevande senza ingredienti *(piano: COM-34)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: profilo C1 (Gruppi di sezioni spenti, Ingredienti e Rimozione ingredienti accesi). Nessun tavolo 35 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 35** con **2** adulti.
  2. Tocca la pillola **Bibite** → **+** accanto a **Coca Cola**. Guarda la riga in basso, nell'elenco **DA AGGIUNGERE ALLA COMANDA** → **CONFERMA 1 PIATTO**.
  3. Ripeti con **Birre** → **Birra media**, **Vini** → **Calice rosso**, **Liquori** → **Amaro**: ogni volta guarda la riga in basso → **CONFERMA 1 PIATTO**.
  4. Pillola **Dolci** → **+** accanto a **Tiramisù** → guarda la riga → **CONFERMA 1 PIATTO**.
  5. Pillola **Primi** → **+** accanto a **Carbonara** → guarda la riga → **CONFERMA 1 PIATTO**.
  6. Tocca **INVIA**. Poi nel riquadro dell'invio tocca **Rettifica** → **✏️** sulla **Coca Cola** → **CUCINA AVVISATA: MODIFICA** → guarda la riga in basso → torna indietro senza salvare (tasto **INDIETRO**) → **Chiudi rettifica**.
- ✅ **Deve succedere**:
  - Coca Cola, Birra media, Calice rosso e Amaro: **nessun** pulsante **+ Ingrediente** né **− Ingrediente**, c'è **solo Nota**;
  - Tiramisù: solo **Nota**;
  - Carbonara: tutti e tre i pulsanti **+ Ingrediente**, **− Ingrediente**, **Nota**;
  - passo 6: anche in rettifica la Coca Cola ha solo **Nota**.
- ❌ **Se non succede**: screenshot della riga sbagliata.
- **Alla fine**: chiudi il conto del tavolo 35 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.35 — Rettifica sullo schermo *(piano: REP-10)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Griglia**.
- **Prima di iniziare**: profilo C1 (**Tutto a entrambi i reparti**: la Carbonara compare anche in Griglia). Nessun tavolo 36 aperto. Al posto di "antipasto della casa + cotoletta / + salsiccia piccante" usiamo **Tagliata + Pancetta / + Rucola** del menu di prova.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 36** con **2** adulti.
  2. Sezione **Secondi** → **+** accanto a **Tagliata** → nella riga in basso **+ Ingrediente** → **+** accanto a **+ Pancetta** → **FATTO** → **CONFERMA 1 PIATTO**.
  3. Sezione **Primi** → **+** accanto a **Carbonara** → **CONFERMA 1 PIATTO** → **INVIA**.
  4. Nel riquadro **Ordine iniziale · inviato hh:mm** tocca **Rettifica** → sulla riga della Tagliata tocca **✏️** → leggi la finestra **Modifica piatto già inviato** → **CUCINA AVVISATA: MODIFICA**.
  5. Nella pagina **✏️ Sostituisci / Modifica: Tagliata**, nell'elenco in basso, tocca la **✕** accanto a **+ Pancetta** (la toglie) → **SALVA MODIFICA** → **INVIA**.
  6. Se il riquadro non è più in rettifica, tocca di nuovo **Rettifica**. Sulla Tagliata tocca **✏️** → **CUCINA AVVISATA: MODIFICA** → **+ Ingrediente** → **+** accanto a **+ Rucola** → **FATTO** → **SALVA MODIFICA** → **INVIA**. Tocca **Chiudi rettifica** se c'è.
  7. Telefono B: procedura **P8** → **Griglia** → **Per tavolo**: guarda la card del tavolo 36.
  8. Telefono B: spunta **solo** la Tagliata nuova (quella con **+ Rucola**, segnata **🆕**) → **SEGNA FATTI (1)** → **CONFERMA FATTO**. Guarda di nuovo la card.
- ✅ **Deve succedere**:
  - passo 7: ci sono **due** righe **MODIFICATO**, barrate, **subito sopra** la Tagliata nuova; ognuna mostra il piatto per intero (la prima con **+ Pancetta**, la seconda senza aggiunte) e la scritta **⬇ sostituito dal piatto qui sotto**; sotto c'è la Tagliata nuova con **+ Rucola**; la Carbonara è nella card come piatto da fare;
  - passo 8: dopo il fatto della Tagliata nuova le righe **MODIFICATO** **spariscono**, anche se la Carbonara è ancora da fare.
- ❌ **Se non succede**: screenshot della card prima e dopo il passo 8.
- **Alla fine**: chiudi il conto del tavolo 36 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.36 — Eliminato con la spunta *(piano: REP-11)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sugli schermi **Griglia** e **Cucina**; **Telefono Root** per la seconda parte.
- **Prima di iniziare**: profilo C1. Nessun tavolo 46 e 47 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 46** con **2** adulti → **P7**: **1 Tagliata** e **1 Hamburger** (tutti e due di Griglia) → **INVIA**.
  2. Tocca **Rettifica** → sulla riga dell'**Hamburger** tocca **🗑️** → leggi la finestra **Elimina piatto già inviato** → **CUCINA AVVISATA: ELIMINA** → **INVIA** → **Chiudi rettifica** se c'è.
  3. Telefono B: procedura **P8** → **Griglia** → **Per tavolo**: guarda la card del tavolo 46.
  4. Spunta la riga **ELIMINATO** → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
  5. Scheda **Storico**: cerca la riga del tavolo 46 → tocca **↩️ Ripristina** → **SÌ, RIPRISTINA**. Torna a **Per tavolo**.
  6. Questa volta **non** spuntare la riga ELIMINATO: spunta solo la **Tagliata** → **SEGNA FATTI (1)** → **CONFERMA FATTO**.
  7. Telefono Root: procedura **P5**: **Reparti e smistamento** → in **Smistamento ordini** tocca **Solo al reparto di competenza** → **SALVA MODULI**. Telefono A e B: procedura **P11**.
  8. Telefono A: procedura **P6** per aprire il **tavolo 47** con **2** adulti → **P7**: **1 Tagliata** → **INVIA**.
  9. **Rettifica** → **✏️** sulla Tagliata → **CUCINA AVVISATA: MODIFICA** → nella pagina che si apre togli la Tagliata dall'elenco in basso con la **×** → nella barra delle sezioni in alto tocca **Primi** → **+** accanto a **Carbonara** → **SALVA MODIFICA** → **INVIA**.
  10. Telefono B: **Griglia** → guarda la card del tavolo 47. Poi **Cucina** → guarda la card del tavolo 47.
- ✅ **Deve succedere**:
  - passo 3: la riga **ELIMINATO** ha la sua **casella rossa** e mostra l'Hamburger per intero, barrato;
  - passo 4: la riga sparisce; nello **Storico** compare **❌ T 46 · Ordine iniziale · eliminato, visto**;
  - passo 5: dopo **Ripristina** la riga ELIMINATO torna in **Per tavolo**;
  - passo 6: la card del tavolo 46 sparisce tutta, compresa la riga ELIMINATO (l'invio è finito);
  - passo 10: in **Griglia** c'è una riga **MODIFICATO** con la **casella** e la scritta **➜ ora: 1 × Carbonara (non per questo reparto)**; in **Cucina** c'è la Carbonara da fare.
- ❌ **Se non succede**: screenshot della card e dello Storico.
- **Alla fine**:
  1. Telefono Root: procedura **P5**: **Reparti e smistamento** → in **Smistamento ordini** tocca **Tutto a entrambi i reparti** → **SALVA MODULI**.
  2. Chiudi i conti dei tavoli 46 e 47 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.37 — Chiamata senza piatti fatti *(piano: COM-35)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sugli schermi **Griglia** e **Cucina**.
- **Prima di iniziare**: profilo C1 con **Tutto a entrambi i reparti** (controllalo con **P4** → **Moduli** → **Reparti e smistamento**). La **Bruschetta** ha **Invia alla Griglia** acceso. Nessun tavolo 48 aperto.
- **Passi**:
  1. Telefono A: procedura **P6** per aprire il **tavolo 48** con **2** adulti → **P7**: **2 Bruschetta** e **1 Carbonara** → **INVIA**.
  2. Telefono B: procedura **P8** → **Griglia** → **Per tavolo** → spunta le **2 Bruschette** del tavolo 48 → **SEGNA FATTI (2)** → **CONFERMA FATTO**.
  3. Telefono A: tavolo 48 → **📣 Chiama portata o piatti**. Guarda i pulsanti.
  4. Tocca **☑️ Scegli i singoli piatti…**. Guarda l'elenco → **ANNULLA**.
  5. Telefono B: torna indietro → **Cucina** → **Per tavolo**: guarda la card del tavolo 48.
- ✅ **Deve succedere**:
  - passo 3: **non** c'è il pulsante **P1 · Antipasti** (le Bruschette sono fatte: basta che le abbia segnate un reparto qualsiasi); c'è **P2 · Primi** con la Carbonara;
  - passo 4: le Bruschette **non** compaiono; la Carbonara sì;
  - passo 5: sullo schermo **Cucina** le 2 Bruschette **ci sono ancora**: restano finché non le segna fatte anche la Cucina.
- ❌ **Se non succede**: screenshot della finestra della chiamata e dello schermo Cucina.
- **Alla fine**: chiudi il conto del tavolo 48 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.38 — Root: Sistema, scelta ristorante, Nuovo cliente *(piano: ROOT-SYS-03, ROOT-CLI-06, ROOT-CLI-08)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: **Telefono Root** (meglio un telefono stretto; se puoi ripeti il passo 6 anche sull'emulatore).
- **Prima di iniziare**: ⚠️ in questa prova **non** avviare nessuna compilazione e **non** salvare nessun cliente: tocca sempre **ANNULLA** dove indicato.
- **Passi**:
  1. Root → Home → **Sistema e log**. Guarda la card **Versione Console Root**.
  2. Tocca **Compila su GitHub** → guarda la finestra **Compila nuova versione RootApp** → tocca **ANNULLA** (⚠️ **non** toccare **AVVIA BUILD ROOT**).
  3. Scorri fino alla card **Password della console**: guarda quali pulsanti ci sono.
  4. Tocca **Cambia password** → leggi la finestra → tocca **ANNULLA**. (Se vuoi provare l'invio tocca **INVIA EMAIL**: arriva un'email, ma la password cambia solo se usi il link.)
  5. Torna alla Home → **Ristoranti clienti**. Guarda il campo sotto **Scegli il ristorante** e i pulsanti della pagina (**non** toccare **Rimuovi cliente**).
  6. Tocca il campo sotto **Scegli il ristorante** → guarda la finestra → tocca **Ristorante Test**.
  7. Torna alla Home → **Cloud APK e rilascio**. Guarda le card **Repository GitHub** e **Nuovo cliente**.
  8. Tocca **+ Nuovo cliente** → guarda il modulo → tocca **Annulla**.
- ✅ **Deve succedere**:
  - passo 1: la card della versione **non** ha un campo per le note (ci sono solo lo stato, es. **Aggiornata · v1.1.0**, e i pulsanti **Controlla** e **Compila su GitHub**);
  - passo 2: la finestra di conferma ha il campo **Note della nuova versione (facoltative)**;
  - passo 3: la card **Password della console** ha **solo** **Cambia password** (e la frase **Il token GitHub è in Cloud APK**);
  - passo 4: con l'accesso tramite email la finestra **Cambia password** dice che ti invia un'email con il link per scegliere la nuova password (pulsante **INVIA EMAIL**);
  - passo 5: il campo mostra il ristorante attivo (nome in grassetto, sotto ID e titolare); in questa pagina c'è **Rimuovi cliente** e **non** c'è **+ Nuovo cliente**;
  - passo 6: si apre la finestra **Scegli il ristorante** con tutti i clienti, ognuno su due righe (nome in **grassetto**; sotto ID e titolare), niente testo tagliato; quello attivo è evidenziato; dopo la scelta la Root si collega e il campo mostra **Ristorante Test**;
  - passo 7: **+ Nuovo cliente** c'è **solo** qui; il token GitHub si cambia **solo** qui, nella card **Repository GitHub** (pulsante **Imposta token**);
  - passo 8: il modulo chiede i dati del titolare, il file `google-services.json` e il logo, e mostra l'**ID cliente (calcolato in automatico)**.
- ❌ **Se non succede**: screenshot della pagina o della finestra.
- **Alla fine**: niente da rimettere (hai annullato tutto). Controlla che il ristorante attivo sia **Ristorante Test**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.39 — Minuti di attesa dopo mezzanotte *(piano: REP-12, nuovo)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B (o l'emulatore) come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: questa prova dura dalla sera al giorno dopo. Serve un tavolo aperto e inviato **prima di mezzanotte** (la Cena va fino alle 04:00, ma il tavolo va aperto prima delle 24:00). Nessun tavolo 50 e 51 aperto.
- **Passi**:
  1. **La sera, prima di mezzanotte** (es. alle 23:30): Telefono A: procedura **P6** per aprire il **tavolo 50** con **2** adulti → **P7**: **1 Carbonara** → **INVIA**. Annota l'ora dell'invio. **Non** segnarla fatta e **non** chiudere il conto.
  2. **Dopo mezzanotte** (es. alle 00:15) oppure **il giorno dopo**: Telefono B: procedura **P8** → **Cucina** → **Per tavolo**. Guarda in alto a destra della card **T 50** il numero di minuti.
  3. Il giorno dopo, **dalle 10:00** (prima non si aprono tavoli): Telefono A: procedura **P6** per aprire il **tavolo 51** con **2** adulti → **P7**: **1 Carbonara** → **INVIA**. Aspetta 3 minuti.
  4. Telefono B: guarda i minuti della card **T 51**.
- ✅ **Deve succedere**:
  - passo 2: la card del tavolo 50 mostra i minuti **veri** passati dall'invio (es. alle 00:15 per un invio delle 23:30: circa **45 min**; la mattina dopo alle 13:00: circa **810 min**), con il colore **oltre 20**; **non** mostra più **0 min**;
  - passo 4: la card del tavolo 51 mostra i suoi minuti come sempre (circa **3 min**).
- ❌ **Se non succede**: screenshot dello schermo Cucina con l'ora del telefono visibile, e l'ora dell'invio che hai annotato.
- **Alla fine**: chiudi i conti dei tavoli 50 e 51 con la procedura **P9**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.40 — Correzioni del 24/11: smistamento, grafici, file, invii senza rete *(piano: COM-20, COM-22, COM-23, RPT-06, CAS-14, NET-01)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda** (meglio l'emulatore, per la parte senza rete); Telefono B come **Preparazione** e poi come **Titolare**; Telefono Root.
- **Prima di iniziare**: profilo C1 (procedura **P12**). Questa prova riassume le 5 correzioni del 24/11: ogni parte rimanda al caso del piano con i passi completi. Fai le parti in ordine e torna a C1 con **P12** tra una parte e l'altra.
- **Passi**:
  1. **Solo cucina** (piano **COM-20**, profilo **C2**): **P5** → **Reparti e smistamento** → **Solo cucina** → controlla che **Schermo cucina** sia acceso → **SALVA MODULI** → **SÌ, SALVA ORA**. Telefono A: tavolo **60**, **P7** con **Carbonara**, **Tagliata**, **Acqua naturale** → **INVIA**. Guarda lo schermo **Cucina** del Telefono B.
  2. **Solo pizza** (piano **COM-23**, profilo **C6**): **P5** → **Solo pizza** → **Schermo pizza** acceso → salva. Telefono A: tavolo **60** (chiudilo prima con **P9**), **Carbonara**, **Tagliata**, **Margherita** → **INVIA**. Guarda lo schermo **Pizza**.
  3. **Cucina e griglia unificate** (piano **COM-22**, profilo **C4**): **P12**, poi **P5** → **Smistamento ordini** → **Cucina e griglia unificate** → salva. Telefono B: **P3** come **Preparazione** e guarda quali card ci sono. Telefono A: tavolo **60**, **Carbonara** e **Tagliata** → **INVIA**.
  4. *(nessuna modifica: gli interruttori degli ingredienti restano come prima, vedi COM-08 e COM-09)*
  5. **Grafici spenti** (piano **RPT-06**): **P12**, poi **P5** → **Report e grafici** → spegni **Grafici nei report** → salva. Telefono B come **Titolare** → **Report** → **Report cibi e bevande più consumati** e **Report presenze e ricavi** → **Confronti**.
  6. **File di CHIUDI SERVIZIO** (piano **CAS-14**): **P12**; nessun tavolo aperto. Telefono B come **Titolare** → **Gestione** → **Cassa** → **CHIUDI SERVIZIO** → lascia spuntato il salvataggio del file → **CHIUDI SERVIZIO**. Poi app **File** del telefono → **Download** → **ordini**.
  7. **Invio senza rete con l'app chiusa** (piano **NET-01**, seconda parte): Telefono A: tavolo **60**, invia una **Carbonara** con la rete accesa. Stacca la rete → aggiungi un **Tiramisù** → **INVIA** → aspetta l'avviso **📶 Connessione lenta o assente…** → chiudi l'app con **P11** (senza riaprirla) → riattacca la rete → riapri l'app ed entra come **Comanda**. Guarda lo schermo **Cucina** del Telefono B per 30 secondi.
- ✅ **Deve succedere**:
  - passo 1: in **Cucina** arrivano **Carbonara** e **Tagliata** (con un solo reparto tutto ciò che si prepara va lì); l'**Acqua naturale** no;
  - passo 2: nello schermo **Pizza** arrivano **tutti e tre** i piatti;
  - passo 3: tra le card **non** c'è **Griglia**; Carbonara e Tagliata arrivano solo in **Cucina**; se ci sono le stampanti esce **un solo foglio**, quello della Cucina;
  - passo 5: niente barre colorate né grafico a colonne; restano tutti i numeri;
  - passo 6: compare **📁 Giornata Salvata!** con il percorso del file (non un messaggio **Errore:**), e il file c'è nella cartella **Download/ordini**;
  - passo 7: entro pochi secondi dall'accesso sul Telefono B compare il **Tiramisù** del tavolo 60, una sola volta.
- ❌ **Se non succede**: screenshot (**P10**) dello schermo interessato; annota il numero del passo.
- **Alla fine**: chiudi il tavolo 60 con **P9** dopo ogni passo che lo usa; controlla che il Telefono A sia di nuovo in rete; torna a C1 con **P12**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.41 — Memoria nella Root e avviso della Pulizia prenotazioni *(piano: ROOT-MEM-01, RPT-09)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono Root; Telefono B come **Titolare**.
- **Prima di iniziare**: profilo C1 con **Prenotazioni** accese.
- **Passi**:
  1. Telefono Root: apri la Root (Home). Guarda il riquadro scuro in alto.
  2. Tocca **Calcola** e aspetta qualche secondo.
  3. Procedura **P4** su **Ristorante Test** e guarda di nuovo il riquadro; tocca **Calcola**.
  4. Telefono B: Home → **🧹 Pulizia** → linguetta **Storico conti**: leggi l'avviso giallo in basso.
  5. Tocca la linguetta **Prenotazioni**: leggi di nuovo l'avviso giallo. Non cancellare nulla: tocca **INDIETRO**.
- ✅ **Deve succedere**:
  - passo 1: la prima riga dice **💾 Database della Console Root** per intero (niente "CLOUD CONSO…"), con **Calcola** a destra;
  - passi 2 e 3: compare una **barra orizzontale** colorata e sotto **… KB su 1024 MB (…%) · calcolato il gg/mm hh:mm**; al passo 3 il titolo è **💾 Database di Ristorante Test**;
  - passo 4: **Cancella solo l’elenco dei conti chiusi. I report non vengono toccati.**;
  - passo 5: **Cancella solo le prenotazioni dei giorni passati. Le prenotazioni di oggi e dei giorni futuri, lo storico conti e i report non vengono toccati.**
- ❌ **Se non succede**: screenshot (**P10**) del riquadro o della pagina Pulizia.
- **Alla fine**: niente da rimettere.
- [ ] OK  - [ ] KO   Note: ______

#### 1.42 — Cambio password e accesso sullo stesso telefono *(piano: LOG-11 — bug del 28/11)*
- **Dove**: 🖥️ si fa sull'**emulatore** (basta un solo dispositivo).
- **Telefoni e ruoli**: un solo telefono: prima **Titolare**, poi **Comanda**.
- **Prima di iniziare**: regole Firebase della fase **F3** pubblicate. Accanto a te il foglio con le password (non scriverle in chat). Pensa a una password di prova per **Comanda** di almeno 4 caratteri ("nuova").
- **Passi**:
  1. Procedura **P3** come **Titolare**.
  2. **Configurazione** → **Impostazioni** → scorri fino a **SICUREZZA E PERSONALE** → **Password, telefoni e turno** → **Cambio password**.
  3. Nel campo **Password Comanda (Camerieri)** cancella e scrivi la "nuova" → **SALVA PASSWORD** → compare **Password salvate con successo!**
  4. Sullo **stesso** telefono: **Esci** → **ESCI**.
  5. Tocca **Comanda** → scrivi la password **vecchia** → **ENTRA**.
  6. Tocca **Comanda** → scrivi la "nuova" → **ENTRA**.
- ✅ **Deve succedere**:
  - passo 5: **Password errata** e non entri;
  - passo 6: entri **subito**, al primo tentativo (in alto **Online · Comanda**), **senza** dover rientrare prima come Titolare.
- ❌ **Se non succede**: annota a quale passo è uscito "Password errata" e fai lo screenshot (**P10**).
- **Alla fine**: **Esci** → entra come **Titolare** → rimetti la password Comanda di prima (passi 2–3).
- [ ] OK  - [ ] KO   Note: ______

#### 1.43 — Solo schermi: nessuna schermata di stampa all'invio *(piano: COM-25 — bug del 28/11)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Preparazione** sullo schermo **Cucina**.
- **Prima di iniziare**: con la procedura **P5** spegni **tutte** le stampanti di reparto (Cucina, Griglia, Pizza) e lascia accesi gli schermi → **SALVA MODULI** → **SÌ, SALVA ORA**.
- **Passi**:
  1. Telefono B: **P8** → **Cucina**.
  2. Telefono A: **P6** per il **tavolo 35** con **2** adulti → **P7** con **Carbonara** → **INVIA 1 PIATTO**. Guarda bene lo schermo per 5 secondi.
- ✅ **Deve succedere**:
  - Telefono A: **non** compare per nessun istante la schermata scura **🖨️ VERIFICA E STAMPA IN CORSO...**, né finestre o banner sulla stampante; compare solo **Ordine tavolo 35 inviato**;
  - Telefono B: la Carbonara compare nel **T 35**.
- ❌ **Se non succede**: screenshot (o video) del Telefono A al momento dell'invio.
- **Alla fine**: chiudi il tavolo 35 con **P9**; torna al profilo C1 con **P12**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.44 — Magazzino: card, spunte e colori *(piano: MAG-01, MAG-02)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: regole Firebase della fase **F3** pubblicate **con il file del 28/11 o successivo** (contiene lo spazio **magazzino**). Nel menu ci sono **Tiramisù** (Dolci), **Coca Cola** (Bibite) e l'ingrediente **Rucola**.
- **Passi**:
  1. Telefono Root: **P5** → apri **Funzionalità** → guarda l'interruttore **Magazzino**.
  2. Telefono B: **P3** come **Titolare** → **Configurazione** → tocca la card **📦 Magazzino**.
  3. Apri la sezione **🍰 Dolci** → spunta **Tiramisù** → in **Quantità** scrivi `2`, in **Avvisa sotto** scrivi `1`.
  4. Apri **🥤 Bibite** → spunta **Coca Cola** → **Quantità** `10` (lascia **Avvisa sotto** com'è).
  5. In fondo apri **🧂 Ingredienti** → spunta **Rucola** → **Quantità** `1`, **Avvisa sotto** `0`.
  6. Tocca **SALVA**. Poi **INDIETRO** e riapri la card **📦 Magazzino**.
  7. Telefono A: **P6** per il **tavolo 61** con **2** adulti → tocca **Dolci**, poi **Bibite**: guarda le card.
  8. Telefono B (Magazzino): **Coca Cola** → **Quantità** `4` → **SALVA**. Telefono A: guarda la card **Coca Cola** senza toccare nulla.
  9. Telefono B: **Tiramisù** → **Quantità** `0` → **SALVA**. Telefono A: **Dolci** → tocca **+** accanto a **Tiramisù** → nella finestra tocca prima **ANNULLA**, poi di nuovo **+** → **SÌ, AGGIUNGI**.
- ✅ **Deve succedere**:
  - passo 1: **Magazzino** è **acceso** (è acceso di default);
  - passo 2: la pagina **📦 Magazzino** ha le sezioni a fisarmonica chiuse: **tutte** le sezioni del menu (anche Baby, Birre, Vini, Liquori…), **senza** Coperto e Saletta; **🧂 Ingredienti** è l'ultima. Una sezione ancora senza voci ha la scritta arancione **Nessuna voce: aggiungile in Configurazione → Menu e prezzi**; una spenta dal titolare ha **Sezione spenta: ora non compare in Comanda**;
  - passo 3: spuntando compaiono **Quantità** e **Avvisa sotto** (già scritto `5`);
  - passo 6: compare **✅ Magazzino salvato.**; riaprendo, i numeri ci sono ancora e sotto **Dolci** c'è **1 controllate su …**;
  - passo 7: **Tiramisù** grigio chiaro con **📦 2**; **Coca Cola** grigio chiaro con **📦 10**; le altre card bianche come sempre;
  - passo 8: da sola, entro pochi secondi, **Coca Cola** diventa **arancione** con **⚠️ ne restano 4**;
  - passo 9: **Tiramisù** è **rosso** con **⛔ esaurito**; con **ANNULLA** non si aggiunge, con **SÌ, AGGIUNGI** compare nella lista (finestra **⛔ Scorta finita**).
- ❌ **Se non succede**: screenshot (**P10**) della pagina Magazzino e della Comanda. Se al passo 2 compare **⚠️ Il magazzino non si può leggere…**, le regole Firebase sono quelle vecchie: rifai F3.6 → F3.11.
- **Alla fine**: Telefono A: togli il Tiramisù dalla lista (✕) e torna indietro senza inviare; lascia aperto il **tavolo 61** per la prova 1.45. Telefono B: **Tiramisù** `2`, **Coca Cola** `10` → **SALVA**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.45 — Magazzino: scala all'invio e restituisce *(piano: MAG-03, MAG-04)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare** (pagina **📦 Magazzino** aperta).
- **Prima di iniziare**: prova **1.44** finita: Tiramisù `2`, Coca Cola `10`, Rucola `1`; tavolo **61** aperto.
- **Passi**:
  1. Telefono A (tavolo 61): aggiungi **1 Tiramisù**, **2 Coca Cola** e **1 Margherita** con **+ Ingrediente** → **+ Rucola** → **CONFERMA** (non inviare).
  2. Telefono B: guarda le quantità nel Magazzino.
  3. Telefono A: **INVIA 4 PIATTI**. Telefono B: guarda di nuovo le quantità.
  4. Telefono A: **Dolci** → **+** accanto a **Tiramisù** una volta, poi una seconda volta.
  5. Togli dalla lista i Tiramisù appena scelti (✕) e torna indietro senza inviare.
  6. Telefono A: **Rettifica** sull'ordine → **🗑️** sul **Tiramisù** → **CUCINA AVVISATA: ELIMINA** → **INVIA**. Telefono B: guarda il Tiramisù.
  7. Telefono A: **Rettifica** → **✏️** su una **Coca Cola** → **CUCINA AVVISATA: MODIFICA** → sostituiscila con **Acqua naturale** → **SALVA MODIFICA** → **INVIA**. Telefono B: guarda la Coca Cola.
  8. Telefono B: chiudi il conto del tavolo 61 con **P9**, poi guarda di nuovo il Magazzino.
- ✅ **Deve succedere**:
  - passo 2: nulla è cambiato (il magazzino scende solo all'invio);
  - passo 3: **Tiramisù 1** (arancione), **Coca Cola 8**, **Rucola 0** (rossa); la Margherita non cambia nulla perché non è spuntata;
  - passo 4: il primo **+** aggiunge senza domande; il secondo apre **⛔ Scorta finita** ("ne restano 1 e in questa comanda ne hai già scelti 1");
  - passo 6: il **Tiramisù torna a 2**;
  - passo 7: la **Coca Cola torna a 9** (l'Acqua naturale non è spuntata e non cambia nulla);
  - passo 8: chiudere il conto **non** cambia le quantità.
- ❌ **Se non succede**: annota i numeri che vedi a ogni passo e fai lo screenshot.
- **Alla fine**: Telefono B: **Tiramisù** `2`, **Coca Cola** `10`, **Rucola** `1` → **SALVA**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.46 — Magazzino: Cassa e interruttori *(piano: MAG-05, MAG-06)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono).
- **Telefoni e ruoli**: Telefono A come **Comanda**; Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: prova **1.45** finita.
- **Passi**:
  1. Telefono A: **P6** per il **tavolo 62** con **2** adulti → **P7** con **Carbonara** → **INVIA 1 PIATTO**.
  2. Telefono B: **Cassa** → **Conto** → **Tavolo 62** → **Ordine dettagliato** → **AGGIUNGI** → sezione **Dolci** → **Tiramisù** → quantità **1** → **AGGIUNGI AL CONTO** → nella finestra tocca **ANNULLA** e guarda il conto. Poi rifai tutto il passo e questa volta tocca **NO, LASCIA IL MAGAZZINO COM'È**.
  3. Ripeti il passo 2, ma tocca **SÌ, SCALA 1 DAL MAGAZZINO**.
  4. Ripeti il passo 2 con **Acqua naturale** (non spuntata).
  5. Telefono B: chiudi il tavolo 62 con **P9**. Poi **Configurazione** → **Impostazioni** → riga **📦 Magazzino** (sotto **Sezioni menu e ordinamento**) → **SPEGNI**.
  6. Telefono B: torna a **Configurazione**. Telefono A: apri il **tavolo 63** → **Dolci**, poi aggiungi un **Tiramisù** e **INVIA**.
  7. Telefono B: **Impostazioni** → **📦 Magazzino** → **ACCENDI** → apri la card **📦 Magazzino**.
  8. Telefono Root: **P5** → **Funzionalità** → spegni **Magazzino** → **SALVA MODULI** → **SÌ, SALVA ORA**. Telefono B: guarda **Configurazione** e **Impostazioni**.
  9. Telefono Root: riaccendi **Magazzino** → **SALVA MODULI** → **SÌ, SALVA ORA**.
- ✅ **Deve succedere**:
  - passo 2: compare **📦 Aggiornare il magazzino?** con tre pulsanti (**SÌ, SCALA 1 DAL MAGAZZINO**, **NO, LASCIA IL MAGAZZINO COM'È**, **ANNULLA**); con **ANNULLA** compare **Aggiunta annullata: il conto e il magazzino non sono cambiati.** e il Tiramisù **non** va nel conto; con **NO** il Tiramisù va nel conto e il Magazzino resta **2**;
  - passo 3: il Tiramisù va nel conto e il Magazzino scende a **1**;
  - passo 4: **nessuna** domanda, l'Acqua va nel conto;
  - passo 5: la riga diventa **Spento** e la card **📦 Magazzino** sparisce da **Configurazione**;
  - passo 6: nessun colore e nessun avviso sulle card; dopo l'invio le quantità **non** cambiano;
  - passo 7: la card ricompare con le quantità di prima (Tiramisù **1**);
  - passo 8: spariscono sia la card sia la riga **📦 Magazzino** delle Impostazioni;
  - passo 9: tornano tutte e due.
- ❌ **Se non succede**: screenshot del passo che non va.
- **Alla fine**: chiudi il tavolo 63 con **P9**. Nel Magazzino togli la spunta a **Tiramisù**, **Coca Cola** e **Rucola** → **SALVA** (così le altre prove vedono le card normali).
- [ ] OK  - [ ] KO   Note: ______

#### 1.47 — Pianta della sala: accensione, sala e tavoli *(piano: PSA-01, PSA-02)*
- **Dove**: 🖥️ si fa sull'**emulatore** (dove servono due dispositivi: due emulatori, oppure emulatore + telefono). Va bene anche un tablet.
- **Telefoni e ruoli**: Telefono Root; Telefono B come **Titolare**.
- **Prima di iniziare**: regole Firebase pubblicate con il file del 28/11 sera o successivo (contiene lo spazio **pianta_sala**; vedi fase F3).
- **Passi**:
  1. Telefono B: **Configurazione**: guarda se c'è la card **🪑 Pianta della sala**.
  2. Telefono Root: **P5** → **Funzionalità** → accendi **Pianta della sala** → **SALVA MODULI** → **SÌ, SALVA ORA**.
  3. Telefono B: **Configurazione** → tocca **🪑 Pianta della sala**.
  4. Linguetta **Sala** → riga **Sala principale** → **Misure** → `12` e `7` → **SALVA**.
  5. **+ Aggiungi zona** → `3` e `3` → **AVANTI** → **Sulla parete destra (in fondo)**.
  6. **+ Aggiungi arredo** → **Bancone** → `400` e `60` → **AGGIUNGI**. Nella pianta trascinalo col dito contro la parete in alto. Poi, con il bancone selezionato, tocca **Ruota 90°** e di nuovo **Ruota 90°** (torna dritto).
  7. Aggiungi anche **Colonna** (`40` × `40`) e **Altro** con nome `Pianta` (`50` × `50`); trascinali dove vuoi.
  8. Tocca **SALVA SALA**.
  9. Linguetta **Tavoli**: nel riquadro **Nuovo tipo di tavolo** lascia **Quadrato**, **Lato** `80`, **Posti** `4`, **Ne ho** `10` → **AGGIUNGI TAVOLO**. Poi **Rettangolo** `160` × `80`, **Posti** `6`, **Ne ho** `4` → **AGGIUNGI TAVOLO**. Poi **Tondo** `90`, **Ne ho** `6` → **AGGIUNGI TAVOLO**.
  10. Sul quadrato tocca **+** accanto a **ne ho** (diventa 11), poi **−** (torna 10).
- ✅ **Deve succedere**:
  - passo 1: la card **non c'è** (la funzione nasce spenta);
  - passo 3: si apre **Pianta della sala** con le linguette **Sala · Tavoli · Disponi · Salvate**; la prima volta sulla linguetta **Sala** con il messaggio "Prima disegna la tua sala";
  - passo 5: la sala diventa a **L** (le pareti girano attorno alla zona);
  - passo 6: il bancone si sposta col dito e si gira; in alto compare **Sala modificata · tocca SALVA SALA**;
  - passo 8: **✅ Sala salvata.**;
  - passo 9: ogni tipo compare con il suo disegno e le sedie; in alto **In totale hai 20 tavoli per 88 posti normali**;
  - passo 10: il numero cambia subito.
- ❌ **Se non succede**: screenshot (**P10**). Se compare "le regole Firebase vanno aggiornate", rifai F3.6 → F3.11.
- **Alla fine**: niente (si prosegue con la 1.48).
- [ ] OK  - [ ] KO   Note: ______

#### 1.48 — Pianta della sala: disporre, unire, sedie, numeri e distanze *(piano: PSA-03, PSA-04)*
- **Dove**: 🖥️ si fa sull'**emulatore**. Va bene anche un tablet.
- **Telefoni e ruoli**: Telefono B come **Titolare** (dentro **🪑 Pianta della sala**).
- **Prima di iniziare**: prova **1.47** fatta.
- **Passi**:
  1. Linguetta **Disponi** → **+ AGGIUNGI** (in basso) → **Tavolo** → **Quadrato** → il tuo quadrato; poi di nuovo **+ AGGIUNGI** → **Tavolo** → **Quadrato** → lo stesso.
  2. Trascina il secondo quadrato col dito fino a toccare il lato destro del primo e lascialo.
  3. Tocca il tavolo unito: si apre la finestra **Tavolo**. Tocca **+** accanto ai posti (da 6 a 7) e guarda la finestra.
  4. Nella stessa finestra, nel campo **N° tavolo** scrivi `12` → **SALVA**.
  5. Tieni premuta per mezzo secondo una sedia del tavolo 12 e, senza alzare il dito, trascinala un po' più in là; poi metti due dita sopra la sedia e ruotale.
  6. Tocca la sedia azzurra (senza tenerla premuta) → nella finestra tocca **Rimetti al tavolo**.
  7. **+ AGGIUNGI** → **Tavolo** → **Rettangolare** e poi **+ AGGIUNGI** → **Tavolo** → **Rotondo**: avvicinali al tavolo 12 a circa mezzo metro e lascia.
  8. Tocca **↶** (Annulla) due volte, poi **↷** (Ripeti) una volta.
  9. Tocca il tavolo 12 → **Separa**. Poi tocca un tavolo → **Ruota 90°** → **SALVA**; tocca un tavolo → **Duplica**; tocca un tavolo → **Togli** → **TOGLI**.
  10. Fai **doppio tocco** sul pavimento vicino a un tavolo.
  11. Prova lo zoom con due dita sul pavimento e il tasto **⤢** (adatta).
- ✅ **Deve succedere**:
  - passo 1: compaiono i tavoli con numero **1** e **2** e le sedie grigie; in alto i contatori di posti e tavoli;
  - passo 2: piccola vibrazione, i due tavoli si attaccano e compare "🔗 Tavoli uniti: 2 tavoli, 6 posti";
  - passo 3: le sedie si stringono e diventano **gialle**; la finestra dice **Strettino: 53 cm a persona (normale 60)**;
  - passo 4: il numero **12** compare al centro del tavolo mentre lo scrivi e resta dopo **SALVA**;
  - passo 5: la sedia diventa **azzurra**, si sposta e si gira dove vuoi; i posti del tavolo restano gli stessi;
  - passo 6: la sedia torna al suo posto vicino al tavolo;
  - passo 7: tra i tavoli compaiono le **linee colorate con la misura in cm** (verde da 90, gialla 60–90, rossa sotto 60); i numeri dei pallini in alto cambiano; se due tavoli si toccano il bordo diventa **rosso**;
  - passo 8: **Annulla** torna indietro di un passo alla volta, **Ripeti** lo rifà;
  - passo 9: **Separa** riporta 2 quadrati da 4 posti con i numeri **12** e uno nuovo; **Duplica** crea una copia con il numero successivo; **Togli** lo elimina;
  - passo 10: compare una sedia **azzurra** in quel punto, rivolta verso il tavolo più vicino, e i posti salgono di 1;
  - passo 11: la pianta si ingrandisce e si rimpicciolisce; **⤢** la rimette tutta nello schermo; in basso a destra c'è la barretta **1 m**.
- ❌ **Se non succede**: screenshot del passo e due righe su cosa hai fatto.
- **Alla fine**: lascia la disposizione così per la 1.49.
- [ ] OK  - [ ] KO   Note: ______

#### 1.49 — Pianta della sala: salvate (max 10), WhatsApp e spegnimento *(piano: PSA-05, PSA-06)*
- **Dove**: 📱 il passo 4 (WhatsApp) si fa su un **telefono vero** con WhatsApp; il resto sull'**emulatore**.
- **Telefoni e ruoli**: Telefono B come **Titolare**; Telefono Root.
- **Prima di iniziare**: prova **1.48** fatta.
- **Passi**:
  1. In alto tocca **SALVA** → nome `Sabato sera` → **SALVA**.
  2. Linguetta **Salvate**: tocca la card **Sabato sera** → **Duplica come base** → sposta un tavolo → **SALVA** → nome `Prova 2` → **SALVA**.
  3. Torna su **Salvate** → tocca **Prova 2** → **Rinomina** → `Compleanno` → **SALVA**. Poi **Apri e modifica** su **Sabato sera**.
  4. Telefono vero: **Salvate** → **Sabato sera** → **Condividi su WhatsApp** → scegli WhatsApp e mandala a te stesso.
  5. Crea e salva altre disposizioni fino ad averne **10** (anche quasi vuote), poi una **undicesima** con **SALVA**.
  6. Cambia un tavolo e tocca la freccia **←** in alto senza salvare.
  7. Telefono B: **Configurazione** → **Impostazioni** → riga **🪑 Pianta della sala** → **SPEGNI**; poi di nuovo **ACCENDI**.
  8. Telefono Root: **P5** → **Funzionalità** → spegni **Pianta della sala** → **SALVA MODULI** → **SÌ, SALVA ORA**.
- ✅ **Deve succedere**:
  - passo 1: **✅ "Sabato sera" salvata.**; in alto il nome della disposizione;
  - passo 2: la copia si apre come **Copia di Sabato sera**; dopo il salvataggio in **Salvate** ci sono 2 card con la miniatura della pianta e **2 di 10 posti usati**;
  - passo 3: il nome cambia; **Apri e modifica** riapre **Sabato sera** con i tavoli com'erano;
  - passo 4: su WhatsApp arriva un'**immagine** con in alto il nome, la data, quanti tavoli e posti, e sotto la pianta con i **numeri dei tavoli** (senza le linee colorate);
  - passo 5: all'undicesima compare **Hai già 10 disposizioni** e chiede quale sostituire;
  - passo 6: compare **Disposizione non salvata** con **SALVA E CONTINUA**, **CONTINUA SENZA SALVARE**, **ANNULLA**;
  - passo 7: con **SPEGNI** la card sparisce da Configurazione; con **ACCENDI** torna con tutto quello che avevi salvato;
  - passo 8: spariscono sia la card sia la riga **🪑 Pianta della sala** delle Impostazioni.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: riaccendi **Pianta della sala** dalla Root solo se vuoi continuare a usarla; elimina le disposizioni di prova (**Salvate** → card → **Elimina**).
- [ ] OK  - [ ] KO   Note: ______

#### 1.50 — Pianta della sala: divanetti al posto delle sedie *(piano: PSA-07)*
- **Dove**: 🖥️ si fa sull'**emulatore** (va bene anche un tablet).
- **Telefoni e ruoli**: Telefono B come **Titolare** (dentro **🪑 Pianta della sala**).
- **Prima di iniziare**: prove **1.47–1.48** fatte (c'è almeno il tipo **Rettangolare 160 × 80 · 6 posti**).
- **Passi**:
  1. Linguetta **Tavoli** → **Nuovo tipo di tavolo o divanetto** → **Divanetto** → **Lunghezza** `180`, **Profondità** `60`, **Posti** `3`, **Ne ho** `4` → **AGGIUNGI TAVOLO**.
  2. Linguetta **Disponi** → **+ Aggiungi** → un **Rettangolare** (prendi nota del numero e dei posti: 6).
  3. **+ Aggiungi** → **🛋️ Divanetto 180 × 60**. Trascinalo col dito vicino a un lato lungo del tavolo (anche un po' storto) e lascialo.
  4. Tocca il divanetto: nella finestra **Divanetto** tocca **+** (da 3 a 4 posti), poi **−** (torna a 3) → **SALVA**.
  5. Trascina il tavolo da un'altra parte; poi tocca il tavolo → **Ruota 90°** → **SALVA**.
  6. Tocca il divanetto → **Stacca** → **SALVA**.
  7. Metti due **Rettangolari** staccati uno accanto all'altro (non uniti, a circa 40 cm) e un divanetto lungo davanti a tutti e due: se non hai un tipo lungo, nella linguetta **Tavoli** aggiungi un **Divanetto** `360` × `60` con `6` posti.
  8. Linguetta **Sala** → **+ Aggiungi arredo** → **Divanetto** → `200`, `70`, posti `3` → **AGGIUNGI**; trascinalo contro una parete → **SALVA SALA**. In **Disponi** accosta un tavolo al divanetto a muro, poi allontanalo.
- ✅ **Deve succedere**:
  - passo 3: piccola vibrazione, il divanetto si mette **dritto e accostato** al tavolo; le **sedie di quel lato spariscono**; compare "🛋️ Divanetto al tavolo N: ora ha 7 posti."; al centro del tavolo **7 posti** e il totale in alto sale di 1; lo schienale del divanetto è dalla parte lontana dal tavolo;
  - passo 4: con 4 posti il divanetto diventa **rosso** (45 cm a persona: troppo stretto) e la finestra lo dice, ma resta possibile; il tavolo passa a 8 posti e poi torna a 7;
  - passo 5: il divanetto **segue** il tavolo quando lo sposti e quando lo giri;
  - passo 6: il divanetto si allontana, diventa **tratteggiato** ("Da solo: i suoi posti non contano"), le sedie del tavolo tornano e il tavolo torna a **6 posti**;
  - passo 7: la finestra del divanetto dice **Ai tavoli X e Y**; ognuno dei due tavoli prende **3 posti** dal divanetto;
  - passo 8: il divanetto a muro da solo è solo un arredo (i posti non contano); con il tavolo accostato le sedie di quel lato spariscono e il tavolo prende i suoi 3 posti; allontanando il tavolo tutto torna come prima.
- ❌ **Se non succede**: screenshot del passo e due righe su cosa hai fatto.
- **Alla fine**: niente da rimettere (togli pure i divanetti di prova).
- [ ] OK  - [ ] KO   Note: ______

#### 1.51 — Pianta della sala: distanze degli oggetti e metro *(piano: PSA-08)*
- **Dove**: 🖥️ si fa sull'**emulatore** (va bene anche un tablet).
- **Telefoni e ruoli**: Telefono B come **Titolare** (dentro **🪑 Pianta della sala**).
- **Prima di iniziare**: prove **1.47–1.48** fatte (sala con bancone e almeno una **Porta** fra gli arredi; se non c'è: **+ Aggiungi arredo** → **Porta**, mettila sulla parete in basso).
- **Passi**:
  1. Linguetta **Sala**: tocca il **bancone** nella pianta e guarda la pianta e il riquadro **SELEZIONATO**.
  2. Trascina lentamente il bancone verso il centro della sala, senza alzare il dito.
  3. Nel riquadro **SELEZIONATO** tocca il pulsante **←** (distanza a sinistra) → scrivi `150` → **SPOSTA**.
  4. Porta il bancone sopra la porta in basso e guarda il pulsante **↓**.
  5. Tocca **📏 Misura** in alto a destra della pianta. Appoggia il dito su un angolo della sala e trascinalo fino a uno spigolo del bancone; poi fai una seconda misura; poi due dita per lo zoom. Tocca **📏 Fine**.
  6. Linguetta **Disponi**: tocca un tavolo e guarda la pianta e la finestra **Tavolo**; tocca **→** e scrivi `100` → **SPOSTA** → **SALVA**. Poi fai lo stesso con un divanetto.
  7. **↶** (Annulla).
- ✅ **Deve succedere**:
  - passo 1: dal bancone partono **4 linee blu tratteggiate** (sinistra, destra, alto, basso) con i **cm** scritti; nel riquadro ci sono 4 pulsanti tipo **← 120 cm · parete**, **↓ 525 cm · Porta** (se in quella direzione prima del muro c'è un arredo, la misura arriva fino all'arredo e ne scrive il nome); se è contro il muro: **↑ 0 cm · parete**;
  - passo 2: le linee e i numeri **cambiano mentre lo sposti**;
  - passo 3: il bancone si sposta da solo e ora a sinistra c'è **150 cm**;
  - passo 4: la misura verso il basso arriva alla **Porta** e ne scrive il nome;
  - passo 5: compare una **linea verde scuro** con la misura in cm (es. **245 cm**) che si aggancia ad angoli e spigoli; in modalità metro gli oggetti non si spostano; dopo **Fine** si torna normali;
  - passo 6: anche il tavolo e il divanetto hanno le 4 linee blu (misurate dal bordo del **tavolo**, non dalle sedie) e i 4 pulsanti; con **→ 100** il tavolo si sposta e i divanetti accostati lo seguono;
  - passo 7: il tavolo torna dov'era;
  - se un oggetto esce dalla sala le linee e i pulsanti diventano **rossi**.
- ❌ **Se non succede**: screenshot del passo.
- **Alla fine**: niente da rimettere (se vuoi, **ANNULLA** nella linguetta Sala).
- [ ] OK  - [ ] KO   Note: ______

#### 1.52 — Pianta della sala: nuova pagina Disponi, "+ AGGIUNGI" e colori spiegati *(piano: PSA-09)*
- **Dove**: 🖥️ si fa sull'**emulatore** (va bene anche un tablet).
- **Telefoni e ruoli**: Telefono B come **Titolare** (dentro **🪑 Pianta della sala**).
- **Prima di iniziare**: prove **1.47–1.51** fatte (sala salvata, almeno un **Quadrato**, un **Rettangolare** e un **Divanetto** nella linguetta **Tavoli**, nessun tipo **Rotondo**; se hai un Rotondo, per il passo 4 prova con una forma che non hai).
- **Passi**:
  1. Linguetta **Disponi**: guarda la pagina dall'alto in basso.
  2. Tieni premuto per un secondo il pulsante **↔ Distanze** (e poi gli altri).
  3. Tocca la scritta **Passaggi ⓘ** in alto a destra.
  4. **+ AGGIUNGI** → **Tavolo** → **Rotondo** (la forma che non hai).
  5. Fai zoom su un angolo libero della sala → **+ AGGIUNGI** → **Tavolo** → **Quadrato** → scegli il tuo quadrato.
  6. **+ AGGIUNGI** → **Divanetto** → il tuo divanetto.
  7. Riempi la sala: ripeti **+ AGGIUNGI** → **Tavolo** → **Rettangolare** finché non c'è più posto, poi una volta ancora.
  8. Tocca un tavolo, guarda le linee nella pianta, poi tocca **ANNULLA**; tocca il pavimento vuoto e guarda di nuovo le linee.
- ✅ **Deve succedere**:
  - passo 1: la pianta occupa quasi tutta la pagina; sopra ci sono i contatori (**posti**, **tavoli**, **Passaggi ● N ok ● N stretti ● N da sistemare**) e 5 pulsanti con l'icona e la scritta sotto (**Annulla**, **Rifai**, **Distanze**, **Griglia**, **Adatta**); in basso solo il pulsante blu **+ AGGIUNGI**; in alto a destra, accanto a **SALVA**, il pulsante **NUOVA**;
  - passo 2: compare un fumetto che spiega il pulsante (es. "Mostra o nascondi le distanze colorate");
  - passo 3: si apre **Cosa vogliono dire i colori** con verde (da 90 cm), giallo (60–90), rosso (sotto 60 o sovrapposti), i colori delle sedie e le linee blu;
  - passo 4: si apre **Nessun tavolo così** ("Si creano nella linguetta Tavoli…"); **VAI A TAVOLI** apre la linguetta **Tavoli**; non ci sono campi per scrivere misure nuove;
  - passo 5: l'elenco mostra solo i quadrati che hai, con "**N liberi su M**" (o "⚠️ già tutti usati"); il tavolo compare **dentro la sala, in un punto libero vicino a dove stavi guardando**, a 30 cm o più da tavoli e arredi, senza sovrapporsi;
  - passo 6: lo stesso per il divanetto;
  - passo 7: quando non c'è più posto il tavolo compare **fuori dalla piantina, a destra**, con l'avviso "In sala non c'era posto libero: l'ho messo fuori dalla pianta…", e la pianta si sposta per farlo vedere; se ne aggiungi un altro va sotto il primo;
  - passo 8: con il tavolo scelto si vedono **solo le 4 quote blu** (niente linee verdi, gialle o rosse); senza niente scelto si vedono **solo le linee colorate dei passaggi**; le etichette con i numeri **non si coprono** tra loro (se sono vicine una si sposta un po' più in là).
- ❌ **Se non succede**: screenshot del passo e due righe su cosa hai fatto.
- **Alla fine**: **↶ Annulla** fino a togliere i tavoli aggiunti (o non salvare).
- [ ] OK  - [ ] KO   Note: ______

#### 1.53 — Pianta della sala: finestra Modifica, lati senza sedie e sedie tolte *(piano: PSA-10)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: in **Disponi** c'è almeno un **Rettangolare** da 6 posti, staccato dagli altri.
- **Passi**:
  1. Tocca il rettangolare (un tocco, senza trascinare).
  2. Nella finestra: **N° tavolo** `7`, **Nome / nota** `Rossi 20:30`, **+** sui posti, **↑ Sopra** in "Lato senza sedie", poi **ANNULLA**.
  3. Tocca di nuovo il tavolo e rifai le stesse cose, ma alla fine **SALVA**. Poi tocca **↶ Annulla** una volta e **↷ Rifai** una volta.
  4. Trascina il tavolo da un'altra parte col dito (senza aprire nulla), poi **↶**.
  5. Tieni premuta una sedia del lato lungo e trascinala lontano dal tavolo; lasciala.
  6. Tocca il tavolo → **+** sui posti → **SALVA**.
  7. Tieni premuta un'altra sedia e spostala; tocca il tavolo → **−** sui posti → **SALVA**.
  8. Tocca una sedia del tavolo (un tocco) → **Togli sedia**.
- ✅ **Deve succedere**:
  - passo 1: si apre la finestra **Tavolo** con misure, stato delle sedie, **N° tavolo**, **Nome / nota**, posti **− N +**, i 4 pulsanti **↑ Sopra / ↓ Sotto / ← Sinistra / → Destra**, le quote, **Ruota 90°**, **Duplica**, **Togli**, e in fondo **SALVA** e **ANNULLA**; la finestra non si chiude toccando fuori;
  - passo 2: ogni modifica **si vede subito** nella pianta (il numero, la nota in viola sotto il tavolo, le sedie del lato sopra spariscono e si ridistribuiscono sugli altri lati con lo stesso numero di posti); dopo **ANNULLA** il tavolo torna **esattamente** com'era e resta selezionato;
  - passo 3: dopo **SALVA** le modifiche restano, in alto compare "Modificata · non salvata"; **↶** le toglie **tutte insieme** (un solo passo) e **↷** le rimette;
  - passo 4: il trascinamento è immediato (senza finestra) e **↶** lo annulla;
  - passo 5: dove c'era la sedia resta **un posto vuoto**; le altre sedie **non si spostano**;
  - passo 6: il **+** riempie **il posto vuoto** (la sedia staccata resta dov'è e conta ancora);
  - passo 7: con **−** il posto vuoto sparisce e le sedie rimaste si **ridistribuiscono e si allargano**;
  - passo 8: la sedia sparisce, resta il posto vuoto e i posti scendono di 1;
  - con un tavolo senza più spazio per le sedie, **+** mostra "Intorno al tavolo non c'è spazio per un'altra sedia…" e i posti non cambiano.
- ❌ **Se non succede**: screenshot del passo.
- **Alla fine**: niente (o non salvare la disposizione).
- [ ] OK  - [ ] KO   Note: ______

#### 1.54 — Pianta della sala: pulsante NUOVA *(piano: PSA-11)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: in **Disponi** è aperta una disposizione salvata (es. **Sabato sera**).
- **Passi**:
  1. Sposta un tavolo (non salvare) → in alto **NUOVA** → **Copia di questa**.
  2. **SALVA** → nome `Prova copia` → **SALVA**.
  3. **NUOVA** → **Sala vuota**.
  4. Linguetta **Salvate**: apri **Sabato sera**.
- ✅ **Deve succedere**:
  - passo 1: si apre una finestra con **Sala vuota** e **Copia di questa (con le modifiche che vedi)**; la copia ha il tavolo spostato, il titolo **Copia di Sabato sera**, "Modificata · non salvata" e l'avviso "Copia pronta…"; **↶** è spento;
  - passo 2: la copia si salva come disposizione nuova;
  - passo 3: se c'è qualcosa non salvato chiede prima se salvarlo; poi la sala è vuota con il titolo **Nuova disposizione**;
  - passo 4: **Sabato sera** è **com'era salvata** (senza lo spostamento del passo 1).
- ❌ **Se non succede**: screenshot del passo.
- **Alla fine**: in **Salvate** elimina **Prova copia**.
- [ ] OK  - [ ] KO   Note: ______

#### 1.55 — Pianta della sala: Predisposizione automatica *(piano: PSA-12, PSA-13)*
- **Dove**: 🖥️ emulatore (meglio un tablet o l'emulatore **Pixel Tablet** per guardare il risultato).
- **Telefoni e ruoli**: Telefono B come **Titolare**; Root sul PC o sull'emulatore.
- **Prima di iniziare**: **Prenotazioni** accese su `testVittorio000`; sala salvata; nella linguetta **Tavoli** almeno: **Quadrato 80 × 80** (4 posti, ne ho `10`) e **Rettangolare 160 × 80** (6 posti, ne ho `4`). Per una data di prova (es. **domani**, **Cena**) inserisci nelle Prenotazioni: `Rossi` 2 persone tavolo `5`, `Bianchi` 4 persone, `Verdi` 6 persone, `Neri` 10 persone, `Gialli` 3 persone (senza numero di tavolo dove non indicato).
- **Passi**:
  1. Pianta della sala: guarda le linguette in alto.
  2. Linguetta **✨ Auto**: scegli la data di prova e **Cena**.
  3. Tocca **✨ DISPONI AUTOMATICAMENTE**.
  4. Tocca **VEDI LA SALA** e guarda la pianta.
  5. Torna in **✨ Auto** e ripeti con **30 prenotazioni** (aggiungine altre di 4–8 persone) o con una sala piccola.
  6. Root → **Ristorante Test** → moduli → spegni **Predisposizione automatica** → **SALVA MODULI**; riapri la Pianta sul telefono. Poi riaccendila e salva.
  7. Spegni le **Prenotazioni** (Root, solo su Ristorante Test) e riapri la Pianta; poi riaccendile.
- ✅ **Deve succedere**:
  - passo 1: c'è la quinta linguetta **✨ Auto** (si legge per intero);
  - passo 2: compare l'elenco delle prenotazioni del servizio scelto (nome, persone, ora, tavolo se c'è); le prenotazioni **non si possono cambiare** da qui;
  - passo 3: una finestra "Predisposizione in corso" per qualche secondo (al massimo circa 5);
  - passo 4: il resoconto **Sala pronta** dice quante prenotazioni e persone sono in sala, con quanti tavoli, e i cm dei passaggi; nella pianta: **Neri** ha una tavolata (tavoli uniti in fila, a L o imperiale) da almeno 10 posti; i tavoli sono **contro le pareti e in file ordinate**, nessuno si sovrappone, nessuno davanti alla porta; **solo Rossi** ha il numero **5**, gli altri tavoli sono senza numero; sotto ogni tavolo c'è il **nome e l'ora** in viola; il titolo è "Automatica · gg/mm Cena" e la disposizione è da salvare;
  - passo 5: **tutte** le prenotazioni sono sistemate: il resoconto dice **⚠️ Spazio stretto** (passaggi più stretti e/o sedie più vicine), **⚠️ Servono più tavoli di quelli che hai** con il tipo e quanti in più, e **⚠️ In sala non c'è posto per…** con l'elenco; quei tavoli sono **fuori dalla piantina, a destra, in colonna**, con scritto sotto **FUORI SALA · nome**; i contatori in alto mostrano ⚠️ tavoli;
  - passo 6: con l'opzione spenta la linguetta **✨ Auto** non c'è; riaccesa torna;
  - passo 7: senza Prenotazioni la linguetta **✨ Auto** non c'è.
- ❌ **Se non succede**: screenshot della pianta e del resoconto.
- **Alla fine**: cancella le prenotazioni di prova; non salvare le disposizioni automatiche (o eliminale da **Salvate**).
- [ ] OK  - [ ] KO   Note: ______

#### 1.56 — Colori delle card, Magazzino, stampa della chiamata, piatti modificati, logo delle notifiche *(piano: MAG-07, STA-23, STA-24, ROOT-MOD-07)*
- **Dove**: 📱 telefoni veri con le stampanti per i passi 3–4; il resto sull'emulatore.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Titolare**; Root.
- **Prima di iniziare**: stampanti di Cucina accese; Root su **Ristorante Test**.
- **Passi**:
  1. Telefono B: schermata principale; guarda i colori delle card.
  2. Telefono B: **Magazzino**: guarda l'elenco con sezioni e articoli.
  3. Telefono A: apri un tavolo con 2 piatti di Cucina, invia; poi **📣 Chiama** la portata.
  4. Root → moduli **Scontrino e comande**: lascia **ModificaRettificaEraOra** (predefinito). Telefono A: tavolo con **2 x Carbonara** inviati; cambia le 2 Carbonare in **2 x Cotoletta** e invia. Poi su un altro tavolo cambia 2 Carbonare in **1 Cotoletta** e **1 Filetto** e invia. Guarda stampa e schermo di Cucina. Poi scegli **ModificaRettificaNuovoPiatto** → **SALVA MODULI** e rifai una modifica.
  5. Root → **Ristorante Test** → immagini: se il cliente **non** ha un logo per le notifiche, guarda la sezione del logo delle notifiche.
- ✅ **Deve succedere**:
  - passo 1: **Comanda** verde, **Cassa** blu; **Cucina**, **Griglia**, **Pizza** arancione scuro; **Consigliati** e **Prenotazioni** viola; **Configurazione** verde, **Gestione** blu; **Pulizia** e **Report** verde acqua; le scritte si leggono bene;
  - passo 2: le **sezioni** si distinguono a colpo d'occhio dagli articoli (intestazione diversa), gli articoli sono sotto la loro sezione;
  - passo 3: sullo scontrino c'è **CHIAMATA N. 1** in grande (niente simboli strani o quadratini); la seconda chiamata dice **CHIAMATA N. 2**;
  - passo 4: con **EraOra** compare il blocco dei piatti modificati con le quantità: "ERA: 2x Carbonara" / "ORA: 2x Cotoletta" (raggruppati quando cambiano nello stesso piatto); nel caso 1 Cotoletta + 1 Filetto le righe sono **separate**; lo stesso sugli schermi di Cucina; le due opzioni non si possono scegliere insieme; con **NuovoPiatto** il piatto cambiato esce come piatto nuovo;
  - passo 5: la Root propone il **logo dell'app** come logo delle notifiche (interruttore già acceso); si scrive davvero solo dopo **SALVA MODULI**.
- ❌ **Se non succede**: foto dello scontrino o screenshot.
- **Alla fine**: Root: rimetti **ModificaRettificaEraOra** → **SALVA MODULI**; chiudi i tavoli di prova.
- [ ] OK  - [ ] KO   Note: ______

#### 1.57 — Cassa: pulsanti dello Scontrino e numero dei paganti *(piano: CAS-16, CAS-17)*
- **Dove**: 🖥️ emulatore e 📱 un telefono piccolo.
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: un tavolo aperto con almeno 4 piatti inviati, **4 adulti** e **2 bambini**.
- **Passi**:
  1. Cassa → scegli il tavolo → scheda **Scontrino**: guarda i pulsanti in fondo.
  2. Tocca **CONSUMI PER PAGANTI**: guarda il campo del numero dei paganti; tocca una voce dell'elenco.
  3. Tocca **GENERA** senza scrivere nulla. Poi scrivi `3` → **GENERA** → **GENERA PAGANTI**.
  4. Torna indietro → **DIVIDI PER PAGANTI**: guarda il campo e la quota; poi scrivi `3`.
  5. Nel campo vuoto tocca **+**.
- ✅ **Deve succedere**:
  - passo 1: i 6 pulsanti (**CONSUMI PER PAGANTI**, **DIVIDI PER PAGANTI**, **STAMPA**, **TOT. REALE**, **INDIETRO**, **CHIUDI CONTO**) sono **tutti alti uguali**, a **metà riga** ciascuno, con le scritte della stessa grandezza e allineati in colonna; nella scheda **Ordine dettagliato** INDIETRO / AGGIUNGI / SALVA sono come prima;
  - passo 2: il campo è **vuoto** con la scritta grigia **es. 6** (i coperti); i paganti **non** sono ancora creati; toccando una voce compare "Premi prima GENERA…";
  - passo 3: senza numero compare "Scrivi prima quanti sono i paganti…"; con `3` compaiono **Pagante 1…3**;
  - passo 4: campo vuoto con **es. 6**, quota **€ 0,00** finché non scrivi; con `3` la quota è il totale diviso 3;
  - passo 5: il campo parte dal numero suggerito.
- ❌ **Se non succede**: screenshot del passo.
- **Alla fine**: niente (non chiudere il conto).
- [ ] OK  - [ ] KO   Note: ______

#### 1.58 — Cassa: Alla romana solo sui coperti adulti *(piano: CAS-18)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: opzione **Bambini** accesa nella Root; tavolo con **4 adulti**, **2 bambini** e un totale facile (es. **€ 120,00**); un secondo tavolo **senza bambini**.
- **Passi**:
  1. Cassa → primo tavolo → scheda **Scontrino**: guarda la card **Alla romana** e il riepilogo a destra (**QUOTA ALLA ROMANA**).
  2. Togli la spunta **Solo adulti**.
  3. Passa al secondo tavolo e poi torna al primo.
  4. Apri **DIVIDI PER PAGANTI**.
- ✅ **Deve succedere**:
  - passo 1: sotto la quota c'è la spunta **Solo adulti**, **accesa**: **€ 30,00 a testa (4 adulti)**; il riepilogo dice lo stesso;
  - passo 2: **€ 20,00 a testa (6 coperti)**, anche nel riepilogo (come prima di questa modifica);
  - passo 3: sul secondo tavolo la spunta **non c'è**; tornando al primo la spunta è di nuovo **accesa**;
  - passo 4: la pagina non ha la spunta: si divide per il numero che scrivi.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: niente.
- [ ] OK  - [ ] KO   Note: ______

#### 1.59 — Cassa: scontrino e storico condivisi in PDF, anche per ogni pagante *(piano: CAS-19, CAS-20)*
- **Dove**: 📱 telefono vero con **WhatsApp** (per i passi 1–3); con la stampante cassa per il passo 4.
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Cassa**.
- **Prima di iniziare**: logo dello scontrino e QR attivi nella Root (Scontrino, logo e QR); un tavolo con piatti inviati.
- **Passi**:
  1. Linguetta laterale **◀** → **CONDIVIDI CONTO** → **SCONTRINO DETTAGLIATO** → manda a te stesso su WhatsApp. Ripeti con **RIEPILOGO RAGGRUPPATO**.
  2. **CONSUMI PER PAGANTI** → `2` → **GENERA** → assegna alcune voci al Pagante 1 e altre al Pagante 2 (lascia vuoto un eventuale Pagante 3 se lo crei) → **STAMPA / CONDIVIDI**.
  3. Sulla riga **Pagante 1** tocca **📤 CONDIVIDI** → WhatsApp.
  4. Sulla riga **Pagante 2** tocca **🖨️ STAMPA**; poi **🖨️ STAMPA TUTTI**.
  5. Root → spegni **Stampante cassa** → **SALVA MODULI**; in Cassa riapri **CONSUMI PER PAGANTI**.
  6. Metti la stampante cassa in **PAUSA** (Stampanti) e prova **STAMPA** dello scontrino → **📤 CONDIVIDI**.
  7. Linguetta **◀** → **CONDIVIDI STORICO** (con un periodo con molti conti) → mandalo a te stesso via email o WhatsApp.
- ✅ **Deve succedere**:
  - passo 1: si apre la scelta delle app (WhatsApp, Gmail, Drive…); arriva un **PDF** (es. `Conto_Tavolo_12.pdf`) **uguale allo scontrino stampato**: logo, intestazione, righe allineate, totali, QR se acceso; **non** testo sparso; uno scontrino molto lungo va su **più pagine** (numerate in basso, es. **2 / 3**) senza righe tagliate;
  - passo 2: la finestra **Stampa o condividi i paganti** ha una riga per pagante con totale e i pulsanti **🖨️ STAMPA** e **📤 CONDIVIDI**; un pagante senza voci è grigio con i pulsanti spenti;
  - passo 3: arriva il PDF con **solo** le voci del Pagante 1 e "PAGANTE: 1";
  - passo 4: esce lo scontrino del Pagante 2; **STAMPA TUTTI** stampa i paganti con voci, uno dopo l'altro;
  - passo 5: il pulsante si chiama **CONDIVIDI PAGANTI** e nella finestra c'è solo **📤 CONDIVIDI**;
  - passo 6: si condivide il PDF dello scontrino;
  - passo 7: arriva il PDF dello storico, su più pagine se è lungo.
- ❌ **Se non succede**: inoltrami il PDF ricevuto o uno screenshot.
- **Alla fine**: riaccendi **Stampante cassa** e togli la pausa.
- [ ] OK  - [ ] KO   Note: ______

#### 1.60 — Comanda: linguetta "Non in cucina" *(piano: COM-36)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Prima di iniziare**: nel menu i **Dolci** sono configurati per **non** andare a nessun reparto (Configurazione → dolce → interruttori Cucina/Griglia/Pizza spenti); le bevande come di default.
- **Passi**:
  1. Comanda senza tavolo aperto: guarda il bordo destro dello schermo.
  2. Apri un tavolo: 2 Coca Cola, 1 Acqua, 1 Carbonara, 1 Tiramisù → **INVIA**. Poi aggiungi 2 Coca Cola e 1 Fanta → **INVIA**. Poi aggiungi 1 Sprite **senza** inviare.
  3. Tocca la linguetta **◀** sul bordo; poi trascinala in su e verso sinistra.
  4. Tocca **🥤 Bibite**; chiudi; tocca **🍰 Dolci**.
  5. Elimina dopo l'invio una Fanta → **INVIA**; riapri la linguetta → **🥤 Bibite**.
  6. Apri la scelta dei piatti di una sezione e guarda il bordo.
- ✅ **Deve succedere**:
  - passo 1: **nessuna** linguetta senza tavolo;
  - passo 2: la pagina della Comanda è **uguale a prima**;
  - passo 3: si apre il pannello grigio scuro **🥤 NON IN CUCINA** (stessa grafica della Cassa) con solo le sezioni del tavolo che non vanno ai reparti, ciascuna con il numero di pezzi (es. **🥤 Bibite (6)**, **🍰 Dolci (1)**); la **Carbonara non c'è**; la linguetta si sposta e cambia lato;
  - passo 4: **Bibite** mostra **Ordine iniziale · hh:mm**: 2 x Coca Cola, 1 x Acqua; **Aggiornamento 1 · hh:mm**: 2 x Coca Cola, 1 x Fanta; **Da inviare**: 1 x Sprite; **Dolci**: 1 x Tiramisù;
  - passo 5: la Fanta compare **barrata** con "(eliminato hh:mm)" e il conteggio scende di 1;
  - passo 6: la linguetta **sparisce** nella scelta dei piatti e ricompare tornando alla pagina del tavolo.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: annulla o chiudi il tavolo di prova.
- [ ] OK  - [ ] KO   Note: ______

#### 1.61 — Pianta: quota "dietro la sedia" e pulsante RICOMINCIA *(piano: PSA-14)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare** (dentro **🪑 Pianta della sala**).
- **Prima di iniziare**: in **Disponi** almeno un quadrato da 4 posti vicino a una parete (come nel documento bug: circa 85 cm dal muro).
- **Passi**:
  1. Tocca il tavolo e guarda le linee blu; chiudi la finestra con **ANNULLA**.
  2. Tocca il pavimento vuoto e guarda le linee colorate.
  3. In basso tocca **⟲ RICOMINCIA** → **RICOMINCIA**.
  4. Tocca **↶ Annulla**.
  5. Con la pianta vuota tocca **⟲ RICOMINCIA**.
- ✅ **Deve succedere**:
  - passo 1: sui lati con le sedie la quota dice tutte e due le misure, es. **"85 · 45 dietro la sedia"** (85 dal bordo del tavolo, 45 lo spazio che resta dietro lo schienale); sui lati senza sedie un solo numero; le scritte **non si coprono** tra loro;
  - passo 2: la linea del passaggio dice **45** (lo spazio vero dietro la sedia), con lo stesso numero della quota;
  - passo 3: chiede **"Ricominciare da capo?"** con il numero di oggetti; dopo la conferma tavoli e divanetti spariscono, la sala (pareti e arredi) resta; in alto "Modificata · non salvata";
  - passo 4: tutto torna com'era;
  - passo 5: avviso "La pianta è già vuota…".
- ❌ **Se non succede**: screenshot.
- **Alla fine**: non salvare.
- [ ] OK  - [ ] KO   Note: ______

#### 1.62 — Pianta: Automatica, ANNULLA e RITENTA *(piano: PSA-15)*
- **Dove**: 🖥️ emulatore (meglio **Pixel Tablet**).
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: come la prova **1.55** (prenotazioni di prova su una data, tavoli nella linguetta Tavoli). In **Disponi** apri una disposizione salvata e sposta un tavolo **senza salvare**.
- **Passi**:
  1. Linguetta **✨ Auto** → data e servizio → **✨ DISPONI AUTOMATICAMENTE**.
  2. Nella finestra che chiede di salvare tocca **CONTINUA SENZA SALVARE**.
  3. Nella finestra del risultato tocca **🔄 RITENTA (un'altra proposta)**; ripeti 2 volte.
  4. Tocca **↩️ ANNULLA (torna a com'era prima)**.
  5. Rilancia l'Automatica → **VEDI LA SALA** → **SALVA** con un nome.
- ✅ **Deve succedere**:
  - passo 1–2: prima di partire chiede se salvare il lavoro non salvato (SALVA E CONTINUA / CONTINUA SENZA SALVARE / ANNULLA);
  - passo 3: ogni RITENTA mostra una sistemazione **diversa** ma buona uguale (stessi seduti, stessi tavoli, stesso passaggio): il resoconto dice **"Sistemazione N di M ugualmente buone"**; se non ce ne sono altre dice **"…questa è la migliore trovata"**;
  - passo 4: torna la disposizione di prima **con il tavolo spostato** (anche se non era salvata) e **↶** funziona come prima; avviso "Proposta scartata…"; si resta nella linguetta **✨ Auto**;
  - passo 5: finché non tocchi **SALVA** non resta niente; dopo il salvataggio è in **Salvate**.
- ❌ **Se non succede**: screenshot del resoconto.
- **Alla fine**: elimina da **Salvate** la disposizione di prova.
- [ ] OK  - [ ] KO   Note: ______

#### 1.63 — Pianta: Automatica, un solo tavolo quando basta *(piano: PSA-16)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare**.
- **Prima di iniziare**: nella linguetta **Tavoli** un quadrato da **4 posti** (ne hai almeno 8). Prenotazioni di prova: 4, 4, 4, 3, 2 persone (e una da 10).
- **Passi**:
  1. **✨ DISPONI AUTOMATICAMENTE** → **VEDI LA SALA**.
  2. Cambia i tavoli nella linguetta **Tavoli** (es. aggiungi un rettangolare da 6 o un tondo da 5, o togli i quadrati e metti quadrati da 2) e rifai l'Automatica.
- ✅ **Deve succedere**:
  - passo 1: ogni prenotazione da 4 ha **un solo tavolo da 4** (non 2 tavoli uniti); quella da 10 ha i tavoli uniti; se lo spazio è poco i passaggi possono scendere fino a 60 cm (linee gialle) pur di non unire tavoli inutili, ma le sedie non si stringono;
  - passo 2: il motore usa i tavoli che hai configurato tu: unisce tavoli solo quando un tavolo non basta (es. con soli quadrati da 2, 4 persone = 2 quadrati) o quando i tavoli adatti sono già tutti usati.
- ❌ **Se non succede**: screenshot della pianta e della linguetta Tavoli.
- **Alla fine**: niente da salvare.
- [ ] OK  - [ ] KO   Note: ______

#### 1.64 — Prenotazioni: tavolo vuoto senza numero *(piano: PRE-04)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare** in **Prenotazioni** (modalità **Semplice**).
- **Passi**:
  1. **+ TAVOLO VUOTO** → lascia vuoto il numero, capienza `4` → **SALVA**.
  2. Guarda l'elenco e il riepilogo.
  3. Tocca il tavolo appena creato → modifica → numero `12` → **SALVA**.
- ✅ **Deve succedere**:
  - passo 1: il campo dice **"Numero del tavolo (facoltativo, si può aggiungere dopo)"** e si salva senza errore;
  - passo 2: compare **"Tavolo libero (senza numero)"** con il badge **"—"**, e nel riepilogo **"Tavolo senza numero · 4 posti — Libero"**; i conteggi delle persone prenotate non cambiano;
  - passo 3: diventa **"Tavolo 12 libero"** con il badge **T12**.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: elimina il tavolo di prova.
- [ ] OK  - [ ] KO   Note: ______

#### 1.65 — Pianta: scritte e misure leggibili (impaginazione) *(piano: PSA-17)*
- **Dove**: 🖥️ emulatore e 📱 telefono vero (anche piccolo); se puoi un tablet.
- **Telefoni e ruoli**: Telefono B come **Titolare** (dentro **🪑 Pianta della sala**).
- **Prima di iniziare**: una disposizione con molti tavoli (es. il risultato dell'Automatica della prova 1.55) e una con **un solo tavolo** vicino al muro in alto a sinistra, accanto al divanetto (come nel documento bug).
- **Esempio di come deve venire**: le immagini in `documentazione/disegni/pianta_01-12/` (disegnate con il codice vero dell'app).
- **Passi**:
  1. Disposizione con molti tavoli, niente selezionato: guarda la pianta intera.
  2. Ingrandisci con due dita su un angolo affollato; poi spostati verso i bordi dello schermo.
  3. Tocca **ANNULLA** nella finestra e trascina un tavolo in mezzo agli altri, lentamente.
  4. Disposizione con un solo tavolo vicino al muro: tocca il tavolo e guarda le misure.
  5. Condividi la disposizione come immagine (WhatsApp) e guarda i nomi.
- ✅ **Deve succedere**:
  - passo 1: **nessuna scritta sopra un'altra**; i numeri dei passaggi stanno sulla loro linea o accanto, e quando sono un po' spostati una **sottile linea guida** li collega alla linea; nome della prenotazione, ora e posti stanno **dentro il tavolo** quando ci stanno (anche su 2–3 righe: "paolo / paolini / 20:30 / 12 posti"), altrimenti subito sotto il tavolo; solo nei tavolini più piccoli il nome può essere accorciato ("miri…") e si legge intero ingrandendo;
  - passo 2: ingrandendo tutto si legge per intero; **nessuna scritta tagliata** dal bordo dello schermo; nessuna scritta sotto il pulsante **📏 Misura** o sotto la striscia d'aiuto in basso;
  - passo 3: le misure blu seguono il tavolo e restano leggibili, senza scatti;
  - passo 4: 4 misure compatte su due righe: in grande lo **spazio libero dietro la sedia** (es. **26 cm libero**) e in piccolo la **distanza dal tavolo** (es. **66 dal tavolo**); sui lati senza sedie un numero solo; nessuna misura esce dallo schermo o copre le altre;
  - passo 5: nell'immagine ci sono tavoli, numeri e nomi, senza linee colorate né misure.
- ❌ **Se non succede**: screenshot (con lo zoom che stavi usando).
- **Alla fine**: niente da salvare.
- [ ] OK  - [ ] KO   Note: ______

#### 1.66 — Rettifica: cosa stampano i reparti (4 scelte in Root) *(piano: STA-25, ROOT-MOD-08)*
- **Dove**: 📱 telefoni veri con le stampanti di Cucina e Griglia (meglio anche una da 58 mm); Root.
- **Telefoni e ruoli**: Telefono A come **Comanda**; Root su **Ristorante Test**.
- **Prima di iniziare**: Root → **Formato comande** → sotto "Piatto modificato dopo l'invio" c'è **"Cosa stampano i reparti con una rettifica"** con 4 scelte. Smistamento normale (Cucina e Griglia). Apri il **tavolo 5**: 2 Carbonara (Cucina), 1 Tagliata (Griglia), 2 Coca Cola → **INVIA** (Ordine iniziale).
- **Passi** (per ogni scelta: Root → scelta → **SALVA MODULI**, poi sul tavolo 5):
  1. **Scelta 1 · Solo la rettifica**: cambia 1 Carbonara in **Amatriciana**, elimina la **Tagliata**, aggiungi **1 Patate al forno** → **INVIA**.
  2. **Scelta 2 · Rettifica + ordine aggiornato**: rifai una modifica simile (es. l'altra Carbonara in Gricia) → **INVIA**.
  3. **Scelta 3 · Solo l'ordine aggiornato**: elimina un piatto → **INVIA**.
  4. **Scelta 4 · Nessuna stampa (a voce)**: modifica un piatto e aggiungi un piatto nuovo → **INVIA**.
  5. Con la scelta 1 prova anche **ModificaRettificaNuovoPiatto** (sopra) con una modifica.
  6. Root: con le scelte 3 e 4 guarda la scelta EraOra / NuovoPiatto; tocca ⓘ.
  7. Root: metti **"Invia tutto sia a Griglia che a Cucina"** e rifai il passo 2.
- ✅ **Deve succedere**:
  - passo 1: **Cucina**: "*** AGGIORNAMENTO 1 + RETTIFICHE ***", "NUOVE PORTATE (AGG. 1)" con le Patate e "PIATTI MODIFICATI" con ERA: 1x Carbonara / ORA: 1x Amatriciana. **Griglia**: "*** RETTIFICA COMANDA ***" con "PIATTI ELIMINATI · NO: Tagliata" (come sempre);
  - passo 2: lo stesso foglietto e poi, **tagliato a parte**, un secondo foglietto "*** ORDINE INIZIALE *** / *** AGGIORNATO ALLE hh:mm *** / SOSTITUISCE COMANDA DELLE hh:mm" con i piatti di quell'ordine **già corretti**; un reparto che non ha più piatti in quell'ordine riceve "NESSUN PIATTO PER QUESTO REPARTO (eliminati con la rettifica)";
  - passo 3: **nessun** foglietto di rettifica: solo l'ordine aggiornato (e, se hai aggiunto piatti, prima un normale "AGGIORNAMENTO N");
  - passo 4: nessun foglietto per la rettifica; i piatti nuovi escono come "AGGIORNAMENTO N" normale;
  - passo 5: il piatto nuovo è sotto **"AL POSTO DEI PIATTI ELIMINATI"** (su 58 mm: ">> AL POSTO DEGLI ELIMINATI <<") con "rif. ORDINE INIZIALE", **non** tra le nuove portate;
  - passo 6: con 3 e 4 EraOra / NuovoPiatto è grigio; la descrizione sotto la scelta spiega cosa succede;
  - passo 7: **entrambi** i reparti ricevono rettifica e ordine aggiornato, con il reparto scritto su ogni riga;
  - **in tutte le scelte**: Cassa e schermi dei reparti mostrano piatti eliminati e modificati **come prima**.
- ❌ **Se non succede**: foto dei foglietti.
- **Alla fine**: Root → scelta **1 · Solo la rettifica** → **SALVA MODULI**; chiudi il tavolo 5.
- [ ] OK  - [ ] KO   Note: ______

#### 1.67 — Rettifica: finestra del cameriere e avviso "rettifiche non inviate" *(piano: COM-37)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono A come **Comanda**.
- **Passi**:
  1. Su un tavolo con piatti inviati, tocca **elimina** su un piatto già inviato; poi **modifica** su un altro.
  2. Conferma una modifica e, **senza INVIA**, tocca **Indietro**.
  3. Tocca **RESTA SUL TAVOLO**; poi tocca un altro tavolo nei chip in alto; poi **+** (tavolo nuovo).
  4. Tocca **INVIA ORA**.
  5. Root: scelta **4 · Nessuna stampa** → rifai il passo 1 e il passo 2.
- ✅ **Deve succedere**:
  - passo 1: la finestra dice "Chiedi personalmente **al reparto** se il piatto non sia già in preparazione o già pronto!" (non più "CUCINA / GRIGLIA"); i pulsanti sono **REPARTO AVVISATO: ELIMINA / MODIFICA**;
  - passo 2: compare **"Rettifiche non inviate"** (la modifica è già in Cassa e sugli schermi, ma senza INVIA il foglietto non viene stampato) con **INVIA ORA**, **ESCI SENZA INVIARE**, **RESTA SUL TAVOLO**;
  - passo 3: stessa finestra, con **CAMBIA TAVOLO SENZA INVIARE** / **NUOVO TAVOLO SENZA INVIARE**;
  - passo 4: parte l'invio come con il pulsante INVIA e la finestra non ricompare;
  - passo 5: la finestra del passo 1 aggiunge "🗣️ Questa modifica NON verrà stampata: avvisa il reparto a voce."; all'uscita **nessun** avviso (non c'è niente da stampare).
- ❌ **Se non succede**: screenshot.
- **Alla fine**: Root → scelta 1; chiudi i tavoli di prova.
- [ ] OK  - [ ] KO   Note: ______

#### 1.68 — Schermi: piatti eliminati e modificati anche in "Produzione" *(piano: COM-38)*
- **Dove**: 🖥️ emulatore (schermo **Cucina**, scheda **Produzione**) + Telefono A come **Comanda**.
- **Prima di iniziare**: tavolo con **3 Carbonara** e 1 Tagliata inviate.
- **Passi**:
  1. Comanda: **elimina** 1 Carbonara → INVIA. Guarda Cucina → **Produzione**.
  2. Comanda: **modifica** 1 Carbonara in Amatriciana → INVIA. Guarda Produzione.
  3. In Produzione tocca **✔ VISTO** sulla riga della Carbonara eliminata; poi passa a **Per tavolo**.
  4. Segna fatta l'Amatriciana (Produzione **✔ FATTE** o Per tavolo).
  5. Elimina **tutte** le porzioni di un piatto che nessun altro tavolo ha (es. la Tagliata su Griglia) e guarda Produzione dello schermo **Griglia**.
- ✅ **Deve succedere**:
  - passo 1: sulla card **CARBONARA** compare la riga rossa "❌ −1 tavolo N, eliminata alle hh:mm" con **✔ VISTO**; il numero delle porzioni da fare scende;
  - passo 2: riga rossa "❌ −1 tavolo N, modificata in Amatriciana alle hh:mm" **senza** VISTO (con NuovoPiatto: "eliminata" con VISTO); l'Amatriciana ha la sua card con 🆕;
  - passo 3: la riga sparisce in **entrambe** le schede (Produzione e Per tavolo) e va nello Storico come "eliminato, visto";
  - passo 4: la riga "modificata in Amatriciana" sparisce da sola;
  - passo 5: compare una card **TAGLIATA** con solo la riga rossa e VISTO (senza tavoli né FATTE).
- ❌ **Se non succede**: screenshot.
- **Alla fine**: chiudi il tavolo di prova.
- [ ] OK  - [ ] KO   Note: ______

#### 1.69 — Modifiche a catena in Cassa e nel Report comande *(piano: CAS-21, RPT-11)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Titolare** (Cassa e Report comande).
- **Passi**:
  1. Comanda: tavolo con 1 Carbonara inviata; modifica Carbonara → **Amatriciana** → INVIA; poi Amatriciana → **Gricia** → INVIA.
  2. Cassa → il tavolo → **Ordine dettagliato** e **Scontrino**.
  3. Chiudi il conto; **Report comande** → il tavolo.
- ✅ **Deve succedere**:
  - passo 2: si vedono solo **Carbonara (sostituito)** e **Gricia** con "↳ 🔄 Sostituisce: **Carbonara**"; l'Amatriciana intermedia **non** compare; totale = prezzo della Gricia (come prima);
  - passo 3: nel Report comande lo stesso: Carbonara → Gricia, senza l'Amatriciana.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: niente.
- [ ] OK  - [ ] KO   Note: ______

#### 1.70 — Cassa: coperti aggiunti e tolti (+1 / −1) *(piano: CAS-22)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Titolare** (Cassa).
- **Prima di iniziare**: Root → opzioni **bambini** e **saletta** attive, con un prezzo. Comanda: **tavolo 8** con **2 coperti adulti**, 0 bambini, 0 saletta e 1 piatto → **INVIA**.
- **Passi** (Telefono B: **Cassa** → **Conto** → **Tavolo 8** → **Ordine dettagliato**):
  1. Riga **Coperto adulti**: tocca **+1** e poi **−1**.
  2. Tocca **−1** e poi **+1**.
  3. Tocca **+1**, **+1**, poi **−1** tre volte.
  4. Riga **Coperto bambini** (× 0) e riga **Saletta bambini** (× 0): tocca **+1** su ognuna.
  5. Tocca **Scontrino**; poi Telefono A: riapri il tavolo 8.
- ✅ **Deve succedere**:
  - le righe Coperto bambini e Saletta bambini ci sono **anche a zero** (€ 0,00, −1 grigio);
  - passo 1: dopo +1 "Coperto adulti × 3" con "+1 aggiunto in cassa"; dopo −1 di nuovo **× 2**, **nessun** "non pagato";
  - passo 2: −1 → "× 2 · 1 non pagato"; +1 → di nuovo × 2 senza non pagati;
  - passo 3: × 3, × 4, poi × 3, × 2, e solo il terzo −1 dà "1 non pagato";
  - passo 4: "Coperto bambini × 1" e "Saletta bambini × 1" con "+1 aggiunto in cassa" e il loro prezzo; il totale sale;
  - passo 5: lo scontrino ha le righe giuste; in Comanda il tavolo ha i coperti aggiornati; nello storico del tavolo c'è una riga "💶 Cassa: …" per ogni tocco.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: lascia aperto il tavolo 8 per la prova 1.71.
- [ ] OK  - [ ] KO   Note: ______

#### 1.71 — Cassa: ↩ ANNULLA l'ultima modifica (fino a 20) *(piano: CAS-23)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Titolare** (Cassa).
- **Prima di iniziare**: tavolo 8 della prova 1.70 (o un tavolo con piatti inviati). Se possibile un piatto del listino controllato in **magazzino**: annota la quantità.
- **Passi** (Telefono B, **Ordine dettagliato** del tavolo 8):
  1. Guarda il pulsante **↩ ANNULLA** in basso (tra INDIETRO e AGGIUNGI), poi tocca **Scontrino** e torna.
  2. Fai, in ordine: Coperto adulti **+1**; un piatto **NON PAGA**; **AGGIUNGI** 2 Tiramisù (se è in magazzino scegli **SÌ, SCALA**); dallo Scontrino **TOT. REALE** con un totale a scelta, poi torna in Ordine dettagliato.
  3. Tocca **↩ ANNULLA** → leggi la finestra → **ANNULLA MODIFICA**. Ripeti fino a tornare all'inizio.
  4. Coperto adulti **+1**; poi Telefono A cambia i coperti del tavolo 8 e **INVIA**; Telefono B tocca **↩ ANNULLA**.
  5. Fai 22 tocchi di **+1** e poi tocca **↩ ANNULLA** finché è attivo.
  6. Fai una modifica, esci dalla Cassa e rientra.
  7. Apri **AGGIUNGI** e **lascia la finestra aperta**; intanto Telefono A invia un piatto su un **altro** tavolo; poi Telefono B sceglie un piatto → **AGGIUNGI AL CONTO**. Rifallo 3 volte, anche con **TOT. REALE** al posto di AGGIUNGI.
  8. **Scontrino** → **TOT. REALE** € 50 → **APPLICA SCONTO**; poi **TOT. REALE** → **RIMUOVI SCONTO**; poi **TOT. REALE** € 45 → **APPLICA SCONTO**. Dopo ogni passo guarda il **Riepilogo raggruppato**.
- ✅ **Deve succedere**:
  - passo 1: con niente da annullare il pulsante è **sbiadito** (al tocco: "Nessuna modifica della Cassa da annullare…"); nella scheda Scontrino il pulsante non c'è;
  - passo 3: ogni ANNULLA dice cosa annulla ("Totale effettivo € …", "Aggiunto da Cassa: 2× Tiramisù", "'…' NON PAGATO", "Coperto adulti +1"), dalla più recente alla più vecchia; dopo ogni ANNULLA il banner "↩ Annullato: …" e totale, scontrino e storico tornano come prima; i Tiramisù spariscono e il **magazzino** torna alla quantità annotata;
  - passo 4: finestra **"Modifica non annullabile"**: i coperti restano quelli messi dal cameriere;
  - passo 5: si annullano **20** passi, non 22;
  - passo 6: dopo essere uscito il pulsante è sbiadito (la lista si azzera); lo stesso dopo **CHIUDI CONTO**;
  - passo 7: il piatto compare **subito** nell'elenco (senza passare da Scontrino) e il totale sale; lo sconto si vede subito sul totale;
  - passo 8: il riepilogo segue **ogni volta**: "🏷️ TOTALE EFFETTIVO PAGATO: € 50,00", poi la riga sparisce, poi "€ 45,00"; la card del totale dice lo stesso;
  - i piatti aggiunti nel frattempo dal cameriere **non** spariscono mai con ANNULLA.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: chiudi il tavolo 8; Root → rimetti bambini e saletta come prima.
- [ ] OK  - [ ] KO   Note: ______

#### 1.72 — PDF degli scontrini: immagine, colonne dritte, aggiunte e "Copia non fiscale" *(piano: CAS-24)*
- **Dove**: 📱 telefono vero (meglio uno con un **tema caratteri** diverso da quello di Android) + 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare** (Cassa e Impostazioni).
- **Prima di iniziare**: tavolo con 2 coperti, un **antipasto con 4 aggiunte** a pagamento (es. 15 € + 5 + 3 + 10 + 5 = 38 €), una margherita e un piatto con un **nome lungo** (più di 25 lettere) → INVIA.
- **Passi**:
  1. Cassa → il tavolo → **Scontrino** → **Condividi** (PDF) → aprilo con un lettore di PDF.
  2. **Dividi per paganti**: metti l'antipasto al pagante 1 → **Condividi** il pagante 1; se c'è la stampante cassa, **stampa** anche il pagante 1.
  3. Prova a selezionare o modificare il testo del PDF (lettore PDF del telefono o di un PC).
  4. Configurazione → **Impostazioni** → **Dati ristorante e scontrino**: spunta **«COPIA NON FISCALE»** → **SALVA**; rifai il passo 1. Poi togli la spunta → **SALVA** e rifai il passo 1.
  5. Condividi due volte di fila lo stesso conto.
- ✅ **Deve succedere**:
  - passi 1–2: le colonne sono **dritte** come sulla stampante (prezzi uno sotto l'altro), anche con il tema caratteri del telefono;
  - passo 2: nel pagante (PDF **e** carta) l'antipasto è "antipasto della casa 15,00" e sotto una riga per ogni aggiunta col suo prezzo ("+ Patate fritte 5,00", …): la somma fa 38; nessuna riga tagliata con "(+";
  - il nome lungo va **a capo** (righe che rientrano di 2 spazi) e il prezzo sta sull'ultima riga; il totale non cambia;
  - passo 3: il testo **non** si seleziona e non si modifica (il PDF è un'immagine), ma si legge e si stampa nitido;
  - passo 4: con la spunta in fondo compare "COPIA NON FISCALE" e "Generata il gg/mm/aaaa hh:mm"; senza spunta no; la spunta resta salvata uscendo e rientrando;
  - nome del file con data e ora: es. **Conto_Tavolo_2_2026-12-01_20-12-05.pdf**; passo 5: due file con nomi diversi (cambiano i secondi).
- ❌ **Se non succede**: manda i PDF e una foto dello scontrino.
- **Alla fine**: chiudi il tavolo; rimetti la spunta come vuoi tenerla.
- [ ] OK  - [ ] KO   Note: ______

#### 1.73 — Menu da file: formato unico in app e Root *(piano: IMP-07, ROOT-MENU-05)*
- **Dove**: 🖥️ emulatore + PC con Excel (o Google Fogli); Root **solo su Ristorante Test**.
- **Telefoni e ruoli**: Telefono B come **Titolare**; Root.
- **Prima di iniziare**: apri `documentazione/manuali/scaricaxls.html` sul PC. Root → Moduli: **caricamento CSV** acceso, **Pizza prevista**. Annota quante voci ha il menu (Configurazione → Menu).
- **Passi**:
  1. Dalla pagina scarica **ESEMPIO COMPLETO (.csv)**; app → Configurazione → **Importa menu da CSV / XLS** → *Aggiungi e aggiorna* → scegli il file → **IMPORTA**.
  2. Reimporta lo **stesso file** (seconda volta).
  3. Scarica dall'app il **modello Excel**: aprilo in Excel, cambia il prezzo della Margherita in 7,50 e una SEZIONE in `PRIMI`; salva come **CSV UTF-8** e importalo dall'app.
  4. In Excel salva lo stesso file come **.xlsx** e prova a importarlo.
  5. Root → Ristorante Test → **Menu completo / Solo CSV/XLS** → importa **ESEMPIO COMPLETO (.xls)** scaricato dalla pagina.
  6. Prepara un CSV con solo le colonne `NOME;SEZIONE;PREZZO` (ordine diverso) e una riga `BIRRE;…` e importalo dall'app.
- ✅ **Deve succedere**:
  - passo 1: riepilogo "49 nuove voci", nessuna riga scartata; le pizze vanno **solo in pizzeria**, bevande/birre/vini/liquori a **nessun reparto**, Fiorentina e Grigliata in **griglia**, Lasagne **non disponibili**, consigliati 1–5 in Consigliati, Glutine e Lattosio solo da togliere, Tiramisù con l'accento giusto;
  - passo 2: "0 nuove, 49 aggiornate", **nessun doppione**;
  - passo 3: la Margherita costa 7,50; la riga `PRIMI` è indicata "❌ sezione non valida" e non crea nessuna sezione;
  - passo 4: messaggio "Il file è un Excel salvato come .xlsx…" e nessuna voce cambiata;
  - passo 5: la Root dice nuove/aggiornate e nessuna sezione non valida; le voci uguali non si duplicano;
  - passo 6: le colonne si riconoscono per nome; la birra non va a nessun reparto.
- ❌ **Se non succede**: screenshot del riepilogo e il file usato.
- **Alla fine**: se vuoi, ripristina il menu di prova (Sostituisci tutto con il tuo file di partenza).
- [ ] OK  - [ ] KO   Note: ______

#### 1.74 — Magazzino: AZZERA TUTTO con doppia conferma *(piano: MAG-08)*
- **Dove**: 🖥️ emulatore.
- **Telefoni e ruoli**: Telefono B come **Titolare**, Telefono A come **Comanda**.
- **Prima di iniziare**: Magazzino con almeno 3 voci controllate (quantità e avvisi) e l'avviso proposto cambiato (es. 8). Un tavolo aperto con una voce controllata già inviata.
- **Passi**:
  1. Magazzino → **🗑️ AZZERA TUTTO IL MAGAZZINO** → leggi → **ANNULLA**.
  2. Di nuovo → **CONTINUA** → nella seconda finestra **NO**.
  3. Di nuovo → **CONTINUA** → **SÌ, AZZERA TUTTO**.
  4. Esci e rientra nel Magazzino; Comanda: guarda i colori delle voci; elimina il piatto già inviato sul tavolo aperto.
  5. Spunta di nuovo una voce, scrivi la quantità → **SALVA**.
- ✅ **Deve succedere**:
  - passi 1–2: nulla cambia;
  - passo 3: "✅ Magazzino azzerato: puoi ripartire."; nessuna spunta, campi vuoti, avviso proposto **5**;
  - passo 4: resta azzerato; in Comanda nessuna voce è più grigia/arancione/rossa; l'eliminazione non fa ricomparire quantità; menu, tavoli e report invariati;
  - passo 5: il magazzino riparte normalmente.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: niente.
- [ ] OK  - [ ] KO   Note: ______

#### 1.75 — Sezioni per allergie e intolleranze e tendine del modello Excel *(piano: MEN-09, COM-39)*
- **Dove**: 🖥️ emulatore + PC con Excel; Root **solo su Ristorante Test**.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Titolare**; Root.
- **Passi**:
  1. Root → Ristorante Test → **Moduli** → **Sezioni del menu**: guarda le sezioni; più sotto **Gruppi di sezioni**; tocca ⓘ. Poi **Ordine delle sezioni**.
  2. Titolare → **Configurazione** → **Menu**: apri le schede **Senza glutine**, **Senza lattosio**, **Intolleranze** e aggiungi un piatto in ognuna (es. "Penne senza glutine").
  3. Comanda → un tavolo → guarda la barra delle sezioni → tocca **🛡️ Intolleranze** → passa tra le 3 sotto-schede → aggiungi due piatti → **INVIA**.
  4. Root → Moduli → spegni **🛡️ Intolleranze** → **SALVA MODULI** → in Comanda guarda di nuovo la barra. Poi riaccendilo → **SALVA MODULI**.
  5. Sul PC apri `documentazione/manuali/Modello_Menu.xls` con Excel: nella colonna **SEZIONE** apri la tendina; nelle colonne SI/NO apri la tendina; guarda la linguetta **Elenchi**. Scrivi a mano `PRIMI` in una cella SEZIONE.
  6. Importa `Esempio_Menu_Completo.xls` (o il CSV) dall'app e dalla Root.
- ✅ **Deve succedere**:
  - passo 1: **Senza glutine**, **Senza lattosio**, **Intolleranze** ci sono, **accese**, dopo Baby; il gruppo **🛡️ Intolleranze** è **acceso** (anche su un ristorante dove non era mai stato salvato); la ⓘ lo spiega;
  - passo 2: le 3 schede ci sono; i piatti nuovi partono per Cucina e Griglia;
  - passo 3: una sola pillola **🛡️ Intolleranze**; dentro le sotto-schede **Senza glutine | Senza lattosio | Intolleranze** con il numero dei piatti scelti; i piatti hanno priorità **P2**; sul foglietto la sezione è **SGL / SLT / INT**;
  - passo 4: con il gruppo spento compaiono 3 pillole separate;
  - passo 5: la tendina mostra **le sezioni una per riga** (25 voci, comprese le 3 nuove) e **SI** / **NO** separati; il foglio **Elenchi** ha codice e nome di ogni sezione; `PRIMI` viene rifiutato da Excel;
  - passo 6: "53 voci", nessuna sezione non valida; la "Margherita senza glutine" va in pizzeria.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: elimina i piatti di prova se non ti servono.
- [ ] OK  - [ ] KO   Note: ______

#### 1.76 — Consumi per paganti nuova, sconto nel Riepilogo, riga SCONTO *(piano: CAS-25, CAS-26)*
- **Dove**: 🖥️ emulatore o 📱 telefono vero; versione **1.2.1**.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Cassa** (o Titolare).
- **Prima**: con la Comanda apri un tavolo da **3 coperti** con circa 100 € di piatti, tra cui un **vino da 8 €**. In Cassa fai uno **sconto del 20 %** (totale 80 €).
- **Passi**:
  1. Cassa → tavolo → **CONSUMI PER PAGANTI**. Guarda la pagina prima di fare qualsiasi cosa.
  2. Scrivi **3** in "Persone che pagano" → **GENERA**.
  3. Scheda **Da assegnare**: tocca il pagante **1** in alto e poi alcune voci; passa al **2** con la freccia **›** e tocca altre voci.
  4. Sul vino tocca **÷** → scegli i paganti **1, 2, 3** (togli e rimetti la scelta su uno di loro) → **DIVIDI**.
  5. Assegna le voci rimaste al pagante **3**. Apri la scheda **Tutte**.
  6. Apri la scheda **Riepilogo**. Prova le scelte dello sconto: **In proporzione**, **Parti uguali**, **Solo ad alcuni** (prova a togliere tutti i beneficiari).
  7. Sulla card del pagante 1 tocca **PDF** (o **Stampa**) → alla domanda "ha pagato?" rispondi **SÌ**. Poi prova **Riapri** e di nuovo **✅ PAGATO**.
  8. Titolare → **Impostazioni** → accendi **Scrivi la riga «SCONTO» sugli scontrini quando c'è uno sconto** → SALVA. Rifai il PDF di un pagante con sconto e il PDF del conto intero. Poi spegni la spunta e rifai il PDF.
  9. Torna con **INDIETRO** con qualche pagante non pagato; poi rientra.
  10. Segna come pagati tutti i paganti → **CHIUDI CONTO**.
  11. Su un altro tavolo con sconto: Riepilogo → **🗑️ Togli lo sconto dal tavolo (a tutti)** → poi **↩ ANNULLA** in Cassa.
  12. Prova con **15 paganti**: tocca più volte **›**.
- ✅ **Deve succedere**:
  - passo 1: si vede solo "Persone che pagano" con **GENERA** (casella vuota); niente schede né voci;
  - passo 2: compaiono i paganti colorati, "Pagante 1 di 3" e le schede **Da assegnare / Tutte / Riepilogo**;
  - passo 3: la voce toccata prende il colore del pagante e sparisce da Da assegnare; nella barra in basso cresce "Assegnato";
  - passo 4: nel riquadro ÷ i paganti scelti sono **pieni del loro colore con ✓ e bordo scuro**, quelli non scelti bianchi e sbiaditi; il riquadro si vede tutto (la lista scorre da sola); dopo DIVIDI il vino è a strisce di 3 colori, **2,67 + 2,67 + 2,66**;
  - passo 5: in **Da assegnare** e **Tutte** in alto c'è "Tavolo N" e **€ 100,00** (prezzi di listino, **nessuno sconto**);
  - passo 6: in alto "Sconto 20,0 %" e € 80,00; le card dei paganti hanno **Totale / Sconto / Da pagare** e la somma dei "Da pagare" è sempre **80,00**; con Solo ad alcuni almeno un beneficiario resta sempre scelto; chi non lo riceve ha "senza sconto";
  - passo 7: il pagante 1 diventa **verde** "✓ pagato hh:mm", le sue voci non si possono più toccare; Riapri lo rimette com'era;
  - passo 8: con la spunta accesa c'è la riga **SCONTO −x,xx** dopo TOTALE EURO, **senza** "(parti uguali)"; nel PDF del pagante le voci divise sono "1/3 Vino…"; con la spunta spenta la riga SCONTO non c'è; senza sconto non c'è mai;
  - passo 9: avviso "Mancano i paganti …" con ESCI / RESTA; rientrando ritrovi assegnazioni e pagati;
  - passo 10: "Pagati 3 di 3", poi la solita chiusura del conto;
  - passo 11: il tavolo torna a prezzo di listino; ANNULLA rimette lo sconto;
  - passo 12: il pagante scelto si sposta sempre **al centro** della barra.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: se non ti serve, spegni di nuovo la spunta della riga SCONTO.
- [ ] OK  - [ ] KO   Note: ______

#### 1.77 — Sezione Stuzzichini e Liquori diventata Digestivi *(piano: MEN-10, COM-40)*
- **Dove**: 🖥️ emulatore + PC con Excel; Root **solo su Ristorante Test**; versione **1.3.0** di app e Root.
- **Telefoni e ruoli**: Telefono A come **Comanda**, Telefono B come **Titolare**; Root.
- **Prima**: se sul ristorante di prova hai ancora piatti nella vecchia sezione Liquori, lasciali: servono per il passo 3.
- **Passi**:
  1. Root → Ristorante Test → **Moduli** → **Sezioni del menu**: guarda l'elenco e l'**Ordine delle sezioni**. Più sotto, in **Gruppi di sezioni**, leggi la descrizione di 🥟 Antipasti e 🥤 Bevande.
  2. Titolare → **Configurazione** → **Menu**: apri la scheda **Stuzzichini** e aggiungi "Polpette al sugo" e "Olive ascolane"; apri la scheda **Digestivi** e aggiungi "Caffè espresso".
  3. Nella scheda **Digestivi** guarda se ci sono i piatti che prima erano nei Liquori (es. Amaro, Limoncello). Modificane uno e salva.
  4. Comanda → un tavolo → con il gruppo 🥟 **Antipasti** acceso dalla Root: tocca la pillola → sotto-schede → **Stuzzichini** → aggiungi le polpette. Con il gruppo 🥤 **Bevande** acceso: sotto-scheda **Digestivi** → aggiungi un caffè → **INVIA**.
  5. Root → Moduli → spegni il gruppo 🥟 Antipasti → **SALVA MODULI** → guarda la barra delle sezioni in Comanda. Poi riaccendilo.
  6. Titolare → **Magazzino**, **Consigliati** (aggiungi le olive ai consigliati), **Configurazione → Sconti** (apri l'elenco delle voci), **Report** → bevande più ordinate.
  7. Sul PC apri `documentazione/manuali/Modello_Menu.xls`: tendina della colonna SEZIONE e foglio **Elenchi**. Poi importa `Esempio_Menu_Completo.xls` dall'app e dalla Root. Se hai un vecchio file con la sezione `LIQUORI`, importa anche quello.
  8. Cassa → scheda **Listino**: scorri fino a metà, tocca una sezione per aprirla, poi toccala di nuovo per chiuderla. Poi scrivi qualcosa nella ricerca e cancellalo; esci dalla scheda e rientra.
- ✅ **Deve succedere**:
  - passo 1: **🫒 Stuzzichini** subito dopo Antipasti, **accesa**; **☕ Digestivi** al posto di Liquori, dopo Vini; nessuna sezione "Liquori"; le descrizioni dei gruppi dicono "Antipasti, Stuzzichini, Angolo gastronomico, Crudi" e "Bibite, Birre, Vini, Digestivi";
  - passo 2: le schede si chiamano Stuzzichini e Digestivi; per i Digestivi il campo dice "Nome del digestivo o caffè"; gli stuzzichini partono per la Cucina, i digestivi per nessun reparto;
  - passo 3: i vecchi liquori ci sono (non spariscono) e dopo il salvataggio restano nei Digestivi;
  - passo 4: Stuzzichini è dentro la pillola Antipasti, con priorità **P1**; sul foglietto la sigla è **STZ**; il caffè è **P6**, sigla **DIG**, e non va in cucina;
  - passo 5: con il gruppo spento Stuzzichini è una pillola a sé, subito dopo Antipasti;
  - passo 6: Stuzzichini e Digestivi hanno il loro nome (non il codice) in Magazzino, Consigliati e Sconti; nel Report i digestivi sono tra le **bevande**;
  - passo 7: tendina con 26 voci, Stuzzichini al secondo posto, Digestivi dopo Vini, nessun Liquori; import "56 voci" senza sezioni non valide; il vecchio file con `LIQUORI` mette quelle voci nei **Digestivi**;
  - passo 8: aprendo o chiudendo una sezione la lista **resta dove l'hai toccata** (non torna in alto); con una ricerca nuova o rientrando nella scheda riparte dall'alto.
- ❌ **Se non succede**: screenshot.
- **Alla fine**: elimina i piatti di prova se non ti servono.
- [ ] OK  - [ ] KO   Note: ______

> 📨 **Mandami**: il numero della prova con OK, KO o N/A (es. `1.1 OK`, `1.2 KO`). Per ogni KO uno screenshot (procedura **P10**) e due righe su cosa hai fatto, più l'ora approssimativa.

### Tappa 2 — Correzioni (le faccio io)
**Chi**: 🤖 io correggo; 👤 tu installi e riprovi.
- [ ] 1. Mi hai mandato l'elenco della Tappa 1 (`1.1 OK`, `1.2 KO`…) con gli screenshot dei KO.
- [ ] 2. Aspetta il mio messaggio **"APK nuovi pronti in APK_PROVA"**: ti scrivo anche il **numero di versione** nuovo e l'elenco delle prove da rifare.
- [ ] 3. **Telefono vero**: procedura **P2** con il nuovo `APK_testVittorio000_….apk` della cartella `C:\Users\pvittorio\Documents\app personali\APK_PROVA`. Installalo **sopra** quello che hai, **senza disinstallare**: la chiave di firma è la stessa. Se ti mando anche una Root nuova, fai lo stesso con `RistoranteRootApp_….apk`.
- [ ] 4. **Emulatore**: trascina lo stesso file sulla finestra dell'emulatore (procedura **P2**). Se compare **"App non installata"** o **"il pacchetto è in conflitto"** (succede perché sull'emulatore c'è la versione di Android Studio), segui la fine di **P2**: disinstalla e reinstalla.
- [ ] 5. Apri l'app: nella schermata di accesso, in basso, la scritta **Versione …** deve avere il numero che ti ho scritto.
- [ ] 6. Rifai **solo** le prove che erano KO (e quelle che ti indico io), con gli stessi passi della Tappa 1.
- [ ] 7. Mandami di nuovo l'elenco, solo per quelle prove.
- ✅ **Esito atteso**: tutte le prove della Tappa 1 OK. Se resta qualche KO, si ripete la Tappa 2.

### Tappa 3 — Push e unione su `master`
Serve perché i pulsanti di build della Root (**AVVIA BUILD** e **Compila su GitHub**) fanno lavorare GitHub sul codice di `master`, il ramo "ufficiale". Oggi il codice nuovo è nel ramo `sviluppo-004`.
**Chi**: 🤖 di solito lo faccio io; 👤 tu solo se preferisci unire dal sito.
- [ ] 1. Scrivimi esattamente: **"fai commit, push e unione"**. Lo faccio io su entrambi i repository (`RistoranteApp_V2` e `RistoranteRootApp_V2`) e ti mando il risultato.
- Se preferisci unire tu dal sito, **dopo** che ti ho scritto "push fatto", ripeti questi passi prima su `RistoranteApp_V2` e poi su `RistoranteRootApp_V2`:
  - [ ] 2. Nel browser del PC apri https://github.com/vittorio1985git/RistoranteApp_V2 (per la Root: https://github.com/vittorio1985git/RistoranteRootApp_V2). Se non sei collegato, clicca **Sign in** in alto a destra ed entra.
  - [ ] 3. Clicca la scheda **Pull requests** (nella barra sotto il nome del repository) → clicca il pulsante verde **New pull request**.
  - [ ] 4. In alto ci sono due menu: nel primo (**base:**) scegli **master**; nel secondo (**compare:**) scegli **sviluppo-004**. Deve comparire la scritta verde **Able to merge**.
    - Se compare **There isn't anything to compare**, l'unione è già fatta: passa al repository successivo.
    - Se compare **Can't automatically merge** (conflitti), **fermati** e mandami uno screenshot.
  - [ ] 5. Clicca **Create pull request** → nella pagina che si apre clicca di nuovo **Create pull request**.
  - [ ] 6. Aspetta che i controlli finiscano (se ci sono), poi clicca **Merge pull request** → **Confirm merge**. Deve comparire la scritta viola **Merged** e **Pull request successfully merged and closed**.
- ✅ **Esito atteso**: su GitHub, nella scheda **Code** del repository, con il menu del ramo su `master`, l'ultimo commit sopra l'elenco dei file è **Merge pull request #… from vittorio1985git/sviluppo-004** (o il commit che ti ho indicato io). Nella scheda **Actions** non parte nulla da solo: è normale, le build partono solo dalla Root o a mano.
> 📨 **Mandami**: "unione fatta su tutti e due" (o lo screenshot dell'errore).

### Tappa 4 — Prova dell'aggiornamento automatico (Blocco 4.2 e 4.3)
**Chi**: 🤖 io alzo la versione; 👤 tu avvii le build e provi l'aggiornamento. Nel piano di test sono i casi **OTA-01, OTA-02, OTA-03**.
**Prima di iniziare**:
- [ ] Aspetta il mio messaggio **"versione 1.1.1 su master"**: porto io le versioni a **1.1.1** e faccio push su `master`.
- [ ] Usa un **telefono vero** con l'app e la Root installate dalla cartella `APK_PROVA` (versione 1.1.0, firmate con la chiave ufficiale). ⚠️ Le versioni dell'emulatore installate da Android Studio hanno un'altra firma: **non** si possono aggiornare da sole, quindi questa prova non si fa sull'emulatore.
- [ ] Sul telefono vero: entra nell'app come **Titolare** con la spunta **Ricorda l'accesso su questo telefono** (procedura **P3**).

**App**:
- [ ] 1. Root → Home → **Cloud APK e rilascio**. Nella card **Rilascio** controlla che **Aggiornamento obbligatorio** sia **spento**. Nel campo **Note di rilascio (facoltative)** puoi scrivere `Prova aggiornamento 1.1.1`.
- [ ] 2. Nella card **Clienti e APK** tocca **Solo test**: il pulsante in basso diventa **AVVIA BUILD (1)**. Toccalo.
- [ ] 3. Nella finestra **Avvia compilazione Cloud APK** controlla che ci sia solo `testVittorio000` e **Obbligatorio: NO (Default)** → tocca **AVVIA COMPILAZIONE**. Deve comparire **Compilazione Avviata su GitHub!** → **PERFETTO**.
- [ ] 4. Sul PC apri https://github.com/vittorio1985git/RistoranteApp_V2/actions: in cima c'è una nuova esecuzione con il pallino giallo (in corso). Attendi 5–10 minuti e ricarica la pagina (**F5**).
  - ✅ Il pallino diventa **verde**. Clicca sull'esecuzione → clicca il riquadro del lavoro (a sinistra) → apri il passo **7. Compila APK firmati per i clienti selezionati**: c'è la riga **Impronta certificato di firma (testVittorio000):** senza righe rosse di errore.
  - ❌ Se diventa **rosso** con **"firmato con una chiave diversa da quella ufficiale"**, i segreti del Blocco 1.7 non sono giusti: screenshot delle righe rosse e mandamelo. Fermati qui.
- [ ] 5. Sul telefono vero: procedura **P11** sull'app **Ristorante Test**.
  - ✅ Compare la finestra **Nuovo aggiornamento (v1.1.1)** (può arrivare prima anche la notifica **🚀 Aggiornamento disponibile**). Se non compare: **Configurazione** → **Impostazioni** → sezione **AGGIORNAMENTI SOFTWARE** → **Controlla**.
- [ ] 6. Tocca **AGGIORNA ORA**. La prima volta Android chiede il permesso di installare app da questa fonte: tocca **Impostazioni** → attiva **Consenti da questa fonte** → torna indietro → tocca **Aggiorna** (o **Installa**).
  - ✅ L'app si aggiorna **senza disinstallare**; riaprendola sei ancora collegato; in basso nella schermata di accesso c'è **Versione 1.1.1**.
  - ❌ Se Android dice **"App non installata"** o **"il pacchetto è in conflitto"**, **fermati** e mandami lo screenshot. Non disinstallare.

**Root**:
- [ ] 7. Root → Home → **Sistema e log** → card **Versione Console Root** → **Compila su GitHub** → nella finestra **Compila nuova versione RootApp** puoi scrivere una nota → tocca **AVVIA BUILD ROOT**. Deve comparire **Compilazione RootApp Avviata!**.
- [ ] 8. Sul PC apri https://github.com/vittorio1985git/RistoranteRootApp_V2/actions e aspetta il pallino **verde** (5–10 minuti, ricarica con **F5**). Se è rosso: screenshot e fermati.
- [ ] 9. Sul telefono: procedura **P11** sulla Root.
  - ✅ Compare la finestra **Aggiornamento Console Root (v1.1.1)** → tocca **Scarica e installa ora** → (prima volta: **Consenti da questa fonte**, come al passo 6) → **Aggiorna**. In alternativa: **Sistema e log** → nella card della versione tocca **Installa v1.1.1**.
  - ✅ La Root si aggiorna **senza disinstallare**; in **Sistema e log** la card dice **Aggiornata · v1.1.1**.
> 📨 **Mandami**: "aggiornamento app OK / KO" e "aggiornamento Root OK / KO", con lo screenshot di eventuali errori.

### Tappa 5 — Regole di sicurezza (Blocco 6)
**Chi**: 👤 tu, nella console Firebase dal PC. Nel piano di test sono i casi **SIC-01 … SIC-07**.
**Ordine (aggiornato il 24/11/2026)**: la Root (`mia-console-root-ristoranti`) e il ristorante di prova (`ristorante-test-1`) si fanno **subito**, con i passi dettagliati delle fasi **F2** e **F3** di «🚀 INIZIO FASE FINALE». Qui sotto resta il riferimento per `Ristorante-Francesco_Bitonti` (fraBitonti001), da fare **solo dopo la Tappa 6** (fase **F10**).

**Controlli prima di pubblicare su un progetto cliente**:
- [ ] 1. Tutti i telefoni di quel cliente hanno l'app **1.1.0 o successiva**: lo vedi in basso nella schermata di accesso (**Versione …**). Un telefono con la 1.0.x dopo le regole non entra più.
- [ ] 2. Nel progetto, in **Build** → **Authentication** → scheda **Utenti**, c'è `console-root@example.com` (come nella prova 1.15). Se non c'è: apri la Root su quel cliente (**P4**), aspetta 10 secondi e ricarica la pagina.
- [ ] 3. Hai salvato le regole attuali in un file (Blocco 6.1): `C:\chiavi-ristorante\regole-vecchie-test.txt` (per Bitonti `regole-vecchie-bitonti.txt`, per la Root `regole-vecchie-root.txt`). Sono il tuo "ritorno indietro".

**Pubblicazione** (dettaglio nel Blocco 6.2):
- [ ] 4. Console Firebase → card del progetto → **Build** → **Realtime Database** → scheda **Regole**.
- [ ] 5. Apri con il Blocco note il file `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\database.rules.cliente.json` → **Ctrl+A** → **Ctrl+C**.
- [ ] 6. Nella console clicca nel riquadro delle regole → **Ctrl+A** → **Ctrl+V** → clicca **Pubblica**.
- ✅ La console accetta senza errori in rosso e conferma che le regole sono pubblicate. Se compaiono errori in rosso, **non** pubblicare: screenshot e fermati.

**Esiti attesi dopo la pubblicazione** (Blocco 6.3; rifai queste prove sul test):
- ✅ App: login con tutti e 3 i ruoli (prova 1.1); comande, cucina, cassa, prenotazioni e report funzionano **come prima** (apri un tavolo, invia, segna fatto, chiudi il conto con **P9**).
- ✅ Il Titolare cambia la password di Comanda (**Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Cambio password**) → il telefono del cameriere esce subito. Poi rimetti la password che hai sul foglio.
- ✅ Root → **P4** → **Impostazioni app** → **Telefoni e turni** → **Blocca** su un telefono → quel telefono esce. Sbloccalo → rientra.
- ✅ Root → **P4** → **Licenza e APK** → **Sospendi** → tutti i telefoni escono. **Riattiva** → rientrano.
- ✅ Root: Moduli, menu e password del cliente si leggono e si salvano come prima (prova 1.12).
- ❌ **Segnali di problema**: schermate vuote, "Permesso negato" o "Permission denied", login che gira all'infinito, Root senza dati del cliente. → **Subito** Blocco 6.4: rimetti le regole vecchie (30 secondi: **Regole** → **Ctrl+A** → incolla il file `regole-vecchie-…txt` → **Pubblica**) e mandami lo screenshot. Nessun dato si perde.

**Prova dal browser** (per ogni progetto cliente):
- [ ] 7. Console → **Realtime Database** → scheda **Dati**: in alto c'è l'indirizzo del database (finisce con `firebaseio.com` o `firebasedatabase.app`). Copialo.
- [ ] 8. Nel browser del PC incollalo nella barra degli indirizzi, aggiungi in fondo `/.json` e premi **Invio**.
- ✅ La pagina risponde `Permission denied` (es. `{"error" : "Permission denied"}`).

**Root (per ultima)**: incolla `RistoranteRootApp_V2\firebase\database.rules.root.json` nella scheda **Regole** del progetto `mia-console-root-ristoranti` → **Pubblica**. Il tuo UID è già dentro (se nel file leggi `INSERISCI_QUI_IL_TUO_UID`, **non** pubblicare).
- ✅ La Root entra con la tua email e vede l'elenco dei clienti (**Ristoranti clienti** → **Scegli il ristorante**).
- ✅ Prova di sicurezza: apri nel browser del PC `https://<indirizzo-database-root>/.json`, cioè l'indirizzo che vedi in alto nella scheda Dati del Realtime Database con `/.json` aggiunto in fondo. Deve rispondere `Permission denied`. Fai la stessa prova con gli indirizzi dei due database cliente: anche lì deve rispondere `Permission denied`.
> 📨 **Mandami**: OK / KO per ogni progetto (test, Bitonti, Root).

### Tappa 6 — Allineamento di `fraBitonti001`
**Chi**: 👤 tu (Root e telefoni del cliente). Nel piano di test è il caso **OTA-05**. Si fa **prima** di pubblicare le regole sul progetto di Bitonti (Tappa 5).
- [ ] 1. Root → Home → **Cloud APK e rilascio** → nella card **Clienti e APK** tocca **Nessuno**, poi spunta solo la riga di `fraBitonti001` → **AVVIA BUILD (1)** → **AVVIA COMPILAZIONE** → **PERFETTO**.
- [ ] 2. Controlla il pallino **verde** su https://github.com/vittorio1985git/RistoranteApp_V2/actions (come nella Tappa 4, passo 4).
- [ ] 3. Su **ogni** telefono di quel cliente:
  1. disinstalla l'app vecchia (**solo questa volta**: è firmata con un'altra chiave): tieni premuta l'icona → **Disinstalla** → **OK**;
  2. installa la nuova: apri **Chrome** e vai a `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_fraBitonti001.apk`, oppure usa il link mandato con **Invia APK su WhatsApp** dalla riga del cliente nella Root; poi apri il file scaricato e installa come nella procedura **P2** (Consenti da questa fonte, Play Protect → **Installa comunque**);
  3. fai il login con il ruolo di quel telefono (procedura **P3**) e controlla in basso **Versione 1.1.1** (o quella attuale).
- [ ] 4. Root → **Ristoranti clienti** → tocca il campo sotto **Scegli il ristorante** → scegli il ristorante di `fraBitonti001` → **Entra nel ristorante ›** → **Licenza e APK**: nella card **Identità, JSON e logo** i campi **Titolare** e **ID** sono pieni (se no, come nella prova 1.13).
- [ ] 5. Poi la Tappa 5 sul suo progetto (`Ristorante-Francesco_Bitonti`).
- ✅ **Esito atteso**: come per `testVittorio000`. Gli aggiornamenti successivi arrivano da soli, senza disinstallare.

### Tappa 7 — Stampanti presso il ristorante (Blocco 7 e 8)
**Chi**: 👤 tu, al ristorante, con il telefono del Titolare e la password del router. Nel piano di test sono i casi **STA-02, STA-03, STA-04, STA-09, STA-21, STA-22**.
- [ ] 1. Stampa la pagina di prova della stampante (tieni premuto **FEED** mentre la accendi, Blocco 7.1) e leggi **IP Address** e **MAC Address**. Fai una foto del foglio.
- [ ] 2. Fai "ricordare" l'IP al router (Blocco 7.2), oppure imposta l'IP fisso nella stampante (Blocco 7.3).
- [ ] 3. Controlla la rete del locale (Blocco 7.4): telefoni sul Wi-Fi principale, non "Ospiti".
- [ ] 4. Telefono del Titolare: app → **Configurazione** → **Stampanti** → card del reparto → **Modifica** → **Termica (58/80mm)** → tocca **🔎 Cerca stampanti in rete** e tocca la riga **🖨️ <IP>:9100 → usa questo** (oppure scrivi l'IP e la porta `9100`).
- [ ] 5. Tocca **🔌 Prova connessione** → leggi la finestra → **CHIUDI**.
- [ ] 6. **SALVA TUTTE** → nella finestra di conferma di nuovo **SALVA TUTTE** → nella card del reparto tocca **Stampa di prova**.
- [ ] 7. Ripeti **🔌 Prova connessione** su **ogni** telefono che stamperà (camerieri, cassa).
- [ ] 8. Root → **P4** sul ristorante → **Impostazioni app** → **Stampanti** → **Copia questi indirizzi nella Cassaforte** → **Salva nella Cassaforte**.
- [ ] 9. Spegni il router e la stampante, aspetta 30 secondi, riaccendili e aspetta 2–3 minuti. Ristampa l'autotest e rifai **Stampa di prova**.
- ✅ **Esiti attesi**:
  - **🔎 Cerca stampanti in rete** trova la stampante;
  - **🔌 Prova connessione** mostra **✅ Stampante raggiungibile**;
  - la stampa di prova esce con la riga **Caratteri** con € e lettere accentate corretti;
  - **dopo aver spento e riacceso il router e la stampante**, l'IP è lo stesso e si stampa ancora;
  - il pallino della stampante (icona **🖨️** in alto in Comanda, Cassa e negli schermi di reparto) è **🟢** verde.
- Stampanti **Bluetooth**: segui il Blocco 8 su ogni telefono che stampa.
> 📨 **Mandami**: la foto dell'autotest e l'esito di "Prova connessione" da ogni telefono.

### Tappa 8 — Consegna e manutenzione
**Chi**: 👤 il Titolare (password) e tu (manutenzione).
- [ ] 1. Il Titolare, sul suo telefono, entra come **Titolare** (procedura **P3**) → **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Cambio password**.
- [ ] 2. Cambia una per una le 3 password iniziali (**Titolare**, **Comanda**, **Preparazione**) e salva. Le annota lui, su carta, in un posto sicuro. Tu **non** devi conoscerle.
- [ ] 3. Ogni collaboratore rientra con la password nuova; al primo accesso scrive Nome e Cognome (**Registrazione operatore**).
- [ ] 4. Da qui in poi: Blocco 10 (controllo mensile e annuale). Per i clienti nuovi: Blocco 9.

### L'app consegnata funziona per sempre, finché non la blocco io?
**Sì, nel senso pratico**: l'app installata continua a funzionare da sola. Non dipende dal tuo PC né da GitHub e non scade: GitHub serve solo per installare e aggiornare. Si ferma quando tu, dalla Root, sospendi la licenza o blocchi un telefono.

Ci sono però alcune cose esterne che possono fermarla o renderla difettosa. Per questo esiste il controllo del Blocco 10:

| Cosa | Cosa succede | Cosa fare |
|---|---|---|
| **Limiti gratuiti di Firebase (Spark)** per ogni cliente: 1 GB di dati salvati, 10 GB al mese di dati scaricati, 100 telefoni collegati insieme | Se un ristorante li supera, Firebase può fermare il suo database fino al mese successivo. Con un uso normale di un ristorante si resta molto sotto: è il motivo delle ottimizzazioni della Fase 8 | Contatore memoria nella Root ogni mese (in alto: **Calcola**); leggi le email di Firebase |
| **Account Google** proprietario dei progetti | Se viene chiuso o bloccato, si fermano tutti i database | Tienilo attivo, con verifica in due passaggi e un recapito di recupero aggiornato |
| **Librerie Firebase e versioni di Android** | Le app installate continuano a funzionare, ma negli anni Google smette di supportare le librerie molto vecchie e arrivano Android nuovi | Un aggiornamento di manutenzione ogni 1–2 anni: lo preparo io, tu premi AVVIA BUILD |
| **Verifica sviluppatori di Google** | Google ha annunciato che, gradualmente dal 2026–2027, anche le app installate fuori dal Play Store dovranno venire da uno sviluppatore registrato. Le app già installate continuano a funzionare; potrebbero essere bloccate nuove installazioni e aggiornamenti | Quando arriverà in Italia, una registrazione una tantum nella console sviluppatori Android: ti avviso e ti preparo i passaggi |
| **Chiave di firma** (Blocco 1.6) | Se la perdi, l'app funziona ancora ma non può più essere aggiornata | Backup su chiavetta e cloud, controllo annuale |
| **Token GitHub** (scade dopo 1 anno) | L'app dei clienti **non** è toccata; dalla Root non puoi più compilare | Rinnovo annuale (Blocco 10) |
| **Rete e hardware del locale** | Senza Wi-Fi l'app lavora offline e sincronizza al ritorno della rete. Le stampanti di rete vanno anche senza Internet, purché ci sia il Wi-Fi del locale | IP della stampante fissato (Tappa 7) |


---

---

## Istruzioni comuni per i Blocchi (leggile una volta)

Nei Blocchi che seguono queste azioni sono indicate con il loro codice (es. "vedi **G2**"), per non ripeterle ogni volta.

- **G1 — Aprire un indirizzo nel browser del PC**: apri **Chrome** o **Edge** (icona sulla barra in basso) → clicca nella barra dell'indirizzo in alto (quella dove c'è scritto `https://…`) → scrivi o incolla l'indirizzo → premi **Invio**.
- **G2 — Copiare e incollare**:
  - copiare un testo da questo file o da una pagina: tieni premuto il tasto sinistro del mouse all'inizio del testo, trascina fino alla fine (il testo diventa evidenziato in blu) → premi **Ctrl+C**;
  - incollare in un campo del browser o nel Blocco note: clicca dentro il campo → premi **Ctrl+V**;
  - incollare in PowerShell: **clic destro** dentro la finestra blu/nera (oppure **Ctrl+V** se la finestra si chiama "Terminale") → premi **Invio** per eseguire il comando;
  - copiare da PowerShell: seleziona il testo con il mouse → premi **Invio** (finestra blu classica) oppure **Ctrl+C** (finestra "Terminale").
- **G3 — Aprire PowerShell**: premi il **tasto Windows** (quello con il logo, in basso a sinistra sulla tastiera) → scrivi `PowerShell` → nell'elenco clicca **Windows PowerShell** (non serve "Esegui come amministratore"). Si apre una finestra con una riga che finisce con `>` e un cursore che lampeggia. Se si apre una finestra chiamata **Terminale**, va bene lo stesso.
- **G4 — Trovare un menu su GitHub**: la pagina di un repository ha in alto una fila di schede (**Code**, **Issues**, **Pull requests**, **Actions**, …, **Settings**). Se la finestra è stretta alcune schede sono nascoste dietro il pulsante **…** a destra della fila: cliccalo. Le pagine delle impostazioni hanno un menu a sinistra: se non lo vedi, allarga la finestra o scorri in giù.
- **G5 — Trovare un menu su Firebase**: nella console Firebase il menu è a sinistra. I prodotti (Realtime Database, Authentication) stanno sotto la voce **Build** (a volte **Crea** o **Creazione**). Se il menu è chiuso, clicca le tre lineette ☰ in alto a sinistra. Se non trovi una voce: clicca la casella di ricerca in alto nella console, scrivi il nome (es. `Realtime Database`) e clicca il risultato. La console a volte è in inglese: in questo file trovi il nome inglese tra parentesi.
- **G6 — Se la schermata è diversa da quella descritta**: **fermati**, fai uno screenshot (sul PC: tasto **Stamp** / **PrtSc**, oppure **Windows + Maiusc + S**; sul telefono: procedura **P10**) e mandamelo. Non cliccare "a intuito": molti di questi passaggi non si possono annullare.
- **Come capire se un'operazione è andata bene**: dopo ogni passo trovi "→ Devi vedere: …". Se vedi quello, spunta la casella `[ ]` → `[x]` e vai avanti. Se vedi altro, segui la riga ❌ di quel passo oppure **G6**.

---

## Blocco 1 — Chiave di firma degli APK (circa 20 minuti)

> ✅ **Già fatto il 16/11/2026: rifallo solo se** cambi PC, se i segreti su GitHub sono stati cancellati, oppure per il controllo annuale del backup.
> - **Cambi PC**: ⛔ **non** creare una chiave nuova (punto 1.4). Rifai solo 1.1 (cartella), copia nella cartella `C:\chiavi-ristorante` il file `ristorante-release.jks` dalla chiavetta o dal cloud del punto 1.6, poi rifai 1.3 e 1.9.
> - **Segreti cancellati su GitHub**: rifai solo 1.7 e 1.8.
> - **Controllo annuale**: vedi Blocco 10, "Ogni anno".
> - ⛔ **Il punto 1.4 non va rifatto mai più**: una chiave nuova renderebbe impossibile aggiornare le app già installate.
>
> **Impronte della chiave** (pubbliche, non segrete; la SHA-256 è già scritta nei workflow di GitHub come controllo). Ti servono eventualmente nel Blocco 9.4:
> - SHA-256 `3F:B4:C8:1E:CF:F4:DD:CD:0D:A7:55:B7:A5:6C:C7:26:E5:C4:AF:4D:9E:F9:39:CE:24:F6:10:68:43:A6:7E:09`
> - SHA-1 `A6:97:A2:97:E7:17:D3:17:86:89:9B:51:E4:43:24:90:9F:02:F4:6D` (letta direttamente dalla chiave: la `83DA04…` ricevuta all'inizio non è di questa chiave e non va usata)
>
> I file `keystore.properties` del punto 1.9 sono già presenti in entrambi i progetti.

**Cosa fa questo Blocco**: crea la "firma" con cui vengono firmati tutti gli APK (i file di installazione delle app). Android accetta un aggiornamento solo se è firmato con la stessa chiave della versione installata. Se ti fermi a metà non succede nulla: puoi riprendere da dove eri.

### 1.1 Crea la cartella delle chiavi
- [ ] 1. Premi **tasto Windows + E**. → Devi vedere: si apre **Esplora file**.
- [ ] 2. Nella colonna di sinistra clicca **Questo PC**. → Devi vedere: a destra l'elenco dei dischi.
- [ ] 3. Fai doppio clic su **Disco locale (C:)**. → Devi vedere: le cartelle del disco C (Programmi, Utenti, Windows…).
- [ ] 4. Clic destro in uno spazio vuoto della parte destra → **Nuovo** → **Cartella**. → Devi vedere: una cartella "Nuova cartella" con il nome evidenziato.
- [ ] 5. Scrivi esattamente `chiavi-ristorante` e premi **Invio**.
- [ ] 6. Fai doppio clic sulla cartella appena creata. → Devi vedere: nella barra in alto il percorso `Questo PC > Disco locale (C:) > chiavi-ristorante` (cliccandoci sopra diventa `C:\chiavi-ristorante`).
- ⚠️ Questa cartella **non** deve stare dentro `Documenti\app personali` né dentro nessun progetto.
- ❌ Se compare "Esiste già un file con questo nome": la cartella c'è già, va bene così, prosegui.

### 1.2 Apri PowerShell
- [ ] 1. Apri PowerShell (**G3**). → Devi vedere: una finestra con una riga che finisce con `>` e il cursore che lampeggia.
- [ ] 2. Prova a incollare: copia questa parola `Get-Date` (**G2**), incollala nella finestra e premi **Invio**. → Devi vedere: la data e l'ora di oggi. Così sai che copia e incolla funzionano.

### 1.3 Verifica che lo strumento delle chiavi esista
- [ ] 1. Copia questo comando, incollalo in PowerShell e premi **Invio**:
  ```powershell
  Test-Path "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe"
  ```
- [ ] 2. → Devi vedere: la parola `True`.
- ❌ Se compare `False`: fermati e scrivimelo (Android Studio è installato in un'altra cartella).

### 1.4 Crea la chiave
⛔ Solo la prima volta (già fatto il 16/11/2026). Non rifarlo.
- [ ] 1. Copia **tutte e quattro le righe insieme**, incollale in PowerShell e premi **Invio**:
  ```powershell
  & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v `
    -keystore "C:\chiavi-ristorante\ristorante-release.jks" `
    -alias ristorante -keyalg RSA -keysize 2048 -validity 10000
  ```
  → Devi vedere: la domanda *"Immettere la password del keystore"* (o *"Enter keystore password"*).
- [ ] 2. Scrivi una password di almeno 12 caratteri **senza spazi** (lettere, numeri, trattini) e premi **Invio**. **Mentre scrivi non compare nulla: è normale.**
- [ ] 3. Alla domanda *"Reimmettere la nuova password"* scrivi la stessa password e premi **Invio**.
- [ ] 4. **Nome e cognome**: scrivi il tuo nome (es. `Vittorio Pugliese`) → **Invio**.
- [ ] 5. **Unità organizzativa**: `Sviluppo` → **Invio**.
- [ ] 6. **Nome organizzazione**: `Gestione Ristoranti` → **Invio**.
- [ ] 7. **Località**: la tua città → **Invio**.
- [ ] 8. **Provincia**: la sigla, es. `MI` → **Invio**.
- [ ] 9. **Codice paese**: `IT` → **Invio**.
- [ ] 10. Alla domanda *"È corretto?"* scrivi `sì` (oppure `yes` se è in inglese) → **Invio**.
- [ ] 11. Se chiede la **password della chiave**, premi solo **Invio**: così usa la stessa password.
- [ ] 12. → Devi vedere: una riga con *"Memorizzazione di C:\chiavi-ristorante\ristorante-release.jks"* (o *"Storing…"*).
- ❌ Se compare un errore con *"password"* o *"too short"*: la password è troppo corta, ricomincia dal passo 1 con una più lunga.

### 1.5 Controlla la chiave e copia l'impronta
- [ ] 1. Copia questo comando, incollalo in PowerShell e premi **Invio**:
  ```powershell
  & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -J-Duser.language=en -list -v -keystore "C:\chiavi-ristorante\ristorante-release.jks" -alias ristorante
  ```
  → Devi vedere: la richiesta *"Enter keystore password"*.
- [ ] 2. Scrivi la password della chiave (non si vede nulla mentre scrivi) e premi **Invio**. → Devi vedere: diverse righe, tra cui `Alias name: ristorante`.
- [ ] 3. Cerca le righe che iniziano con `SHA1:` e `SHA256:`.
- [ ] 4. Controlla che la riga `SHA256:` sia uguale a quella scritta nel riquadro all'inizio di questo Blocco. → Se è uguale, la chiave è quella giusta.
- [ ] 5. (Solo se te lo chiedo) Selezionale con il mouse, copiale (**G2**) e incollale in un messaggio per me. Sono impronte pubbliche, non segrete.
- ❌ Se compare *"keystore password was incorrect"*: la password è sbagliata. Riprova con calma; se non la ritrovi, fermati e scrivimelo (non creare una chiave nuova).

### 1.6 Backup della chiave (FONDAMENTALE)
- [ ] 1. Inserisci una chiavetta USB nel PC. → Devi vedere: in Esplora file, sotto **Questo PC**, compare la chiavetta (es. "USB (E:)").
- [ ] 2. In Esplora file apri `C:\chiavi-ristorante`.
- [ ] 3. Clic destro sul file `ristorante-release.jks` → **Copia**.
- [ ] 4. Apri la chiavetta (clic sul suo nome a sinistra) → clic destro in uno spazio vuoto → **Incolla**. → Devi vedere: il file `ristorante-release.jks` sulla chiavetta.
- [ ] 5. Apri il tuo cloud personale (Google Drive su https://drive.google.com, oppure OneDrive) in una cartella privata **non condivisa** e caricaci lo stesso file (trascinalo da Esplora file sulla pagina). → Devi vedere: il file nell'elenco del cloud.
- [ ] 6. Salva la password in un gestore di password, oppure scritta su carta custodita, comunque **in un posto diverso dal file**.
- ⚠️ Se perdi il file o la password, **nessun telefono potrà più ricevere aggiornamenti**: andrebbe disinstallata l'app ovunque.
- ⚠️ Non mandarla mai via WhatsApp o email e non metterla in nessun progetto Git.

### 1.7 Inserisci la chiave nei segreti di GitHub (repository dell'app)
I "segreti" sono valori nascosti che GitHub usa per firmare gli APK: nessuno li può rileggere, nemmeno tu.
- [ ] 1. In PowerShell incolla questo comando e premi **Invio**:
  ```powershell
  [Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\chiavi-ristorante\ristorante-release.jks")) | Set-Clipboard
  ```
  → Devi vedere: nessun messaggio, solo una nuova riga con `>`. È normale: il testo della chiave è stato messo negli appunti (come se avessi fatto Ctrl+C).
- [ ] 2. Apri https://github.com/vittorio1985git/RistoranteApp_V2 (**G1**). Se in alto a destra vedi **Sign in**, cliccalo ed entra con il tuo account GitHub. → Devi vedere: la pagina del repository con l'elenco dei file.
- [ ] 3. Clicca la scheda **Settings** (icona a ingranaggio) nella fila di schede sotto il nome del repository (**G4**). → Devi vedere: a sinistra un lungo menu (General, Collaborators, …).
- [ ] 4. Nel menu a sinistra, nella sezione **Security**, clicca **Secrets and variables**. → Devi vedere: si apre un sottomenu.
- [ ] 5. Clicca **Actions**. → Devi vedere: il titolo **Actions secrets and variables** e due schede **Secrets** e **Variables**.
- [ ] 6. Controlla di essere nella scheda **Secrets** (sottolineata), non Variables.
- [ ] 7. Clicca il pulsante verde **New repository secret**. → Devi vedere: i campi **Name** e **Secret**.
- [ ] 8. **Name**: scrivi `RELEASE_KEYSTORE_BASE64`.
- [ ] 9. **Secret**: clicca nel riquadro e premi **Ctrl+V**. → Devi vedere: un testo lunghissimo di lettere e numeri.
- [ ] 10. Clicca **Add secret**. → Devi vedere: torni all'elenco e c'è la riga `RELEASE_KEYSTORE_BASE64`.
- [ ] 11. Clicca **New repository secret** → **Name** `RELEASE_KEYSTORE_PASSWORD` → **Secret** = la password della chiave → **Add secret**.
- [ ] 12. Clicca **New repository secret** → **Name** `RELEASE_KEY_ALIAS` → **Secret** = `ristorante` → **Add secret**.
- [ ] 13. Clicca **New repository secret** → **Name** `RELEASE_KEY_PASSWORD` → **Secret** = la stessa password → **Add secret**.
- [ ] 14. → Devi vedere: sotto **Repository secrets** ci sono **5 segreti**: i 4 nuovi più `GH_PAT`, che c'era già.
- ❌ Se GitHub dice che il nome esiste già: il segreto c'è già. Per sostituirlo clicca la **matita** ✏️ su quella riga → **enter a new value** → incolla → **Update secret**.

### 1.8 Stessa cosa sul repository della Root
- [ ] 1. In PowerShell incolla di nuovo il comando del punto 1.7, passo 1, e premi **Invio**: il testo della chiave torna negli appunti.
- [ ] 2. Apri https://github.com/vittorio1985git/RistoranteRootApp_V2 → **Settings** → **Secrets and variables** → **Actions** (come al punto 1.7, passi 3–6).
- [ ] 3. Crea gli stessi 4 segreti del punto 1.7 (passi 7–13), con gli stessi nomi e valori.
- [ ] 4. → Devi vedere: 4 segreti `RELEASE_…`. Il segreto `GH_PAT` di questo repository si crea nel Blocco 3.2.

### 1.9 File `keystore.properties` sul PC (serve per le build fatte da Android Studio)
✅ Già presenti in entrambi i progetti: rifallo solo se cambi PC.
- [ ] 1. Apri il Blocco note: **tasto Windows** → scrivi `Blocco note` → **Invio**. → Devi vedere: una finestra bianca vuota.
- [ ] 2. Incolla queste 4 righe (**G2**):
  ```
  storeFile=C:/chiavi-ristorante/ristorante-release.jks
  storePassword=LA_TUA_PASSWORD
  keyAlias=ristorante
  keyPassword=LA_TUA_PASSWORD
  ```
- [ ] 3. Sostituisci le due scritte `LA_TUA_PASSWORD` con la password vera. Nel percorso le barre devono restare `/` e non `\`.
- [ ] 4. Clicca **File** → **Salva con nome**. → Devi vedere: la finestra di salvataggio.
- [ ] 5. Nella barra dell'indirizzo in alto della finestra incolla `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2` e premi **Invio**.
- [ ] 6. In basso, in **Salva come**, scegli **Tutti i file (\*.\*)**.
- [ ] 7. **Nome file**: `keystore.properties`.
- [ ] 8. Clicca **Salva**. Se chiede di sostituire un file esistente, clicca **Sì**.
- [ ] 9. Ripeti i passi 4–8 salvando nella cartella `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2`.
- [ ] 10. Chiudi il Blocco note.
- [ ] 11. In Esplora file controlla che il nome sia `keystore.properties` e **non** `keystore.properties.txt`. Per vedere le estensioni: in Esplora file **Visualizza** → **Mostra** → **Estensioni nomi file**.
- ⚠️ **Non fare commit né push di questo file.** È già nell'elenco dei file ignorati da Git (`.gitignore`) di entrambi i progetti.

> 📨 **Mandami**: le righe `SHA1` e `SHA256` (punto 1.5) e la conferma "segreti creati su entrambi i repository".

---

## Blocco 2 — Attivare l'autenticazione Firebase (circa 15 minuti)

> ✅ **Già fatto il 17/11/2026: rifallo solo se** devi ricreare il tuo utente della Root (per esempio l'hai cancellato per errore) oppure se, controllando un progetto (guida `documentazione\guida_firebase.md`, sezione 4.1), vedi che Anonimo o Email/password non sono attivi.
> - Il tuo UID (lo trovi in Root → Sistema e log → Password della console) è già inserito in `RistoranteRootApp_V2/firebase/database.rules.root.json`.
> - Progetti cliente: `fraBitonti001` → **Ristorante-Francesco_Bitonti**, `testVittorio000` → **ristorante-test-1**.
> - Per ogni **cliente nuovo** il punto 2.2 è già compreso nel Blocco 9.3: non serve tornare qui.

**Cosa fa questo Blocco**: attiva il "controllo di chi entra" (Authentication) nei progetti Firebase. Non cambia nulla per le app di oggi: prepara le regole di sicurezza del Blocco 6.

### 2.1 Progetto della Root
- [ ] 1. Apri https://console.firebase.google.com (**G1**). Se chiede l'accesso, entra con l'account Google che possiede i progetti. → Devi vedere: le card dei progetti, tra cui **mia-console-root-ristoranti**.
- [ ] 2. Clicca la card **mia-console-root-ristoranti**. → Devi vedere: la pagina **Panoramica del progetto** (Project Overview).
- [ ] 3. Guarda in basso a sinistra (o in alto, accanto al nome del progetto): deve essere indicato il piano **Spark** (gratuito). Se ti viene proposto "Blaze" o "Upgrade", **non accettare**.
- [ ] 4. Nel menu a sinistra clicca **Build** (**G5**) → **Authentication**. → Devi vedere: la pagina Authentication, con un pulsante **Inizia** (Get started) oppure già le schede **Utenti** e **Metodo di accesso**.
- [ ] 5. Se c'è il pulsante **Inizia**, cliccalo. Se vedi già le schede, salta questo passo.
- [ ] 6. Clicca la scheda **Metodo di accesso** (Sign-in method). → Devi vedere: un riquadro **Provider nativi** (Native providers) con varie voci.
- [ ] 7. Clicca **Email/password**. → Devi vedere: due interruttori, "Email/password" e "Link email (accesso senza password)".
- [ ] 8. Attiva **solo il primo** interruttore ("Email/password"); il secondo resta spento.
- [ ] 9. Clicca **Salva**. → Devi vedere: nell'elenco dei provider la riga *Email/password — Attivato* (Enabled).
- [ ] 10. Clicca la scheda **Utenti** (Users) → **Aggiungi utente** (Add user). → Devi vedere: i campi Email e Password.
- [ ] 11. **Email**: la tua email vera, che leggi (serve per il recupero password).
- [ ] 12. **Password**: almeno 12 caratteri, **diversa** da quella della chiave di firma. Salvala nel gestore di password.
- [ ] 13. Clicca **Aggiungi utente**. → Devi vedere: una riga con la tua email nella tabella.
- [ ] 14. Nella colonna **UID utente**, passa il mouse sul codice → clicca l'icona di copia → incollalo in un messaggio per me. Lo stesso codice lo trovi poi nella Root → **Sistema e log** → card **Password della console** (riga "Il tuo UID Firebase", pulsante **Copia**).
- ❌ Se compare "L'indirizzo email è già in uso": l'utente esiste già. Non crearne un altro: usa quello.

### 2.2 Progetto del cliente di test (`testVittorio000`) e di `fraBitonti001`
Ripeti questi passi **per ciascuno dei due progetti** (**ristorante-test-1** e **Ristorante-Francesco_Bitonti**):
- [ ] 1. Clicca il logo Firebase in alto a sinistra per tornare all'elenco dei progetti → clicca la card del progetto del cliente. → Devi vedere: **Panoramica del progetto** con il nome di quel progetto in alto.
- [ ] 2. Controlla che il piano sia **Spark**.
- [ ] 3. Menu a sinistra **Build** → **Authentication** → **Inizia** (se c'è).
- [ ] 4. Scheda **Metodo di accesso** → clicca **Anonimo** (Anonymous) → attiva l'interruttore → **Salva**. → Devi vedere: *Anonimo — Attivato*.
- [ ] 5. Clicca **Aggiungi nuovo provider** (Add new provider) → **Email/password** → attiva **solo** il primo interruttore → **Salva**.
- [ ] 6. → Devi vedere: nell'elenco *Anonimo — Attivato* ed *Email/password — Attivato*.
- [ ] 7. **Non** creare utenti in questi progetti: l'utente `console-root@example.com` (l'"account tecnico" con cui la Root entra nei clienti) lo crea la Root in automatico.
- [ ] 8. **Non** toccare la scheda **Regole** del Realtime Database (si fa nel Blocco 6).

> 📨 **Mandami**: il tuo **UID** (punto 2.1), i nomi esatti dei due progetti cliente come compaiono nella console, e la conferma "Anonimo ed Email/password attivati".

---

## Blocco 3 — Token GitHub nuovo (circa 15 minuti)

> ✅ **Già fatto il 16–17/11/2026** (token `ristorante-root-2026`). **Rifallo solo se**:
> - si avvicina la scadenza: **una settimana prima** (vedi Blocco 10, "Ogni anno"). In quel caso chiamalo `ristorante-root-2027` (poi `-2028`, …) e al punto 3.5 elimina quello vecchio;
> - il token è finito per errore in una chat, un'email o un file: rifai subito 3.1 → 3.5.
> - Per vedere quando scade: GitHub → foto in alto a destra → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens**: accanto al nome c'è *Expires on …*.
>
> ⚠️ La prova con **AVVIA BUILD** del punto 3.4 si potrà fare solo dopo la Tappa 3 (unione di `sviluppo-004` su `master`).

**Cosa fa questo Blocco**: il "token" è una chiave che permette alla Root e a GitHub di leggere e scrivere nei tuoi repository (per esempio per compilare gli APK). Il token vecchio era rimasto leggibile nel database della Root, quindi è stato sostituito.

### 3.1 Crea il token nuovo
- [ ] 1. Apri https://github.com (**G1**) e accedi (**Sign in** in alto a destra, se serve).
- [ ] 2. Clicca la tua foto (il cerchio) in alto a destra. → Devi vedere: un menu a tendina.
- [ ] 3. Clicca **Settings**. → Devi vedere: la pagina **Public profile** con un menu a sinistra.
- [ ] 4. Nel menu a sinistra scorri fino in fondo e clicca **Developer settings**.
- [ ] 5. A sinistra clicca **Personal access tokens** → **Fine-grained tokens**. → Devi vedere: l'elenco dei token "fine-grained" e il pulsante **Generate new token**.
- [ ] 6. Clicca **Generate new token**. Se chiede la password o un codice di verifica, inseriscili. → Devi vedere: il modulo **New fine-grained personal access token**.
- [ ] 7. **Token name**: `ristorante-root-2026` (o l'anno giusto, vedi riquadro sopra).
- [ ] 8. **Description**: `Root app + workflow build APK`.
- [ ] 9. **Resource owner**: `vittorio1985git`.
- [ ] 10. **Expiration**: apri il menu → **Custom** → nel calendario scegli la stessa data tra **un anno**.
- [ ] 11. Metti subito un promemoria nell'agenda del telefono **una settimana prima** di quella data: "Rinnovare token GitHub – Blocco 3".
- [ ] 12. **Repository access**: scegli **Only select repositories**. → Devi vedere: un menu **Select repositories**.
- [ ] 13. Apri il menu e spunta tutti e 4: `RistoranteApp_V2`, `RistoranteRootApp_V2`, `ristorante-config-rilascio`, `ristorante-apk-rilascio`. → Devi vedere: "Selected 4 repositories".
- [ ] 14. Sezione **Permissions** → **Repository permissions**: accanto a **Contents** scegli **Read and write**.
  - Se invece vedi un pulsante **+ Add permissions**: cliccalo → spunta **Contents** → chiudi il menu → accanto a Contents scegli **Read and write**.
- [ ] 15. Controlla che **Metadata** sia **Read-only** (si imposta da solo) e che tutto il resto sia **No access** (o non elencato).
- [ ] 16. In fondo clicca **Generate token** e, se c'è una finestra di riepilogo, conferma con **Generate token**.
- [ ] 17. → Devi vedere: il token (inizia con `github_pat_`) in un riquadro verde. **Compare una sola volta**: clicca l'icona di copia accanto.
- [ ] 18. Apri il Blocco note e incollalo lì **temporaneamente, senza salvare il file**.
- ❌ Se hai chiuso la pagina senza copiarlo: elimina quel token (punto 3.5, passo 4) e ricomincia da 3.1.

### 3.2 Mettilo nei due repository
- [ ] 1. Apri https://github.com/vittorio1985git/RistoranteApp_V2 → **Settings** → **Secrets and variables** → **Actions** (come nel Blocco 1.7, passi 3–6).
- [ ] 2. Nella riga **GH_PAT** clicca la **matita** ✏️. → Devi vedere: la pagina **Update secret**.
- [ ] 3. Clicca **enter a new value** → incolla il token (**Ctrl+V**) → **Update secret**. → Devi vedere: accanto a GH_PAT la scritta *Updated now* (o "aggiornato adesso").
- [ ] 4. Apri https://github.com/vittorio1985git/RistoranteRootApp_V2 → **Settings** → **Secrets and variables** → **Actions**.
- [ ] 5. Se c'è già la riga **GH_PAT**, fai come ai passi 2–3. Se non c'è, clicca **New repository secret** → **Name** `GH_PAT` → **Secret**: incolla il token → **Add secret**.
- [ ] 6. → Devi vedere: la riga **GH_PAT** nell'elenco.

### 3.3 Mettilo nella Root
- [ ] 1. Sul telefono della Root tocca l'icona **Gestione ristoranti** (accedi con email e password se te le chiede). → Devi vedere: la Home con **Ristoranti clienti**, **Cloud APK e rilascio**, **Sistema e log**.
- [ ] 2. Tocca **Cloud APK e rilascio**. → Devi vedere: la card **Repository GitHub** con la scritta *Token attivo · ••••••••* seguita dalle ultime 4 lettere del token attuale.
- [ ] 3. Tocca **Imposta token**. → Devi vedere: la finestra **Chiave di Accesso GitHub (PAT)**.
- [ ] 4. Fai arrivare il token sul telefono senza lasciarne traccia (su GitHub non si può più rivedere: compare una volta sola). Usa **uno** di questi modi:
  - se la Root è sull'**emulatore**: copia il token dal Blocco note del PC (Ctrl+C), clicca nel campo della finestra dell'emulatore e premi **Ctrl+V** (l'emulatore condivide gli appunti con il PC);
  - se la Root è su un **telefono vero**: scrivilo a mano con attenzione, oppure mandalo a te stesso con un sistema che poi cancelli subito (e cancellalo davvero).
- [ ] 5. Tocca il campo, incolla il token e tocca **SALVA TOKEN**. → Devi vedere: il messaggio *✅ Token GitHub salvato!* e nella card *Token attivo · ••••••••* con le ultime 4 lettere del **nuovo** token.

### 3.4 Prova il token nuovo
- [ ] 1. Nella Root, nella card **Repository GitHub**, tocca **Leggi da GitHub**. → Devi vedere: prima *🔄 Lettura cartelle clienti da 'ristorante-config-rilascio' in corso...*, poi *✅ Sincronizzati 2 clienti completi (Dati + JSON + Logo) da GitHub!*, e nella lista **Clienti e APK** le righe **Gestione St James** (fraBitonti001) e **Ristorante Test** (testVittorio000).
  - ❌ Se compare un errore con "token" o "401/403": il token non è stato incollato bene o non ha i permessi del punto 3.1, passi 12–15. Ricontrolla e mandami uno screenshot (**P10**).
- [ ] 2. ⚠️ **Solo dopo la Tappa 3** (unione di `sviluppo-004` su `master`; prima GitHub compilerebbe il codice vecchio): nella lista tocca **Nessuno**, poi spunta solo **Ristorante Test** → tocca **AVVIA BUILD (1)** → nella finestra **Avvia compilazione Cloud APK** tocca **AVVIA COMPILAZIONE**. → Devi vedere: la finestra **Compilazione Avviata su GitHub!** → tocca **PERFETTO**. Fino alla Tappa 3 basta il passo 1.
- [ ] 3. Sul PC apri https://github.com/vittorio1985git/RistoranteApp_V2/actions. → Devi vedere: in cima una nuova esecuzione **Compila e Pubblica APK Clienti** con il pallino giallo (in corso), che dopo 5–10 minuti diventa una spunta verde ✅. Ricarica la pagina (**F5**) ogni tanto.
  - ❌ Se diventa una ❌ rossa: clicca sull'esecuzione → clicca **build-apks** a sinistra → clicca la riga del passo con la ❌ per aprirla → fai uno screenshot delle righe rosse e mandamelo.

### 3.5 Revoca il token vecchio (solo dopo che la prova 3.4 è andata bene)
- [ ] 1. GitHub → foto in alto a destra → **Settings** → **Developer settings** → **Personal access tokens**.
- [ ] 2. Clicca **Tokens (classic)**: se c'è un token, è quello vecchio → clicca **Delete** accanto → conferma. → Devi vedere: l'elenco vuoto.
- [ ] 3. Clicca **Fine-grained tokens**.
- [ ] 4. Per ogni token che **non** si chiama come quello appena creato (es. `ristorante-root-2026`): clicca il suo nome → in fondo alla pagina **Delete** → conferma.
- [ ] 5. → Devi vedere: è rimasto **un solo** token, quello nuovo.
- [ ] 6. Chiudi il Blocco note con il token: **File** → **Esci** → alla domanda di salvataggio clicca **Non salvare**.

> 📨 **Mandami**: "token sostituito, build di prova ✅ (o ❌ con screenshot), token vecchio revocato".

---

## Blocco 4 — Primo rilascio firmato e prova di aggiornamento

> 🔗 **Nel piano di test** questo Blocco corrisponde a **OTA-01** (build del cliente di test), **OTA-02** (aggiornamento dell'app senza disinstallare), **OTA-03** (aggiornamento della Root), **OTA-04** (aggiornamento obbligatorio) e **OTA-05** (allineamento di `fraBitonti001`). Nel Percorso finale è la **Tappa 4** (dopo la Tappa 3).

**Situazione di oggi (24/11/2026)**:
- Gli APK firmati con la **chiave ufficiale** (Blocco 1) sono in `C:\Users\pvittorio\Documents\app personali\APK_PROVA`:
  - `APK_testVittorio000_1.1.0.apk`: app del cliente di test (icona **Ristorante Test**);
  - `RistoranteRootApp_1.1.0.apk`: la Root (icona **Gestione ristoranti**).
- Sull'**emulatore** (Pixel 10 Pro) ci sono invece versioni installate da Android Studio con il tasto ▶ **Run**: sono firmate con un'**altra** chiave (la chiave "di debug" di Android Studio). Android non permette di installare la versione ufficiale sopra di loro: per la prova di aggiornamento bisogna **disinstallarle una volta** e installare quelle di `APK_PROVA` (punto 4.0).
- Disinstallare non fa perdere dati: menu, tavoli, impostazioni e report sono su Firebase. Si perde solo l'accesso salvato: rifarai il login.
- ⚠️ **Finché `sviluppo-004` non è unito su `master` (Tappa 3), non usare AVVIA BUILD né Compila su GitHub dalla Root.** GitHub esegue quei comandi con il codice di `master`, cioè la versione vecchia. Prima si prova con gli APK di `APK_PROVA` (punto 4.0), poi si unisce, poi si prova l'aggiornamento automatico (4.1–4.3).

### 4.0 Installa gli APK ufficiali di `APK_PROVA` (adesso, senza GitHub)
- **Telefoni e ruoli**: **Emulatore** e/o un **telefono vero** di prova. La Root e l'app del ristorante possono stare sullo stesso dispositivo.
- **Prima di iniziare**: hai l'email e la password della Root (Blocco 2.1) e le password dei ruoli del ristorante di prova (Sezione 0.2 del piano di test).

**Sull'emulatore**
- [ ] 1. Accendi l'emulatore (procedura **P1**). → Devi vedere: la schermata Home del telefono virtuale.
- [ ] 2. Scorri dal basso verso l'alto sulla Home per aprire l'elenco di tutte le app. → Devi vedere: le icone in ordine alfabetico, tra cui **Ristorante Test** e **Gestione ristoranti**.
- [ ] 3. Tieni premuta l'icona **Ristorante Test** per un secondo → nel menu che compare tocca **Informazioni app** (App info; a volte è un'icona ⓘ). → Devi vedere: la pagina **Informazioni app** con il pulsante **Disinstalla**.
- [ ] 4. Tocca **Disinstalla** → **OK**. → Devi vedere: torni all'elenco e l'icona **Ristorante Test** non c'è più.
- [ ] 5. Ripeti i passi 3–4 con l'icona **Gestione ristoranti**.
  - ❌ Se non trovi **Informazioni app**: apri l'app **Impostazioni** (ingranaggio) → **App** → **Mostra tutte le app** → tocca l'app → **Disinstalla** → **OK**.
  - Se un'icona non c'è proprio, quell'app non è installata: salta il passo.
- [ ] 6. Sul PC premi **tasto Windows + E** e apri la cartella `C:\Users\pvittorio\Documents\app personali\APK_PROVA`. → Devi vedere: i due file `.apk`.
- [ ] 7. Trascina `APK_testVittorio000_1.1.0.apk` sulla finestra dell'emulatore e lascialo (procedura **P2**). Aspetta 10–30 secondi. → Devi vedere: nell'elenco delle app compare **Ristorante Test**.
- [ ] 8. Trascina allo stesso modo `RistoranteRootApp_1.1.0.apk`. → Devi vedere: compare **Gestione ristoranti**.
  - ❌ Se compare "App non installata" o "il pacchetto è in conflitto": la versione vecchia è ancora installata. Ripeti i passi 3–5.

**Su un telefono vero** (se lo usi)
- [ ] 9. Sul telefono tieni premuta l'icona **Ristorante Test** → **Informazioni app** (o ⓘ) → **Disinstalla** → **OK**; fai lo stesso con **Gestione ristoranti**. Va fatto **una sola volta**.
- [ ] 10. Installa i due APK di `APK_PROVA` con la procedura **P2** (copia nella cartella Download con il cavo o Google Drive → app **File** → **Download** → tocca il file → **Installa**).

**Controlli (su ogni dispositivo dove hai installato)**
- [ ] 11. Tocca l'icona **Gestione ristoranti**. → Devi vedere: la schermata **Console Root** con i campi **Email amministratore** e **Password**.
- [ ] 12. Scrivi la tua email e la password della Root (Blocco 2.1) → spunta **Rimani connesso** → tocca **ENTRA**. → Devi vedere: la Home con **Ristoranti clienti**, **Cloud APK e rilascio**, **Sistema e log**, e **nessun** avviso arancione "Accesso sicuro non ancora attivo".
- [ ] 13. Procedura **P4** per aprire **Ristorante Test**. → Devi vedere: la scritta verde **Connesso (accesso sicuro) a Ristorante Test**, poi le 4 card **Licenza e APK**, **Impostazioni app**, **Menu completo**, **Importa da file**.
- [ ] 14. Tocca **Menu completo**. → Devi vedere: i piatti del ristorante di prova (es. Carbonara, Tagliata). Torna indietro con **INDIETRO**.
- [ ] 15. Torna alla Home del telefono e tocca l'icona **Ristorante Test**. → Devi vedere: la schermata di accesso e, in basso, la scritta **Versione 1.1.0**.
- [ ] 16. Procedura **P3** come **Titolare**, con la spunta **Ricorda l'accesso su questo telefono** attiva prima di toccare **ENTRA**. → Devi vedere: in alto a sinistra **Online · Titolare (Admin)**.
- [ ] 17. Da qui fai le prove della **Tappa 1** e del piano di test (`piano_test_completo.md`).
- ℹ️ Da ora **non** premere ▶ **Run** in Android Studio con questo emulatore acceso: Android Studio proverebbe a installare la sua versione (con l'altra chiave), mostrerebbe un errore di firma incompatibile e ti proporrebbe di disinstallare l'app. Se accetti, torni alla situazione di partenza e devi rifare questo punto 4.0. Se ti serve provare al volo una modifica con ▶ Run, dopo rifai il 4.0.
- ℹ️ Quando ti mando nuovi APK in `APK_PROVA` (Tappa 2), installali **sopra** quelli che hai, senza disinstallare: la chiave è la stessa.

### 4.1 Prima build ufficiale da GitHub (dopo la Tappa 3, quando ti avviso)
- **Telefoni e ruoli**: **Telefono Root** (o emulatore con la Root) e **PC**.
- **Prima di iniziare**: la Tappa 3 è fatta (`sviluppo-004` unito su `master`); nella Root il token funziona (Blocco 3.4, passo 1).
- [ ] 1. Root → Home → **Cloud APK e rilascio**. → Devi vedere: le card **Repository GitHub**, **Nuovo cliente**, **Clienti e APK**.
- [ ] 2. Nella card **Clienti e APK** tocca **Nessuno**. → Devi vedere: nessuna riga spuntata e il pulsante **AVVIA BUILD (0)**.
- [ ] 3. Spunta la casella della riga **Ristorante Test** (Vittorio Test · testVittorio000). → Devi vedere: **AVVIA BUILD (1)**.
- [ ] 4. Nella sezione **Rilascio** controlla che l'interruttore **Aggiornamento obbligatorio** sia **spento**.
- [ ] 5. Tocca **AVVIA BUILD (1)**. → Devi vedere: la finestra **Avvia compilazione Cloud APK** con "• testVittorio000" e "Obbligatorio: NO (Default)".
- [ ] 6. Tocca **AVVIA COMPILAZIONE**. → Devi vedere: la finestra **Compilazione Avviata su GitHub!** → tocca **PERFETTO**.
- [ ] 7. Sul PC apri https://github.com/vittorio1985git/RistoranteApp_V2/actions e attendi 5–10 minuti (ricarica con **F5**). → Devi vedere: l'esecuzione **Compila e Pubblica APK Clienti** con la spunta verde ✅.
- [ ] 8. Clicca sull'esecuzione → **build-apks** → apri il passo **7. Compila APK firmati per i clienti selezionati**. → Devi vedere: la riga *Impronta certificato di firma (testVittorio000)* senza righe rosse.
  - ❌ Se è rossa con *"firmato con una chiave diversa da quella ufficiale"*: i segreti del Blocco 1.7 non sono giusti. Mandami lo screenshot.
- [ ] 9. Sul telefono di prova: se hai fatto il punto 4.0, **non** devi installare nulla (hai già la versione ufficiale). Vai al 4.2.
- [ ] 10. Solo se su quel telefono c'è ancora una versione installata in altro modo (Android Studio o versione 1.0.x): disinstallala (4.0, passo 3 o 9), poi apri **Chrome** sul telefono e vai a `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_testVittorio000.apk`. → Devi vedere: parte il download (se Chrome avvisa che *"il file potrebbe essere dannoso"*, tocca **Scarica comunque**).
- [ ] 11. Tocca la notifica del download (oppure app **File** → **Download**) e tocca `APK_testVittorio000.apk` → installa come nella procedura **P2** ("Consenti da questa fonte", Play Protect → **Altri dettagli** → **Installa comunque**).
- [ ] 12. Apri l'app e fai il login come **Titolare** con la spunta **Ricorda l'accesso su questo telefono** (procedura **P3**), poi chiudi l'app (procedura **P11**, senza riaprirla).

### 4.2 Prova dell'aggiornamento automatico
- **Telefoni e ruoli**: **Telefono Root** e il **telefono di prova** con l'app ufficiale (punto 4.0 o 4.1). Si può fare anche sull'emulatore, ma su un telefono vero è più affidabile.
- **Prima di iniziare**: ti ho avvisato che ho alzato la versione (es. **1.1.1**) e l'ho messa su `master`.
- [ ] 1. Lancia di nuovo la build per `testVittorio000` dalla Root: punto 4.1, passi 1–8. → Devi vedere: la spunta verde ✅ su GitHub.
- [ ] 2. Sul telefono di prova chiudi e riapri l'app **Ristorante Test** (procedura **P11**). → Devi vedere: la finestra **Nuovo aggiornamento (v1.1.1)** con l'elenco delle novità e i pulsanti **AGGIORNA ORA** e **PIÙ TARDI**.
  - Se la finestra non compare: entra come **Titolare** → **Configurazione** → **Impostazioni** → nella sezione **AGGIORNAMENTI SOFTWARE** tocca **Controlla**.
- [ ] 3. Tocca **AGGIORNA ORA**.
- [ ] 4. Solo la prima volta compare la finestra **Permesso di installazione**: tocca **APRI IMPOSTAZIONI** → nella pagina di Android attiva **Consenti da questa fonte** → tocca la freccia ← in alto per tornare all'app → tocca di nuovo **AGGIORNA ORA** (o **Controlla**, come al passo 2).
- [ ] 5. → Devi vedere: la finestra **Download aggiornamento** con la percentuale che sale.
- [ ] 6. A download finito Android chiede *"Vuoi aggiornare questa app?"*: tocca **Aggiorna** (o **Installa**). Se compare Play Protect: **Altri dettagli** → **Installa comunque**.
- [ ] 7. A installazione finita tocca **Apri** (oppure riapri l'app dalla sua icona).
- ✅ **Deve succedere**:
  - l'app si aggiorna **senza disinstallare**;
  - sei ancora collegato (in alto a sinistra **Online · Titolare (Admin)**, senza rifare il login);
  - la versione è quella nuova: **Configurazione** → **Impostazioni** → **Versione installata: v1.1.1** (e in basso nella schermata di accesso **Versione 1.1.1**).
- ❌ **Se non succede**: se Android dice "App non installata" o "il pacchetto è in conflitto", fermati e mandami lo screenshot (**P10**). Non disinstallare.

### 4.3 Stessa prova per la Root
- **Telefoni e ruoli**: **Telefono Root** e **PC**.
- **Prima di iniziare**: sul telefono c'è la Root ufficiale di `APK_PROVA` (punto 4.0). Ti ho avvisato che la versione della Root è stata alzata.
- [ ] 1. Root → Home → **Sistema e log**. → Devi vedere: in alto la card **Versione Console Root** con *Aggiornata · v1.1.0* e i pulsanti **Controlla** e **Compila su GitHub**.
- [ ] 2. Tocca **Compila su GitHub**. → Devi vedere: la finestra **Compila nuova versione RootApp** con il campo **Note della nuova versione (facoltative)**.
- [ ] 3. (Facoltativo) Scrivi una nota breve, es. `Prova aggiornamento`.
- [ ] 4. Tocca **AVVIA BUILD ROOT**. → Devi vedere: la finestra **Compilazione RootApp Avviata!** → tocca **PERFETTO**.
- [ ] 5. Sul PC apri https://github.com/vittorio1985git/RistoranteRootApp_V2/actions e attendi la spunta verde ✅ su **Compila e Pubblica APK Root** (se è rossa: clicca → **build-root** → screenshot della parte rossa).
- [ ] 6. Nella Root, sempre in **Sistema e log**, tocca **Controlla**. → Devi vedere: la finestra **Aggiornamento Console Root (v…)** con la versione nuova.
- [ ] 7. Tocca **Scarica e installa ora** → la prima volta consenti l'installazione come al punto 4.2, passo 4 → **Aggiorna**/**Installa**.
- ✅ **Deve succedere**: la Root si aggiorna senza disinstallare; riaprendola entri direttamente (se avevi spuntato **Rimani connesso**) e la card **Versione Console Root** mostra *Aggiornata · v* con il numero nuovo.
- ❌ **Se non succede**: se Android dice "App non installata" o "pacchetto in conflitto", sul telefono c'era una Root firmata con un'altra chiave: fermati e mandami lo screenshot. Solo se te lo dico io, disinstalla la Root e installa quella nuova da `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/RistoranteRootApp.apk`.

> 📨 **Mandami**: "aggiornamento app OK / KO" e "aggiornamento Root OK / KO", con uno screenshot di eventuali errori.

---

## Blocco 5 — Prove sul telefono dopo ogni fase

> 🔗 **Questo schema è superato.** Le prove ora si fanno con la **Tappa 1** (sezione «⭐ Percorso finale», all'inizio di questo file) e con il documento **`piano_test_completo.md`**, che contiene tutte queste prove scritte passo passo, con l'esito atteso. Le voci qui sotto restano solo come promemoria. Ecco dove trovi ciascuna nel piano:
> - **5.1** (bug sui dati) → COM-27, TAV-07, COM-28, CAS-12, REP-07, REP-09, COM-18, CAS-06, NET-01, COM-29, NOT-01, MEN-08, RPT-04; parte Root → ROOT-CLI-03, ROOT-CLI-05, ROOT-CLI-02, ROOT-MENU-04;
> - **5.2** (sicurezza) → ROOT-LOG-01, ROOT-LOG-02, ROOT-CLI-07 (le prove con le regole attive sono SIC-01…SIC-07);
> - **5.3** (grafica Root) → ROOT-NAV-01, ROOT-MOD-01;
> - **5.4** (Reparto Pizza) → COM-23 nei profili C1, C6, C7, C8, C9, e REP-04;
> - **5.5** (stampanti) → STA-20, STA-14, STA-15, STA-16, STA-17, STA-18, STA-19;
> - **5.6** (piatti comuni) → REP-03, COM-26.
>
> Accanto a ogni voce qui sotto trovi tra parentesi il codice del piano. Se fai la prova dal piano, non serve rifarla qui.

Le prove si fanno sempre sul cliente di test `testVittorio000`, con l'app ufficiale (Blocco 4.0). Servono **2 dispositivi**: uno da cameriere (**Telefono A**, ruolo Comanda), l'altro come cucina e cassa (**Telefono B**). Se hai un solo telefono, usa l'emulatore come Telefono A.

### 5.1 Fase 2 (bug sui dati)
- [ ] Apri lo stesso tavolo da 2 telefoni e aggiungi piatti da entrambi: alla fine devono esserci **tutti** i piatti. *(COM-27)*
- [ ] Con il tavolo aperto in Comanda su un telefono, cambia un peso in Cassa dall'altro: il cameriere deve vederlo subito. *(COM-28)*
- [ ] Chiudi il conto in Cassa mentre il cameriere ha il tavolo aperto: il tavolo **non** deve ricomparire. *(CAS-12)*
- [ ] Segna dei piatti come fatti in cucina, poi fai una rettifica dalla Comanda: i piatti fatti devono restare fatti. *(REP-09, COM-18)*
- [ ] In Cassa → **AGGIUNGI** dal listino: devono comparire tutte le sezioni attive (Pizze, Panini, ecc.). *(CAS-06)*
- [ ] Spegni il Wi-Fi del telefono, aggiungi un piatto, riaccendi il Wi-Fi: il piatto deve arrivare. *(NET-01)*
- [ ] Apri **lo stesso numero di tavolo** da 2 telefoni quasi insieme: deve risultare **un solo** tavolo, con i coperti di chi lo ha aperto per primo. *(TAV-07)*
- [ ] In Cucina segna fatti alcuni piatti, poi vai nella scheda **Storico** e premi **↩️ Ripristina** su uno: deve tornare tra quelli da preparare. Chiudi il conto del tavolo: lo Storico di quel tavolo si svuota. *(REP-07)*
- [ ] Chiudi il conto e poi riapri lo **stesso numero di tavolo**: nessun piatto deve risultare già "fatto" in cucina. *(REP-07, CAS-12)*
- [ ] Da Titolare cambia il prezzo di un piatto che è già in un tavolo aperto: deve cambiare **solo** nelle righe non ancora inviate. *(COM-29)*
- [ ] Manda due notifiche ravvicinate (es. due invii in cucina a pochi secondi): devono arrivare **entrambe**. *(NOT-01)*
- [ ] Importa due volte lo stesso file CSV del menu: le voci non devono raddoppiare. *(MEN-08)*
- [ ] Report presenze e Report comande: devono mostrare anche i giorni registrati prima dell'aggiornamento. *(RPT-04)*
- **Root**:
  - [ ] Seleziona il cliente A, poi il cliente B. Da un altro telefono cambia un'impostazione di A: nella pagina Moduli di B **non** deve cambiare nulla, e **SALVA MODULI** deve scrivere su B. *(ROOT-CLI-03)*
  - [ ] Premi **Aggiorna** più volte: la Root non deve rallentare né mostrare dati doppi. *(ROOT-CLI-05)*
  - [ ] Modifica nome o cognome di un cliente esistente: l'**ID cliente non deve cambiare**. *(ROOT-CLI-02)*
  - [ ] Importa due volte lo stesso CSV dalla Root: nessun duplicato. Il messaggio finale indica quante voci sono nuove, aggiornate e scartate. *(ROOT-MENU-04)*

### 5.2 Fase 3 (sicurezza)
- Prima di pubblicare le regole (Blocco 6) controlla che tutto funzioni come prima:
  - [ ] **Root**: entri con **la tua email e la password** create in Firebase (Blocco 2.1) e **non** compare l'avviso arancione *"Accesso sicuro non ancora attivo"*. (Prima del Blocco 2.1 si entrava con lo username di allora, es. `admin`: dal 17/11/2026 non serve più.) *(ROOT-LOG-01)*
  - [ ] **Root → Sistema e log** → card **Password della console**: compare *"Il tuo UID Firebase: …"* con il pulsante **Copia**. È lo stesso UID del Blocco 2.1. *(ROOT-LOG-01)*
  - [ ] **Root → schermata di accesso → Password dimenticata? Ricevi l'email di reset**: arriva un'email di reset alla tua casella (controlla anche lo Spam). *(ROOT-LOG-02)*
  - [ ] **Root → cliente**: se nel progetto del cliente non hai fatto il Blocco 2.2, compare un avviso arancione ma tutto continua a funzionare. Dopo il Blocco 2.2, nella console Firebase del cliente → **Authentication → Utenti** deve comparire l'utente `console-root@example.com`, creato in automatico dalla Root. *(ROOT-CLI-07)*
- Le prove con le regole attive sono nel Blocco 6 (nel piano: SIC-01…SIC-07).

### 5.3 Fase 4 (grafica Root)
- [ ] Apri **ogni** pagina della Root e verifica che funzioni come prima: selezione cliente, Moduli (salva e ricarica), Password ruoli, Telefoni e turni, Stampanti, Menu completo, Importa da file (CSV), Cloud APK e rilascio, Sistema e log. *(ROOT-NAV-01, ROOT-MOD-01)*

### 5.4 Fase 5 (Reparto Pizza)
- [ ] **Pizza spenta**: comande, stampe e schermi identici a prima. *(COM-23 nel profilo C1)*
- [ ] Nella Root prova le 4 configurazioni (*Solo pizza*, *Cucina + Pizza*, *Griglia + Pizza*, *Cucina + Griglia + Pizza*). Per ciascuna: *(COM-23 nei profili C6, C7, C8, C9; REP-04)*
  - comanda con pizze, primi e grigliate;
  - le pizze devono arrivare **solo** su schermo e stampante della Pizza.

### 5.5 Fase 6 (stampanti)
- [ ] Togli la carta durante il servizio: deve comparire la finestra con la soluzione. Prova tutti e 3 i pulsanti (**RIPROVA** / **STAMPA SU ALTRA STAMPANTE** / **PROSEGUI SENZA STAMPARE**). *(STA-20, STA-15, STA-16, STA-17)*
- [ ] Spegni la stampante e invia una comanda: deve comparire il messaggio che la stampante non risponde; l'ordine deve comunque essere sullo schermo della cucina. *(STA-14)*
- [ ] Da Titolare metti una stampante **Pausa** e poi **Deviata**: verifica il comportamento. *(STA-18)*
- [ ] Ristampa dalla **coda di ristampa** (pulsante **📋 Coda ristampe** nella pagina Stampanti). *(STA-19)*

### 5.6 Fase 7 (Piatti comuni)
- [ ] Ordina lo stesso piatto da 3 tavoli diversi, con una variazione su uno: nella scheda **Produzione** deve comparire una card con il totale diviso per variazione. *(REP-03)*
- [ ] Premi **✔ FATTE**: le porzioni devono risultare fatte in tutti i tavoli. *(REP-03)*
- [ ] Prova **📣 Chiama portata o piatti** dalla Comanda. *(COM-26)*

> 📨 **Mandami**: per ogni prova OK / KO; per i KO uno screenshot e due righe su cosa hai fatto.

---

## Blocco 6 — Pubblicare le regole di sicurezza Firebase (Tappa 5)

> 🔗 **Nel piano di test**: SIC-01 (controlli prima), SIC-02 (pubblicazione sul test), SIC-03 (giro completo con le regole attive), SIC-04 (prova dal browser), SIC-05 (uso reale e poi `fraBitonti001`), SIC-06 (Root), SIC-07 (ritorno indietro). Spiegazione completa: `documentazione\guida_firebase.md`, sezione 5.

**Cosa fa questo Blocco**: sostituisce le regole di oggi ("tutti possono leggere e scrivere tutto") con quelle nuove, già scritte da me nei file del progetto. Tu copi un file intero e lo incolli al posto del testo attuale. I dati non cambiano.

⚠️ Fallo **solo dopo la Tappa 4** (aggiornamento automatico provato) e quando **tutti** i telefoni di quel cliente hanno l'app **1.1.0 o successiva**: dopo le regole, le app vecchie (1.0.x) non riescono più a entrare. Il tempo massimo per tornare indietro è di **30 secondi** (punto 6.4).

**Ordine**: prima **ristorante-test-1** (`testVittorio000`), poi 1–2 giorni di uso normale, poi **Ristorante-Francesco_Bitonti** (`fraBitonti001`), per ultimo il progetto della Root (`mia-console-root-ristoranti`).

### 6.1 Salva le regole attuali (il tuo "pulsante di emergenza")
- [ ] 1. Apri https://console.firebase.google.com (**G1**) → clicca la card **ristorante-test-1**. → Devi vedere: **Panoramica del progetto** di ristorante-test-1.
- [ ] 2. Menu a sinistra **Build** → **Realtime Database** (**G5**). → Devi vedere: la scheda **Dati** con in alto l'indirizzo `https://ristorante-test-1-default-rtdb.europe-west1.firebasedatabase.app`.
- [ ] 3. Clicca la scheda **Regole** (Rules). → Devi vedere: un riquadro con del testo, oggi simile a `{"rules": {".read": true, ".write": true}}`.
- [ ] 4. Clicca dentro il riquadro del testo → premi **Ctrl+A** (seleziona tutto) → **Ctrl+C** (copia).
- [ ] 5. Apri il Blocco note (**tasto Windows** → `Blocco note` → **Invio**) → **Ctrl+V**. → Devi vedere: lo stesso testo delle regole.
- [ ] 6. **File** → **Salva con nome** → nella barra dell'indirizzo in alto scrivi `C:\chiavi-ristorante` e premi **Invio** → **Salva come**: **Tutti i file (\*.\*)** → **Nome file**: `regole-vecchie-test.txt` → **Salva**.
- [ ] 7. Chiudi il Blocco note.

### 6.2 Pubblica le regole nuove sul test
- [ ] 1. **Prima di tutto controlla l'account della Root nel progetto del cliente.** Console Firebase → **ristorante-test-1** → **Build** → **Authentication** → scheda **Utenti** (Users). → Devi vedere: una riga con l'email `console-root@example.com` (le altre righe senza email sono i telefoni: è normale).
  - Se **non** c'è: apri la Root, procedura **P4** per **Ristorante Test**, aspetta qualche secondo, poi ricarica la pagina della console (**F5**).
  - Se ancora non compare, **fermati** e scrivimelo: senza quell'utente, dopo le regole la Root non potrebbe più gestire il cliente.
- [ ] 2. Controlla che tutti i telefoni del ristorante di prova abbiano l'app **1.1.0 o successiva**: in basso nella schermata di accesso c'è **Versione 1.1.x**. Oppure Root → **Ristorante Test** → **Impostazioni app** → **Telefoni e turni**: ogni telefono ha *App v1.1.…*. Un telefono con *App v?* o *v1.0…* va aggiornato o tolto prima di proseguire.
- [ ] 3. Sul PC apri Esplora file → cartella `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase` → clic destro sul file `database.rules.cliente.json` → **Apri con** → **Blocco note**. → Devi vedere: un testo lungo che inizia con `{` e contiene `"rules"`.
- [ ] 4. Nel Blocco note premi **Ctrl+A** → **Ctrl+C**. Chiudi il Blocco note **senza modificare nulla** (se chiede di salvare: **Non salvare**).
- [ ] 5. Torna nella console → **Realtime Database** → scheda **Regole** → clicca dentro il riquadro → **Ctrl+A** → **Ctrl+V**. → Devi vedere: il testo nuovo al posto di quello vecchio.
- [ ] 6. Clicca **Pubblica** (Publish). → Devi vedere: il messaggio *Regole pubblicate* (o la data di ultima pubblicazione aggiornata) e nessuna scritta rossa.
  - ❌ Se compaiono errori in rosso, **non** pubblicare: mandami uno screenshot.
- [ ] 7. **Prova dal browser** (SIC-04): apri in una nuova scheda `https://ristorante-test-1-default-rtdb.europe-west1.firebasedatabase.app/.json`. → Devi vedere: `{"error" : "Permission denied"}`. Significa che da fuori nessuno legge più nulla.

### 6.3 Prova completa sul test (1–2 giorni di uso)
Nel piano di test è **SIC-03** (rifai LOG-01, LOG-02, LOG-06, LOG-08, LOG-09 e le altre prove elencate lì).
- [ ] 1. Login con tutti e 3 i ruoli (procedura **P3**: **Titolare**, **Comanda**, **Preparazione**). → Devi vedere: ogni volta in alto a sinistra **Online · …** con il ruolo giusto.
- [ ] 2. Prova a entrare con una password sbagliata. → Devi vedere: il messaggio *Password errata per l'utente '…'!*.
- [ ] 3. Comanda, cucina, cassa, prenotazioni, report: tutto deve funzionare come prima (apri un tavolo con **P6**, invia piatti con **P7**, guarda lo schermo con **P8**, chiudi il conto con **P9**).
- [ ] 4. Da **Titolare**: **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Cambio password** → nel campo **Password Comanda (Camerieri)** scrivi una password nuova → **SALVA PASSWORD**. → Devi vedere: *Password salvate con successo!* e il telefono del cameriere esce subito dall'app.
  - **Alla fine**: rimetti la password di Comanda com'era (stessa procedura) e annotala dove tieni le password.
- [ ] 5. Dalla Root (procedura **P4**) → **Impostazioni app** → **Telefoni e turni** → sulla riga di un telefono tocca **Blocca**. → Devi vedere: la scritta **Bloccato** sulla riga e il telefono esce dall'app. Poi tocca **Sblocca** sulla stessa riga. → Il telefono può rientrare.
- [ ] 6. Dalla Root → **Licenza e APK** → card **Licenza** → **Sospendi** → nella finestra **Sospendere la licenza?** tocca **Sospendi**. → Devi vedere: *⛔ Licenza sospesa per Ristorante Test!* e tutti i telefoni escono con il messaggio di blocco. Poi tocca **Riattiva** → **Riattiva**. → Devi vedere: *✅ Licenza riattivata con successo!* e i telefoni possono rientrare.
- [ ] 7. Root: **Moduli**, **Menu completo** e **Password ruoli** del cliente si leggono e si salvano come prima.
- ❌ **Segnali di problema**: schermate vuote, "Permesso negato" o "Permission denied", login che gira all'infinito, Root senza dati del cliente. → **Subito** punto 6.4 e mandami lo screenshot. Nessun dato si perde.

### 6.4 Se qualcosa non funziona (ritorno indietro in 30 secondi)
- [ ] 1. Console Firebase → progetto → **Realtime Database** → scheda **Regole** → clicca nel riquadro → **Ctrl+A**.
- [ ] 2. In Esplora file apri `C:\chiavi-ristorante` → doppio clic sul file `regole-vecchie-….txt` di quel progetto → nel Blocco note **Ctrl+A** → **Ctrl+C**.
- [ ] 3. Torna nella console → clicca nel riquadro → **Ctrl+V** → **Pubblica**. → Devi vedere: le regole vecchie pubblicate; l'app torna a funzionare entro pochi secondi.
- [ ] 4. Mandami cosa non funzionava (screenshot e ora approssimativa).

### 6.5 Estensione agli altri progetti
- [ ] 1. Ripeti 6.1 → 6.3 per **Ristorante-Francesco_Bitonti** (`fraBitonti001`), salvando il file come `regole-vecchie-bitonti.txt`. ⚠️ Prima tutti i suoi telefoni devono avere l'app nuova (Tappa 6 / OTA-05).
- [ ] 2. Ripeti 6.1 → 6.3 per il progetto della **Root** (`mia-console-root-ristoranti`), con queste differenze:
  - file salvato: `regole-vecchie-root.txt`;
  - file da copiare: `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2\firebase\database.rules.root.json`;
  - ✅ il tuo UID (lo trovi in Root → Sistema e log → Password della console) è già nel file. Se nel file leggi ancora `INSERISCI_QUI_IL_TUO_UID`, **non pubblicare**;
  - prima di pubblicare verifica che la Root entri già con **email e password** e che **non** compaia l'avviso arancione *"Accesso sicuro non ancora attivo"*;
  - prova dal browser: `https://mia-console-root-ristoranti-default-rtdb.europe-west1.firebasedatabase.app/.json` → deve dire `Permission denied`.
- [ ] 3. Dopo la pubblicazione sulla Root: chiudi e riapri la Root (**P11**). → Devi vedere: entri regolarmente, vedi l'elenco dei clienti, in **Cloud APK e rilascio** c'è *Token attivo* e apri un cliente senza errori.
- [ ] 4. Poi fai la pulizia dei vecchi dati di accesso: `documentazione\guida_firebase.md`, sezione 3.5.

> 📨 **Mandami**: OK / KO per ogni progetto.

---

## Blocco 7 — Stampanti di rete con IP fisso (presso ogni ristorante)

> 🔗 **Nel piano di test**: STA-02 (IP e porta), STA-03 (Prova connessione), STA-04 (Cerca stampanti in rete), STA-09 (IP che non cambia), STA-21 (pallini di salute), STA-22 (stampa senza Internet), ROOT-STA-01 (Cassaforte IP). Nel Percorso finale è la **Tappa 7**.

**In parole semplici**: in una rete ogni apparecchio ha un "numero civico", l'**indirizzo IP** (es. `192.168.1.200`). L'app manda la comanda a quel numero. Se il router cambia il numero alla stampante (succede dopo uno spegnimento o un blackout), l'app "bussa alla porta sbagliata" e la stampa non esce. Con l'**IP fisso** la stampante ha un numero che non cambia mai. Si imposta **una volta per stampante**.

**Cosa ti serve**: la stampante accesa e collegata al router (cavo di rete o Wi-Fi), un telefono o un PC collegato al Wi-Fi del locale, la password di amministrazione del router (etichetta sotto il router, oppure il titolare o il tecnico), e il telefono con l'app del ristorante.

### 7.1 Leggi IP e MAC dalla stampante
- [ ] 1. Spegni la stampante con il suo interruttore.
- [ ] 2. Tieni premuto il tasto **FEED** (quello che fa avanzare la carta) e, **sempre tenendolo premuto**, accendi la stampante.
- [ ] 3. Dopo 2–3 secondi rilascia **FEED**. → Devi vedere: esce un foglio di **autotest** (self-test) con molte righe.
  - ❌ Se non esce nulla, mandami **marca e modello** (scritti sotto la stampante) e ti dico come fare.
- [ ] 4. Sul foglio trova e scrivi qui (l'IP non è un segreto):
  - **IP Address**: ______________
  - **MAC Address** (sei coppie di lettere/numeri, es. `00:11:62:AB:CD:EF`): ______________
  - **DHCP**: Enabled / Disabled
- [ ] 5. Fai una foto del foglio e mandamela.

### 7.2 Metodo A (consigliato) — Fai "ricordare" l'IP al router
- [ ] 1. Collega il telefono o il PC al Wi-Fi del locale (quello del personale, non "Ospiti").
- [ ] 2. Apri il browser e scrivi l'indirizzo del router (**G1**):
  - in genere `192.168.1.1`; se non si apre prova `192.168.0.1`, poi `192.168.1.254`;
  - sui FRITZ!Box scrivi `fritz.box`;
  - l'indirizzo giusto è spesso stampato sotto il router.
  → Devi vedere: la pagina di accesso del router con il marchio del gestore o del produttore.
- [ ] 3. Inserisci la password di amministrazione del router → **Accedi** / **Login**. → Devi vedere: la pagina principale del router.
- [ ] 4. Cerca la sezione degli indirizzi. Il nome cambia secondo il router; tra quelli comuni:
  - **Rete locale / LAN → DHCP → Indirizzi riservati / Assegnazione statica / DHCP Reservation** (router TIM, Vodafone, WindTre, TP-Link);
  - **FRITZ!Box**: **Rete domestica → Rete → Collegamenti di rete** → clicca la **matita** accanto alla stampante → spunta **"Assegna sempre a questo dispositivo di rete lo stesso indirizzo IPv4"** → **OK**.
  - ❌ Se non trovi la voce, fai foto dei menu del router e mandamele. Non cambiare altre impostazioni.
- [ ] 5. Trova la stampante nell'elenco dei dispositivi, riconoscendola dal **MAC Address** del punto 7.1. Se non è nell'elenco, crea una nuova regola scrivendo MAC e IP.
- [ ] 6. Come IP lascia quello attuale della stampante (quello del foglio di autotest).
- [ ] 7. Clicca **Salva** o **Applica**. → Devi vedere: la stampante compare tra gli indirizzi riservati / fissi.
- [ ] 8. Spegni e riaccendi la stampante e ristampa l'autotest (punto 7.1, passi 1–3). → Devi vedere: lo **stesso IP** di prima.

### 7.3 Metodo B — IP fisso nella stampante (solo se non puoi entrare nel router)
- [ ] 1. Da un PC collegato al Wi-Fi del locale apri il browser e scrivi l'IP letto al punto 7.1 con `http://` davanti (es. `http://192.168.1.87`).
  - Se si apre una pagina della stampante, prosegui.
  - ❌ Se non si apre nulla, mandami marca e modello e ti indico il programma del produttore.
- [ ] 2. Vai nella sezione **Network** / **TCP/IP** (se chiede una password: è spesso indicata nel manuale; a volte è vuota o `admin`).
- [ ] 3. Imposta **DHCP** = **Disabled** (o "Static" / "Manual").
- [ ] 4. Imposta l'**IP Address**: ti dico io quale usare dopo che mi hai mandato la foto dell'autotest. Deve essere un numero che il router non assegna ad altri.
- [ ] 5. **Subnet Mask**: `255.255.255.0`.
- [ ] 6. **Gateway**: l'indirizzo del router (es. `192.168.1.1`).
- [ ] 7. Salva e riavvia la stampante.
- [ ] 8. Ristampa l'autotest (punto 7.1). → Devi vedere: il nuovo IP e **DHCP: Disabled**.

### 7.4 Controlli sulla rete del locale
- [ ] 1. I telefoni del personale devono essere collegati al **Wi-Fi principale** del locale, **non** alla rete "Ospiti" / "Guest", che di solito non permette di vedere la stampante. Sul telefono: **Impostazioni** → **Wi-Fi** (o **Rete e Internet** → **Internet**) → controlla il nome della rete a cui è collegato.
- [ ] 2. Se nel router c'è l'opzione **"Isolamento client"** / **"AP isolation"**, deve essere **disattivata** per la rete del personale.
- [ ] 3. Controlla l'**indirizzo IP del telefono**: i primi tre numeri devono essere uguali a quelli della stampante (es. telefono `192.168.1.34`, stampante `192.168.1.200`).
  - Modo più semplice: nell'app, quando scrivi l'IP della stampante (punto 7.5, passo 6), sotto il campo compare *✅ Indirizzo valido, nella stessa rete del telefono (…)* con l'IP del telefono tra parentesi. Se invece compare un avviso ⚠️ sulla rete diversa, il telefono è sulla rete sbagliata.
  - In alternativa: **Impostazioni** → **Wi-Fi** → tocca la rete (o l'ingranaggio ⚙️ accanto) → **Indirizzo IP**.

### 7.5 Configura la stampante nell'app
- **Telefoni e ruoli**: **Telefono Root**; un telefono del ristorante con l'app, come **Titolare**.
- **Prima di iniziare**: nella Root le stampanti sono abilitate. Procedura **P5**: **Reparti e smistamento** → accendi **Stampante cucina** (e/o **Stampante griglia**, **Stampante pizza**); sezione **Cassa** → **Stampante cassa** se serve → **SALVA MODULI**. Senza questo, nell'app la card **Stampanti** non compare.
- [ ] 1. Sul telefono del ristorante: procedura **P3** come **Titolare**.
- [ ] 2. Tocca **Configurazione**. → Devi vedere: le card **Menu e prezzi**, **Impostazioni** e **🖨️ Stampanti** (sotto c'è l'elenco dei reparti abilitati, es. *Cucina, Cassa (Wi-Fi / Bluetooth)*).
  - ❌ Se la card **Stampanti** non c'è: le stampanti non sono abilitate nella Root (vedi "Prima di iniziare"), poi chiudi e riapri l'app (**P11**).
- [ ] 3. Tocca **Stampanti**. → Devi vedere: una card per ogni reparto (**Cucina**, **Griglia**, **Pizza**, **Cassa**), ciascuna con *Nessuna stampante scelta* / **DA CONFIGURARE** e i pulsanti **Stampa di prova** e **Modifica**.
- [ ] 4. Sulla card del reparto (es. **Cucina**) tocca **Modifica**. → Devi vedere: sotto, il riquadro **Modifica stampante Cucina**.
- [ ] 5. **Tipo di stampante**: tocca **Termica (58/80mm)** (le stampanti per scontrini; **Normale (A4/A5)** è solo per stampanti da ufficio) → **Formato carta termica**: tocca **58 mm (32 col.)** o **80 mm (48 col.)** secondo la larghezza del rotolo di carta.
- [ ] 6. Nel campo **Indirizzo IP Wi-Fi / LAN e Porta** scrivi l'IP della stampante (es. `192.168.1.200`); nel campo accanto lascia la porta `9100`. → Devi vedere: sotto il campo *✅ Indirizzo valido, nella stessa rete del telefono (…)*.
  - In alternativa tocca **🔎 Cerca stampanti in rete** → aspetta circa 5 secondi → nella finestra **Stampanti trovate in rete** tocca la riga **🖨️ 192.168.1.200:9100 → usa questo** con l'IP giusto. (Funziona solo su un telefono vero, non sull'emulatore.)
  - ❌ Se compare *Nessun dispositivo con la porta 9100 aperta…*: la stampante è spenta, non collegata, o il telefono è sulla rete "Ospiti" (punto 7.4).
- [ ] 7. Tocca **🔌 Prova connessione**. → Devi vedere: la finestra **✅ Stampante raggiungibile** con *Risponde in … ms* e lo stato della carta → tocca **CHIUDI**.
  - ❌ Se compare **❌ Stampante non raggiungibile**: leggi i passi suggeriti nella finestra, controlla il punto 7.4, poi riprova. Se non si risolve, screenshot (**P10**).
- [ ] 8. Scorri in fondo e tocca **SALVA TUTTE**. → Devi vedere: la finestra **Salva configurazione stampanti** con il riepilogo (es. *• CUCINA: …192.168.1.200:9100*) → tocca **SALVA TUTTE** → messaggio *Tutte le stampanti sono state salvate!* e sulla card la scritta **PRONTA**.
- [ ] 9. Sulla card del reparto tocca **Stampa di prova**. → Devi vedere: esce un foglio con *TEST STAMPANTE CUCINA* e la riga *Caratteri: àèéìòù ÀÈÉ € 12,50* scritta correttamente; sul telefono la finestra **✅ Stampa di prova Cucina** → **HO CAPITO**.
  - ❌ Se al posto di € o delle lettere accentate escono simboli strani: mandami la foto del foglio (nel piano: STA-05).
- [ ] 10. Ripeti i passi 4–9 per ogni altro reparto con stampante.
- [ ] 11. La configurazione si salva una volta sola e vale per tutti i telefoni del ristorante. Però ogni telefono deve **raggiungere** la stampante: su **ogni** telefono che stamperà (camerieri, cassa) entra come **Titolare** (**P3**) → **Configurazione** → **Stampanti** → **Modifica** sul reparto → **🔌 Prova connessione** (senza salvare nulla) → poi esci e rientra con il ruolo abituale di quel telefono (**P3**). Se un telefono dà ❌, controlla il punto 7.4 su quel telefono.
- [ ] 12. Nella Root: procedura **P4** per quel ristorante → **Impostazioni app** → card **Stampanti** (Cassaforte IP e ripristino). → Devi vedere: in alto *Indirizzi configurati ora sull'app del cliente.* con gli IP appena salvati (es. *Cucina: 192.168.1.200:9100*).
- [ ] 13. Tocca **Copia questi indirizzi nella Cassaforte**. → Devi vedere: il messaggio *☁️ IP Stampanti salvati nella tua Cassaforte Cloud!* e gli stessi IP nei campi **Stampante Cucina**, **Stampante Griglia**, **Stampante Pizza**, **Stampante Cassa** sotto **Cassaforte IP (Cloud Root)**. La "Cassaforte" è una copia degli IP nel database della Root.
  - **Salva nella Cassaforte**: serve solo se correggi a mano uno di quei campi.
  - **RIPRISTINA IP** (in basso): **non** toccarlo adesso. Serve solo se un giorno l'app perde le stampanti: rimanda al locale gli IP della Cassaforte (finestra **Ripristina Stampanti sul Ristorante** → **RIPRISTINA ORA**).
- [ ] 14. **Prova finale** (STA-09): spegni e riaccendi il router e la stampante, aspetta 2 minuti, poi invia una comanda di prova. → Devi vedere: la stampa esce e il pallino della stampante nell'app è verde.

> 📨 **Mandami**: la foto dell'autotest e l'esito di "Prova connessione" da ogni telefono.

---

## Blocco 8 — Stampanti Bluetooth (solo se il ristorante le usa)

> 🔗 **Nel piano di test**: gruppo **STA-BT**. Non si può fare sull'emulatore (non ha il Bluetooth).

- **Prima di iniziare**: come nel Blocco 7.5, le stampanti del reparto sono abilitate nella Root (**P5** → **Stampante cucina** / **Stampante cassa** … → **SALVA MODULI**).
- [ ] 1. Accendi la stampante Bluetooth.
- [ ] 2. Su **ogni telefono** che deve stampare (non solo su quello del Titolare): apri **Impostazioni** → **Dispositivi connessi** (o **Bluetooth**, o **Connessioni → Bluetooth**) → attiva il Bluetooth. → Devi vedere: l'interruttore Bluetooth acceso.
- [ ] 3. Tocca **Associa nuovo dispositivo** (Pair new device). → Devi vedere: l'elenco dei dispositivi vicini, tra cui il nome della stampante (spesso il modello, es. "Printer001").
- [ ] 4. Tocca il nome della stampante. Se chiede un PIN, prova `0000` oppure `1234` (oppure quello indicato nel manuale). → Devi vedere: la stampante sotto **Dispositivi associati** / **Associati**.
- [ ] 5. Ripeti i passi 2–4 su ogni telefono che stamperà.
- [ ] 6. Sul telefono del Titolare: procedura **P3** come **Titolare** → **Configurazione** → **Stampanti** → sulla card del reparto tocca **Modifica**.
- [ ] 7. **Tipo di stampante**: **Termica (58/80mm)** → formato **58 mm** o **80 mm** come il rotolo.
- [ ] 8. Il campo **Indirizzo IP Wi-Fi / LAN e Porta** deve essere **vuoto** (se c'è un IP, cancellalo): con un IP l'app userebbe la rete invece del Bluetooth.
- [ ] 9. Sotto *Oppure scegli una termica Bluetooth:* tocca **Cerca Bluetooth**.
  - La prima volta Android chiede il permesso per i **dispositivi nelle vicinanze**: tocca **Consenti**, poi tocca di nuovo **Cerca Bluetooth**.
  - ❌ Se compare *Accendi il Bluetooth!*: rifai il passo 2.
  → Devi vedere: *Ricerca dispositivi Bluetooth in corso...* e nell'elenco il nome della stampante con *(Associato)*.
- [ ] 10. Tocca il nome della stampante nell'elenco.
- [ ] 11. Scorri in fondo → tocca **SALVA TUTTE** → nella finestra **Salva configurazione stampanti** tocca **SALVA TUTTE**. → Devi vedere: *Tutte le stampanti sono state salvate!* e sulla card *Bluetooth · <nome stampante>* e **PRONTA**.
- [ ] 12. Sulla card tocca **Stampa di prova**. → Devi vedere: esce il foglio *TEST STAMPANTE …* con *€* e lettere accentate corretti.
  - Il pulsante **🔌 Prova connessione** vale solo per le stampanti di rete (IP): per il Bluetooth la prova è la **Stampa di prova**.
- [ ] 13. Su **ogni altro telefono** che stampa: entra come **Titolare** (**P3**) → **Configurazione** → **Stampanti** → **Stampa di prova** sulla card del reparto → poi rientra con il ruolo abituale (**P3**). Se su un telefono non stampa, controlla che sia associato (passi 2–4).

---

## Blocco 9 — Nuovo cliente (ogni volta che acquisisci un ristorante), dalla A alla Z

> 🔗 **Nel piano di test**: ROOT-CLI-06 (nuovo cliente e rimozione, con un cliente fittizio). Versione con le spiegazioni: `documentazione\guida_firebase.md`, sezione 4.2.
> ⚠️ Il passo **AVVIA BUILD** (9.6) funziona con il codice nuovo solo dopo la Tappa 3 (unione di `sviluppo-004` su `master`). Prima di allora puoi fare tutto fino al 9.5 compreso.

**Prima di iniziare, prepara**:
- nome e cognome del titolare, nome del ristorante come deve comparire sotto l'icona dell'app, città;
- il **logo** del ristorante come immagine **PNG**, possibilmente quadrata e di almeno 512×512 pixel (facoltativo: senza logo l'app usa l'icona standard);
- il PC con il browser, l'account Google proprietario dei progetti e il **Telefono Root**;
- il menu del ristorante (per il passo 9.6), meglio se in un file Excel o CSV.

### 9.1 Crea il progetto Firebase del cliente (sul PC)
- [ ] 1. Apri https://console.firebase.google.com (**G1**) con l'account Google proprietario dei progetti. → Devi vedere: le card dei progetti esistenti.
- [ ] 2. Clicca **Aggiungi progetto** (o **Crea un progetto**, Create a project). → Devi vedere: il campo per il nome del progetto.
- [ ] 3. **Nome**: `rist-<cognome>-<città>` (es. `rist-rossi-milano`). → Devi vedere: sotto il nome, l'**ID progetto** creato da solo (può avere un numero in più). Annotalo: ______________
- [ ] 4. Se chiede di accettare i termini, spunta le caselle → **Continua**.
- [ ] 5. Se compare una pagina sull'assistente AI (Gemini): lasciala disattivata → **Continua**.
- [ ] 6. **Google Analytics**: **disattiva** l'interruttore → **Crea progetto**. → Devi vedere: una rotellina di attesa, poi *Il nuovo progetto è pronto*.
- [ ] 7. Clicca **Continua**. → Devi vedere: **Panoramica del progetto** con il nome nuovo in alto.
- [ ] 8. Controlla che il piano sia **Spark** (in basso a sinistra o accanto al nome). Se propone "Blaze" o "Upgrade", **non accettare**.

### 9.2 Crea il database (sul PC)
- [ ] 1. Menu a sinistra **Build** → **Realtime Database** (**G5**). → Devi vedere: il pulsante **Crea database** (Create Database).
- [ ] 2. Clicca **Crea database**.
- [ ] 3. **Posizione**: scegli **Belgio (europe-west1)** → **Avanti**.
- [ ] 4. Scegli **Avvia in modalità bloccata** (Start in locked mode). **MAI** "modalità di prova" (test mode): scade dopo 30 giorni e blocca l'app.
- [ ] 5. Clicca **Attiva** (Enable). → Devi vedere: la scheda **Dati** con in alto l'indirizzo del database, del tipo `https://<id-progetto>-default-rtdb.europe-west1.firebasedatabase.app`. Annotalo.
- [ ] 6. Pubblica subito le regole del cliente (su un progetto nuovo si fa **subito**: non ci sono app vecchie da aspettare): segui il Blocco 6.2, passi 3–7, su questo progetto. Non serve il salvataggio delle regole vecchie (6.1).
- [ ] 7. → Devi vedere: aprendo l'indirizzo del database con `/.json` in fondo, la risposta `{"error" : "Permission denied"}`.

### 9.3 Attiva l'autenticazione (sul PC)
- [ ] 1. Menu a sinistra **Build** → **Authentication** → **Inizia** (Get started).
- [ ] 2. Scheda **Metodo di accesso** → **Anonimo** (Anonymous) → attiva l'interruttore → **Salva**. → Devi vedere: *Anonimo — Attivato*.
- [ ] 3. **Aggiungi nuovo provider** → **Email/password** → attiva **solo** il primo interruttore → **Salva**. → Devi vedere: *Email/password — Attivato*.
- [ ] 4. **Non** creare utenti: `console-root@example.com` lo crea la Root (punto 9.5).

### 9.4 Registra l'app Android e scarica `google-services.json` (sul PC)
- [ ] 1. Calcola l'**ID cliente**, come fa la Root: prime 3 lettere del nome del titolare in minuscolo + cognome con l'iniziale maiuscola + un numero di 3 cifre, uno in più del più alto già usato (oggi il più alto è `001` di `fraBitonti001`, quindi il prossimo è `002`). Esempio: Mario Rossi → `marRossi002`. Annotalo: ______________ (nel 9.5 la Root te lo mostra: se è diverso, vale quello della Root).
- [ ] 2. Clicca l'**ingranaggio** ⚙️ accanto a **Panoramica del progetto** → **Impostazioni progetto** → scheda **Generali**.
- [ ] 3. Scorri in fondo fino a **Le tue app** → clicca l'icona **Android** (il robottino). → Devi vedere: il modulo **Aggiungi Firebase alla tua app Android**.
- [ ] 4. **Nome pacchetto Android**: `com.example.ristoranteapp.` seguito dall'ID cliente **tutto in minuscolo**. Esempio: `marRossi002` → `com.example.ristoranteapp.marrossi002`. (Se sbagli, non è grave: la build di GitHub lo corregge da sola.)
- [ ] 5. **Nickname**: il nome del ristorante.
- [ ] 6. **Certificato SHA-1 di firma di debug**: lascialo **vuoto**. Le app non lo usano (servirebbe solo per l'accesso con Google o tramite SMS); per questo non c'è nemmeno su `fraBitonti001` e `testVittorio000`.
- [ ] 7. Clicca **Registra app**. → Devi vedere: il pulsante **Scarica google-services.json**.
- [ ] 8. Clicca **Scarica google-services.json**. → Devi vedere: il file nella cartella **Download** del PC.
- [ ] 9. In Esplora file apri **Download** e controlla il nome: deve essere esattamente `google-services.json`. Se è `google-services (1).json` (perché ce n'era già uno), rinominalo: clic destro → **Rinomina** → `google-services.json` (prima sposta altrove o elimina quello vecchio).
- [ ] 10. Nella console clicca **Avanti** → **Avanti** → **Continua alla console**.

### 9.5 Registra il cliente nella Root
**A. Porta i file sul telefono della Root**
- [ ] 1. Se la Root è sull'**emulatore**: trascina `google-services.json` (e il logo PNG) da Esplora file sulla finestra dell'emulatore. → Finiscono nella cartella **Download** dell'emulatore.
- [ ] 2. Se la Root è su un **telefono vero**: collega il telefono al PC con il cavo USB → sul telefono tocca la notifica "Ricarica tramite USB" → scegli **Trasferimento file** → in Esplora file apri il telefono → cartella **Download** → copia lì `google-services.json` e il logo. In alternativa caricali su Google Drive dal PC e sul telefono, nell'app **Drive**, tocca **⋮** accanto al file → **Scarica**.

**B. Crea il cliente**
- [ ] 3. Root → Home → **Cloud APK e rilascio** → nella card **Nuovo cliente** tocca **+ Nuovo cliente**. → Devi vedere: la finestra **Nuovo cliente** con i campi **Nome Titolare**, **Cognome Titolare**, **Nome App sul Telefono**, **ID cliente (calcolato in automatico)** e i due riquadri **File Firebase · google-services.json** e **Icona dell'app · logo_app.png**.
- [ ] 4. **Nome Titolare** (es. `Mario`) e **Cognome Titolare** (es. `Rossi`). → Devi vedere: il campo **ID cliente** che si aggiorna da solo (es. `marRossi002`). **Non modificarlo**. Annotalo: ______________
- [ ] 5. **Nome App sul Telefono**: il nome che comparirà sotto l'icona (es. `Trattoria da Mario`).
- [ ] 6. Nel riquadro **File Firebase · google-services.json** tocca **Carica file JSON** → nella finestra dei file apri **Download** → tocca `google-services.json`. → Devi vedere: *✅ google-services.json caricato! Progetto: <ID progetto>*. Controlla che l'ID progetto sia quello annotato al 9.1, passo 3.
  - ❌ Se compare *❌ File non valido: scegli un file google-services.json!*: hai scelto il file sbagliato.
- [ ] 7. Nel riquadro **Icona dell'app · logo_app.png** tocca **Carica immagine** → scegli il logo. → Devi vedere: *✅ Icona logo_app.png caricata correttamente!* (passo facoltativo).
- [ ] 8. Tocca **Salva e sincronizza**. → Devi vedere: *☁️ Cliente salvato! Avvio sync su GitHub...* e poi *✅ Cartella '<ID cliente>' sincronizzata su GitHub (ristorante-config-rilascio)!*. Nella lista **Clienti e APK** compare una riga nuova con il nome dell'app e *<Titolare> · <ID cliente>*.
  - ❌ *⚠️ Carica prima il file google-services.json del cliente!*: rifai il passo 6.
  - ❌ *⚠️ Errore durante il caricamento su GitHub. Controlla il Token GitHub.*: il token non va (Blocco 3.4). Il cliente è comunque salvato nella Root: sistemato il token, apri la riga del cliente → **Mostra azioni** → **Dati e logo** → **Salva e sincronizza**.

**C. Primo collegamento al cliente**
- [ ] 9. Root → Home → **Ristoranti clienti** → tocca il campo sotto **Scegli il ristorante** → nella finestra tocca il ristorante nuovo. → Devi vedere: la scritta verde **Connesso (accesso sicuro) a <nome>**.
  - ❌ Se compare un avviso arancione sul cliente: controlla il 9.3 (Email/password attivo), poi tocca **Aggiorna** in alto.
- [ ] 10. → Devi vedere (subito, oppure appena tocchi **Entra nel ristorante ›**): la finestra **🔑 Password iniziali dei ruoli** con le password di Titolare, Comanda e Preparazione. **Compare una sola volta.**
- [ ] 11. Tocca **📤 CONDIVIDI** e salvale nel tuo gestore di password (oppure mandale in modo privato al titolare). **Non** scriverle in questo file. Poi tocca **CHIUDI**. (Se le perdi, le cambi in Root → **Impostazioni app** → **Password ruoli** → **SALVA PASSWORD**.)
- [ ] 12. Sul PC: console Firebase → progetto del cliente → **Authentication** → scheda **Utenti**, ricarica con **F5**. → Devi vedere: l'utente `console-root@example.com`.
- [ ] 13. Root → **Entra nel ristorante ›** → **Licenza e APK**. → Devi vedere: nella card **Licenza** la scritta **Licenza attiva**, e nella card **Identità, JSON e logo** *Titolare: … · ID: …* corretti.

### 9.6 Configura e compila
- [ ] 1. Procedura **P4** sul cliente nuovo → **Impostazioni app** → **Moduli**. → Devi vedere: le sezioni **Reparti e smistamento**, **Cassa**, **Funzioni, prenotazioni e carni**, **Scontrino, logo e QR**, **Sezioni del menu**, **Ordine delle sezioni**, **Formato comande**, **Report e grafici**.
- [ ] 2. Apri una sezione alla volta (tocca il titolo) e imposta quello che usa il ristorante: reparti, schermi e stampanti, cassa, funzionalità, scontrino, sezioni del menu.
- [ ] 3. Scorri in fondo e tocca **SALVA MODULI**. → Devi vedere: *✅ Configurazione salvata sul Firebase di <nome>!*.
- [ ] 4. Inserisci il menu: dalla pagina del cliente tocca **Importa da file** → **1 Scarica il modello** (**Excel (.xls)** o **CSV**) → compilalo sul PC → copialo sul telefono (come al 9.5, passo 2) → **2 Carica il file compilato** → **Scegli file .xls o .csv**. Oppure inserisci i piatti uno a uno da **Menu completo**.
- [ ] 5. ⚠️ Solo dopo la Tappa 3: Root → **Cloud APK e rilascio** → **Clienti e APK** → **Nessuno** → spunta il cliente nuovo → controlla che **Aggiornamento obbligatorio** sia spento → **AVVIA BUILD (1)** → **AVVIA COMPILAZIONE** → **PERFETTO**.
- [ ] 6. Sul PC controlla la spunta verde ✅ su https://github.com/vittorio1985git/RistoranteApp_V2/actions (5–10 minuti; se rossa: Blocco 3.4, passo 3).
- [ ] 7. Nella Root tocca **Mostra azioni** sulla riga del cliente → **Scarica**. → Devi vedere: la finestra **APK Scaricata in Download!** con il nome `APK_<ID cliente>.apk`.
  - ❌ *APK non ancora presente su GitHub*: la build non è finita o è fallita. Aspetta la spunta verde e riprova.
- [ ] 8. Invia l'APK al titolare: sulla riga del cliente tocca **Invia APK su WhatsApp** (oppure **Mostra azioni** → **WhatsApp**) → scegli il contatto → invia.

### 9.7 Installazione presso il cliente
- [ ] 1. Su **ogni** telefono del ristorante: installa l'APK con la procedura **P2** (dal messaggio WhatsApp tocca il file, oppure app **File** → **Download** → **Consenti da questa fonte** → **Installa**). → Devi vedere: l'icona con il logo e il nome del ristorante.
- [ ] 2. Apri l'app. → Devi vedere: la schermata di accesso con i ruoli **Titolare**, **Comanda**, **Preparazione** e in basso **Versione 1.1.x**.
- [ ] 3. Sul telefono del titolare: tocca **Titolare** → scrivi la password iniziale del Titolare (9.5, passo 11) → spunta **Ricorda l'accesso su questo telefono** → **ENTRA** → nella finestra **Registrazione operatore** scrivi nome e cognome → **SALVA E CONTINUA**. → Devi vedere: **Online · Titolare (Admin)**.
- [ ] 4. Il Titolare cambia subito le 3 password: **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Cambio password** → nella finestra **Cambio password utenti** scrive le nuove password nei campi **Password Titolare / Admin (Cassa e Configurazioni)**, **Password Preparazione (…)** e **Password Comanda (Camerieri)** → **SALVA PASSWORD**. → Devi vedere: *Password salvate con successo!*.
- [ ] 5. Configura le stampanti: Blocco 7 (rete) o Blocco 8 (Bluetooth). Alla fine fai il punto 7.5, passi 12–13 (Cassaforte IP).
- [ ] 6. Ogni collaboratore, sul proprio telefono, fa il primo accesso (procedura **P3** con il suo ruolo) e nella finestra **Registrazione operatore** scrive **Nome e Cognome** → **SALVA E CONTINUA**.
- [ ] 7. Controllo finale nella Root: **P4** sul cliente → **Impostazioni app** → **Telefoni e turni**. → Devi vedere: ogni telefono nell'elenco **Telefoni registrati** con il nome scritto al primo accesso, il ruolo e *App v1.1.…*.

---

## Blocco 10 — Manutenzione periodica

### Ogni mese
- [ ] 1. **Backup di ogni cliente**: Root → procedura **P4** sul cliente → **Licenza e APK** → card **Backup del database** → **Esporta backup completo** → nella finestra tocca **Esporta**. → Devi vedere: la finestra **Backup salvato** con il nome del file (`backup_<ID>_<data>.json`).
- [ ] 2. Nella stessa finestra tocca **Condividi** → **Drive** → scegli una cartella **privata** del tuo cloud → **Salva**. Il file contiene anche le password dei ruoli: non condividerlo con nessuno.
- [ ] 3. Ripeti i passi 1–2 per ogni cliente.
- [ ] 4. **Memoria**: Root → **P4** sul cliente → in alto, accanto a *Memoria non ancora calcolata · tocca Calcola*, tocca **Calcola**. → Devi vedere: *Memoria X% · … su 1024 MB*. Se supera il **60%**, avvisami.
- [ ] 5. (In alternativa o in più) Console Firebase → progetto del cliente → **Realtime Database** → scheda **Utilizzo** (Usage): guarda **Archiviazione** e **Download**. Se uno dei due supera la metà del limite (1 GB salvati, 10 GB al mese scaricati), avvisami.
- [ ] 6. Controlla la tua email per messaggi di Firebase (avvisi su regole o consumi) e di GitHub (build fallite). Inoltrameli se non sono chiari.

### A ogni rilascio di una versione nuova
- [ ] 1. Prima prova sempre sul cliente di test (Blocco 4.2).
- [ ] 2. Se va bene, rilascia agli altri clienti: Root → **Cloud APK e rilascio** → spunta i clienti → **AVVIA BUILD (n)** → **AVVIA COMPILAZIONE** → spunta verde su GitHub. I telefoni dei clienti vedranno da soli la finestra **Nuovo aggiornamento**.
- [ ] 3. Accendi l'interruttore **Aggiornamento obbligatorio** solo se te lo indico io (con l'interruttore acceso l'app resta bloccata finché non viene aggiornata). Dopo la build rimettilo spento.

### Ogni anno
- [ ] 1. **Una settimana prima** della scadenza del token GitHub, ripeti il Blocco 3: crea `ristorante-root-2027` (3.1), sostituiscilo nei 2 repository (3.2) e nella Root (3.3), prova con **Leggi da GitHub** (3.4), revoca il vecchio (3.5).
- [ ] 2. Controlla che il backup della chiave di firma (Blocco 1.6) sia ancora leggibile: inserisci la chiavetta, apri PowerShell (**G3**) e incolla il comando del Blocco 1.5 sostituendo `C:\chiavi-ristorante\ristorante-release.jks` con il percorso del file sulla chiavetta (es. `E:\ristorante-release.jks`) → scrivi la password. → Devi vedere: la riga `SHA256:` uguale a quella del riquadro del Blocco 1. Controlla anche che il file sia ancora presente nel cloud.

---

## Cosa NON devi mai fare
- ❌ Perdere o condividere il file `ristorante-release.jks` o la sua password.
- ❌ Creare database Firebase in "modalità di prova".
- ❌ Passare un progetto Firebase al piano **Blaze** (a pagamento) senza avermene parlato.
- ❌ Rendere **privato** il repository `ristorante-apk-rilascio`: i telefoni non riceverebbero più gli aggiornamenti.
- ❌ Rendere **pubblici** i repository `RistoranteApp_V2`, `RistoranteRootApp_V2` e `ristorante-config-rilascio`.
- ❌ Modificare le regole Firebase a mano, al di fuori del Blocco 6.
- ❌ Usare la rete Wi-Fi "Ospiti" per i telefoni di servizio.
- ❌ Creare una **nuova** chiave di firma (Blocco 1.4) quando cambi PC: si copia quella del backup.
- ❌ Cancellare l'utente `console-root@example.com` in un progetto cliente o cambiargli la password dalla console: la Root non potrebbe più gestire quel cliente.
- ❌ Scrivere password, token o UID in questo file, in chat o via email.
