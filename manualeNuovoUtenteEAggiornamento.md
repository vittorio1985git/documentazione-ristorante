# Manuale: aggiornare il cliente vero e creare un cliente nuovo

*Aggiornato al 01/12/2026 · app 1.1.0 · Root 1.1.0 · ramo di sviluppo `sviluppo-004`*

Questo manuale raccoglie in un unico posto **tutti** i passi su GitHub, sulla Root e su Firebase:
- **Parte A**: portare il cliente vero **Gestione St James** (`fraBitonti001`, progetto Firebase `Ristorante-Francesco_Bitonti`) alla versione nuova;
- **Parte B**: creare un **cliente nuovo** da zero;
- **Parte C**: le **regole Firebase** complete, da copiare, con la spiegazione di cosa fanno;
- **Parte D**: gli aggiornamenti successivi (dopo il primo, sono molto più semplici).

> 🔒 **Dati riservati.** Password, token, l'email dell'account tecnico della Root e il tuo UID **non** sono scritti qui: al loro posto trovi un segnaposto tra parentesi quadre (es. `[UID]`) e l'indicazione di **dove** trovarli. Le regole dei file nel repository li contengono già: per pubblicarle **copia sempre dal file**, non da questo manuale.

**Legenda**: 👤 lo fai tu · 🤖 lo faccio io (me lo chiedi in chat) · ✅ cosa devi vedere · ❌ se va male · ⚠️ attenzione.

---

## In breve: l'ordine giusto

| # | Cosa | Chi | Dove | Quando |
|---|---|---|---|---|
| 1 | Prove 1.1 → 1.56 tutte OK su `testVittorio000` | 👤 | `operazioni_manuali.md` | prima di tutto |
| 2 | Commit, push e unione di `sviluppo-004` su `master` | 🤖 (o 👤 dal sito) | GitHub | dopo le prove |
| 3 | Versione portata a 1.1.1 e prova dell'aggiornamento automatico sul test | 🤖 + 👤 | GitHub, Root, telefono | dopo il punto 2 |
| 4 | Backup del database del cliente vero | 👤 | Root | il giorno dell'aggiornamento |
| 5 | Build di `fraBitonti001` e installazione su ogni telefono | 👤 | Root, telefoni del ristorante | a locale chiuso |
| 6 | Controllo dei Moduli del cliente | 👤 | Root | subito dopo |
| 7 | Firebase: accessi e **regole** sul progetto del cliente | 👤 | console Firebase | dopo il punto 5 |
| 8 | Stampanti e Cassaforte IP | 👤 | ristorante, Root | dopo il punto 7 |

> ⚠️ **Mai** toccare `fraBitonti001` prima che i punti 1–3 siano OK. Ogni modifica sul suo database arriva subito sui telefoni del ristorante.

---

# PARTE A — Aggiornare il cliente vero (Gestione St James · `fraBitonti001`)

