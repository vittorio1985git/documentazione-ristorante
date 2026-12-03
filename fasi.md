# Piano di lavoro — RistoranteApp_V2 + RistoranteRootApp_V2

Documento di lavoro: elenca **tutte** le correzioni e le migliorie, divise in fasi, nell'ordine in cui conviene eseguirle.
Per ogni punto è indicato **chi fa cosa**:

- 👤 **Tu**: passi manuali (console Firebase, GitHub, PC, telefoni), spiegati **clic per clic**.
- 🤖 **Io**: modifiche al codice, ai workflow e alla documentazione, con commit Git.

> 📋 **Tutte le operazioni manuali, in ordine e con le caselle da spuntare, sono raccolte in `documentazione/operazioni_manuali.md`.** Se trovi differenze tra i due file, segui quello: è il riferimento per i passaggi manuali.

Regole che valgono per tutte le fasi:
- Tutto resta su **Git/GitHub** e sul **piano gratuito di Firebase (Spark)**, sia per i clienti sia per la Root.
- Le app devono **funzionare sempre**: ogni passo che può bloccare gli accessi ha un ordine sicuro e un modo per tornare indietro in pochi secondi.
- Ogni fase si fa su un **branch Git separato** (`fase-1`, `fase-2`, …):
  1. si prova sul cliente di test `testVittorio000`;
  2. poi si unisce su `master`;
  3. solo da `master` partono le build per i clienti.
- **Zero regressioni**: le funzioni nuove partono **spente** e i clienti che non le attivano non vedono differenze.

Legenda stato: ✅ fatto · ⏳ da fare · 📝 proposta da approvare · ❓ in attesa di una tua risposta.

---

## Situazione attuale (verificata il 16/11/2026)

- **Nessun cliente usa ancora l'app in servizio.** Questo è il momento migliore per le modifiche strutturali (firma, sicurezza, reparti), perché non ci sono dati di clienti reali da migrare.
- **Repository**: `RistoranteApp_V2`, `RistoranteRootApp_V2` e `ristorante-config-rilascio` sono **privati**; `ristorante-apk-rilascio` è **pubblico** (deve restarlo, perché i telefoni scaricano da lì). Tutti e quattro sono nel workspace.
- **Regole Firebase attuali**: `{".read": true, ".write": true}` su tutti i progetti, quindi non c'è rischio di scadenza a 30 giorni. Restano però aperte a chiunque: si chiudono in Fase 3.
- **Prova del problema di firma**: i due APK pubblicati sono firmati con **due certificati "Android Debug" diversi**:
  - `APK_fraBitonti001.apk` → SHA-256 `be02268d…`
  - `APK_testVittorio000.apk` → SHA-256 `fe7f6a2a…`

  Ogni build su GitHub crea quindi una chiave nuova, e un telefono non potrebbe mai aggiornare l'app (Fase 1).
- In `ristorante-config-rilascio/testVittorio000/` **manca `logo_app.png`**. Oggi il workflow, compilando dopo un altro cliente, gli "presta" il logo di quello: per questo nel test vedi il logo di Bitonti. Correggo in Fase 1: ogni cliente usa solo il proprio logo e, se manca, il workflow usa un **logo neutro di default** (scelta tua: indifferente).
- In `ristorante-apk-rilascio` **mancano `versione_root.json` e l'APK della Root**: l'aggiornamento automatico della Root oggi non trova nulla (Fase 1).
- Le cartelle cliente in `ristorante-config-rilascio` riportano `VERSIONE_CODICE=10000` / `VERSIONE_NOME=1.0.0`. Sono campi non usati da Gradle, li rimuovo in Fase 1.

---

## Riepilogo delle fasi

| Fase | Contenuto | Stato |
|---|---|---|
| 0 | Allineamento della documentazione al codice | ✅ |
| 1 | Firma APK fissa e aggiornamento automatico (OTA) | ✅ codice pronto e compilato · ⏳ prove (Blocchi 1 e 4) |
| 2 | Bug che possono perdere o falsare dati | ✅ codice pronto e compilato · ⏳ prove (Blocco 5.1) |
| 3 | Sicurezza Firebase | ✅ codice pronto (Root e app) e compilato · ⏳ attivazione e prove (Blocchi 2, 3, 5.2, 6) |
| 4 | Restyling dell'app Root | ✅ codice pronto e compilato · ⏳ prove (Blocco 5.3) |
| 5 | Reparti generici + **Reparto Pizza** | ✅ codice pronto (app e Root) e compilato · ⏳ prove (Blocco 5.4) |
| 6 | Stampanti affidabili: IP statico prioritario, messaggi di risoluzione, pausa, deviazione, coda di ristampa, controllo stato | ✅ codice pronto e compilato · ⏳ prove (Blocchi 5.5 e 7) |
| 7 | Nuova vista **"Piatti comuni"** (Banco produzione + Chiama portata) per Cucina/Griglia/Pizza | ✅ codice pronto e compilato · ⏳ prove (Blocco 5.6) |
| 8 | Prestazioni e consumi | ✅ codice pronto (app e Root) e compilato · ⏳ prove |
| 9 | Pulizia e coerenza del codice | ✅ codice pronto (app e Root) e compilato · ⏳ prove |
| 10 | Correzioni dal giro di prova (stampa €, reparti Root, pizzeria, pulizia report, coperti, apertura tavolo, **gruppi di sezioni**) | ✅ codice pronto e compilato · ⏳ prove (Tappa 1, prove 1.16–1.22) |
| A | Appendice: checklist onboarding nuovo cliente (passo passo) | ⏳ |

**Perché questo ordine:**
- **Fasi 1–3 prima di tutto**: firma/OTA, bug sui dati e sicurezza vanno chiusi **prima del primo cliente reale**.
- **Fase 4 (restyling Root) prima della Pizza**: la Pizza aggiunge opzioni proprio nella pagina Moduli. Rifare prima la grafica evita di disegnare due volte le stesse schermate.
- **Fase 5 prima della 6**: la nuova logica delle stampanti lavora su un elenco di reparti, quindi serve prima rendere i reparti generici con la Pizza.
- **Fase 7 dopo la 5**: la nuova vista Piatti comuni nasce già per i tre schermi (Cucina, Griglia, Pizza).

---

## Fase 0 — Allineamento della documentazione ✅

File aggiornati:
- `app/AGENTS.md` in entrambi i progetti (identici), con copia in `documentazione/gemini-code-1794729610959.md`.
- `app/SPECIFICHE_RESTYLING.md` in entrambi i progetti (identici), con copia in `documentazione/gemini-code-1794729616683.md`.
- `documentazione/gemini-code-1794689626219.md` (documento master).
- `documentazione/Modelli_schermate/LEGGIMI.md`.
- `RistoranteApp_V2/CONFIG_CLIENTE/GUIDA_GENERAZIONE_APK.txt`.

Correzioni principali:
- **Sezioni del menu**: sono 19, tutte attive di default, con due livelli di disattivazione (Root e Titolare).
- **Priorità di default**: aggiornate a quelle reali; Bibite, Birre, Vini e Liquori sono in P6.
- **Accordion della pagina Moduli**: sono 8.
- **Nomi dei nodi**: corretti `report_comande` e `prenotazioni_config_*`; `notifiche_live` è un nodo unico che viene sovrascritto.
- **Versione dell'APK**: viene da `VersioneAppConfig`.
- **Nomi di ID e repository**: corretti (`testVittorio000`, `ristorante-apk-rilascio`).
- **Mappa delle schermate Root**: riscritta sugli ID reali.

---

## Fase 1 — Firma APK fissa e aggiornamento automatico (OTA) ✅ *(codice pronto, da provare)*

### 1.1 Il problema in parole semplici
Android installa un aggiornamento **solo se il nuovo APK è firmato con la stessa chiave** di quello già installato. Oggi ogni build su GitHub usa una chiave "debug" diversa (vedi la prova sopra), quindi il telefono rifiuterebbe l'aggiornamento con *"App non installata: il pacchetto è in conflitto"*.
La soluzione è creare **una sola chiave di firma** (un file `.jks`), conservarla al sicuro e farla usare a GitHub per ogni build. La stessa chiave firmerà sia l'app ristorante sia la Root.

### 1.2 👤 Passo A — Creare la chiave di firma (circa 10 minuti, una sola volta)

1. **Crea la cartella delle chiavi.**
   1. Apri **Esplora file** (tasto Windows + E).
   2. Vai in **Questo PC → Disco locale (C:)**.
   3. Clic destro in uno spazio vuoto → **Nuovo → Cartella** → chiamala esattamente `chiavi-ristorante` → Invio.
   4. Il percorso finale deve essere `C:\chiavi-ristorante`.
   5. ⚠️ Non creare questa cartella dentro `app personali` né dentro nessun progetto Git.
2. **Apri PowerShell.**
   1. Premi il tasto Windows, scrivi `PowerShell` e apri **Windows PowerShell** (non serve "Esegui come amministratore").
   2. Si apre una finestra blu o nera con il cursore che lampeggia.