## A0. Prima di iniziare (controlla tutto)
- [ ] Le prove **1.1 → 1.56** di `operazioni_manuali.md` sono **tutte OK** (o i KO sono stati corretti e riprovati).
- [ ] **Chiave di firma**: il file `ristorante-release.jks` è in `C:\chiavi-ristorante\` e nel backup (Blocco 1 di `operazioni_manuali.md`). I 4 segreti `RELEASE_*` sono nei due repository GitHub (Blocco 1.7–1.8).
- [ ] **Token GitHub** attivo nella Root: **Cloud APK e rilascio** → *Token attivo* (Blocco 3).
- [ ] **Root**: entri con email e password, senza l'avviso arancione "Accesso sicuro non ancora attivo".
- [ ] Hai concordato con il titolare **un orario a locale chiuso** (servono circa 1–2 ore).

## A1. GitHub: portare il codice nuovo su `master`
La Root, quando premi **AVVIA BUILD**, fa compilare a GitHub il ramo **`master`**. Il codice nuovo oggi è nel ramo **`sviluppo-004`** (solo sul PC, non ancora inviato).

**Modo consigliato** 🤖: scrivimi in chat **"fai commit, push e unione"**. Lo faccio su `RistoranteApp_V2` e `RistoranteRootApp_V2` e ti mando l'esito.

**Modo manuale** 👤 (solo dopo che ti ho scritto "push fatto"), prima per `RistoranteApp_V2` e poi per `RistoranteRootApp_V2`:
1. Apri https://github.com/vittorio1985git/RistoranteApp_V2 (Root: https://github.com/vittorio1985git/RistoranteRootApp_V2) ed entra con il tuo account.
2. Scheda **Pull requests** → **New pull request**.
3. **base:** `master` · **compare:** `sviluppo-004` → deve comparire **Able to merge**.
   - *There isn't anything to compare* = già unito, passa al repository successivo.
   - *Can't automatically merge* = **fermati** e mandami uno screenshot.
4. **Create pull request** → **Create pull request** → **Merge pull request** → **Confirm merge** → ✅ **Merged**.
- ✅ Nella scheda **Code**, ramo `master`, l'ultimo commit è l'unione da `sviluppo-004`.

## A2. Versione nuova e prova dell'aggiornamento automatico (sul test)
1. 🤖 Porto `VERSIONE_SOFTWARE` (app) e `VERSIONE_ROOT` (Root) a **1.1.1** e le metto su `master`. Ti scrivo "versione 1.1.1 su master".
   - Perché serve: i telefoni si aggiornano da soli **solo** se il numero di versione sale.
2. 👤 Esegui la **Tappa 4** di `operazioni_manuali.md` (build di `testVittorio000` dalla Root, aggiornamento senza disinstallare su un telefono vero, poi la stessa cosa per la Root).
- ✅ App e Root si aggiornano a 1.1.1 **senza disinstallare** e restano collegate.
- ❌ Se compare "App non installata" o "pacchetto in conflitto": **fermati** e mandami lo screenshot.

## A3. Backup del database del cliente vero (il giorno stesso)
1. Root → **Ristoranti clienti** → **Scegli il ristorante** → **Gestione St James** → **Entra nel ristorante ›** → **Licenza e APK**.
2. Card **Backup del database** → **Esporta backup completo** → **Esporta**.
3. ✅ Compare **Backup salvato** con il nome `backup_fraBitonti001_<data>.json`.
4. **Condividi** → **Drive** → una cartella **privata** → **Salva**. ⚠️ Il file contiene anche le password dei ruoli: non mandarlo a nessuno.

## A4. Build dell'app del cliente e installazione sui suoi telefoni
1. Root → Home → **Cloud APK e rilascio** → card **Rilascio**: **Aggiornamento obbligatorio** **spento**.
2. Card **Clienti e APK** → **Nessuno** → spunta solo **`fraBitonti001`** → **AVVIA BUILD (1)** → **AVVIA COMPILAZIONE** → **PERFETTO**.
3. Sul PC apri https://github.com/vittorio1985git/RistoranteApp_V2/actions e aspetta il pallino **verde** (5–10 minuti, ricarica con F5).
   - ❌ Rosso: screenshot delle righe rosse e **fermati**.
4. Su **ogni** telefono del ristorante:
   1. **Solo questa prima volta** disinstalla l'app vecchia (è firmata con un'altra chiave): tieni premuta l'icona → **Disinstalla** → **OK**. Dalla volta successiva non serve più.
   2. Installa la nuova: in Chrome apri `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_fraBitonti001.apk` (oppure dalla Root: riga del cliente → **Invia APK su WhatsApp**) → apri il file → **Consenti da questa fonte** → **Installa** (Play Protect: **Installa comunque**).
   3. Accedi con il ruolo di quel telefono (Titolare, Comanda o Preparazione) e la sua password; i collaboratori scrivono nome e cognome al primo accesso.
   4. ✅ In basso nella schermata di accesso: **Versione 1.1.1**.
5. Root → **Entra nel ristorante ›** → **Licenza e APK**: nella card **Identità, JSON e logo** i campi **Titolare** e **ID** sono pieni.
- ⚠️ I dati (menu, tavoli aperti, storico, report) **restano**: sono sul database, non sul telefono. Meglio comunque farlo **senza tavoli aperti**.

## A5. Controllo dei Moduli del cliente (Root)
Root → **Gestione St James** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli**. Controlla queste voci nuove (le altre restano come erano):

| Voce | Predefinito | Cosa fare |
|---|---|---|
| **Magazzino** (Funzioni, prenotazioni e carni) | acceso | finché il titolare non segue nessuna voce non cambia nulla; spegnilo se non lo vuole |
| **Pianta della sala** (Funzioni, prenotazioni e carni) | spenta | accendila solo se il titolare la vuole |
| **Predisposizione automatica** (Funzioni, prenotazioni e carni) | accesa | vale solo con Pianta della sala **e** Prenotazioni accese |
| **Piatto modificato dopo l'invio** (Formato comande) | ModificaRettificaEraOra | lascia così salvo richiesta del titolare |
| **Logo delle notifiche** (Scontrino, logo e QR) | — | se manca, la Root propone il logo dell'app |
| **Grafici nei report**, reparti, smistamento | come prima | controlla che siano quelli che vuole il cliente |

Alla fine **SALVA MODULI** → ✅ *Configurazione salvata sul Firebase di …*

## A6. Firebase del cliente: accessi e regole
Tutto nella console Firebase dal PC: https://console.firebase.google.com → progetto **Ristorante-Francesco_Bitonti**.

### A6.1 Accessi (Authentication)
1. **Build → Authentication → Metodo di accesso**:
   - **Anonimo**: *Attivato* (lo usano i telefoni del ristorante);
   - **Email/password**: *Attivato* (lo usa la Root).
   - Se uno dei due è spento: clic → attiva → **Salva**.
2. Scheda **Utenti**: deve esserci l'utente dell'account tecnico della Root (`[EMAIL ACCOUNT TECNICO]`, lo stesso che vedi nel progetto di prova `ristorante-test-1`).
   - Se manca: nella Root apri il cliente (**Entra nel ristorante ›**), aspetta 10 secondi e ricarica la pagina con F5.
   - ⚠️ **Mai** cancellare questo utente né cambiargli la password dalla console.

### A6.2 Regole (il passaggio più delicato)
**Prima di iniziare**:
- [ ] **Tutti** i telefoni del ristorante hanno la **1.1.1** (A4). Un telefono con l'app vecchia, dopo le regole, non entra più.
- [ ] L'utente dell'account tecnico c'è (A6.1, passo 2).
- [ ] Locale chiuso, d'accordo con il titolare.

**Passi**:
1. **Build → Realtime Database** → scheda **Regole**.
2. **Copia di sicurezza** (il tuo "ritorno indietro"): clic nel testo → **Ctrl+A** → **Ctrl+C** → apri il Blocco note → **Ctrl+V** → salva come `C:\chiavi-ristorante\regole-vecchie-bitonti.txt`.
3. Apri con il Blocco note `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\database.rules.cliente.json` → **Ctrl+A** → **Ctrl+C**.
   - È lo stesso testo della Parte C2, ma già completo e pronto: copia **sempre dal file**.
4. Torna nella console → clic nel riquadro delle regole → **Ctrl+A** → **Ctrl+V** → **Pubblica**.
   - ✅ "Regole pubblicate", nessuna scritta rossa.
   - ❌ Scritte rosse: **non** pubblicare, screenshot e fermati.
5. **Verifica dal browser**: scheda **Dati** → copia l'indirizzo del database in alto → incollalo nel browser con `/.json` in fondo → **Invio**.
   - ✅ `{"error" : "Permission denied"}`: da fuori nessuno legge più nulla.
6. **Verifica sui telefoni** (5 minuti):
   - accesso con i 3 ruoli;
   - apri un tavolo di prova che ti indica il titolare, invia un piatto, segnalo fatto in cucina, chiudi il conto;
   - Root: Moduli, menu e password del cliente si leggono e si salvano.
   - ✅ Tutto funziona come prima.
7. ❌ **Se qualcosa non va** (schermate vuote, "Permesso negato", login che gira all'infinito, Root senza dati): **subito** Regole → **Ctrl+A** → incolla il contenuto di `regole-vecchie-bitonti.txt` → **Pubblica**. Ci vogliono 30 secondi e non si perde nessun dato. Poi mandami lo screenshot.

## A7. Stampanti e Cassaforte
1. Al ristorante: **Blocco 7** di `operazioni_manuali.md` (IP fisso della stampante, configurazione nell'app, prova da ogni telefono).
2. Root → **Gestione St James** → **Impostazioni app** → **Stampanti** → **Copia questi indirizzi nella Cassaforte** → **Salva nella Cassaforte**.

## A8. Controllo finale con il titolare
- [ ] Ogni telefono: **Versione 1.1.1**, accesso con il proprio ruolo.
- [ ] Root → **Impostazioni app** → **Telefoni e turni**: ogni telefono è in elenco con nome, ruolo e *App v1.1.1*.
- [ ] Un servizio di prova: tavolo, invio, stampa in cucina, cassa con scontrino, chiusura.
- [ ] Dal browser l'indirizzo `/.json` del database risponde **Permission denied**.

---

# PARTE B — Creare un cliente nuovo (dalla A alla Z)

> Si fa **dopo** la Parte A punti 1–3 (codice nuovo su `master`). Tempo: circa 1 ora più l'installazione al ristorante.

## B1. Progetto Firebase (sul PC)
1. https://console.firebase.google.com → **Aggiungi progetto** / **Crea un progetto**.
2. **Nome**: `rist-<cognome>-<città>` (es. `rist-rossi-milano`). Annota l'**ID progetto** che compare sotto: ______________
3. Accetta i termini → **Continua** → **Google Analytics**: **spento** → **Crea progetto** → **Continua**.
4. ✅ In basso a sinistra: piano **Spark** (gratuito). ⚠️ Mai passare a **Blaze** senza parlarne.

## B2. Database
1. **Build → Realtime Database → Crea database**.
2. **Posizione**: **Belgio (europe-west1)** → **Avanti**.
3. **Avvia in modalità bloccata** (locked mode). ⚠️ **Mai** "modalità di prova": scade dopo 30 giorni e blocca l'app.
4. **Attiva**.

## B3. Accessi (Authentication)
1. **Build → Authentication → Inizia**.
2. **Metodo di accesso** → **Anonimo** → attiva → **Salva**.
3. **Aggiungi nuovo provider** → **Email/password** → solo il **primo** interruttore → **Salva**.
4. **Non** creare utenti a mano: l'account tecnico lo crea la Root (B6).

## B4. Regole (subito, sul progetto nuovo)
1. **Realtime Database** → scheda **Regole**.
2. Apri con il Blocco note `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\database.rules.cliente.json` → **Ctrl+A** → **Ctrl+C**.
3. Console → riquadro regole → **Ctrl+A** → **Ctrl+V** → **Pubblica** → ✅ nessun errore rosso.
- Su un progetto nuovo non ci sono telefoni vecchi: le regole si mettono **subito**.

## B5. App Android e `google-services.json`
1. ⚙️ → **Impostazioni progetto** → **Generali** → in fondo **Aggiungi app** → icona **Android**.
2. **Nome pacchetto**: `com.example.ristoranteapp.<idcliente in minuscolo>` (se non lo sai ancora va bene un nome valido qualsiasi: la build lo corregge da sola).
3. **Nickname**: nome del ristorante. **SHA-1**: vuoto.
4. **Registra app** → **Scarica google-services.json** → **Avanti** → **Avanti** → **Continua alla console**.
5. Prepara anche il **logo** del ristorante (PNG o JPG, quadrato, almeno 512 × 512).

## B6. Il cliente nella Root
1. Porta `google-services.json` e il logo sul telefono della Root (cavo USB → **Trasferimento file** → cartella **Download**, oppure Google Drive → **Scarica**).
2. Root → Home → **Cloud APK e rilascio** → **+ Nuovo cliente**:
   - **Nome** e **Cognome** del titolare → l'**ID cliente** si calcola da solo (es. `marRossi002`): **non** modificarlo, annotalo: ______________
   - **Nome App sul Telefono** (es. `Trattoria da Mario`);
   - **Carica file JSON** → `google-services.json` → ✅ *google-services.json caricato! Progetto: <ID progetto>* (controlla che sia quello di B1);
   - **Carica immagine** → logo;
   - **Salva e sincronizza** → ✅ *Cartella '<ID cliente>' sincronizzata su GitHub (ristorante-config-rilascio)!*
   - ❌ *Errore durante il caricamento su GitHub*: il token non va (Blocco 3.4 di `operazioni_manuali.md`).
3. Root → **Ristoranti clienti** → **Scegli il ristorante** → il cliente nuovo → ✅ **Connesso (accesso sicuro)**.
4. Compare **una sola volta** la finestra **🔑 Password iniziali dei ruoli** → **📤 CONDIVIDI** → salvale nel tuo gestore di password (mai in un file o in chat) → **CHIUDI**.
5. Console Firebase → **Authentication → Utenti** → F5 → ✅ c'è l'account tecnico (`[EMAIL ACCOUNT TECNICO]`).
6. Root → **Entra nel ristorante ›** → **Licenza e APK** → ✅ **Licenza attiva**.

## B7. Configurazione
1. Root → **Impostazioni app** → **Moduli**: apri una sezione alla volta e imposta reparti, schermi, stampanti, cassa (bambini, saletta), funzioni (prenotazioni, magazzino, pianta, consigliati, carni), scontrino (logo, QR, logo notifiche), sezioni del menu → **SALVA MODULI**.
2. **Menu**: pagina del cliente → **Importa da file** → **Scarica il modello** (.xls o .csv) → compilalo sul PC → copialo sul telefono → **Carica il file compilato**. Oppure **Menu completo** e piatti uno a uno.

## B8. Build e installazione
1. Root → **Cloud APK e rilascio** → **Clienti e APK** → **Nessuno** → spunta il cliente nuovo → **Aggiornamento obbligatorio** spento → **AVVIA BUILD (1)** → **AVVIA COMPILAZIONE**.
2. https://github.com/vittorio1985git/RistoranteApp_V2/actions → ✅ pallino **verde**.
3. Root → riga del cliente → **Invia APK su WhatsApp** al titolare (o **Mostra azioni** → **Scarica**).
4. Su ogni telefono del ristorante: installa (Consenti da questa fonte → Installa) → apri → ✅ logo e nome giusti, **Versione 1.1.x** in basso.
5. Telefono del titolare: **Titolare** → password iniziale → **Ricorda l'accesso** → **ENTRA** → nome e cognome.
6. Il titolare **cambia subito** le 3 password: **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Cambio password** → **SALVA PASSWORD**.
7. Ogni collaboratore fa il primo accesso con il suo ruolo e scrive nome e cognome.

## B9. Stampanti, prova e consegna
1. Stampanti: Blocco 7 (rete, IP fisso) o Blocco 8 (Bluetooth) di `operazioni_manuali.md`; poi **Cassaforte IP** nella Root.
2. Prova dal browser: indirizzo del database + `/.json` → ✅ **Permission denied**.
3. Un servizio di prova completo (tavolo, invio, cucina, cassa, chiusura).
4. Consegna la **Guida per il ristorante** (`documentazione/manuali/Guida_ristorante_utente.docx`).
5. Da qui: manutenzione mensile (Blocco 10 di `operazioni_manuali.md`: backup, memoria, avvisi email).

---

# PARTE C — Le regole Firebase

## C1. Cosa fanno, in parole semplici
Le regole decidono **chi può leggere e scrivere** ogni parte del database. Non cambiano i dati: se qualcosa va storto si rimettono le vecchie in 30 secondi.

**Regole del cliente** (`RistoranteApp_V2\firebase\database.rules.cliente.json`, uguali per **tutti** i clienti):

| Chi | Cosa può fare |
|---|---|
| **Root** (account tecnico, entra con email e password) | tutto, su tutti i nodi |
| **Telefono con una sessione valida** (password giusta di un ruolo, telefono non bloccato, licenza attiva) | lavorare: tavoli, comande, cucina, cassa, prenotazioni, report, stampanti, notifiche, chiamate |
| **Solo il Titolare** | password dei ruoli, impostazioni, telefoni e turno, magazzino, pianta della sala, menu e sconti |
| **Solo la Root** | licenza (`stato_licenza_app`) e immagini (`impostazioni_immagini`) |
| **Chiunque altro** (browser, app non nostra, telefono bloccato o con l'app vecchia) | niente: *Permission denied* |

Nodi coperti: `sessioni`, `utenti_app`, `stato_licenza_app`, `impostazioni_app`, `impostazioni_immagini`, `blocco_temporaneo_collaboratori`, `dispositivi_registrati`, `log_diagnostica_live`, `tavoli_attivi`, `storico`, `report_statistiche`, `report_comande`, `configurazione`, `sconti_config`, `magazzino`, `pianta_sala`, `stampanti`, `cucina_eseguiti`, `griglia_eseguiti`, `pizza_eseguiti`, `prenotazioni_giornaliere`, `prenotazioni_config_standard`, `prenotazioni_config_semplice`, `notifiche_live`, `notifiche`, `stampe_in_attesa`, `cucina_marcia`.

**Regole della Root** (`RistoranteRootApp_V2\firebase\database.rules.root.json`, progetto `mia-console-root-ristoranti`): entra **solo il tuo account** (il tuo UID). Il tuo UID lo trovi in Root → **Sistema e log** (tasto **COPIA**); nel file è già scritto.

**Quando vanno ripubblicate**: solo quando ti dico che il file è cambiato. Con le ultime modifiche (01/12) **non** sono cambiate: l'ultima modifica è del 28/11 (Magazzino e Pianta della sala).

## C2. Come si pubblicano (qualsiasi progetto)
1. Console → progetto → **Realtime Database** → **Regole**.
2. Copia di sicurezza delle regole attuali in `C:\chiavi-ristorante\regole-vecchie-<cliente>.txt`.
3. Blocco note → apri il file giusto (cliente o Root) → **Ctrl+A** → **Ctrl+C**.
4. Console → **Ctrl+A** → **Ctrl+V** → **Pubblica** → ✅ nessun errore rosso.
5. Browser: indirizzo del database + `/.json` → ✅ **Permission denied**.
6. ❌ Problemi: incolla le regole vecchie → **Pubblica** (30 secondi, nessun dato perso).

## C3. Testo completo — regole della Root
⚠️ Nel file vero al posto di `[UID]` c'è il tuo UID. **Copia dal file**, non da qui.

```json
{
  "rules": {
    ".read": "auth != null && auth.uid === '[UID]'",
    ".write": "auth != null && auth.uid === '[UID]'"
  }
}
```

## C4. Testo completo — regole del cliente (uguali per tutti i clienti)
⚠️ Nel file vero al posto di `[EMAIL ACCOUNT TECNICO]` c'è l'email dell'account tecnico della Root. **Copia dal file**, non da qui: se incolli questo testo così com'è, la Root non può più gestire il cliente.

```json
{
  "rules": {
    ".read": "(auth != null && auth.token.email === '[EMAIL ACCOUNT TECNICO]')",
    ".write": "(auth != null && auth.token.email === '[EMAIL ACCOUNT TECNICO]')",
    "sessioni": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && (auth.uid === $uid || ((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin'))",
        ".validate": "!newData.exists() || (newData.hasChildren(['ruolo', 'pwd']) && newData.child('pwd').val() === newData.parent().parent().child('utenti_app').child(newData.child('ruolo').val() + '').val())"
      },
      ".indexOn": [
        "ruolo"
      ]
    },
    "utenti_app": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')"
    },
    "stato_licenza_app": {
      ".read": "auth != null",
      ".write": "false"
    },
    "impostazioni_app": {
      ".read": "auth != null",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')"
    },
    "impostazioni_immagini": {
      ".read": "auth != null",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')"
    },
    "blocco_temporaneo_collaboratori": {
      ".read": "auth != null",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')"
    },
    "dispositivi_registrati": {
      ".read": "(auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true)",
      "$dev": {
        ".write": "(((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin') || ((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && $dev === root.child('sessioni').child(auth.uid).child('deviceId').val()))",
        ".validate": "((auth != null && auth.token.email === '[EMAIL ACCOUNT TECNICO]') || ((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')) || ((data.child('bloccato').val() !== true || newData.child('bloccato').val() === true) && (data.child('bloccatoTemporaneamente').val() !== true || newData.child('bloccatoTemporaneamente').val() === true))"
      }
    },
    "log_diagnostica_live": {
      ".read": "(auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true)",
      ".write": "auth != null"
    },
    "tavoli_attivi": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "storico": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "report_statistiche": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "report_comande": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "configurazione": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "sconti_config": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "magazzino": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "pianta_sala": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin')"
    },
    "stampanti": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "cucina_eseguiti": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "griglia_eseguiti": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "pizza_eseguiti": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "prenotazioni_giornaliere": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "prenotazioni_config_standard": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "prenotazioni_config_semplice": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "notifiche_live": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    },
    "notifiche": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".indexOn": [
        "ts"
      ]
    },
    "stampe_in_attesa": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".indexOn": [
        "idOrdine"
      ]
    },
    "cucina_marcia": {
      ".read": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))",
      ".write": "((auth != null && root.child('sessioni').child(auth.uid).child('pwd').val() === root.child('utenti_app').child(root.child('sessioni').child(auth.uid).child('ruolo').val() + '').val() && root.child('stato_licenza_app').child('bloccato_da_root').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccato').val() !== true) && (root.child('sessioni').child(auth.uid).child('ruolo').val() === 'admin' || (root.child('blocco_temporaneo_collaboratori').val() !== true && root.child('dispositivi_registrati').child(root.child('sessioni').child(auth.uid).child('deviceId').val() + '').child('bloccatoTemporaneamente').val() !== true)))"
    }
  }
}
```

---

# PARTE D — Gli aggiornamenti successivi (dopo il primo)
Dopo la Parte A tutti i telefoni hanno la firma ufficiale: **non si disinstalla più nulla**.
1. 🤖 Preparo le modifiche, le provi sul test, poi su tua richiesta faccio commit, push, unione su `master` e alzo la versione (es. 1.1.2).
2. 👤 Root → **Cloud APK e rilascio** → spunta i clienti → **AVVIA BUILD (n)** → **AVVIA COMPILAZIONE** → pallino verde su GitHub.
3. I telefoni dei clienti mostrano da soli **Nuovo aggiornamento** → **AGGIORNA ORA** → si aggiornano senza perdere nulla.
4. **Aggiornamento obbligatorio**: accendilo solo se te lo indico (l'app resta bloccata finché non si aggiorna), poi rimettilo spento.
5. **Regole Firebase**: solo se ti dico che sono cambiate (Parte C2), prima sul test e poi sugli altri clienti, sempre dopo che i loro telefoni hanno la versione nuova.
6. **Root**: **Sistema e log** → **Compila su GitHub** → la Root si aggiorna da sola.

## Dove trovare i dati riservati (mai scriverli in file o chat)
| Dato | Dove si trova |
|---|---|
| Password iniziali dei ruoli | finestra della Root al primo collegamento (B6.4) → nel tuo gestore di password; si cambiano dalla Root → **Password ruoli** |
| Email dell'account tecnico della Root | nel file `database.rules.cliente.json` e in Firebase → **Authentication → Utenti** del progetto di prova |
| Il tuo UID | Root → **Sistema e log** → **COPIA**; già nel file `database.rules.root.json` |
| Token GitHub | solo nella Root (**Cloud APK e rilascio**) e nei segreti dei repository |
| Password della chiave di firma | solo nel tuo gestore di password e nei segreti GitHub `RELEASE_*` |