3. **Verifica che keytool esista.** Copia questa riga, incollala in PowerShell con clic destro e premi Invio:
   ```powershell
   Test-Path "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe"
   ```
   - Se scrive `True`, prosegui.
   - Se scrive `False`, fermati e scrivimelo: troverò il percorso giusto sul tuo PC (sul tuo PC l'ho verificato e oggi esiste).
4. **Crea la chiave.** Copia **tutte e quattro** le righe insieme, incollale in PowerShell e premi Invio:
   ```powershell
   & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v `
     -keystore "C:\chiavi-ristorante\ristorante-release.jks" `
     -alias ristorante -keyalg RSA -keysize 2048 -validity 10000
   ```
5. **Rispondi alle domande** (scrivi la risposta e premi Invio dopo ognuna):
   1. *Immettere la password del keystore* (o *Enter keystore password*): scegli una password di almeno 12 caratteri **senza spazi** (es. lettere, numeri e trattini). **Mentre scrivi non compare nulla: è normale.** Premi Invio.
   2. *Immettere nuovamente la nuova password*: riscrivila uguale e premi Invio.
   3. *Specificare nome e cognome*: il tuo nome (es. `Vittorio Pugliese`).
   4. *Unità organizzativa*: `Sviluppo`.
   5. *Nome dell'organizzazione*: `Gestione Ristoranti`.
   6. *Località*: la tua città.
   7. *Provincia*: la sigla (es. `MI`).
   8. *Codice paese a due lettere*: `IT`.
   9. Alla domanda *È corretto?* scrivi `sì` (o `yes` se è in inglese) e premi Invio.
   10. Se chiede *Immettere la password della chiave* premi solo **Invio**, così usa la stessa password del keystore.
6. **Controlla che la chiave sia stata creata.** Esegui:
   ```powershell
   & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -J-Duser.language=en -list -v -keystore "C:\chiavi-ristorante\ristorante-release.jks" -alias ristorante
   ```
   Inserisci la password. Deve comparire un testo con `Nome alias: ristorante` e una riga `SHA256:`. Copia la riga SHA256 e mandamela: è l'impronta pubblica, non è segreta, e mi serve per verificare gli APK.
7. **Annota le password.** Scrivi la password in un gestore di password o su un foglio custodito. Ti servirà in tre punti: segreti GitHub, file `keystore.properties` e recupero futuro.

### 1.3 👤 Passo B — Backup della chiave (FONDAMENTALE)
1. Inserisci una chiavetta USB, apri `C:\chiavi-ristorante` e copia `ristorante-release.jks` sulla chiavetta.
2. Copia lo stesso file anche nel tuo cloud personale (Google Drive / OneDrive), in una cartella privata **non condivisa**.
3. Salva la password in un posto diverso dal file (es. gestore di password).
4. ⚠️ Se perdi il file `.jks` o la password, **nessun telefono potrà più ricevere aggiornamenti** e bisognerebbe disinstallare l'app ovunque.
5. ⚠️ Non mettere mai il `.jks` in un repository Git e non mandarlo via WhatsApp o email.

### 1.4 👤 Passo C — Inserire la chiave nei segreti di GitHub

1. **Converti la chiave in testo.** In PowerShell esegui:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\chiavi-ristorante\ristorante-release.jks")) | Set-Clipboard
   ```
   Non compare nulla: il testo (molto lungo) è ora negli **appunti**.
2. **Apri il repository dell'app.**
   1. Apri il browser e vai su https://github.com/vittorio1985git/RistoranteApp_V2.
   2. Se non sei collegato, premi **Sign in** in alto a destra ed entra.
3. **Apri la pagina dei segreti.**
   1. Nella barra delle schede sotto il nome del repository (Code, Issues, Pull requests, Actions, …) clicca **Settings**, l'ultima a destra con l'ingranaggio. Se non la vedi, la finestra è stretta: clicca `…` e poi Settings.
   2. Nel menu a sinistra, sezione **Security**, clicca **Secrets and variables** → **Actions**.
   3. Verifica di essere sulla scheda **Secrets**, non Variables.
4. **Crea il primo segreto.**
   1. Clicca il pulsante verde **New repository secret**.
   2. Nel campo **Name** scrivi esattamente `RELEASE_KEYSTORE_BASE64`.
   3. Clicca nel riquadro **Secret** e incolla con **Ctrl+V** il testo copiato al punto 1.
   4. Clicca **Add secret**.
5. **Crea gli altri tre segreti**, sempre con **New repository secret** (Name → Secret → **Add secret**):
   | Name (copia esattamente) | Secret |
   |---|---|
   | `RELEASE_KEYSTORE_PASSWORD` | la password del keystore |
   | `RELEASE_KEY_ALIAS` | `ristorante` |
   | `RELEASE_KEY_PASSWORD` | la stessa password (se al Passo A, punto 5.10, hai premuto solo Invio) |
6. **Controlla.** Nella lista devono comparire 5 segreti: i 4 nuovi più `GH_PAT`, che c'è già. I valori non si possono più leggere: è normale.
7. **Ripeti sul repository della Root.**
   1. Vai su https://github.com/vittorio1985git/RistoranteRootApp_V2 → **Settings** → **Secrets and variables** → **Actions**.
   2. Crea gli stessi 4 segreti; per `RELEASE_KEYSTORE_BASE64` ripeti prima il punto 1 per rimettere il testo negli appunti.
   3. Crea anche `GH_PAT`: il valore è il token GitHub. Usa quello nuovo creato in Fase 3.6, oppure per ora quello attuale se lo hai salvato.

### 1.5 👤 Passo D — Firmare anche le build fatte sul tuo PC
1. Apri **Blocco note**.
2. Incolla queste righe, sostituendo `LA_TUA_PASSWORD` con la password vera (attenzione: nel percorso servono le barre `/`, non `\`):
   ```
   storeFile=C:/chiavi-ristorante/ristorante-release.jks
   storePassword=LA_TUA_PASSWORD
   keyAlias=ristorante
   keyPassword=LA_TUA_PASSWORD
   ```
3. Salvalo con **File → Salva con nome**:
   - cartella `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2`;
   - **Nome file**: `keystore.properties`;
   - **Salva come**: **Tutti i file** (*.*), così non diventa `keystore.properties.txt`.
4. Ripeti identico per la cartella `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2`.
5. 🤖 Prima del tuo salvataggio aggiungerò `keystore.properties` al `.gitignore` di entrambi i progetti, così Git lo ignora. Verificherò con `git status` che non compaia.

### 1.6 🤖 Modifiche al codice e ai workflow

**1. Firma in `build.gradle.kts` (app e Root)**
- `signingConfig` di release letta da `keystore.properties` (sul PC) o dalle variabili d'ambiente (su GitHub).
- Minify resta disattivato, per non rompere i model di Firebase.

**2. Workflow `build_apk_clienti.yml`**
- Ricostruisce il `.jks` dal segreto e compila con `assembleRelease`.
- **Blocca la pubblicazione** se `VERSIONE_SOFTWARE` non è più alta di quella già pubblicata, con un messaggio chiaro nel log.
- Crea `versione_<id>.json` con `jq`, così virgolette e "a capo" nelle note non lo rompono.
- Cancella il logo del cliente precedente prima di ogni build. Se il cliente non ha `logo_app.png` usa un logo neutro di default e scrive un avviso nel log.
- Toglie dalle properties i campi `VERSIONE_*` inutilizzati.
- Stampa a fine build l'impronta SHA-256 del certificato, per verificare che sia sempre la stessa.

**3. Workflow nuovo `build_apk_root.yml` nel repository `RistoranteRootApp_V2`**
- Risponde all'evento `compila_apk_root` che la Root già invia e firma con la stessa chiave.
- Pubblica `RistoranteRootApp.apk` e `versione_root.json` su `ristorante-apk-rilascio`.
- Gradle della Root legge la versione da `VersioneRootConfig.VERSIONE_ROOT`.

**4. Installazione dell'aggiornamento dentro l'app (app e Root)**
- L'app scarica l'APK e apre direttamente l'installatore di Android, senza passare dal browser.
- Permesso `REQUEST_INSTALL_PACKAGES` più `FileProvider`.
- Il controllo aggiornamenti si ripete al massimo ogni 10 minuti, non a ogni ritorno sulla schermata.
- ℹ️ Android **non permette** aggiornamenti completamente silenziosi per app installate fuori dal Play Store: a ogni aggiornamento serve un tocco su **Aggiorna**, poi **Installa**.

**5. Versione per telefono**: al login l'app scrive `versioneApp` in `dispositivi_registrati/<deviceId>`. Nella pagina Telefoni (app e Root) si vede quale versione ha ogni telefono.

### 1.7 👤 Passo E — Primo rilascio firmato e prova di aggiornamento

**1. Avvio della build**
- 🤖 unisco il branch `fase-1` su `master` e faccio push;
- 👤 apri la Root → **Cloud APK & Rilascio** → spunta **solo** `testVittorio000` → **AVVIA BUILD**.

**2. Controllo della build su GitHub**
1. Apri https://github.com/vittorio1985git/RistoranteApp_V2/actions.
2. In cima compare un'esecuzione **"Compila e Pubblica APK Clienti"** con il pallino giallo, che indica che è in corso.
3. Aspetta il pallino verde ✅ (circa 5–10 minuti).
   - Se diventa rossa ❌, cliccala → clicca **build-apks** → copia le righe rosse e mandamele.

**3. Preparazione del telefono di prova**
1. Se c'è già installata l'app "Ristorante Test", disinstallala: tieni premuta l'icona → **Disinstalla**. Solo questa volta, perché è firmata con la vecchia chiave.
2. Sul telefono apri Chrome e vai su `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_testVittorio000.apk`. Parte il download.
3. Apri la notifica del download, oppure **File → Download**, e tocca `APK_testVittorio000.apk`.
4. La prima volta Android dice *"Per motivi di sicurezza non è consentito installare app sconosciute da questa fonte"*:
   1. tocca **Impostazioni**;
   2. attiva **Consenti da questa fonte**;
   3. torna indietro e tocca **Installa**.
5. Apri l'app, fai il login e chiudila.

**4. Prova dell'aggiornamento**
1. 🤖 alzo la versione di una cifra (es. `1.1.0` → `1.1.1`) e faccio push.
2. 👤 lanci di nuovo la build per `testVittorio000` e aspetti il ✅.
3. 👤 riapri l'app sul telefono. Deve comparire il popup **"Aggiornamento disponibile"**:
   1. tocca **Aggiorna**;
   2. la prima volta Android chiede di consentire *"Installa app sconosciute"* per l'app Ristorante Test: tocca **Impostazioni** → attiva → indietro;
   3. tocca **Aggiorna** / **Installa**.

**5. Risultato atteso**
- L'app si aggiorna **senza disinstallare**, il login salvato resta e la versione mostrata nell'app è quella nuova.

**6. Stessa prova per la Root**
- In Root → **Sistema** → build Root; poi controlli il workflow nella pagina Actions del repository `RistoranteRootApp_V2`.

---

## Fase 2 — Bug che possono perdere o falsare dati ⏳

Nessuna di queste correzioni cambia la struttura dei dati in modo incompatibile: i campi nuovi sono solo aggiunte.

1. **Più persone sullo stesso tavolo: vince l'ultimo che salva (critico).**
   - *Oggi*:
     - ogni modifica riscrive l'intero tavolo con `setValue` e la Comanda legge il tavolo una sola volta;
     - le modifiche di due camerieri, o di cassa e cameriere insieme, si cancellano a vicenda;
     - un tavolo chiuso in cassa può ricomparire;
     - due aperture simultanee dello stesso numero creano due ordini.
   - *Correzione*:
     - ogni modifica diventa una **transazione Firebase** (`runTransaction`), che si riapplica sui dati aggiornati;
     - se il tavolo è stato chiuso, la modifica viene annullata con un avviso;
     - l'apertura diventa "crea solo se non esiste";
     - la Comanda ascolta il tavolo in tempo reale.
2. **Chiusura conto non atomica.**
   - *Oggi*: 4–5 scritture separate.
   - *Correzione*: un'unica scrittura multi-percorso, che o va a buon fine tutta o non succede nulla.
3. **Piatti "pronti" in cucina che ricompaiono o spariscono.**
   - *Oggi*: le chiavi dipendono dalla posizione della riga e non contengono l'ID dell'ordine.
   - *Correzione*: campo nuovo `idRiga` univoco in `RigaOrdine` e chiavi degli eseguiti basate su `idOrdine` + `idRiga`. Includo anche il bug di ordinamento delle chiavi `SING_` nel calcolo dei Piatti comuni.
4. **Root: listener che si accumulano (rischio di salvare i moduli sul cliente sbagliato).**
   - *Correzione*:
     - registrare e rimuovere tutti i listener quando si cambia cliente;
     - verificare il cliente prima di ogni salvataggio;
     - non sovrascrivere le modifiche non ancora salvate.
5. **Sezioni mancanti in Cassa e nel cambio sezione in Comanda.**
   - *Oggi*: elenchi fissi di sezioni.
   - *Correzione*: usare `getListaSezioniOrdinate()`.
6. **Espulsioni di `MainActivity` che non partono** (ruolo ancora vuoto): avviarle dopo il login, oppure tenere un solo punto di controllo.
7. **Login concesso se Firebase non risponde** (`onCancelled`): mostrare un messaggio e riprovare.
8. **Reset totale incompleto**: usare i nomi reali dei nodi delle prenotazioni.
9. **Notifiche live che si sovrascrivono**: diventano un elenco (`push`) con orario del server e pulizia automatica.
10. **Import del menu.**
    - App: aggiorna solo i campi importati (oggi azzera "consigliato") e legge prezzi come `1.234,50`.
    - Root: aggiornamento per `tipo + nome` invece di creare duplicati.
11. **Modifica dei prezzi con tavoli aperti**: aggiornare solo le righe non ancora inviate.
12. **Root, cambio del `google-services.json` di un cliente**: niente cliente duplicato se cambia il `projectId`.
13. **Wi-Fi instabile**: cache locale di Firebase (`setPersistenceEnabled(true)`), così le modifiche fatte offline vengono inviate al ritorno della rete.
14. **Formato date `yyyy-MM-dd`** (approvato, dettagli al punto 8.3): conversione delle chiavi di `storico`, `report_statistiche` e `report_comande`, con lettura compatibile dei vecchi dati del test.

I problemi di stampa più gravi (comanda che non arriva in cucina se la stampa fallisce, schermata bloccata, `SISTEMA_ANDROID`) sono raccolti nella Fase 6. Se preferisci, il più urgente (6.2.1) si può anticipare qui.

---

## Fase 3 — Sicurezza Firebase ⏳

### 3.1 La situazione in parole semplici
- Oggi le app entrano in Firebase **senza credenziali**, quindi i database devono avere regole **aperte a chiunque**. I dati per collegarsi sono dentro ogni APK, e l'APK è scaricabile da chiunque perché il repository `ristorante-apk-rilascio` è pubblico.
- Chi recupera questi dati può:
  - leggere le **password dei ruoli**;
  - togliere il **blocco licenza**;
  - cancellare menu e incassi;
  - sul database Root, leggere password Root, PIN e **token GitHub**.
- ✅ **Controllo regole in "modalità di prova"**: fatto, le tue regole sono `true/true` e non scadono. Il controllo resta qui per i progetti futuri.
- ⚠️ **Come riconoscere le regole in "modalità di prova".** Se un database è stato creato in *modalità di prova* (test mode), le sue regole contengono una data di scadenza e **dopo 30 giorni il database smette di funzionare**. Fai subito questa verifica, per la Root e per ogni progetto cliente:
  1. vai su https://console.firebase.google.com → apri il progetto;
  2. menu a sinistra **Build** (o **Crea**) → **Realtime Database** → scheda **Regole** (Rules);
  3. se nel testo compare `now <` seguito da un numero lungo (es. `".read": "now < 1767225600000"`), le regole **scadranno**;
  4. in quel caso, per non bloccarti fino alla Fase 3, sostituisci il testo con:
     ```json
     { "rules": { ".read": true, ".write": true } }
     ```
     e premi **Pubblica** (Publish). Firebase mostrerà un avviso rosso "regole non sicure": è previsto, lo risolviamo in questa fase.
  5. Dimmi cosa hai trovato in ciascun progetto.

### 3.2 La soluzione (gratuita, senza server)
Si usa **Firebase Authentication**, gratuito sul piano Spark, insieme a regole del database che fanno da "portiere".

1. **Ogni telefono si identifica in automatico.** All'avvio l'app fa un accesso *anonimo*: Firebase dà al telefono un codice personale (UID) senza chiedere nulla all'utente.
2. **Il login a ruoli resta identico per l'utente** (Titolare / Comanda / Preparazione + password).
   - L'app non legge più le password: scrive una richiesta `sessioni/<UID> = {ruolo, pwd, deviceId}`.
   - **Le regole di Firebase** accettano la richiesta solo se la password coincide con quella in `utenti_app`; altrimenti rispondono "permesso negato" e l'app mostra *"Password errata"*.
   - Le password in `utenti_app` **non sono più leggibili** dai telefoni, tranne dal Titolare autenticato e dalla Root.
3. **Tutti gli altri dati** (tavoli, menu, cassa, cucina…) sono accessibili solo con una sessione valida, cioè:
   - password ancora attuale;
   - licenza non bloccata;
   - telefono non bloccato.
4. **Effetti automatici**:
   - quando il Titolare o la Root cambiano una password, i telefoni con quella vecchia perdono l'accesso all'istante;
   - **blocco licenza** e **blocco telefono** diventano veri, perché li applica Firebase.
5. **La Root** accede con un account *email + password* di Firebase:
   - sul proprio database, che diventa leggibile solo da te;
   - su ogni database cliente, tramite un account `root` creato in ogni progetto cliente.
   - Spariscono `root1234` e il PIN `1985`; al loro posto c'è *"Password dimenticata?"* con email di reset inviata da Firebase.

Limiti del piano Spark che restano validi (per database, quindi per ristorante): 1 GB di dati, 10 GB/mese di download, 100 connessioni contemporanee. L'autenticazione anonima e quella email/password sono gratuite.
ℹ️ Sul piano Spark **non esistono backup automatici** del database: in Fase 8 aggiungo un backup manuale dalla Root (esportazione JSON in `Download/`).

### 3.3 🤖 Modifiche al codice
**App ristorante**
- dipendenza `firebase-auth` e accesso anonimo all'avvio;
- login tramite `sessioni/<UID>`, logout = cancellazione della sessione;
- espulsione quando la sessione viene rimossa o rifiutata;
- cambio password del Titolare in un'unica scrittura, insieme alla propria sessione;
- rimozione delle password di default dal codice e dal telefono;
- `allowBackup="false"`.

**Root**
- login Firebase Authentication con reset password via email;
- accesso ai database clienti con l'account `root`;
- all'onboarding crea in automatico l'account `root` nel progetto del cliente e imposta le password iniziali dei 3 ruoli;
- rimozione di password, PIN e default dal codice.

**File delle regole**
- `firebase/database.rules.cliente.json` (nel repository `RistoranteApp_V2`) e `firebase/database.rules.root.json` (nel repository `RistoranteRootApp_V2`), versionati in Git.
- Li provo con il simulatore della console prima di pubblicarli.

Bozza semplificata delle regole cliente, per capirne la logica:
```json
{
  "rules": {
    ".read": false, ".write": false,
    "sessioni": { "$uid": {
        ".read": "auth.uid === $uid",
        ".write": "auth.uid === $uid || <è la Root> || <Titolare con sessione valida>",
        ".validate": "!newData.exists() || newData.child('pwd').val() === <password attuale del ruolo>" } },
    "utenti_app":           { ".read": "<Root o Titolare valido>", ".write": "<Root o Titolare valido>" },
    "stato_licenza_app":    { ".read": "auth != null",             ".write": "<solo Root>" },
    "impostazioni_app":     { ".read": "auth != null",             ".write": "<Root o Titolare valido>" },
    "log_diagnostica_live": { ".read": "<Root o Titolare valido>", ".write": "auth != null" },
    "tavoli_attivi":        { ".read": "<sessione valida>",        ".write": "<sessione valida>" },
    "...altri nodi operativi...": "<sessione valida>"
  }
}
```

### 3.4 👤 Passi manuali — Progetto Firebase della Root (una volta)

1. **Apri il progetto Root.**
   1. Vai su https://console.firebase.google.com ed entra con l'account Google che possiede i progetti.
   2. Clicca sulla card del progetto **mia-console-root-ristoranti**.
   3. In basso a sinistra verifica che sia indicato il piano **Spark** (gratuito). Non accettare mai proposte di passaggio a "Blaze".
2. **Attiva l'accesso con email e password.**
   1. Menu a sinistra → **Build** (o **Crea**). Se il menu è chiuso, clicca le tre lineette in alto a sinistra.
   2. Clicca **Authentication**, poi **Inizia** (Get started). Se compare direttamente la pagina con le schede, salta questo clic.
   3. Scheda **Metodo di accesso** (Sign-in method) → riquadro **Provider nativi** → **Email/password**.
   4. Attiva **solo il primo** interruttore ("Email/password"); lascia spento "Link email".
   5. Clicca **Salva**: nell'elenco deve comparire *Email/password — Attivato*.
3. **Crea il tuo utente.**
   1. Scheda **Utenti** (Users) → **Aggiungi utente** (Add user).
   2. **Email**: la tua email reale. Serve per il reset della password, quindi deve essere una casella che leggi.
   3. **Password**: almeno 12 caratteri, diversa da quella della chiave di firma. Annotala nel gestore di password.
   4. Clicca **Aggiungi utente**.
4. **Copia il tuo UID.**
   1. Nella tabella utenti, nella colonna **UID utente**, passa il mouse sul codice e clicca l'icona di copia.
   2. Incollalo in un messaggio per me. L'UID non è segreto: serve a scrivere nelle regole "solo questo utente".
5. **Non toccare ancora le regole**: si pubblicano al punto 3.7.

### 3.5 👤 Passi manuali — Ogni progetto Firebase cliente (oggi `testVittorio000` e `fraBitonti001`)
1. Console Firebase → clicca la card del progetto del cliente → verifica il piano **Spark** in basso a sinistra.
2. **Build → Authentication → Inizia.**
3. Scheda **Metodo di accesso** → **Anonimo** (Anonymous) → attiva l'interruttore → **Salva**.
4. Ancora **Metodo di accesso** → **Aggiungi nuovo provider** → **Email/password** → attiva **solo** il primo interruttore → **Salva**.
5. Alla fine nell'elenco devono comparire due righe: *Anonimo — Attivato* e *Email/password — Attivato*.
6. **Non creare tu l'utente `root`.** Lo crea la nuova Root la prima volta che si collega al cliente, dopo il rilascio della Fase 3.
   - Per verificarlo: scheda **Utenti**, deve comparire un utente con l'email `root` che ti indicherò.
7. **Non toccare ancora le regole.**

### 3.6 👤 Token GitHub nuovo e limitato (sostituisce quello attuale)
Il token attuale è stato leggibile da chiunque nel database della Root, quindi va **sostituito e revocato**.

1. **Apri la creazione del token.**
   1. Vai su https://github.com e accedi.
   2. Clicca la tua foto in alto a destra → **Settings**.
   3. Nel menu a sinistra scorri fino in fondo → **Developer settings**.
   4. A sinistra → **Personal access tokens** → **Fine-grained tokens**.
   5. Clicca **Generate new token**. Se GitHub chiede la password o un codice, inseriscili.
2. **Compila il modulo.**
   1. **Token name**: `ristorante-root-2026`.
   2. **Expiration**: scegli **Custom** e imposta una data tra un anno. Segnati in agenda di rinnovarlo una settimana prima.
   3. **Description**: `Root app + workflow build APK`.
   4. **Resource owner**: `vittorio1985git`.
   5. **Repository access**: **Only select repositories**. Nel menu a tendina spunta questi 4: `RistoranteApp_V2`, `RistoranteRootApp_V2`, `ristorante-config-rilascio`, `ristorante-apk-rilascio`.
   6. **Permissions** → **Repository permissions** (si apre un elenco):
      - **Contents** → **Read and write**: serve per caricare file e per avviare le build;
      - **Metadata** → resta **Read-only**, impostato in automatico;
      - **tutto il resto** lascialo su *No access*.
3. **Genera e copia il token.**
   1. In fondo clicca **Generate token** e conferma.
   2. Il token compare **una sola volta** (inizia con `github_pat_`). Clicca l'icona di copia e incollalo temporaneamente nel Blocco note.
4. **Mettilo nel repository dell'app.**
   1. https://github.com/vittorio1985git/RistoranteApp_V2 → **Settings** → **Secrets and variables** → **Actions**.
   2. Nella riga **GH_PAT** clicca l'icona della **matita**, poi **enter a new value**.
   3. Incolla il token e clicca **Update secret**.
5. **Mettilo nel repository della Root**: stesso procedimento su `RistoranteRootApp_V2`. Se `GH_PAT` non esiste ancora, crealo con **New repository secret**.
6. **Mettilo nella Root**: apri l'app Root → **Cloud APK & Rilascio** → **Configura token** → incolla → salva.
7. **Prova il token nuovo.**
   1. Nella Root premi **🔄 Sincronizza dal repo**: devono comparire i clienti senza errori.
   2. Lancia una build di prova di `testVittorio000` e verifica che parta nella pagina Actions di GitHub.
8. **Revoca il token vecchio** (solo dopo che la prova al punto 7 è andata a buon fine).
   1. GitHub → **Settings** → **Developer settings** → **Personal access tokens**.
   2. Controlla sia **Tokens (classic)** sia **Fine-grained tokens**.
   3. Il token vecchio è quello che **non** si chiama `ristorante-root-2026`: aprilo e clicca **Delete** (o **Revoke**), poi conferma.
9. Cancella il Blocco note con il token senza salvarlo.

### 3.7 👤 Ordine sicuro di attivazione delle regole
1. 🤖 **Rilascio di app e Root con il nuovo login**, con le regole ancora aperte. Le nuove versioni funzionano sia con regole aperte sia chiuse.
2. 👤 Installi le versioni nuove sui telefoni di prova e fai il login in tutti e 3 i ruoli.
3. 👤 **Pubblichi le regole sul cliente di test.**
   1. Console Firebase → progetto di test → **Build → Realtime Database** → scheda **Regole**.
   2. Seleziona tutto il testo attuale (Ctrl+A), copialo (Ctrl+C) e salvalo nel Blocco note come `regole-vecchie-test.txt`. È il tuo **pulsante di emergenza**.
   3. Apri il file `firebase/database.rules.cliente.json` che ti preparerò:
      - lo trovi in `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\`;
      - aprilo con Blocco note, Ctrl+A, Ctrl+C.
   4. Torna nella console, clicca nell'editor delle regole, Ctrl+A, Ctrl+V.
   5. Prima di pubblicare, clicca **Rules Playground** (Simulatore) se presente e fai la prova che ti indicherò. Il risultato atteso è "Accesso consentito" per un utente autenticato con sessione e "Negato" per uno non autenticato.
   6. Clicca **Pubblica** (Publish).
4. 👤 **Prova completa sul test**: login dei 3 ruoli, comanda, cucina, cassa, prenotazioni, report, cambio password, blocco telefono, blocco licenza dalla Root.
5. 👤 **Ripeti il punto 3 per `fraBitonti001`** e poi per il progetto Root, con `firebase/database.rules.root.json` in cui avrò inserito il tuo UID.
6. 👤 **Se qualcosa non va**:
   1. Regole → Ctrl+A;
   2. incolla il contenuto di `regole-vecchie-…txt`;
   3. **Pubblica**.

   In 30 secondi tutto torna come prima. Poi mandami cosa non funzionava.

### 3.8 ✅ Repository delle app
I repository `RistoranteApp_V2`, `RistoranteRootApp_V2` e `ristorante-config-rilascio` sono **privati**: va bene così.
- `ristorante-apk-rilascio` invece **deve restare pubblico**, perché i telefoni scaricano da lì aggiornamenti e APK senza credenziali.
- 🤖 Per pulizia tolgo comunque i `google-services.json` dal tracciamento Git (`git rm --cached`): restano sul disco ma non vengono più caricati su GitHub. Sono già in `.gitignore`, ma erano stati caricati in passato. Le copie ufficiali restano in `ristorante-config-rilascio`, che è privato.

---

## Fase 4 — Restyling dell'app Root ⏳ *(approvato)*

### 4.1 Perché oggi la Root sembra "pesante"
Colori, drawable e tema sono già identici all'app ristorante, ma i layout non li usano.
- **Emoji e testi lunghi**: 152 testi su 274 contengono emoji, spesso doppie; ci sono titoli in maiuscolo numerati e istruzioni di 2–3 righe dentro le card.
- **Pagina Moduli**: 32 pulsanti `ℹ️` blu pieni (uno per riga) e colori fuori palette (`#D84315`, `#BF360C`, …).
- **Scroll dentro scroll**: gli accordion hanno corpi di altezza fissa con uno scroll interno, dentro una pagina che scorre anch'essa. Lo scorrimento va a scatti e il contenuto resta tagliato.
- **Raggi, ombre e card incoerenti**: raggi a 18dp invece di 16, ombre di altezze diverse, card piene di 3–4 colori saturi messe una accanto all'altra.
- **Header affollato**: tre fasce scure impilate (header, memoria, breadcrumb). Il titolo resta sempre "Gestione Ristoranti" e il pallino Online è quadrato.
- **Pulsanti tutti diversi**: altezze, testi da 11 a 13,5sp, 4 raggi diversi, molti pulsanti pieni colorati dove basterebbe un segmento o un pulsante delineato.
- **Un unico layout gigante** (`layout_root_principale.xml`, 1421 righe, 9 pagine) con 16 dimensioni di testo diverse.
- **Il log** è un riquadro nero "da terminale" dentro una pagina chiara.

### 4.2 Proposta
Stessa grammatica visiva dell'app ristorante e dei modelli in `documentazione/Modelli_schermate/html`.
**Senza** rimuovere o rinominare ID e **senza** cambiare il tipo dei controlli: la logica della Root non cambia.

1. **Componenti comuni**
   - drawable mancanti copiati dall'app;
   - **interruttore a pillola** per le CheckBox (restano CheckBox, cambia solo il disegno);
   - chip a segmenti per le scelte esclusive;
   - badge a pillola;
   - stili di testo e pulsanti riutilizzabili (pieno / delineato, 48dp, raggio 12);
   - metodi `StileUi` per le righe di impostazione.
2. **Header unico**: titolo che cambia con la pagina, sottotitolo `Online · Root · <cliente>`, pallino tondo, breadcrumb sobrio senza emoji. La barra memoria compare solo in Home e nelle pagine di un cliente, su una riga.
3. **Home**: card allineate in alto; una sola card "principale" blu (*Ristoranti clienti*) e due card bianche (*Cloud APK*, *Sistema e log*) con icona su sfondo tenue.
4. **Moduli**
   - accordion che si allungano senza scroll interno;
   - header con icona, titolo breve e contatore *"3 di 5 attivi"*;
   - ogni opzione diventa una riga con titolo, descrizione di una riga e interruttore;
   - le `ℹ️` diventano piccole icone grigie;
   - reparti e smistamento diventano segmenti;
   - fasce orarie nei riquadri Pranzo/Cena come nell'app.
5. **Cloud APK**
   - righe cliente in un'unica card con divisori e icona condividi grigia;
   - "Solo test / Tutti / Nessuno" come segmenti;
   - barra fissa in basso con **AVVIA BUILD (n)**.
6. **Sistema e log**: log su fondo chiaro con testo scuro monospazio; "Copia" e "Svuota" come pulsanti delineati.
7. **Dashboard cliente e Impostazioni**: card bianche in griglia 2×2 e lista raggruppata con righe da 54dp e chevron, come `ImpostazioniNuove.html`.
8. **JSON/Licenza**: stato della licenza grande a pillola (verde o rosso), con la sola azione utile in base allo stato.
9. **Password, Telefoni, Stampanti, Menu, CSV**: allineati a `DispositiviNuovi.html` e `ImportaCsvNuovo.html`. Nel menu i chip delle sezioni restano sincronizzati con lo Spinner nascosto.
10. **Dialog native residue** e badge rettangolari convertiti in `StileUi`.
11. **Divisione del layout gigante** in file più piccoli con `<include>`, uno per pagina, mantenendo gli stessi ID.

Anteprima della nuova Home:
```
┌────────────────────────────────────┐
│ ● Online · Root                [Esci]│
│ Console Root                         │
│ ☁ Memoria 23% ▪▪▪▪▫▫▫▫              │
├────────────────────────────────────┤
│ ┌─[blu]──────────────────────────┐ │
│ │ [🍽]  Ristoranti clienti      › │ │
│ │       Moduli, licenze, menu     │ │
│ └────────────────────────────────┘ │
│ ┌─[bianco]───────────────────────┐ │
│ │ [🚀]  Cloud APK e rilascio    › │ │
│ ├────────────────────────────────┤ │
│ │ [⚙]  Sistema e log           › │ │
│ └────────────────────────────────┘ │
└────────────────────────────────────┘
```
Anteprima della pagina Moduli:
```
┌ < Moduli · Trattoria Rossi ────────┐
│ ┌────────────────────────────────┐ │
│ │ [🏢] Reparti        2/3 attivi ⌄│ │
│ │ [Cucina][Griglia][▣ Entrambi]  │ │
│ │ [ ] + Reparto Pizza            │ │
│ │ Schermo cucina           (○  ) │ │
│ │ Stampante cucina         (  ●) │ │
│ └────────────────────────────────┘ │
│ ┌ [💶] Cassa          1/1 attivi › ┐│
│ ┌ [🗂] Sezioni menu      14/19   › ┐│
├────────────────────────────────────┤
│ [ INDIETRO ]    [  SALVA MODULI  ] │
└────────────────────────────────────┘
```
Ordine di lavoro: componenti comuni → header → Home, Login, Dashboard, Impostazioni → **Moduli** (il miglioramento più visibile) → Cloud e Sistema → pagine minori → dialog.
Stima: circa 8 giorni di lavoro, divisi in più consegne che puoi provare una alla volta.

---

## Fase 5 — Reparti generici + Reparto Pizza ⏳ *(approvato)*

### 5.1 Come funziona oggi
- La Root sceglie `modalitaReparto` tra **Solo Cucina**, **Solo Griglia** ed **Entrambi**.
- Ogni voce del menu ha due interruttori: *Va in cucina* e *Va alla griglia*.
- Con *Entrambi* esistono 4 regole di smistamento (una sola attiva):
  1. tutto a entrambi con etichetta;
  2. reparti unificati;
  3. l'extra segue il piatto principale;
  4. ai reparti di competenza.
- Tutto il codice ragiona a **due vie** (un `boolean`: false = Cucina, true = Griglia). Ci sono circa 430 punti nell'app e 190 nella Root, 45 confronti con le stringhe `SOLO_*`/`ENTRAMBI` e il failover delle stampanti scritto a mano per 2 stampanti.
- **Aggiungere la Pizza come terzo ramo "copiato" è il modo più sicuro per creare regressioni.**

### 5.2 Proposta tecnica (zero regressioni)
1. **Prima un "refactoring a parità di comportamento"**:
   - introduco un elenco di reparti (`Reparto`: CUCINA, GRIGLIA, PIZZA), con chiave della stampante, nodo eseguiti, etichetta, sigla e icona;
   - i metodi di smistamento accettano un `Reparto` invece del `boolean`;
   - i vecchi metodi restano come "ponte", così nulla cambia per Cucina e Griglia.
   - Questo passo **non cambia nessun comportamento visibile**: lo verifichiamo sul test prima di aggiungere la Pizza.
2. **Poi la Pizza, spenta di default.** Tutti i campi nuovi partono a `false`: un cliente che non attiva la Pizza **non vede alcuna differenza**.

### 5.3 Come si configura (Root → Moduli → Reparti)
Configurazione confermata da te:
- **Scelta principale** (come oggi più un'opzione): `Solo Cucina` · `Solo Griglia` · `Cucina + Griglia` · **`Solo Pizza`** (per una pizzeria senza cucina né griglia).
- **Interruttore aggiuntivo "+ Reparto Pizza"**: si aggiunge a quanto scelto sopra, quindi Cucina + Pizza, Griglia + Pizza oppure Cucina + Griglia + Pizza. Con "Solo Pizza" è già attivo e non si può spegnere.
- Per il Reparto Pizza, come per gli altri:
  - **Schermo Pizza**, sì o no;
  - **Stampante Pizza**, sì o no;
  - **Raggruppa piatti uguali in stampa**.
- **Le 4 regole di smistamento attuali restano per la coppia Cucina/Griglia.** La Pizza riceve **solo** le voci che hanno l'interruttore *Va al reparto pizza* acceso, con i loro extra.
  - La pizzeria **non** riceve copia di tutta la comanda (opzione non prevista).

### 5.4 Cosa cambia nell'app ristorante
- **Menu (Configurazione)**:
  - nuovo interruttore **"Va al reparto pizza"** su piatti e ingredienti, visibile solo se la Pizza è attiva;
  - per le voci della sezione **Pizze** è acceso di default (e Cucina/Griglia spenti);
  - per gli ingredienti è spento di default.
- **Migrazione facoltativa dalla Root**: pulsante *"Invia alla pizzeria tutte le voci della sezione Pizze"* per i listini già caricati.
- **Comanda e stampa**: le pizze vanno in pizzeria. Le etichette di reparto diventano `CUC`, `GRI`, `PIZ` e le combinazioni, verificate per stare in 32 colonne sui 58mm.
- **Stampanti**: nuova card **Stampante Pizza** (Bluetooth, Wi-Fi o normale; 58/80mm; prova di stampa) e nuovo nodo `stampanti/pizza`. La Cassaforte IP della Root ottiene il campo `backupIpPizza`.
- **Schermo Pizza**: stesso monitor di Cucina/Griglia, con titolo e colore propri e nodo `pizza_eseguiti`. La Cassa lo ripulisce alla chiusura del tavolo e il reset totale lo cancella.
- **Login "Preparazione"**: resta un unico ruolo con **un'unica password** (confermato). Dopo il login compaiono le card degli schermi attivi: Cucina, Griglia, **Pizza**.
- **Import CSV** (app e Root): nuova colonna `INVIA_PIZZA` **in fondo**, così i file esistenti restano validi. Nella stessa occasione allineo il formato delle colonne tra app e Root, che oggi differisce.
- **Menu remoto nella Root**: interruttore "Va al reparto pizza".
- **Report**: nessun cambiamento.

### 5.5 Prove prima del rilascio
1. Cliente di test **senza** Pizza: comande, stampe e schermi identici a prima.
2. Ognuna delle 4 combinazioni (Solo Pizza, Cucina + Pizza, Griglia + Pizza, Cucina + Griglia + Pizza):
   - comanda con pizze, primi e grigliate;
   - extra e rettifiche;
   - stampa sul reparto giusto;
   - schermo giusto;
   - chiusura del conto con pulizia.

---

## Fase 6 — Stampanti affidabili ⏳ *(approvato; priorità alle stampanti di rete con IP statico)*

### 6.1 Come funziona oggi
1. Il cameriere preme **INVIA**: l'app **prima stampa e solo dopo salva l'ordine** su Firebase.
2. Prima e dopo la stampa interroga i sensori della stampante (comandi ESC/POS `DLE EOT`): carta, coperchio, errori.
3. Se c'è un errore compare una finestra con **Annulla (Resta da inviare)**, **Riprova** o **Forza invio senza stampa**.
4. Con Cucina e Griglia attive c'è un "backup": se una stampante fallisce, si stampa sull'altra.

### 6.2 Problemi trovati, dal più grave
1. **Se la stampa fallisce e il cameriere preme Annulla, l'ordine NON viene salvato**: non arriva né su carta né **sullo schermo cucina**, e resta solo nel telefono del cameriere. È esattamente il caso che vuoi evitare.
2. **Schermata bloccata per sempre** ("caricamento" infinito) in alcuni casi:
   - stampante Wi-Fi senza indirizzo;
   - tipo di stampante sconosciuto;
   - anteprima di stampa chiusa con il tasto Indietro.
3. **Bug `SISTEMA_ANDROID`**: la pagina Stampanti salva `SISTEMA_ANDROID`, mentre il codice di stampa controlla `SISTEMA`. Per una stampante "normale" senza IP l'app prova a collegarsi a un indirizzo che non esiste e **fallisce sempre**.
4. **Stampe doppie**: con stampe in sequenza, se la cucina stampa e la griglia fallisce, al nuovo INVIA la cucina ristampa tutto.
5. **Piatti griglia persi nel backup**: se cucina va e griglia no, l'ordine viene confermato con un messaggio di successo, ma le grigliate non escono da nessuna parte.
6. **Falsi "OK"**:
   - stampante che non risponde ai comandi di stato considerata funzionante;
   - "Forza invio" registrato come "stampato";
   - stampante non configurata = successo silenzioso.
7. **Controllo stato fragile**:
   - attesa di soli 250ms;
   - nessuna verifica che la risposta sia valida;
   - controllo finale troppo presto per accorgersi del fine carta;
   - "quasi finita la carta" non letto;
   - su stampanti normali/laser i comandi di stato possono stamparsi come caratteri strani.
8. **Bluetooth**:
   - nessun limite di tempo alla connessione (fino a 12 secondi di attesa);
   - nessun tentativo alternativo;
   - permesso Bluetooth richiesto solo sul telefono del Titolare: sugli altri telefoni la stampa fallisce con un messaggio generico.
9. **Lentezza**: a ogni stampa l'app riscarica tutte le impostazioni, loghi e QR compresi, e senza Internet la stampa locale si blocca.
10. **Due telefoni sulla stessa stampante Wi-Fi nello stesso momento**: molte stampanti accettano una sola connessione alla volta, quindi errori casuali.
11. **Caratteri**: `€` diventa "EUR", `à` diventa "a'" e le maiuscole accentate spariscono.
12. **Errori di stampa**: finestre native in sequenza (fino a 3 per un solo invio), con etichette poco chiare.

### 6.3 Proposta

**A. Quando la stampa non riesce: messaggio a video con la soluzione e scelta dell'operatore** *(come richiesto da te)*

1. Premendo **INVIA**, l'ordine viene **salvato subito** su Firebase e compare sugli schermi di reparto, se presenti. Resta segnato "stampa in corso" finché la stampa non è confermata. Così l'ordine non si perde mai, nemmeno se il telefono si spegne o l'app si chiude durante la stampa.
2. Se la stampa riesce, la riga diventa "stampata" e tutto procede come oggi.
3. Se la stampa **non riesce per qualsiasi motivo**, compare a tutto schermo una finestra moderna (`StileUi`). Non si chiude toccando fuori o con il tasto Indietro, quindi l'operatore **deve** scegliere. La finestra contiene:
   - **quale stampante** non ha stampato (es. *"Stampante CUCINA — Tavolo 5, Aggiornamento 2"*);
   - **il motivo**, scritto in modo semplice;
   - **cosa fare per risolvere**, passo passo, in base al motivo (tabella sotto);
   - i pulsanti:
     - **🔄 RIPROVA**: si usa dopo aver sistemato il problema;
     - **🖨️ STAMPA SU ALTRA STAMPANTE**: compare solo se esiste un'altra stampante attiva e mostra l'elenco (es. Griglia, Pizza, Cassa). La stampa esce con l'intestazione *"CUCINA → stampato su GRIGLIA"*;
     - **✍️ PROSEGUI SENZA STAMPARE**: chiede una conferma esplicita: *"La comanda NON è stata stampata in CUCINA. Confermi di proseguire? Dovrai comunicarla o trascriverla a penna."* → **SÌ, PROSEGUO** / **NO, TORNA INDIETRO**.
4. Con **Prosegui senza stampare**:
   - l'ordine resta inviato e visibile sugli schermi;
   - la stampa mancata finisce nella **coda di ristampa** (punto C), così si può stampare quando la stampante torna a funzionare;
   - viene registrato **chi** ha scelto di proseguire, **quando** e **per quale stampante** (nome del collaboratore e telefono). Il Titolare lo vede nella coda di ristampa e nel log.
   - Per comodità la finestra mostra anche il **testo della comanda** da trascrivere a penna, con il pulsante **📋 Mostra comanda da trascrivere**.
5. Se ci sono più stampanti in errore nello stesso invio (es. Cucina e Pizza), si vede **una sola finestra** con l'elenco delle stampanti e i pulsanti per ciascuna, non più finestre una dopo l'altra.
6. In nessun caso la schermata resta bloccata in caricamento: se una stampante non risponde entro 20 secondi, compare la finestra di errore con il motivo *"La stampante non risponde"*.

**Messaggi di risoluzione per motivo** (testi definitivi da rivedere insieme):

| Motivo rilevato | Cosa vede l'operatore |
|---|---|
| Carta finita | "Carta finita. 1) Apri il coperchio. 2) Inserisci un rotolo nuovo con la carta che esce dal basso verso di te. 3) Chiudi il coperchio fino al clic. 4) Premi RIPROVA." |
| Carta in esaurimento (la stampa è uscita) | Avviso giallo non bloccante: "La carta della stampante CUCINA sta finendo: prepara un rotolo." |
| Coperchio aperto | "Il coperchio della stampante è aperto. Chiudilo premendo fino al clic e premi RIPROVA." |
| Stampante spenta o non raggiungibile (Wi-Fi) | "La stampante non risponde. 1) Controlla che sia accesa (luce verde). 2) Controlla che il telefono sia collegato al Wi-Fi del locale e non ai dati mobili. 3) Spegni e riaccendi la stampante, attendi 30 secondi. 4) Premi RIPROVA." |
| Bluetooth spento sul telefono | "Il Bluetooth di questo telefono è spento. Attivalo dalla tendina in alto e premi RIPROVA." [pulsante **Attiva Bluetooth**] |
| Stampante Bluetooth non abbinata a questo telefono | "Questo telefono non è abbinato alla stampante. Vai in Impostazioni → Bluetooth → cerca la stampante → abbina (PIN di solito 0000 o 1234). Poi premi RIPROVA." [pulsante **Apri impostazioni Bluetooth**] |
| Permesso Bluetooth mancante | "L'app non ha il permesso di usare il Bluetooth su questo telefono." [pulsante **Concedi permesso**] |
| Stampante Bluetooth fuori portata | "La stampante è troppo lontana o spenta. Avvicinati e controlla che sia accesa, poi premi RIPROVA." |
| Stampante occupata (sta stampando per un altro telefono) | Nuovo tentativo automatico dopo 2 secondi; se fallisce ancora: "La stampante è occupata. Attendi qualche secondo e premi RIPROVA." |
| Errore interno della stampante (surriscaldamento, taglierina) | "La stampante segnala un errore. Spegnila, attendi 10 secondi, riaccendila e premi RIPROVA." |
| Stampante in pausa (impostata dal Titolare) | Nessuna finestra: banner giallo "Stampante CUCINA in pausa: la comanda è sugli schermi e nella coda di ristampa." |
| Stampante non configurata | "Nessuna stampante CUCINA configurata. Avvisa il Titolare." |
| Motivo sconosciuto | "La stampa non è riuscita (motivo non riconosciuto). Prova a spegnere e riaccendere la stampante e premi RIPROVA." |

**B. Stato di ogni stampante: ATTIVA · IN PAUSA · DEVIATA**

| Stato | Cosa succede |
|---|---|
| **Attiva** | Stampa normalmente |
| **In pausa** (es. carta finita) | Non prova nemmeno a stampare e **non dà errori**. Le comande vanno sullo schermo e in coda di ristampa; in Comanda compare un banner giallo *"Stampante CUCINA in pausa"* |
| **Deviata** | Le stampe di quel reparto escono su un'altra stampante scelta (es. Cucina → Griglia), con l'intestazione *"CUCINA → stampato su GRIGLIA"* |

- **Dove si cambia**: dal Titolare nella pagina Stampanti (3 pulsanti a segmento più la scelta della stampante di destinazione) e con un **tasto rapido** nell'header delle schermate, visibile solo quando è collegato il Titolare.
  - Il tasto rapido è usabile **solo dal Titolare** (confermato). Comanda e Preparazione vedono lo stato ma non possono cambiarlo.
- **Dove si salva**: in `stampanti/<reparto>`, con i campi `stato`, `deviaVerso`, `motivo`, `chi`, `quando`. Le stampanti esistenti senza questi campi valgono "Attiva": nessuna regressione.
- Ogni cambio di stato viene registrato nel log diagnostico.

**C. Coda di ristampa** (nodo nuovo `stampe_in_attesa`)
- Contiene le stampe non uscite (per pausa, errore o deviazione fallita), con tavolo, reparto, orario e numero di tentativi.
- Si vede in Comanda, sugli schermi di reparto e per il Titolare, con i pulsanti **Ristampa** e **Ristampa tutte**.
- Quando la stampante torna OK, compare *"Carta OK: 3 stampe in attesa → Ristampa?"*.
- La ristampa è sempre confermata, mai automatica, per evitare doppioni, e porta l'intestazione *"RISTAMPA delle hh:mm"*.
- La coda di un tavolo si pulisce alla chiusura del conto.

**D. Salute della stampante in tempo reale**
- Pallino nell'header di Comanda, degli schermi di reparto e nella pagina Stampanti:
  - 🟢 OK;
  - 🟡 carta in esaurimento;
  - 🔴 senza carta / coperchio aperto / non raggiungibile;
  - ⚪ stato sconosciuto o dato vecchio.
- Un solo telefono (Cassa o il primo schermo di reparto acceso) interroga le stampanti ogni 30–60 secondi **senza stampare** e salva lo stato su Firebase. Lo aggiornano anche gli esiti delle stampe reali.

**E. Controllo più robusto**
- Una stampa alla volta per stampante sullo stesso telefono (coda interna) e nuovo tentativo dopo 1 e 3 secondi solo se la connessione fallisce, **mai** dopo dati già inviati, per non duplicare.
- Risposte di stato validate. "Nessuna risposta" = **sconosciuto**, non "OK": si stampa comunque, ma risulta "non verificata".
- Controllo finale proporzionale alla lunghezza della stampa, con lettura di "carta in esaurimento".
- Opzione *"La stampante supporta il controllo stato"*, rilevata in automatico con la stampa di prova; per stampanti normali e laser i comandi vengono disattivati.
- Chiusura corretta della connessione Wi-Fi, per non troncare la fine dello scontrino.
- **Bluetooth**:
  - limite di 8 secondi;
  - metodo di connessione alternativo;
  - controllo del permesso su **ogni** telefono con messaggio chiaro (*"Manca il permesso Bluetooth su questo telefono"*);
  - nota nella pagina Stampanti: *"abbina la stampante su ogni telefono che stampa"*.
- Impostazioni e stampanti lette dalla memoria già sincronizzata, senza riscaricare loghi e QR a ogni stampa.
- **Caratteri italiani**: tabella caratteri PC858 con `€` e lettere accentate, e ripiego sull'ASCII attuale per le stampanti che non la supportano.
- Logo ridimensionato alla carta e immagini inviate a blocchi, per non saturare le stampanti economiche.
- Correzione di `SISTEMA_ANDROID` e del filtro reparto sbagliato nelle stampe di backup.
- La **cassa** con stampante in pausa offre subito *Condividi / PDF*.

**F. Stampanti di rete con IP statico (caso principale)** *(richiesta tua: devono funzionare soprattutto così)*

Le stampanti termiche collegate al router del locale, via cavo di rete o Wi-Fi, con un **indirizzo IP fisso** (es. `192.168.1.50`) sono il collegamento più affidabile e quello che rendiamo prioritario. L'app stampa con il protocollo standard *RAW / porta 9100*.

🤖 **Modifiche al codice**
1. **Configurazione nella pagina Stampanti**:
   - campo IP con controllo del formato: niente spazi, 4 numeri da 0 a 255;
   - campo **porta** modificabile (default `9100`);
   - blocco di indirizzi non validi come `0.0.0.0` o `localhost`;
   - avviso se l'IP non è nella stessa rete del telefono (es. telefono su `192.168.0.x` e stampante su `192.168.1.x`).
2. **Pulsante "Prova connessione"**, separato dalla stampa di prova. Mostra un risultato chiaro:
   - ✅ raggiungibile, con il tempo di risposta;
   - ✅ stato della carta;
   - ❌ non raggiungibile, con i passi per risolvere.
3. **Pulsante "Cerca stampanti in rete"**: l'app cerca nella rete del locale i dispositivi con la porta 9100 aperta e li propone, così non devi digitare l'IP a mano.
4. **Stampa sempre attraverso il Wi-Fi del locale.** Se il Wi-Fi del ristorante non ha Internet o ce l'ha lenta, Android tende a usare i **dati mobili** e la stampante diventa "irraggiungibile". L'app collega la stampa **esplicitamente alla rete Wi-Fi**: la stampante funziona anche con Internet assente.
5. **La stampa non dipende da Internet né da Firebase.** L'indirizzo della stampante e le impostazioni sono salvati sul telefono, quindi con Internet assente la comanda viene stampata lo stesso; l'ordine raggiunge Firebase appena torna la rete (cache locale, Fase 2.13).
6. **Stampante "addormentata"**: molte stampanti di rete vanno in risparmio energetico e rifiutano il primo tentativo. Per questo l'app prova la connessione fino a 3 volte (dopo 1 e 3 secondi) prima di segnalare l'errore, sempre **senza** duplicare la stampa.
7. **Più telefoni sulla stessa stampante**: se la stampante è occupata con un altro telefono, l'app attende e riprova in automatico invece di dare subito errore.
8. **Fine stampa corretta**: l'app chiude la connessione solo dopo che la stampante ha ricevuto tutto, così lo scontrino non viene tagliato a metà.
9. **IP cambiato**: se una stampante che funzionava diventa irraggiungibile, il messaggio suggerisce di controllare se l'IP è cambiato (vedi sotto) e offre il pulsante **Cerca stampanti in rete**.
10. La **Cassaforte IP** della Root salva anche la porta, e il ripristino imposta tipo rete con la porta corretta.

👤 **Passi manuali: dare un IP fisso alla stampante** (una volta per stampante, presso il ristorante)

*Perché serve*: se l'IP non è fisso, il router può assegnare alla stampante un indirizzo diverso dopo uno spegnimento, e l'app non la trova più.

**Passo 1 — Stampare la pagina di configurazione** (per leggere IP e MAC della stampante)
1. Spegni la stampante.
2. Tieni premuto il tasto **FEED** (avanzamento carta) e, tenendolo premuto, **accendi** la stampante.
3. Rilascia FEED dopo 2–3 secondi: esce un foglio di autotest.
   - Se non esce nulla, cerca nel manuale la voce "self-test" o "autotest": su alcuni modelli c'è un tasto apposito sul retro. Puoi anche mandarmi marca e modello e ti dico come fare.
4. Sul foglio cerca e annota:
   - **IP Address** (es. `192.168.1.87`);
   - **MAC Address** (es. `00:11:62:AB:CD:EF`);
   - **DHCP**: Enabled o Disabled.

**Passo 2 — Scegli il metodo: prenotazione nel router (consigliato) oppure IP fisso nella stampante**

*Metodo A — Prenotazione DHCP nel router (consigliato: non si tocca la stampante)*
1. Collega un PC o il telefono al Wi-Fi del locale.
2. Apri il browser e vai all'indirizzo del router. Di solito è `192.168.1.1`, altrimenti `192.168.0.1` o `192.168.1.254`; è stampato sull'etichetta sotto il router.
   - FRITZ!Box: `http://fritz.box`.
3. Inserisci la password di amministrazione del router, che trovi sull'etichetta del router o che conosce il titolare o il tecnico.
4. Cerca la sezione chiamata in uno di questi modi:
   - **"Rete locale / LAN"** → **"DHCP"** → **"Indirizzi riservati"** / **"Assegnazione statica"** / **"DHCP Reservation"**;
   - su FRITZ!Box: **Rete domestica → Rete → Collegamenti di rete**, poi la matita accanto alla stampante e la spunta **"Assegna sempre a questo dispositivo di rete lo stesso indirizzo IPv4"**.
5. Seleziona la stampante dall'elenco dei dispositivi, riconoscendola dal **MAC Address** annotato. Se non c'è, aggiungi una nuova regola scrivendo MAC e IP.
6. Come IP usa quello attuale della stampante, oppure uno "alto" (es. `192.168.1.200`).
7. Salva o applica.
8. Spegni e riaccendi la stampante, poi ristampa l'autotest (Passo 1) e verifica che l'IP sia quello scelto.

*Metodo B — IP fisso impostato nella stampante* (se non hai accesso al router)
1. Dal PC collegato alla stessa rete apri il browser e scrivi l'IP della stampante (es. `http://192.168.1.87`). Molte stampanti hanno una pagina di configurazione.
   - Se non ce l'hanno, usa il programma del produttore (es. "TM Utility" per Epson): te lo indico io in base al modello.
2. Nella sezione **Network / TCP/IP**:
   1. imposta **DHCP = Disabled** (o "Manual/Static");
   2. **IP Address** = un indirizzo **fuori** dalla zona che il router assegna automaticamente (es. `192.168.1.200`). Se hai dubbi, mandami una foto della pagina del router e ti dico quale usare;
   3. **Subnet Mask** = `255.255.255.0`;
   4. **Gateway** = l'indirizzo del router (es. `192.168.1.1`).
3. Salva e riavvia la stampante, poi ristampa l'autotest per verificare.

**Passo 3 — Controlli sulla rete del locale**
1. I telefoni del personale devono essere collegati alla **stessa rete** della stampante. La rete **"Ospiti" / "Guest"** del router di solito **isola** i dispositivi e impedisce la stampa: non usarla per i telefoni di servizio.
2. Nel router l'eventuale opzione **"Isolamento client" / "AP isolation"** deve essere **disattivata** per la rete del personale.
3. Se nel locale ci sono più router o ripetitori, verifica che stampante e telefoni risultino nella stessa rete: l'IP deve iniziare con gli stessi tre numeri (es. `192.168.1.`).

**Passo 4 — Configurare la stampante nell'app**
1. Sul telefono del Titolare apri **Stampanti** → card del reparto (Cucina, Griglia, Pizza o Cassa) → tipo **Rete (IP)**.
2. Inserisci l'IP fisso e la porta `9100`, oppure usa **Cerca stampanti in rete**.
3. Premi **Prova connessione**: deve dare ✅ raggiungibile.
4. Premi **Stampa di prova**: deve uscire il foglio di prova.
5. Ripeti la **Prova connessione** da **ogni** telefono che stamperà (camerieri, cassa).
6. Nella Root salva gli IP nella **Cassaforte** (Appendice A, punto 11).

---

## Fase 7 — Nuova vista "Piatti comuni" ⏳ *(approvato: Banco produzione + Chiama portata)*

### 7.0 In parole semplici
Sullo schermo di Cucina, Griglia e Pizza la scheda **"Piatti comuni"** serve a dire al cuoco: *"Questi piatti uguali li puoi preparare tutti insieme, anche se sono di tavoli diversi"*.

Esempio: alle 20:30 il tavolo 3 ha ordinato 2 carbonara, il tavolo 7 una carbonara, il tavolo 12 tre carbonara (di cui una senza guanciale).
- **Oggi** la scheda mostra una scritta tipo `6 × Carbonara` con sotto un elenco di righe da leggere. Il cuoco deve fare a mente il conto di quante sono "normali" e quante "senza guanciale", non vede da quanto aspettano i tavoli e, per segnarle fatte, deve tornare tavolo per tavolo.
- **Con il "Banco produzione"** la stessa scheda diventa una **lista di cose da cucinare**. Per ogni piatto c'è una card grande con:
  - **6 Carbonara**: **5 normali**, **1 senza guanciale**, già contate;
  - i bollini dei tavoli con i minuti di attesa colorati (T12 da 23 minuti in rosso, T3 da 14 in arancione, T7 da 4 in verde);
  - in cima le card dei piatti che aspettano da più tempo;
  - un pulsante **"✔ FATTE"** che segna fatte in un colpo solo le carbonara di tutti i tavoli, partendo dal tavolo che aspetta da più tempo.
- **Filtro "Da fare ora"**: mostra solo i piatti della portata che deve uscire adesso. Se il tavolo 12 sta ancora aspettando gli antipasti, le sue carbonara non vengono contate tra quelle da fare subito, così il cuoco non le butta in pentola troppo presto.

**"Chiama portata"** è un'aggiunta facoltativa per la sala. Oggi l'app non sa quando il cameriere vuole che esca la portata successiva: la "portata da fare ora" la deduce da sola (è la prima portata non ancora segnata fatta dalla cucina).
Con "Chiama portata", in Comanda sul tavolo compare un pulsante tipo **"📣 Chiama i primi"**. Il cameriere lo preme quando il tavolo ha finito gli antipasti, e sullo schermo della cucina le carbonara di quel tavolo diventano "da fare ora" e lampeggiano.
- È utile se la cucina **non** segna con costanza i piatti come fatti.
- Se invece la cucina li segna sempre, non serve.

### 7.1 Come funziona oggi e perché non aiuta il cuoco
- **Il numero mescola le portate.** "6 × Carbonara" somma tutte le portate in coda (da P1 a P6) di tutti gli invii: il cuoco rischia di cucinare in anticipo piatti di tavoli che stanno ancora mangiando l'antipasto.
- **Le variazioni sono nascoste nel totale.** Non dice quante sono "normali" e quante "senza guanciale": bisogna leggere le righe e fare il conto a mano.
- **Mancano i tempi e l'ordine è casuale.** Non ci sono minuti d'attesa né semaforo, e l'ordine è alfabetico per tavolo (T10 prima di T2).
- **Non indica cosa preparare adesso.**
- **È solo da leggere.** Per segnare i piatti fatti bisogna tornare a "Per tavolo" e spuntarli tavolo per tavolo.
- **Mancano informazioni.** Grammi delle carni, rettifiche e note dell'invio non compaiono.

### 7.2 Proposta consigliata: "Banco produzione"
Una card per piatto, ordinata per **urgenza**: prima il tavolo che aspetta da più tempo, poi la priorità.
```
┌──────────────────────────────────────────┐
│ ‹  Cucina                 14 porz · 5 tav │
│ [Per tavolo][■ Produzione][Storico]       │
│ ( ● Da fare ora )  (  Tutte  )            │
├──────────────────────────────────────────┤
│▌6 × CARBONARA                    P2  23′  │  barra a sinistra = colore attesa
│▌ ████████░░░░  2/8 fatte                  │
│▌ 4  normali                               │
│▌ 2  senza guanciale                       │  variazioni in giallo
│▌ [T12 23′🔴×3] [T3 14′🟠×2] [T7 4′🟢×1]  │  chip tavolo con attesa
│▌  [ − ]  4  [ + ]     [ ✔ FATTE 4 ]       │
├──────────────────────────────────────────┤
│▌3 × TAGLIERE MISTO               P1  12′  │
│▌ 3 normali                                │
│▌ [T20 12′🟠×2] [T4 4′🟢×1]  [✔ FATTE 3]   │
└──────────────────────────────────────────┘
```
- **Numero grande = porzioni da fare**, già **diviso per variazione** (4 normali, 2 senza guanciale). I grammi delle carni a peso sono sempre visibili.
- **Chip dei tavoli** con minuti e colore di attesa (verde < 10′, ambra 10–20′, rosso > 20′). Toccando un chip si va a quel tavolo.
- **Filtro "Da fare ora"**: per ogni tavolo mostra solo la portata con la priorità più bassa ancora da preparare (la portata "in uscita"). **"Tutte"** mostra anche le portate successive, in grigio con la scritta *"dopo P1"*.
- **Un tocco per segnare N porzioni fatte**, partendo dai tavoli più vecchi, con conferma moderna e possibilità di ripristino dallo Storico. Nella prima versione si segna per gruppi interi (es. tutte le carbonara del T12); nella seconda anche porzioni parziali.
- Raggruppamento per **nome + sezione**, così due voci con la stessa abbreviazione non si confondono.
- Aggiornamento automatico ogni 30 secondi, come la vista per tavolo.
- Vale per gli schermi **Cucina, Griglia e Pizza**.

### 7.3 Alternativa per tablet in orizzontale: "Corsie per portata"
Tre colonne **ADESSO · PROSSIMA · IN CODA**. Dentro ogni colonna i piatti sono raggruppati per fasce di 10 minuti di invio, con le spunte e **SEGNA FATTI** in basso. Su telefono le colonne diventano sezioni apribili. È più ricca ma più complessa: la propongo come evoluzione dopo il Banco produzione.

### 7.4 Evoluzione facoltativa: "Chiama portata" dalla sala
Oggi l'app non sa quale portata il cameriere vuole far uscire. Calcolo la "portata in uscita" come la priorità più bassa ancora da fare: funziona, ma se la sala ha servito gli antipasti e la cucina non li ha segnati, i primi non compaiono in "Da fare ora".
Proposta: in Comanda un pulsante **"Chiama P2"** sul tavolo. La cucina vede la portata richiesta e il tavolo lampeggia (spiegazione semplice al punto 7.0).
✅ Approvato: si fa in questa fase, dopo il Banco produzione.

---

## Fase 8 — Prestazioni e consumi ⏳
Obiettivo: app più veloci e traffico ben dentro i 10 GB/mese gratuiti per database.
1. **Report comande**: oggi l'intero `report_comande` viene scaricato a ogni piatto aggiunto. Diventerà una scrittura diretta; la pulizia oltre 8 giorni verrà fatta una volta al giorno.
2. **Contatore memoria** (app e Root): diventa un calcolo **a richiesta**, con data dell'ultimo calcolo, invece di scaricare il database a ogni cambio pagina.
3. **Report**:
   - si leggono solo i giorni richiesti;
   - le copie identiche `storico` e `report_statistiche` vanno unificate;
   - ℹ️ **Formato delle date, in parole semplici**: lo storico dei conti è salvato in Firebase in "cartelle" con il nome del giorno, oggi scritto come `16-11-2026`. Firebase ordina queste cartelle **in ordine alfabetico**, non per data: `01-12-2026` (1° dicembre) viene prima di `16-11-2026` (16 novembre).
     - Per mostrare "le ultime 4 settimane", l'app oggi non può chiedere a Firebase "dammi dal giorno X al giorno Y". Deve **scaricare tutto lo storico** e scartare il resto: più passa il tempo, più è lento e più consuma i 10 GB/mese gratuiti.
     - Scrivendo le date come `2026-11-16` (anno-mese-giorno), l'ordine alfabetico coincide con quello cronologico e l'app scarica **solo i giorni che servono**.
     - Ora non ci sono clienti, quindi il cambio non costa nulla. Più avanti servirebbe convertire i dati di ogni ristorante.
     - Per l'utente non cambia niente: le date si vedono sempre come `16/11/2026`.
     - ✅ **Approvato**: si fa in Fase 2, prima che ci siano dati di clienti reali, insieme alle altre modifiche ai dati.
4. **Immagini Base64**: loghi e QR escono da `impostazioni_app` e vanno in un nodo separato, letto solo da Cassa, Scontrino e Notifiche.
5. **Listener non rimossi** alla chiusura delle schermate: vengono staccati.
6. **Test di connettività della Root**: si usa `.info/connected` invece della chiamata REST non autenticata.
7. **Backup manuale**: pulsante nella Root *"Esporta backup cliente"* che salva tutto il database del cliente in un file JSON in `Download/`. Il piano Spark non ha backup automatici.

---

## Fase 9 — Pulizia e coerenza ⏳
1. **Dialog native residue**: conversione in `StileUi` (elenco in AGENTS.md §6.1).
2. **`FirebaseDatabase.getInstance()`**: sostituito con `getDbDinamico` in `ConfigurazioneScontiHelper` e `MainDispositiviHelper`.
3. **Root**:
   - `FileProvider` dichiarato;
   - eliminati `Uri.fromFile` e il workaround `StrictMode`;
   - permessi per Android 8–9.
4. **`network_security_config.xml`**: collegato al manifest oppure eliminato.
5. **OTA della Root**: un solo controllo (non due) e nessuna View statica che trattiene la memoria.
6. **Export "XLS" della Root**: oggi è un CSV con estensione sbagliata; va corretto.
7. **Codice dedicato a singoli clienti**: rimossi i default "bitonti"/"test" e l'alias `vitTest000`.
8. **Commenti di `config_cliente.properties`**: allineati (l'ID ammette maiuscole).
9. **ID cliente**: non viene più rigenerato quando si modificano nome o cognome di un cliente esistente.

---

## Fase 10 — Correzioni dal giro di prova del 21/11/2026 ✅ *(codice pronto il 21/11/2026, da provare)*
Fonte: `documentazione/bugsApp_E_Mod.docx`.
1. **Stampanti (app)**: la scritta "Caratteri accentati ed € (tabella PC858)" diventa "Stampa € e lettere accentate (à è ì ò ù)", con un pulsante ℹ️ che spiega quando spegnerla. La stampa di prova aggiunge la riga `Prova: € à è é ì ò ù`.
2. **Reparti (Root)**: i 4 pulsanti dei reparti passano in una griglia 2×2, così nessuna scritta viene tagliata.
3. **Sposta voci in pizzeria (Root)**: al posto di "Invia alla pizzeria le voci Pizze" compare l'elenco delle sezioni con il numero di voci. Pizze è già spuntata e si possono scegliere più sezioni.
4. **Pulizia report (app)**: la finestra spiega cosa cancella ogni scelta e l'azzeramento totale chiede una doppia conferma. *(La spunta "anche presenze e incassi" del 21/11 è stata tolta il 22/11: vedi punto 9.)*
5. **Coperto e Saletta (Menu e prezzi)**: niente più "+ Nuovo piatto". Al suo posto ci sono righe fisse (Coperto adulti, Coperto bambini, Saletta bambini) con l'avviso "non impostato" quando il prezzo manca. Le righe compaiono solo se l'opzione è attiva.
6. **Apri nuovo tavolo**: oltre agli adulti si inseriscono anche Bambini e "di cui in saletta", se attivi. La saletta non può superare i bambini.
7. **Gruppi di sezioni**: 🥤 Bevande (Bibite, Birre, Vini, Liquori), 🥟 Antipasti (Antipasti, Angolo gastronomico, Crudi), 🥩 Secondi (Secondi, Carni a peso).
   - Ogni gruppo si accende o spegne nella Root (Moduli).
   - Dove: in Comanda e in Cassa ("Aggiungi dal listino") compare una sola pillola. La pagina della sezione mostra in alto le sotto-schede per passare da una sezione all'altra.
   - Si cambia solo come si vedono le sezioni: il `tipo` delle voci, i reparti, le stampe, i report e il CSV restano identici.
   - Con il gruppo spento, o con una sola sezione attiva nel gruppo, l'app resta com'era.

**Seconda tornata (22/11/2026, stesso documento aggiornato):**

8. **Coperto e Saletta non sono piatti (Menu e prezzi)**: il modulo dice "Modifica coperto" / "Modifica saletta" (e "Nuova bevanda", "Modifica ingrediente"…) e il tasto "SALVA COPERTO" / "SALVA SALETTA" invece di "piatto".
9. **Storico conti e report separati**:
   - ogni conto chiuso è salvato in due copie identiche, `storico` (elenco dei conti) e `report_statistiche` (report);
   - **Pulizia archivi → Storico conti** cancella solo `storico`: prima cancellava anche `report_statistiche`, e quindi presenze, incassi, cibi e bevande di quei giorni. L'avviso giallo ora dice "Cancella solo l'elenco dei conti chiusi. I report non vengono toccati.";
   - **Pulizia archivi → Prenotazioni** cancella solo le prenotazioni (già prima);
   - **Report** calcola tutto (anche Presenze e Incassi) solo da `report_statistiche`, e non scarica più `storico`;
   - **Report → Pulizia memoria** cancella solo `report_statistiche` (tutti i dati dei report dei giorni scelti); tolta la spunta del punto 4, che toccava lo storico.
10. **Schermi dei reparti, "Per tavolo" in ordine di arrivo**: ogni invio (Ordine iniziale, Aggiornamento N) è una card a sé, ordinate dalla più vecchia in alto. Un'aggiunta arrivata dopo finisce sotto gli ordini più vecchi degli altri tavoli.
11. **Chiama portata, niente più "Altro"**: i piatti aggiunti dopo il primo invio hanno la sezione con `_AGG` (es. `PRIMO_AGG`) e il nome breve non la riconosceva. Ora ogni pulsante mostra la sezione giusta e, sotto, i piatti (es. "P2 · Primi (1 piatto)" / "carbonara").
12. **Chiamata sugli schermi**:
    - il 📣 va **solo** sui piatti della portata chiamata (prima: tutte le portate fino a quella chiamata). Le portate precedenti non ancora fatte restano "Da fare ora", senza 📣;
    - in "Per tavolo" compaiono una striscia arancione lampeggiante "📣 CHIAMATA P2 · ora · cameriere" sotto l'intestazione dell'invio e il badge "📣 Chiamata" sui piatti chiamati.

**Terza tornata (22/11/2026):**

13. **Smistamento con la Pizza** (Root → Moduli → Reparti e smistamento):
    - nuovo riquadro, visibile con "+ Reparto Pizza" insieme a Solo cucina, Solo griglia o Cucina + griglia (non con Solo pizza); campo `impostazioni_app/smistamentoPizza`;
    - **Pizza da sola** (`DA_SOLA`, predefinito e valore dei clienti esistenti): come prima;
    - **La pizzeria vede tutto** (`VEDE_TUTTO`): la Pizza riceve anche le righe che vanno in Cucina o Griglia, con l'etichetta del reparto; Cucina e Griglia non ricevono pizze;
    - **Tutti vedono tutto** (`TUTTI_TUTTO`): in più Cucina e Griglia (se previste) ricevono le pizze, con le loro aggiunte;
    - le righe senza reparto (bevande, voci di sala) non arrivano a nessuno; tra Cucina e Griglia restano le 4 regole di "Smistamento ordini";
    - vale per schermi, stampe, coda di ristampa, Produzione e Chiama portata (tutti passano da `ComandaHelper.deveAndareNelReparto`); ogni reparto segna fatte le voci solo sul proprio schermo (`<reparto>_eseguiti`).
14. **Root, "Rimani connesso"** nel login (spento di default): se acceso, alla riapertura la Root riusa la sessione di Firebase Authentication ed entra senza credenziali. La password non viene salvata; vale solo per l'accesso con email. **Esci** chiude la sessione e spegne l'opzione.
15. **📣 Chiamata piatti dalla sala** (23/11/2026):
    - Root → Moduli → Reparti e smistamento → riquadro **Chiamata piatti dalla sala**: `chiamataSuSchermi` (predefinito acceso, usabile solo con almeno uno schermo di reparto) e `chiamataInStampa` (predefinito spento, usabile solo con almeno una stampante di reparto). Con tutte e due spente il pulsante in Comanda non compare;
    - in Comanda "📣 Chiama portata o piatti": una portata intera (P1..P6) oppure **☑️ Scegli i singoli piatti** (solo i piatti non ancora fatti, divisi per invio; ogni riga è un pezzo);
    - ogni chiamata ha un numero progressivo per tavolo (1°, 2°…), che riparte con un nuovo ordine. `cucina_marcia/tavolo_N = {numero, priorita (0 = piatti scelti), ora, da, idOrdine, righe: {idRiga: numero}}`, scritto con una transazione (`ComandaChiamataInvioHelper`); le righe chiamate si sommano finché il conto non viene chiuso. Le chiamate vecchie (solo `priorita`) continuano a funzionare;
    - schermi: il 📣 va sui piatti in `righe`; la striscia mostra "📣 N° CHIAMATA · ora · nome" e il badge "📣 N° chiamata";
    - stampa (`ComandaInvioEStampaHelper.stampaChiamata`): ogni reparto con la stampante attiva riceve i piatti chiamati che gli arrivano con lo smistamento (`deveAndareNelReparto`, quindi anche "Tutto a entrambi", "Solo al reparto di competenza" e lo smistamento con la Pizza) e non ancora fatti in quel reparto. Formato uguale alla comanda (`costruisciCorpoRighe`, condiviso), con "N° CHIAMATA" e "TAVOLO N" in caratteri doppi (marcatore `[[GRANDE:…]]`, `GS ! 0x11`) e i piatti divisi per invio. Pausa, deviazione, finestra d'errore e coda di ristampa come per la comanda; lo stato di stampa delle righe non cambia.

**Quinta tornata (23/11/2026, documento `bugsApp_E_Mod.docx`):**

16. **Correzioni dopo il primo giro di prova**:
    - **Bevande**: in Comanda Bibite, Birre, Vini e Liquori non hanno più "± Ingrediente" (prima era esclusa solo `BEVANDA`); la Nota resta. Dolci invariati;
    - **Chiamata**: la lettura dei piatti fatti usava un prefisso senza `\uf8ff` e non trovava nulla, quindi elencava anche i piatti fatti. Corretto; ora un piatto non è più chiamabile se **almeno uno** dei reparti che lo ricevono l'ha segnato fatto (scelta del cliente; con "La pizzeria vede tutto" un fatto in pizzeria lo toglie dalla chiamata);
    - **Schermi, rettifiche**: la riga MODIFICATO mostra il piatto per intero (aggiunte, rimozioni, nota), sta subito sopra il piatto nuovo che la sostituisce e sparisce quando questo reparto ha fatto il piatto nuovo. Nuovo campo `RigaOrdine.idRigaSostituita` (scritto da `ComandaActivity.eseguiModificaPiattoGiaInviato`); per i tavoli vecchi il piatto nuovo è la riga successiva dello stesso invio (`CucinaEseguitiHelper.sostitutoDiretto/sostitutoFinale`). Se il piatto nuovo va a un altro reparto, la riga si comporta come un ELIMINATO;
    - **Schermi, eliminati**: la riga ELIMINATO ha la sua casella; SEGNA FATTI la toglie scrivendo la sua chiave in `<reparto>_eseguiti` (Storico "❌ … eliminato, visto", Ripristina funziona). Senza spunta sparisce quando l'invio è finito;
    - **Root, Sistema e log**: la card delle credenziali diventa **Password della console** con il solo **Cambia password** (`RootSicurezzaHelper.avviaCambioPassword`); il token GitHub si gestisce solo in Cloud APK. Il campo note della versione Root è nella finestra di **Compila su GitHub**;
    - **Root, Ristoranti clienti**: il ristorante si sceglie da una finestra moderna (`MainActivity.apriSceltaRistorante`, due righe per cliente); lo Spinner resta nascosto. **+ Nuovo cliente** resta solo in Cloud APK & Rilascio.
    - **Schermi, minuti di attesa**: `CucinaVistaHelper.calcolaMinutiAttesaDaOrarioInvio` usava solo l'ora dell'invio (HH:mm) e correggeva il giorno solo oltre 12 ore di differenza: un invio di ieri sera visto la mattina dopo dava un valore negativo, mostrato come "0 min". Ora la data si ricava dall'apertura del tavolo (`OrdineTavolo.timestamp`, se l'ora è prima dell'apertura è del giorno dopo); vale per Per tavolo, ordinamento e Produzione.

**Sesta tornata (24/11/2026):**

17. **Correzioni emerse riscrivendo le prove**:
    - **Solo cucina / Solo griglia / Solo pizza**: l'unico reparto riceve tutto ciò che si prepara (piatto o aggiunta con almeno un reparto acceso), non più solo le voci con il proprio interruttore; le voci di sala restano escluse; con "+ Reparto Pizza" le pizze vanno in pizzeria (`ComandaHelper.vaAUnRepartoDiPreparazione`, `deveAndareNelReparto`, `deveMostrareVariazioneInReparto`);
    - **Cucina e griglia unificate**: la Griglia non riceve più nulla; schermo e stampante della Griglia spariscono dall'app (`ImpostazioniAppConfig.isGrigliaUnificataInCucina`, `isSchermoReparto`, `isStampanteRepartoAbilitata`); testi della Root aggiornati;
    - **Grafici nei report** spento: niente barre né grafico a colonne nei report (restano i numeri). "Ingredienti del piatto" e "Rimozione ingredienti" restano con la logica di prima (campo Ingredienti e avviso sugli extra; controllo delle rimozioni non previste): corrette solo le frasi brevi nella Root, che dicevano altro;
    - **File in Download**: CHIUDI SERVIZIO e i modelli CSV/Excel dell'import menu ora salvano con MediaStore su Android 10+ (`DownloadFileHelper`), prima fallivano con "Errore";
    - **Invii senza rete**: ogni salvataggio del tavolo resta anche sul telefono (`SharedPreferences TavoliInSospeso`) finché Firebase non conferma; se l'app viene chiusa mentre è offline, al login successivo `TavoloSyncHelper.riprendiSalvataggiInSospeso` lo ripete con le solite regole (stessa revisione → scrive, diversa → unisce, tavolo chiuso → scarta).
    - Dal documento `bugsApp_E_Mod.docx` aggiornato: nella Root il riquadro della memoria mostra il nome del database per intero ("💾 Database della Console Root" / "💾 Database di <ristorante>"), una barra vera (`ProgressBar`, verde/gialla/rossa) e "X KB su 1024 MB (Y%) · calcolato il …"; nell'app, in Pulizia archivi, l'avviso in basso cambia con la linguetta (conti chiusi oppure prenotazioni passate). Prova 1.41;
    - Documenti: `operazioni_manuali.md` e `piano_test_completo.md` riscritti passo passo (procedure P1…P12); prova 1.40; aggiornati COM-08, COM-09 (descrizione), COM-20, COM-22, COM-23, RPT-06, CAS-14, NET-01 e il profilo C4.

**Settima tornata (28/11/2026):**

18. **Bug del documento `bugsApp_E_Mod.docx` del 28/11 e Magazzino**:
    - Password cambiata dal Titolare e rifiutata al Comanda (sia la vecchia sia la nuova) finché il Titolare non rientrava: al login l'app confrontava la password con la copia di `utenti_app` nella cache del telefono (con le regole chiuse `get()` ripiega sulla cache), che era vecchia. In modalità sicura ora decide solo il server (`MainAuthESicurezzaHelper.verificaPasswordEApriSessione` → `apriSessioneSulServer`). Prova 1.42, LOG-11;
    - "Solo schermi": all'invio compariva per qualche secondo la schermata "🖨️ VERIFICA E STAMPA IN CORSO". Ora compare solo se qualcosa va davvero in stampa (`ComandaInvioEStampaHelper.serveStampaPerInvio`); la scritta sulla rete lenta dice "Stampo adesso" solo in quel caso. In più: le stampe richieste a mano (preconto, storico, divisioni, ristampa della coda) verso una stampante spenta dalla Root non partono e mostrano "Stampante … disattivata dalla Console Root" (`StampanteHelper.stampaStoricaInterna`, `StampaCodaHelper`); la deviazione verso una stampante spenta dalla Root viene ignorata (`StampantiConfigHelper.risolvi`). Prova 1.43, COM-25;
    - **Magazzino** (nuovo): modulo Root `moduloMagazzino` (acceso di default) e interruttore del Titolare `magazzinoDisattivatoDaCliente` (riga "📦 Magazzino" nelle Impostazioni); card "📦 Magazzino" in Configurazione locale (`MagazzinoActivity`); nodo Firebase `magazzino` (`sogliaPredefinita`, `voci/<idElemento>/{monitorata, quantita, soglia}`), aggiunto a `database.rules.cliente.json` e al reset totale. `MagazzinoHelper`: colori e badge in Comanda (grigio, arancione sotto la soglia, rosso finito con avviso), scarico all'INVIA con `ServerValue.increment` solo della voce ordinata e degli ingredienti aggiunti con "+", restituzione su eliminazione/modifica dopo l'invio (campi nuovi `RigaOrdine.idElemento`, `RigaOrdine.magazzinoScalato`, `Variazione.idElemento`), domanda SÌ/NO in Cassa "Aggiungi dal listino". Prove 1.44–1.46, MAG-01…06;
    - ⚠️ Le regole Firebase del ristorante di prova vanno ripubblicate (F3.6 → F3.11, poi F3.18) e quelle di Gestione St James si pubblicano già con il nodo `magazzino` in F10.

19. **Pianta della sala** (nuova, 28/11): funzione del solo Titolare per preparare la sala, **senza collegamenti** con Comanda, Prenotazioni o tavoli aperti.
    - Modulo Root `moduloPiantaSala` (**spento** di default) e interruttore del Titolare `piantaSalaDisattivataDaCliente` (riga "🪑 Pianta della sala" nelle Impostazioni, insieme a quella del Magazzino in `MainFasceEBannerLiveHelper`); card "🪑 Pianta della sala" in Configurazione locale.
    - `PiantaSalaActivity` con 4 linguette: Sala (`PiantaSalaSalaTabHelper`: rettangolo principale + zone attaccate per angoli e nicchie, arredi fissi bancone/divanetto/colonna/porta/altro), Tavoli (`PiantaSalaTavoliTabHelper`: tipi con forma, misure, posti e quantità), Disponi (`PiantaSalaDisponiTabHelper` + `PiantaSalaView`: trascina, ruota con due dita, zoom, unione automatica in fila / a L / tavolata, separa, duplica, numero del tavolo, posti ±, sedie staccabili e ruotabili, doppio tocco = sedia in più, Annulla/Ripeti, linee delle distanze verdi/gialle/rosse), Salvate (`PiantaSalaSalvateTabHelper`: massimo 10, miniature, duplica, rinomina, elimina, immagine PNG da condividere su WhatsApp).
    - Calcoli in `PiantaSalaGeometria` (contorno delle pareti, sedie automatiche una ogni 60 cm, distanze, unione e separazione), disegno in `PiantaSalaDisegno`, dati in `PiantaSalaModello`. Nodo Firebase `pianta_sala` (`sala`, `tipi`, `disposizioni/<id>`), letto e scritto **solo dal Titolare** (aggiunto a `database.rules.cliente.json`).
    - Prove 1.47–1.49, PSA-01…06. Le regole Firebase del ristorante di prova vanno ripubblicate ancora una volta (F3.6 → F3.11).
    - **Divanetti** (28/11 sera): tipo "Divanetto" nella linguetta Tavoli (lunghezza, profondità, posti, quanti); in Disponi "+ Aggiungi" mette anche i divanetti (`PiantaSalaModello.Divanetto`, lista `divanetti` della disposizione). Avvicinato al lato di un tavolo si gira parallelo e si accosta a 5 cm (`PiantaSalaGeometria.agganciaDivanetto`); le sedie davanti spariscono e i suoi posti vanno al tavolo, divisi tra più tavoli staccati in base alla parte davanti a ciascuno (`aggiornaSedute`); da solo non conta. Segue il tavolo quando lo si sposta o lo si ruota. Anche il divanetto fisso della linguetta Sala ha i posti e vale come seduta se un tavolo ci è accostato. Divanetti ad angolo: in seguito. Prova 1.50, PSA-07.
    - **Distanze e metro** (29/11): l'oggetto selezionato (arredo in Sala; tavolo o divanetto in Disponi) mostra 4 quote blu verso pareti e oggetti più vicini, aggiornate durante il trascinamento (`PiantaSalaGeometria.quote`, `PiantaSalaDisegno.calcolaQuote`); nel pannello i 4 pulsanti ← → ↑ ↓ permettono di scrivere la distanza voluta e l'oggetto si sposta (`spostamentoPerDistanza`, `PiantaSalaUi.rigaQuote`); il tasto "📏 Misura" sopra le due piante misura tra due punti con aggancio a spigoli e pareti (`PiantaSalaView` modo metro, `agganciaPunto`). Prova 1.51, PSA-08.
20. **Documento bug del 01/12** (01/12/2026), tutto approvato:
    - **Pianta, Disponi rifatta** (`PiantaSalaDisponiTabHelper`): pianta a tutta pagina; in basso solo "+ AGGIUNGI" (Tavolo → Quadrato / Rettangolare / Rotondo, oppure Divanetto → solo i tipi creati nella linguetta Tavoli, con "N liberi su M"; se non ce ne sono rimanda alla linguetta Tavoli); il nuovo oggetto va in un punto libero della sala vicino a dove si guarda, altrimenti fuori dalla pianta a destra (`PiantaSalaView.mostraPunto`). Pulsanti con icona e scritta e fumetto; passaggi spiegati a parole con legenda. Toccando un oggetto si apre la finestra Modifica (tavolo, sedia, divanetto) con SALVA / ANNULLA: le modifiche si vedono subito, ANNULLA ripristina lo stato di apertura, SALVA è un solo passo di ↶ (`PiantaSalaActivity.ricordaStato`); il trascinamento resta immediato. Pulsante NUOVA nell'intestazione: sala vuota o copia di quella visibile.
    - **Quote e passaggi**: con un oggetto scelto solo le quote blu, senza scelta solo i passaggi colorati; etichette che non si sovrappongono (`PiantaSalaDisegno.pillolaLibera`).
    - **Sedie**: una sedia staccata o tolta lascia un posto vuoto (`Gruppo.buchi`, `PiantaSalaGeometria.lasciaBuco`), le altre non si muovono; "+" o "Rimetti al tavolo" riempie il vuoto, "−" ridistribuisce. Lati senza sedie (`Gruppo.latiChiusi`) e nome/nota del tavolo (`Gruppo.nota`, scritta sotto il tavolo).
    - **Predisposizione automatica** (`PiantaSalaAutomatica` motore, `PiantaSalaAutomaticaTabHelper` linguetta "✨ Auto"): giorno e Pranzo/Cena, prenotazioni lette (semplici e a tavoli, solo lettura); tavoli posseduti uniti in fila, a L o imperiali, prima alle pareti, file ordinate, divanetti fissi usati; numero del tavolo solo se la prenotazione lo indica, nome e ora nella nota. Sistema sempre tutti: stringe passaggi (fino a 30 cm) e sedie (50 cm a persona), usa tavoli in più, poi mette i tavoli fuori dalla piantina con "FUORI SALA · nome"; il resoconto lo segnala. Opzione Root `predisposizioneAutomatica` (accesa di default), attiva solo con Prenotazioni accese.
    - **Altri punti**: sezioni del Magazzino distinte dagli articoli; colori delle card (arancione scurito a #C2410C per il contrasto); stampa della chiamata con "CHIAMATA N. X"; opzione Root `modalitaRettifica` (ModificaRettificaEraOra predefinita / ModificaRettificaNuovoPiatto) su stampa e schermi, con quantità e raggruppamento dei cambi uguali (su 58 mm resta la tabella ERA/ORA su due righe); la Root propone il logo dell'app come logo delle notifiche se manca (interruttore acceso, scritto con SALVA MODULI). Prove 1.52–1.56, PSA-09…13, MAG-07, STA-23, STA-24, ROOT-MOD-07.
21. **Cassa, Comanda e manuale** (01/12/2026, seconda richiesta):
    - **Scontrino**: pulsanti in fondo tutti alti 48dp, testo 12sp, a metà riga (`layout_cassa_principale.xml`).
    - **Paganti**: in Consumi per paganti e Dividi per paganti il numero si scrive a mano; i coperti sono solo il suggerimento grigio; i paganti si creano con GENERA (`CassaDivisioniHelper.azzeraPaganti`).
    - **Alla romana "Solo adulti"**: spunta nella card dello Scontrino, visibile solo con bambini da pagare, accesa a ogni cambio tavolo; vale per card e riepilogo (`CassaScontrinoHelper.divisoreAllaRomana`); non tocca Dividi per paganti.
    - **Condivisione in PDF** (richiesta del 01/12: "tutto tramite pdf"): `ScontrinoPdfHelper` crea il PDF dal testo della stampa (logo, QR, righe grandi, larghezza 58/80 mm), su più pagine numerate per i documenti lunghi (interruzioni solo tra un elemento e l'altro), e lo condivide con la scelta delle app; usato da Condividi conto, Condividi storico, dai pulsanti CONDIVIDI della stampa cassa (pausa / errore) e per ogni pagante. Se il file non si può creare si ripiega sul testo. Verificato con un test strumentato temporaneo (PDF corto/lungo 58 mm, 80 mm, chiamata, con logo e QR), poi rimosso.
    - **Paganti**: finestra "Stampa o condividi i paganti" con STAMPA e CONDIVIDI per ogni pagante e STAMPA TUTTI; senza stampante cassa resta CONDIVIDI.
    - **Comanda, linguetta "Non in cucina"** (`ComandaNonInCucinaHelper` con `PannelloStrumentiLateraleHelper`, nuovi `setAllApertura`, `svuotaAzioni`, `aggiungiNota`): sezioni del tavolo con voci che non vanno a nessun reparto; per sezione l'elenco per invio con ora, voci da inviare ed eliminate/modificate barrate. Solo lettura.
    - **Manuale** `documentazione/manualeNuovoUtenteEAggiornamento.md`: aggiornamento di `fraBitonti001`, cliente nuovo, regole Firebase complete (dati riservati sostituiti da segnaposto).
    - Regole Firebase invariate. Prove 1.57–1.60, CAS-16…20, COM-36.
22. **Documento bug del 01/12, seconda parte** (01/12/2026):
    - **Quote**: con un tavolo scelto, sui lati con le sedie la quota dice anche lo spazio dietro la sedia ("85 · 45 dietro la sedia"; `PiantaSalaDisegno.sporgenzaSedie`), etichette senza sovrapposizioni. 85 = dal bordo del tavolo, 45 = passaggio vero (stesso numero della linea dei passaggi).
    - **RICOMINCIA** in Disponi (in basso accanto a + AGGIUNGI): toglie tavoli e divanetti, la sala resta; si annulla con ↶.
    - **Automatica**: nella finestra del risultato VEDI LA SALA / 🔄 RITENTA / ↩️ ANNULLA (torna a com'era prima, anche con le modifiche non salvate e la pila ↶; `PiantaSalaActivity.tornaPrimaDellAutomatica`). RITENTA sceglie a giro tra le sistemazioni complete buone uguali trovate (stessi seduti, tavoli, passaggio; `PiantaSalaAutomatica.alternativa`). Prima di partire chiedeva già di salvare (`dopoAverChiestoDiSalvare`).
    - **Minimo dei tavoli**: tra due proposte con tutti seduti vince chi non stringe le sedie, poi chi usa meno tavoli, poi il passaggio più largo (`meglio`); se una proposta usa più tavoli del minimo (`tavoliMinimi`) si provano passaggi fino a 60 cm prima di accettarla. Vale per qualsiasi configurazione della linguetta Tavoli. La fase "fai entrare comunque" ha un tetto di 2,5 s (`TEMPO_COMPLETA_MS`), poi si mette fuori pianta.
    - **Prenotazioni Semplice**: il numero del tavolo vuoto è facoltativo ("Tavolo libero (senza numero)", badge "—").
    - Verifica offline (`ProvaAuto`, nuova `ProvaMinimi` con 6 configurazioni): nessun tavolo oltre il minimo nelle sale con spazio. Prove 1.61–1.64, PSA-14…16, PRE-04.
23. **Documento bug del 01/12, terza parte — scritte della pianta** (01/12/2026):
    - **Impaginazione** (`PiantaSalaEtichette`, nuova): tutte le scritte della pianta (numeri dei passaggi, misure dell'oggetto scelto, nomi e posti fuori dal tavolo) si raccolgono e si sistemano alla fine, in ordine di importanza (misure, rosso, giallo, nomi, verde, posti), nel punto libero più vicino: mai sopra un'altra scritta, evitando tavoli, sedie, arredi e divanetti, dentro la parte visibile (`Stato.vista`) e fuori dalle zone coperte dal pulsante Misura e dall'aiuto (`Stato.coperte`, calcolate in `PiantaSalaView.onDraw`). Se una scritta è spostata, una linea guida sottile la collega al suo posto; le scritte poco importanti che non trovano posto non si disegnano.
    - **Misure dell'oggetto scelto**: compatte su due righe, "N cm libero" (spazio dietro la sedia) e "M dal tavolo"; un numero solo sui lati senza sedie.
    - **Scritte nel tavolo** (`PiantaSalaDisegno.scritteTavolo`): numero, nome (anche su 2–3 righe: nome / ora; a 10, 9 o 8 dp) e posti dentro il tavolo con alone bianco, se ci stanno; altrimenti sotto il gruppo; ultimo ripiego il nome accorciato dentro. Con il tavolo scelto i soli posti non si scrivono fuori.
    - **Velocità dell'Automatica**: le forme dei tavoli si creano una volta per ricerca (`FORME`) con i posti già calcolati; `accostaAlMuro` esce subito se nessuna parete è raggiungibile (era l'82% del tempo); allineamento con un indice; tempo: le prove per far sedere tutti si fanno sempre, quelle per migliorare solo entro i 4 s. Su emulatore lento: da 55–90 s a 30 s nella sala strapiena di prova; sul PC 4,6 s invece di 6,7.
    - Verificato disegnando la pianta con il codice vero su emulatore (immagini in `documentazione/disegni/pianta_01-12/`); test del motore `ProvaAuto` e `ProvaMinimi` tutti OK. Prova 1.65, PSA-17.
24. **Rettifica ai reparti** (01/12/2026):
    - **Root** (Formato comande): `impostazioni_app/invioRettificaReparti` = `SOLO_RETTIFICA` (predefinito, assente = questo, come prima) / `RETTIFICA_E_ORDINE` / `SOLO_ORDINE` / `NESSUNO` (a voce). Decide **solo** cosa esce dalle stampanti dei reparti: dati del tavolo, Cassa, schermi, Report e magazzino non cambiano. EraOra / NuovoPiatto vale per le scelte 1 e 2 (grigio con 3 e 4).
    - **Stampa** (`ComandaInvioEStampaHelper.testoComandaReparto`): reparti secondo lo smistamento della Root (stesso `deveAndareNelReparto` delle comande); l'ordine toccato si ristampa già corretto con `ComandaStampaETabellaHelper.costruisciTestoOrdineAggiornato` ("ORDINE INIZIALE / AGGIORNATO ALLE hh:mm / SOSTITUISCE COMANDA DELLE hh:mm", oppure "NESSUN PIATTO PER QUESTO REPARTO"); foglietti separati con `StampaEscPosHelper.MARKER_TAGLIO` (taglio sulla termica, pagina nuova sulla normale, riga a video). I piatti nuovi dello stesso invio partono sempre. Con `NESSUNO` le rettifiche non entrano nella stampa né nello stato "in stampa".
    - **NuovoPiatto**: il piatto sostitutivo in un blocco "AL POSTO DEI PIATTI ELIMINATI" (58 mm: ">> AL POSTO DEGLI ELIMINATI <<") con "rif. ORDINE INIZIALE / AGGIORNAMENTO N", non più tra le nuove portate.
    - **Cameriere**: finestra generica "Chiedi al reparto…" (pulsanti REPARTO AVVISATO), con la riga "avvisa a voce" se `NESSUNO`; avviso "Rettifiche non inviate" (INVIA ORA / … SENZA INVIARE / RESTA SUL TAVOLO) all'uscita, al cambio tavolo dai chip e al tavolo nuovo (`ComandaActivity.dopoAverControllatoRettifiche`).
    - **Schermi, Produzione**: porzioni eliminate o modificate in rosso sulla card del piatto (`CucinaProduzioneHelper.RigaAnnullata`), con VISTO che scrive la stessa chiave degli eseguiti di "Per tavolo"; la modificata sparisce da sola quando il piatto nuovo è fatto qui.
    - **Cassa e Report comande**: modifiche a catena corrette (`ComandaHelper.isPassaggioIntermedioModifica`, `piattoOriginaleDellaCatena`): si vedono il piatto di partenza e quello finale con "Sostituisce: <partenza>". Il vecchio controllo non scattava mai.
    - Verificato con test su emulatore che generano i foglietti veri (Cucina+Griglia, NuovoPiatto, "tutto a tutti"), il taglio (2 tagli / 2 pagine) e le card di Produzione; test temporanei rimossi. Prove 1.66–1.69, STA-25, COM-37/38, CAS-21, RPT-11, ROOT-MOD-08.
    - **Non cambiato** (da valutare): in "Per tavolo" un invio i cui piatti sono tutti eliminati non si mostra (la card sparisce); ora la Produzione lo mostra.
25. **Cassa: coperti e ↩ ANNULLA** (01/12/2026):
    - **Coperti** (`CassaListeAdapterHelper.creaRigaGestioneCopertoOSaletta`): nuovi campi `copertiAdultiAggiuntiCassa`, `copertiBambiniAggiuntiCassa`, `bambiniSalettaAggiuntiCassa` su `tavoli_attivi` (assenti = 0). +1 riattiva un non pagato, altrimenti aggiunge una persona "aggiunta in cassa"; −1 toglie prima una di queste (il numero torna giù), poi segna i non pagati. Prima +1 e −1 davano "3 coperti, 1 non pagato". Righe bambini e saletta visibili anche a zero se l'opzione è attiva e c'è un prezzo. Ogni tocco va nello storico del tavolo.
    - **↩ ANNULLA** (`CassaAnnullaHelper`, pulsante `btnAnnullaModificaCassa` in Ordine dettagliato): fino a 20 passi per tavolo, solo finché si resta in Cassa (azzerati uscendo, alla chiusura del conto o se il tavolo è riaperto con altro idOrdine). Annullabili: coperti/bambini/saletta, NON PAGA, detrazione, piatti aggiunti da Cassa (con restituzione al magazzino se scalati, `MagazzinoHelper.restituisciDaCassa`), totale effettivo/sconto. Il peso no (si riscrive). Ogni passo si applica sulla copia del server con `TavoloSyncHelper.aggiornaTavoloSulServer` e solo se i campi valgono ancora quanto lasciato dalla Cassa, altrimenti "Modifica non annullabile". Report comande aggiornato dopo l'annullamento.
    - Verificato con un test su emulatore (righe vere, 24 controlli: +1/−1, bambini da zero, annulla a ritroso, conflitto con altro telefono, limite 20, tavolo riaperto, piatti aggiunti, NON PAGA, sconto, dati vecchi); test rimosso. Prove 1.70–1.71, CAS-22, CAS-23.
    - **Piatto aggiunto che a volte non compariva**: AGGIUNGI e TOT. REALE usavano la copia del tavolo di quando si apriva la finestra; se nel frattempo Firebase l'aveva sostituita, la modifica finiva sulla copia vecchia (salvata comunque) e il ridisegno successivo veniva saltato. Ora si usa `CassaActivity.tavoloAttuale` e `salvaTavoloDaCassa` salta il ridisegno solo se ha salvato la copia attuale (`isCopiaAttuale`). Prova 1.71 passo 7.
    - **Riepilogo raggruppato fermo al primo sconto**: dopo APPLICA / RIMUOVI SCONTO si aggiornava solo la card del totale; il riepilogo aspettava l'aggiornamento da Firebase, che dopo un salvataggio della Cassa viene saltato. Ora `CassaActivity.ridisegnaDopoSconto` ridisegna subito la vista. Prova 1.71 passo 8.
    - **Già com'era, non cambiato**: se due telefoni salvano lo stesso tavolo insieme, l'unione (`TavoloUnioneModificheHelper`) tiene i valori del server per coperti, NON PAGA e sconto della Cassa.
26. **PDF e scontrini della Cassa** (01/12/2026):
    - **PDF a immagine** (`ScontrinoPdfHelper.crea`): ogni pagina si disegna su un'immagine a ~290 dpi (`SCALA_IMMAGINE = 4`) che va nel PDF: niente testo da modificare con gli editor (un PDF non si può rendere davvero immodificabile; la garanzia resta lo scontrino fiscale). Circa 100 KB invece di 15.
    - **Colonne dritte**: il PDF usava `Typeface.MONOSPACE`, che i temi caratteri dei telefoni sostituiscono (nel PDF ricevuto c'era "RookeryNew"). Ora usa Roboto Mono incluso nell'app (`res/font/roboto_mono_regolare.ttf`, `roboto_mono_grassetto.ttf`, licenza Apache 2.0) e scrive un carattere per colonna (`testoAGriglia`).
    - **Nome file** con data e ora: `Titolo_yyyy-MM-dd_HH-mm-ss.pdf` (ora del server).
    - **"COPIA NON FISCALE"** con data e ora in fondo ai PDF: opzione del cliente `impostazioni_app/pdfCopiaNonFiscale` (predefinita spenta), in Impostazioni → Dati ristorante e scontrino (`ImpostazioniAppActivity`).
    - **Aggiunte sullo scontrino del pagante** (stampa e PDF): prima il piatto era una riga sola con le aggiunte tra parentesi, tagliata alla larghezza della carta (si vedeva solo la prima aggiunta). Ora `CassaScontrinoHelper.righePiattoScontrino` (la stessa del conto intero) scrive il piatto e una riga per aggiunta col suo prezzo; `CassaDivisioniHelper.VoceDivisibile.riga`.
    - **Nomi lunghi** (`CassaScontrinoHelper.formattaRigaVocePrezzo`): vanno a capo tra le parole (righe sopra a tutta larghezza, rientro di 2 spazi) e il prezzo sta sull'ultima riga, invece di essere tagliati. Vale per tutti gli scontrini della Cassa.
    - Verificato sull'emulatore generando i PDF veri (58 e 80 mm) e il testo del pagante e del conto; test rimosso. Prova 1.72, CAS-24.
27. **Menu da file (formato unico) e azzeramento del magazzino** (02/12/2026):
    - **Problema trovato**: la Root leggeva 15 colonne (INVIA_PIZZA cercata per nome), l'app 12 colonne per posizione: importando dall'app il modello della Root (o il vecchio `scaricaxls`) la colonna DISPONIBILE veniva letta come INVIA_PIZZA; l'app ignorava DISPONIBILE/CONSIGLIATO/PRIORITA, accettava solo 14 sezioni (niente Birre, Vini, Liquori, Panini, Crudi…) e perdeva la quindicesima colonna degli .xls (righe lette a 14 celle); la Root accettava qualunque sezione (anche scritta male); l'app non mandava le voci nuove alla Griglia e trattava come bevande solo `BEVANDA`.
    - **App** (`ImportaMenuFormato`, `ImportaCsvAggiornamentoHelper.campiVoce`, `ImportaCsvActivity`): colonne per **nome** dall'intestazione (riga che contiene SEZIONE e NOME, in qualunque posizione; senza intestazione l'ordine standard a 15 colonne), sezioni = `ORDINE_SEZIONI_DEFAULT` tranne `ALTRA_COMANDA` + INGREDIENTE/COPERTO/COPERTO_BAMBINI/SALA_BAMBINI, predefiniti come Configurazione (`isCategoriaBevanda`, pizza solo in pizzeria, ingredienti anche in pizzeria, Solo Pizza), reparti non previsti sempre spenti (anche la pizzeria), consigliato solo con priorità 1–10, detrazione illeggibile = riga saltata, `.xlsx`/`.xls` binario rifiutato con istruzioni, righe Excel fino a 30 celle. Modello scaricabile = `ImportaMenuFormato.creaXlsModello/creaCsvModello` (tendina sezioni, BOM UTF-8 nel CSV). Con Cucina e Griglia unificate le spunte restano quelle del file (lo smistamento manda già tutto alla Cucina).
    - **Root** (`RootImportMenuHelper`, `RootHelper`): stesse regole di lettura (colonne per nome, sezioni ammesse, `.xlsx` rifiutato, COPERTO con "bambini" → `coperto_bambini`, pizzeria non prevista = spenta), conteggio "sezione non valida" nel messaggio; modello con le stesse righe dell'app, tendina delle sezioni e BOM; righe Excel fino a 30 celle.
    - **Documentazione**: `documentazione/manuali/scaricaxls.html` rifatta (4 download, guida completa colonna per colonna, sezioni, reparti, salvataggio da Excel/Google Fogli, errori frequenti, anteprima) + file pronti `Modello_Menu.xls/.csv` ed `Esempio_Menu_Completo.xls/.csv` (49 voci, tutte le sezioni). I file generati dalla pagina sono identici a quelli in cartella e il modello dell'app è identico a `Modello_Menu.csv`.
    - **Magazzino** (`MagazzinoActivity`): pulsante "🗑️ AZZERA TUTTO IL MAGAZZINO" con doppia conferma (CONTINUA → SÌ, AZZERA TUTTO): `removeValue` del nodo `magazzino` (voci, quantità, avvisi; avviso proposto torna a 5). Le righe già scalate dei tavoli aperti non rimettono quantità (voce non più controllata).
    - Verificato sull'emulatore: app 22 controlli sulle regole + i 4 file veri (14/14 e 49/49 voci, nessuno scarto); Root `applicaRighe` sui 4 file su un database **finto e scollegato** (12 controlli). Test e file temporanei rimossi. Prove 1.73–1.74, IMP-07, MAG-08, ROOT-MENU-05.
28. **Sezioni per allergie e intolleranze, tendine del modello Excel, versione 1.2.0** (02/12/2026):
    - **Sezioni nuove** `SENZA_GLUTINE` (🌾 Senza glutine, sigla SGL), `SENZA_LATTOSIO` (🥛 Senza lattosio, SLT), `INTOLLERANZE` (⚠️ Intolleranze, INT): dopo Baby, attive di default, priorità P2, reparti di partenza come le altre sezioni da preparare. Inserite al loro posto anche negli ordini già salvati (`inserisciSezioneDopoAncora`, app e Root).
    - **Gruppo 🛡️ Intolleranze** (`GruppiSezioniHelper.INTOLLERANZE`): una pillola in Comanda con le 3 sotto-schede; interruttore Root `gruppoSezioniIntolleranze` **acceso di default** (campo assente = acceso).
    - **Punti toccati**: app `ImpostazioniAppConfig`, `GruppiSezioniHelper`, `ComandaActivity`, `ComandaHelper`, `ConfigurazioneActivity`, `ImportaMenuFormato`; Root `RootSezioniAttiveEOrdineHelper`, `RootMenuClienteHelper`, `RootModuliHelper` + layout, `RootImportMenuHelper`, `RootHelper`. Magazzino, Consigliati, Cassa, import e rettifiche le prendono dall'elenco comune.
    - **Tendine del modello Excel**: in Excel italiano il separatore degli elenchi è `;`, quindi l'elenco scritto con le virgole (`ANTIPASTO,PRIMO,…` e `SI,NO`) diventava **una voce sola** e scegliendola si incollava tutta la lista. Ora il file ha il foglio **Elenchi** (codice + nome di ogni sezione, SI/NO) e le tendine rimandano ai nomi `Sezioni` e `SiNo`. Verificato con Excel 16 italiano (25 voci separate, `PRIMI` rifiutato) sui file della cartella e sul modello della Root; l'import legge solo il primo foglio.
    - **Documentazione**: `scaricaxls.html` e i 4 file rigenerati (modello 15 righe, esempio 53 con 4 piatti delle sezioni nuove), manuale illustrato, AGENTS, guida aggiornamento.
    - **Versione 1.2.0** (app e Root). APK in `APK_PROVA/…_1.2.0.apk`.
    - Verificato sull'emulatore: app 18 controlli (ordine, ordine salvato, campo assente su Firebase, gruppo acceso/spento, nomi, priorità, import dei 4 file + il CSV salvato da Excel, modello dell'app identico ai file); Root 7 controlli (sezioni, etichette, import su database finto e scollegato, modello con foglio Elenchi). Test rimossi. Prova 1.75, MEN-09, COM-39.
29. **Consumi per paganti rifatta, sconto nel Riepilogo, riga SCONTO, versione 1.2.1** (02/12/2026):
    - **Pagina nuova** (`CassaConsumiPagantiHelper`, `CassaConsumiRiepilogoHelper`, layout `layout_cassa_divisione.xml`): prima di tutto "Persone che pagano" + **GENERA**; poi barra dei paganti colorati con ‹ › (il pagante scelto va al centro), "Pagante N di M", schede **Da assegnare / Tutte / Riepilogo**, barra "Assegnato / Rimane" o "Pagati x di N". Tolti spinner, elenco e CONFERMA PAGANTE della versione vecchia (`CassaDivisioniHelper` ora delega).
    - **÷ per voce**: divide una voce in parti uguali tra i paganti scelti (arrotondata al centesimo, il resto all'ultimo: 8 ÷ 3 = 2,67 + 2,67 + 2,66); voce a strisce dei colori; scontrino "1/3 Vino…". Scelta dei paganti ben marcata (pieno colore, ✓, bordo scuro; non scelti bianchi e sbiaditi); il riquadro aperto scorre in vista da solo.
    - **Sconto solo nel Riepilogo**: in Da assegnare e Tutte prezzi di listino e intestazione senza sconto. Nel Riepilogo il riquadro sconto con ⚖️ In proporzione / 👥 Parti uguali / 🎁 Solo ad alcuni (almeno un beneficiario) / 🗑️ Togli lo sconto dal tavolo (`CassaActivity.togliScontoDaDivisione`, annullabile con ↩ ANNULLA). Calcoli in `CassaConsumiCalcolo` (nessuno riceve più sconto di quanto ha consumato, il resto agli altri; maggiorazione in proporzione; somma esatta al centesimo).
    - **Pagati**: card per pagante con Totale / Sconto / Da pagare, Stampa, PDF, ✅ PAGATO e la domanda "ha pagato?" dopo Stampa/PDF; pagati verdi e bloccati (Riapri); fisarmonica oltre 4 paganti; **CHIUDI CONTO** quando tutti hanno pagato (`avviaChiusuraContoDaDivisione`). Stato tenuto in memoria per tavolo finché la Cassa è aperta (non su Firebase); uscendo con paganti mancanti c'è l'avviso.
    - **Riga SCONTO** sugli scontrini (pagante e conto intero) solo se c'è uno sconto **e** il titolare ha acceso `impostazioni_app/scontrinoRigaSconto` (Impostazioni, predefinita spenta; campo assente = spenta). Nessuna modifica alle regole Firebase.
    - **Versione 1.2.1** (solo app; Root resta 1.2.0). APK in `APK_PROVA/APK_testVittorio000_1.2.1.apk`.
    - Verificato sull'emulatore con un test temporaneo (calcoli: divisioni, 3 modi, maggiorazione, assegnazione parziale, 77,77 esatto; pagina: GENERA, ÷, schede, Riepilogo, scontrino con e senza riga SCONTO, pagato, 15 paganti) e screenshot: 0 KO. Test rimosso. Prova 1.76, CAS-25, CAS-26.
30. **Sezione Stuzzichini, Liquori diventata Digestivi, versione 1.3.0** (03/12/2026):
    - **Stuzzichini** (`STUZZICHINI`, 🫒, sigla STZ): polpette, olive, patatine e simili. Subito dopo Antipasti, attiva di default, priorità **P1**, reparti di partenza come gli antipasti (Cucina). Fa parte del gruppo **🥟 Antipasti** (Antipasti, Stuzzichini, Angolo gastronomico, Crudi): con il gruppo spento è una pillola separata. Inserita al suo posto anche negli ordini delle sezioni già salvati.
    - **Digestivi** (`DIGESTIVI`, ☕, sigla DIG) al posto di Liquori: ci vanno anche i caffè. Codice cambiato ovunque (app, Root, modello Excel, documentazione), sempre nel gruppo 🥤 Bevande, P6, nessun reparto.
    - **Dati salvati con il vecchio codice** `LIQUORI` (anche sul cliente vero, che non tocchiamo): `ImpostazioniAppConfig.aggiornaCodiceSezione` / `RootSezioniAttiveEOrdineHelper.aggiornaCodiceSezione` li leggono come `DIGESTIVI` in voci del menu (`ElementoConfig.getTipo/setTipo`), righe di tavoli e storico (`RigaOrdine.getCategoria/setCategoria`, anche `_AGG`), ordine delle sezioni, sezioni spente da Root e cliente, import dei file vecchi e Root (menu del cliente, spostamento in pizzeria, confronto delle voci). Al primo salvataggio si riscrivono con il codice nuovo. Nessuna modifica alle regole Firebase.
    - **Corretti insieme**: Consigliati mostrava il codice (es. `CRUDI`) per le sezioni senza nome: ora usa il nome della Comanda; Sconti → elenco delle voci aveva un elenco fisso (mancavano Pizze, Birre, Crudi…): ora tutte le sezioni nell'ordine del ristorante; Report: i Liquori finivano tra i cibi, ora i Digestivi sono tra le bevande.
    - **Cassa → Listino**: aprendo o chiudendo una sezione la lista tornava in alto (la lista veniva ricostruita con `setAdapter`, anche a ogni aggiornamento del listino da Firebase). Ora `CassaActivity.aggiornaVista` rimette la lista alla stessa riga; riparte dall'alto solo entrando nella scheda o cambiando la ricerca. Verificato sull'emulatore (sezione chiusa e riaperta a metà lista: stessa riga e stessa posizione; ricerca e rientro: dall'alto).
    - **Documentazione**: `scaricaxls.html` e i 4 file rigenerati (tendina con 26 voci, esempio con 56 voci: 2 stuzzichini e il caffè), manuale illustrato, AGENTS, guida aggiornamento.
    - **Nuova pagina `documentazione/manuali/qrcode.html`**: si incolla un link (es. recensioni Google) e scarica il QR in PNG 168 × 168 (la misura esatta in cui la Root salva il QR dello scontrino, quadratini interi, nessun ridimensionamento) o 1024 × 1024 per vetrofanie. Libreria qrcode-generator (MIT) inclusa nella pagina: funziona senza internet. Verificata in Chrome: i PNG si rileggono con un lettore QR (link corto, lungo, con accenti; link senza https rifiutato).
    - **Versione 1.3.0** (app e Root). APK in `APK_PROVA/…_1.3.0.apk`.
    - Verificato sull'emulatore con test temporanei: app 44 controlli (ordine nuovo e ordine vecchio con LIQUORI, sezioni spente, lettura e riscrittura Firebase di voci e righe, nomi, sigle, priorità, gruppo acceso/spento, import), Root 16 controlli; Excel 16: tendina con 26 voci, LIQUORI rifiutato. Test rimossi. Prova 1.77, MEN-10, COM-40.

## Appendice A — Checklist onboarding nuovo cliente (passo passo) ⏳
*(Versione definitiva dopo le Fasi 1 e 3. Qui c'è la procedura completa, per controllare fin da ora che non manchi nulla.)*

**1. Crea il progetto Firebase**
1. https://console.firebase.google.com → **Aggiungi progetto** (Create a project).
2. **Nome progetto**: `rist-<cognome>-<città>` (es. `rist-rossi-milano`) → **Continua**.
3. **Google Analytics**: **disattiva** → **Crea progetto** → attendi → **Continua**.

**2. Crea il database**
1. Menu **Build → Realtime Database → Crea database**.
2. **Posizione**: **Belgio (europe-west1)** → **Avanti**.
3. Scegli **Avvia in modalità bloccata** (locked mode). **Mai** "modalità di prova": scade dopo 30 giorni.
4. Clicca **Attiva**.

**3. Attiva l'autenticazione**
- **Build → Authentication → Inizia** → attiva **Anonimo** ed **Email/password** (come al punto 3.5).

**4. Pubblica le regole**
- **Realtime Database → Regole** → incolla `database.rules.cliente.json` → **Pubblica**.

**5. Registra l'app Android**
1. Clicca l'**ingranaggio** accanto a "Panoramica del progetto" (Project overview) → **Impostazioni progetto** → scheda **Generali** → in fondo, **Aggiungi app** → icona **Android**.
2. **Nome pacchetto Android**: `com.example.ristoranteapp.` seguito dall'ID cliente in minuscolo e senza simboli. Ad esempio per `marRossi001` scrivi `com.example.ristoranteapp.marrossi001`.
3. **Nickname**: il nome del ristorante.
4. **SHA-1**: incolla l'impronta SHA-1 della chiave di firma. Te la fornisco io dopo la Fase 1.
5. **Registra app** → **Scarica google-services.json** → salva il file in `Download` → i passaggi successivi della procedura guidata (Avanti/Continua) **non servono**: chiudi con **Continua alla console**.

**6. Registra il cliente nella Root**
1. Apri la Root → **Gestione Ristoranti** → **+ Nuovo cliente**.
2. Compila nome e cognome del titolare e il nome del ristorante.
3. Box **1** → carica `google-services.json` dalla cartella Download.
4. Box **2** → carica il logo PNG (quadrato, almeno 512×512).
5. Salva. La Root genera l'ID, carica la cartella su `ristorante-config-rilascio`, crea l'utente `root` nel progetto del cliente e imposta le password iniziali dei 3 ruoli.

**7. Configura i moduli**
- Root → cliente → **Moduli**: reparti, cassa, funzionalità, scontrino, sezioni → **SALVA MODULI**.

**8. Compila e consegna l'APK**
1. Root → **Cloud APK & Rilascio** → spunta il cliente → **AVVIA BUILD**.
2. Controlla il ✅ nella pagina Actions di GitHub.
3. Invia l'APK al cliente con **📤 WhatsApp**.

**9. Installa sui telefoni del cliente**
1. Apri il link o il file → **Impostazioni** → **Consenti da questa fonte** → **Installa**.
2. Login come **Titolare** con la password iniziale.
3. Il Titolare cambia subito le password dei 3 ruoli.

**10. Configura le stampanti**
- Sul telefono del Titolare → **Stampanti** → configura e fai la **prova di stampa**.
- Per le stampanti Bluetooth: **abbinale da Impostazioni Android su ogni telefono che stampa**.

**11. Salva la Cassaforte IP**
- Root → cliente → **Impostazioni → Stampanti** → **Copia gli IP attuali nella Cassaforte** → **Salva nella Cassaforte Cloud**.

---

## Registro avanzamento (lavoro sul branch `sviluppo-004`, senza commit)

Le modifiche restano solo nei file sul PC. A fine di ogni fase salvo le differenze in `documentazione/modifiche/fase-N.patch`; la patch non contiene i file binari (icone). Ogni fase viene **compilata sul PC** in debug e in release firmata con una chiave di prova usa e getta, cancellata subito dopo.

### Fase 1 — completata il 16/11/2026
- **Verifica**: entrambe le app compilano in debug e in release firmata.
  - App ristorante: `com.example.ristoranteapp.testvittorio000`, v1.0.1 (codice 10001), APK release 6,7 MB invece di 8,7 MB.
  - Root: v1.0.0, codice 10000, letto ora da `VersioneRootConfig`.
- **File modificati**:
  - *RistoranteApp_V2*:
    - `app/build.gradle.kts`: firma, conversione logo;
    - `.github/workflows/build_apk_clienti.yml`;
    - `.gitignore`;
    - `AndroidManifest.xml` (permesso `REQUEST_INSTALL_PACKAGES`);
    - nuovo `InstallatoreAggiornamentiHelper.java`;
    - `MainUtilitaECloudHelper.java`, `NotificaHelper.java`, `MainAuthESicurezzaHelper.java` (`versioneApp`), `MainDispositiviHelper.java`.
  - *RistoranteRootApp_V2*:
    - `app/build.gradle.kts`: versione, firma;
    - nuovo `.github/workflows/build_apk_root.yml`;
    - `.gitignore`;
    - `AndroidManifest.xml` (`FileProvider` + permesso);
    - nuovo `res/xml/file_paths.xml`;
    - nuovo `InstallatoreAggiornamentiHelper.java`;
    - `RootAutoUpdateHelper.java`, `MainActivity.java`;
    - `RootHelper.java` (versione app nei Telefoni).
- **Problema scoperto e risolto**:
  - **Il problema**: le icone dell'app nel repository e il file `CONFIG_CLIENTE/logo_app.png` sono in realtà **JPEG con estensione `.png`**. La build debug li accettava, quella firmata no ("failed to read PNG signature").
  - **La soluzione**: ora la build converte sempre il logo (PNG o JPEG) in **icone PNG vere** ridimensionate per ogni densità (48–192 px).
  - **Effetto collaterale previsto**: le icone in `app/src/main/res/mipmap-*` risultano modificate. Sono state rigenerate correttamente, e servono anche da icona di riserva per i clienti senza logo.
- **Come cambia il workflow dei clienti**:
  - firma fissa e `assembleRelease`;
  - blocco se la versione è più vecchia di quella online; avviso se è uguale;
  - JSON creato con `jq`;
  - icone e configurazione ripristinate a ogni cliente, quindi nessun logo "ereditato";
  - se un cliente fallisce, gli altri vengono pubblicati lo stesso e l'esito finale è rosso;
  - non riscrive più `config_cliente.properties` nel repository privato.
- **Comportamento OTA nell'app**:
  - download dentro l'app con barra di avanzamento e controllo che il file sia un APK della **stessa app** e di una versione **più recente**;
  - poi si apre l'installatore di Android;
  - controllo automatico al massimo ogni 10 minuti;
  - dialog non obbligatoria proposta una sola volta per versione;
  - il tocco sulla notifica apre l'app e non più il browser.
- **Rimane da fare** (dopo i tuoi passaggi manuali): Blocchi 1 e 4 di `operazioni_manuali.md`. Per il primo rilascio di prova alzerò la versione (es. app 1.1.0, Root 1.1.0) quando proviamo insieme.

### Fase 2 — completata il 16/11/2026 (compilata, da provare: Blocco 5.1)
**App ristorante**
- **File nuovi**: `TavoloSyncHelper`, `TavoloUnioneModificheHelper`, `ComandaTavoloLiveHelper`, `CucinaEseguitiHelper`, `FirebaseDbHelper`, `NotificheLiveHelper`, `ChiaviDataHelper`, `ReportIntervalloCaricamentoHelper`, `ImportaCsvAggiornamentoHelper`.
- **Tavoli**:
  - `idRiga` per ogni riga e `revisione` per ogni tavolo;
  - tutte le scritture passano da una transazione, con unione delle modifiche concorrenti;
  - un tavolo chiuso non può essere ricreato e lo stesso numero non può essere aperto due volte;
  - la Comanda vede il tavolo in tempo reale.
- **Chiusura conto**: un'unica scrittura.
- **Cucina**: i piatti fatti sono registrati per riga e lo Storico è raggruppato.
- **Sezioni e prezzi**: sezioni complete in Cassa e nel cambio sezione; i prezzi cambiano solo sulle righe non inviate.
- **Bug corretto in più**: le esenzioni coperti potevano azzerarsi rileggendo il tavolo.
- **Notifiche**: ora sono un elenco, quindi due avvisi ravvicinati non si cancellano più a vicenda.
- **Espulsioni**: un solo meccanismo (NotificaHelper). Se il controllo del telefono al login fallisce non si entra più: compare RIPROVA.
- **Reset totale**: completo e in un'unica scrittura. La pulizia menu mostra tutte le sezioni.
- **Offline**: cache locale e nodi critici sempre sincronizzati.
- **Import CSV**: non cancella più i campi assenti e legge i prezzi in ogni formato.
- **Date `yyyy-MM-dd`**: i report e lo storico scaricano solo i giorni richiesti; il salvataggio del report comande non scarica più tutto il nodo.

**Root**
- **File nuovi**: `RootConnessioneClienteHelper`, `RootImportMenuHelper`.
- **Listener**: staccati a ogni cambio cliente; salvataggi bloccati se i dati mostrati sono di un altro cliente; Moduli protetti dalle sovrascritture remote.
- **Cambio di `projectId`**: sposta il cliente invece di duplicarlo.
- **Import**: senza duplicati.
- **ID cliente**: non viene più rigenerato per i clienti esistenti.

### Fase 3 — parte Root completata il 16/11/2026
- **File nuovi**: `RootSicurezzaConfig`, `RootSicurezzaHelper`; dipendenza aggiunta `firebase-auth:23.0.0`.
- **Login**: con Firebase (email + password) e reset via email. Finché il Blocco 2.1 non è fatto resta il **ripiego provvisorio** con lo username di oggi, segnalato dal banner arancione.
- **Account tecnico** `console-root@example.com` su ogni cliente, creato in automatico.
- **Password dei ruoli**: quelle iniziali sono generate dalla Root; al cambio di password vengono cancellate le sessioni di quel ruolo.
- **Credenziali**: token mascherato e `allowBackup=false`; tolti `root1234` e il PIN `1985`.
- **Regole**: pronte in `RistoranteApp_V2/firebase/database.rules.cliente.json` (con gli indici su `notifiche.ts` e `sessioni.ruolo`) e `RistoranteRootApp_V2/firebase/database.rules.root.json` (va inserito il tuo UID).
- ⚠️ Con la protezione anti-enumerazione di Firebase, un'email senza utente dà "credenziali non valide": per il ripiego provvisorio usa lo **username senza "@"**.

### Fasi 5–9 — completate il 16/11/2026 (compilate, da provare)
- **Verifica finale**:
  - compilazione completa da zero di entrambe le app in debug e in **release firmata** (chiave di prova usa e getta): app 7,7 MB, Root 7,3 MB, firma verificata;
  - avvio di entrambe sull'emulatore senza crash: l'app si collega al database di test, la Root mostra il nuovo login;
  - non ho fatto login sul database vero, per non scrivere dati senza di te.
- **Copie delle modifiche**: `documentazione/modifiche/fase-1.patch`, `fase-2-3-4.patch`, `fase-5-6-7-8-9.patch` (senza i file binari, cioè icone e drawable).
- **Fase 5, Reparto Pizza**: enum `Reparto`, "Solo Pizza" / "+ Reparto Pizza", schermo, stampante e card Pizza, flag `inviaAllaPizza`, colonna CSV `INVIA_PIZZA`, `backupIpPizza` nella Root, pulsante di migrazione delle voci Pizze. Gli ingredienti partono con la pizzeria accesa (vedi `specifica_reparto_pizza.md`).
- **Fase 6, Stampanti**:
  - l'ordine si salva prima della stampa;
  - una sola finestra con causa, soluzione e i pulsanti Riprova / Altra stampante / Prosegui senza stampare;
  - pausa e deviazione per il Titolare, coda di ristampa, salute delle stampanti con pallini;
  - per l'IP fisso: Prova connessione, Cerca stampanti in rete, stampa anche senza Internet; PC858 con €;
  - il ripristino IP dalla Root non cancella più stato e salute.
- **Fase 7, Produzione**: card per piatto con conteggio per variazione, filtro "Da fare ora", "✔ FATTE N", Chiama portata (`cucina_marcia`).
- **Fase 8, prestazioni**:
  - immagini Base64 spostate in `impostazioni_immagini`, che legge anche i vecchi campi;
  - contatore memoria a richiesta nella Root;
  - backup completo del cliente in JSON.
- **Fase 9, pulizia**:
  - nessuna dialog nativa rimasta, in nessuna delle due app;
  - FileProvider senza ripieghi e modello Excel vero;
  - tolti i valori fissi per singoli clienti e l'alias `vitTest000`;
  - tolti da `config_cliente.properties` i campi di versione inutili;
  - popup ℹ️ riscritti.
- **Reset totale**: tiene ora anche i piatti segnati "fatti", per coerenza con i tavoli aperti che restano.

### Chiave di firma ufficiale — ricevuta il 16/11/2026
- File `ristorante-release.jks`, alias `ristorante`. Impronte pubbliche:
  - **SHA-256**: `3F:B4:C8:1E:CF:F4:DD:CD:0D:A7:55:B7:A5:6C:C7:26:E5:C4:AF:4D:9E:F9:39:CE:24:F6:10:68:43:A6:7E:09`
  - **SHA-1**: `A6:97:A2:97:E7:17:D3:17:86:89:9B:51:E4:43:24:90:9F:02:F4:6D`
- Entrambi i workflow (`build_apk_clienti.yml`, `build_apk_root.yml`) controllano ora la SHA-256 (variabile `IMPRONTA_FIRMA_ATTESA`): se un APK risulta firmato con un'altra chiave la build fallisce e non viene pubblicato, così un aggiornamento non installabile non arriva mai ai telefoni. Se un giorno cambi chiave, va aggiornata quella variabile.
- La SHA-1 serve quando registri ogni cliente su Firebase (Blocco 9.4).

### Fase 10 — completata il 21/11/2026 (compilata, da provare)
- Tutti i 7 punti di `bugsApp_E_Mod.docx` sono implementati. App e Root compilano; gli APK firmati con la chiave ufficiale sono in `APK_PROVA/` (stessa versione 1.1.0, si installano sopra).
- **Gruppi di sezioni**: nuovo `GruppiSezioniHelper`; i campi `gruppoSezioni*` stanno in `impostazioni_app`, sono predefiniti spenti e si accendono dalla Root → Moduli → Sezioni del menu.
- Prove: Tappa 1 di `operazioni_manuali.md`, prove 1.16–1.27.
- **Correzioni dopo il piano di test (21/11/2026)**:
  - Comanda, Cassa, Menu e prezzi, Report e Pulizia storici applicano ora gli stessi valori predefiniti di Main (`applicaDefaultCampiMancanti`). Prima, su database con campi mancanti, potevano vedere impostazioni diverse: per esempio la stampante cucina accesa in Solo griglia.
  - "Raggruppa piatti uguali" della Pizza è predefinito acceso come per cucina e griglia, sia nell'app (campo assente) sia nella Root (salvataggio con la Pizza spenta).
  - APK rigenerati in `APK_PROVA/`.
- **Seconda tornata (22/11/2026)**: punti 8–12 della Fase 10 (coperto/saletta, storico separato dai report, ordine di arrivo negli schermi, Chiama portata). Modificati solo file dell'app ristorante (la Root non cambia). APK dell'app rigenerato in `APK_PROVA/`; prove 1.23–1.27.
- **Terza tornata (22/11/2026)**: punti 13–14 della Fase 10 (smistamento con la Pizza, "Rimani connesso" nella Root). Modificate app e Root; entrambi gli APK rigenerati in `APK_PROVA/`; prove 1.28–1.29, COM-31, ROOT-SYS-04.
- **Quarta tornata (23/11/2026)**: punto 15 della Fase 10 (chiamata per portata o per singoli piatti, numerata, sugli schermi e in stampa secondo lo smistamento). Modificate app e Root; entrambi gli APK rigenerati; prove 1.30–1.33, COM-32, COM-33.
- **Quinta tornata (23/11/2026)**: punto 16 della Fase 10 (correzioni dal documento `bugsApp_E_Mod.docx`: bevande, chiamata e piatti fatti, rettifiche ed eliminati sugli schermi, pagina Sistema, scelta ristorante e Nuovo cliente nella Root). Modificate app e Root; entrambi gli APK rigenerati; prove 1.34–1.39, COM-34, COM-35, REP-10, REP-11, ROOT-SYS-03, ROOT-CLI-06, ROOT-CLI-08.
- **Nona tornata (03/12/2026)**: punto 30 della Fase 10 (sezione Stuzzichini nel gruppo Antipasti; Liquori diventata Digestivi con lettura dei dati vecchi; Consigliati, Sconti e Report sistemati; Listino della Cassa che non torna più in alto; versione 1.3.0). Modificate app e Root; APK 1.3.0; prova 1.77.
- **Ottava tornata, decima parte (02/12/2026)**: punto 29 della Fase 10 (Consumi per paganti rifatta: GENERA, paganti colorati, schede Da assegnare / Tutte / Riepilogo, ÷ per voce, sconto solo nel Riepilogo con 3 modi, pagati e CHIUDI CONTO; riga SCONTO sugli scontrini a scelta del titolare; versione 1.2.1). Modificata solo l'app; APK 1.2.1; prova 1.76.
- **Ottava tornata, nona parte (02/12/2026)**: punto 28 della Fase 10 (sezioni Senza glutine, Senza lattosio, Intolleranze con il gruppo 🛡️ Intolleranze acceso di default; tendine del modello Excel con foglio Elenchi; versione 1.2.0). Modificate app e Root; APK 1.2.0; prova 1.75.
- **Ottava tornata, ottava parte (02/12/2026)**: punto 27 della Fase 10 (menu da file con formato unico in app e Root, nuova `scaricaxls.html` con modelli ed esempio, AZZERA TUTTO nel magazzino). Modificate app e Root; APK rigenerati; prove 1.73–1.74.
- **Ottava tornata, settima parte (01/12/2026)**: punto 26 della Fase 10 (PDF a immagine con Roboto Mono, data e ora nel nome, "Copia non fiscale" opzionale, aggiunte e nomi lunghi negli scontrini). Modificata solo l'app; APK rigenerato; prova 1.72.
- **Ottava tornata, sesta parte (01/12/2026)**: punto 25 della Fase 10 (Cassa: +1/−1 dei coperti corretto, bambini e saletta aggiungibili da zero, ↩ ANNULLA fino a 20 passi). Modificata solo l'app; APK rigenerato; prove 1.70–1.71.
- **Ottava tornata, quinta parte (01/12/2026)**: punto 24 della Fase 10 (rettifica ai reparti con 4 scelte in Root, NuovoPiatto, avviso rettifiche non inviate, Produzione, modifiche a catena in Cassa e Report). Modificate app e Root; APK rigenerati; prove 1.66–1.69.
- **Ottava tornata, quarta parte (01/12/2026)**: punto 23 della Fase 10 (impaginazione di scritte e misure della pianta, velocità dell'Automatica). Modificata solo l'app; APK rigenerati; prova 1.65.
- **Ottava tornata, terza parte (01/12/2026)**: punto 22 della Fase 10 (quota dietro la sedia, RICOMINCIA, Automatica con RITENTA/ANNULLA e minimo dei tavoli, tavolo vuoto senza numero). Modificata solo l'app; APK rigenerati; prove 1.61–1.64.
- **Ottava tornata, seconda parte (01/12/2026)**: punto 21 della Fase 10 (Cassa: pulsanti, paganti, alla romana solo adulti, scontrino e storico in PDF anche per pagante; Comanda: linguetta "Non in cucina"; manuale cliente vero e nuovo cliente). Modificata solo l'app; APK rigenerati; prove 1.57–1.60.
- **Ottava tornata (01/12/2026)**: punto 20 della Fase 10 (documento bug del 01/12: Disponi rifatta, Predisposizione automatica, sedie con posti vuoti, colori delle card, Magazzino, CHIAMATA N., modalità di rettifica, logo delle notifiche). Modificate app e Root; entrambi gli APK rigenerati; prove 1.52–1.56.
- **Settima tornata, seconda parte (28/11/2026)**: punto 19 della Fase 10 (Pianta della sala). Modificate app, Root e regole Firebase del cliente; entrambi gli APK rigenerati; prove 1.47–1.49.
- **Settima tornata (28/11/2026)**: punto 18 della Fase 10 (password dopo il cambio, schermata di stampa con "solo schermi", Magazzino). Modificate app, Root e regole Firebase del cliente; entrambi gli APK rigenerati; prove 1.42–1.46.
- **Sesta tornata (24/11/2026)**: punto 17 della Fase 10 (smistamento con un solo reparto e con cucina e griglia unificate, interruttore Grafici, file in Download, invii senza rete che sopravvivono alla chiusura dell'app). Modificate app e Root; entrambi gli APK rigenerati; prova 1.40.

### Prossimi passi
1. ✅ Blocco 1 (impronte) e UID del Blocco 2 ricevuti. 👤 Da completare: punto 2.2 su entrambi i progetti cliente e Blocco 3 (token GitHub).
2. ✅ 🤖 UID inserito in `firebase/database.rules.root.json` (17/11/2026). Versioni portate a **app 1.1.0 / Root 1.1.0**. APK firmati con la chiave ufficiale in `APK_PROVA/`: `APK_testVittorio000_1.1.0.apk` e `RistoranteRootApp_1.1.0.apk`.
3. 👤 Prova via cavo (Blocco 4.0) e prove del Blocco 5 su `testVittorio000`.
4. 👤🤖 Push di `sviluppo-004` e unione su `master`. I comandi di build della Root (repository_dispatch) usano sempre il codice di `master`, quindi l'unione serve prima di provare l'aggiornamento automatico.
5. 👤🤖 Blocco 4.1–4.3 (prova OTA, con un rilascio 1.1.1), Blocco 6 (regole), Blocco 7 (stampanti presso il ristorante), poi riallineamento di `fraBitonti001`.

---

## Domande aperte
Nessuna al momento. Prossimo passo: **Fase 1**.

Decisioni prese (16/11/2026):
- repository delle app privati; regole Firebase attuali `true/true`;
- logo neutro di default per i clienti senza logo;
- **Pizza**: "Solo Pizza" oppure "+ Reparto Pizza" aggiunto a Cucina, Griglia o Entrambi; stampante e schermo dedicati; password Preparazione unica;
- **stampanti**: finestra con soluzione + Riprova / Altra stampante / Prosegui senza stampare (con conferma e registrazione); pausa e deviazione solo per il Titolare; **priorità alle stampanti di rete con IP statico**;
- **Piatti comuni**: Banco produzione + Chiama portata;
- **date**: formato `yyyy-MM-dd`;
- **restyling Root**: approvato.
