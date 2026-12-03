# Guida: aggiornare le app dei clienti e la Root dal telefono

> Aggiornata al 02/12/2026. Vale per l'app del ristorante (`RistoranteApp_V2`) e per la Console Root (`RistoranteRootApp_V2`).
> **Regola d'oro:** finché la prova non è andata bene, in Cloud APK spunta **solo `testVittorio000`**. Il cliente vero si aggiorna solo quando lo decidi tu.

---

## 0. Come funziona (in breve)

1. Il numero di versione sta in **un solo file** per ogni app (vedi §1). Da lì Gradle calcola il `versionCode`: `MAGGIORE×10000 + MINORE×100 + PATCH` (es. `1.1.1` → `10101`).
2. Quando premi **AVVIA BUILD** nella Root, GitHub Actions compila il ramo **`master`** (il ramo predefinito), **non** `sviluppo-004`. Per questo prima si fa il merge su `master`.
3. Il workflow firma l'APK con la chiave di sempre e lo pubblica sul repository `ristorante-apk-rilascio` insieme a un file di versione (`versione_<idCliente>.json` per i ristoranti, `versione_root.json` per la Root).
4. I telefoni leggono quel file: se la versione pubblicata è **più alta** di quella installata compare la finestra di aggiornamento (controllo automatico al massimo ogni 10 minuti, oppure manuale). Android chiede sempre un tocco su **Installa**: gli aggiornamenti silenziosi fuori dal Play Store non esistono.

> Il merge su `master` da solo **non aggiorna nessun telefono**: si aggiorna solo il cliente che spunti in Cloud APK.

---

## 1. Dove si cambia la versione

| App | File | Riga da cambiare |
|---|---|---|
| App del ristorante | `RistoranteApp_V2/app/src/main/java/com/example/ristoranteapp/VersioneAppConfig.java` | `public static final String VERSIONE_SOFTWARE = "1.1.0";` |
| Console Root | `RistoranteRootApp_V2/app/src/main/java/com/example/ristoranterootapp/VersioneRootConfig.java` | `public static final String VERSIONE_ROOT = "1.1.0";` |

Come aumentarla:

- **Correzioni** → aumenta l'ultimo numero: `1.1.0` → `1.1.1` → `1.1.2`…
- **Funzioni nuove** → aumenta il numero di mezzo e azzera l'ultimo: `1.1.2` → `1.2.0`.
- La versione nuova deve essere **più alta di quella già pubblicata** e di quella installata sui telefoni:
  - **più vecchia** di quella pubblicata → il workflow si **blocca**;
  - **uguale** → il workflow **avvisa** e i telefoni **non vedono** l'aggiornamento.

Non serve toccare nient'altro: `build.gradle.kts` e il workflow leggono questi due file.

> Nello stesso file dell'app c'è `NOTE_RILASCIO_DEFAULT`: sono le note usate solo se dalla Root non ne scrivi altre.

### Versioni al 02/12/2026

| | Nel codice | Pubblicata su GitHub |
|---|---|---|
| App `testVittorio000` | **1.3.0** (sezione Stuzzichini, Liquori diventata Digestivi; contiene anche la 1.2.0 e la 1.2.1) | 1.1.1 |
| Root | **1.3.0** (Stuzzichini e Digestivi; contiene anche la 1.2.0) | 1.1.1 |

Il codice è già alla **1.3.0** (app e Root): per il prossimo rilascio **non** devi cambiare la versione, fai direttamente il §3 da A2 (commit, merge, push) e poi i §4–§5. Questa volta vanno pubblicate **tutte e due** (prima una build, poi l'altra). La volta dopo si riparte da 1.3.1 (correzioni) o 1.4.0 (funzioni nuove).

---

## 2. Prima di iniziare: i telefoni di prova

- Sul telefono deve esserci la versione **release** (quella di `APK_PROVA/` o una scaricata da GitHub), **non** quella installata da Android Studio (debug). La debug ha un'altra firma: Android rifiuterebbe l'aggiornamento con "App non installata" o "conflitto di pacchetto". Nel dubbio disinstalla e reinstalla da `APK_PROVA/`:
  - app del ristorante: `APK_PROVA/APK_testVittorio000_<versione>.apk` (l'ultima è `_1.3.0`);
  - Root: `APK_PROVA/RistoranteRootApp_<versione>.apk` (l'ultima è `_1.3.0`).
  - Per provare l'aggiornamento automatico sul telefono serve una versione **più vecchia** di quella che pubblichi (es. installa la 1.1.0 e pubblica la 1.2.0).
- Apri l'app del ristorante una volta e fai il login su `testVittorio000`.
- Nella Root, in **Cloud APK**, il token GitHub deve essere già salvato (è quello usato per i rilasci precedenti).

---

## 3. Fase A — Codice: versione, commit, merge su `master`, push

Da fare **in tutti e due i progetti** (`RistoranteApp_V2` e `RistoranteRootApp_V2`). Sotto ci sono sia i comandi (Git Bash aperto nella cartella del progetto) sia l'equivalente in Android Studio.

### A1. Alza la versione

Apri il file del §1 e cambia il numero (es. `"1.1.0"` → `"1.1.1"`). Salva.

### A2. Commit su `sviluppo-004`

```bash
git checkout sviluppo-004
git status                      # controlla che ci siano solo i file che ti aspetti
git add -A
git commit -m "Versione 1.1.1: import menu formato unico, azzera magazzino, versione aumentata"
git push origin sviluppo-004    # copia di sicurezza del ramo di lavoro
```

Android Studio: menu **Git → Commit…** (spunta i file, scrivi il messaggio, **Commit and Push…**).

> `keystore.properties` e la chiave `.jks` **non** devono finire nel commit (sono già esclusi da `.gitignore`): se `git status` li mostra, fermati.

### A3. Merge in `master` e push

```bash
git checkout master
git pull origin master          # prendi l'ultima versione di master
git merge sviluppo-004          # porta dentro il lavoro
git push origin master
git checkout sviluppo-004       # torna al ramo di lavoro
```

Android Studio: in basso a destra il nome del ramo → **master → Checkout**; poi **Git → Pull**; poi di nuovo il nome del ramo → **sviluppo-004 → Merge into Current**; poi **Git → Push**; infine torna su **sviluppo-004 → Checkout**.

> Se il merge segnala **conflitti**, non forzare: annulla con `git merge --abort` e chiedimi.

Controllo: su GitHub, nella pagina del repository, il ramo `master` deve mostrare il tuo ultimo commit.

---

## 4. Fase B — Aggiornare l'app del ristorante di test

1. Apri la **Root** → **Cloud APK**.
2. Spunta **solo `testVittorio000`**.
3. **Aggiornamento obbligatorio**: lascialo **spento** per la prima prova (finestra che si può rimandare). Acceso = la finestra non si può chiudere finché non si aggiorna.
4. Scrivi le **note** (compaiono nella finestra sul telefono), es. "Prova aggiornamento 1.1.1".
5. Premi **AVVIA BUILD (1)** → **AVVIA COMPILAZIONE** → **PERFETTO**.
6. Su GitHub → repository `RistoranteApp_V2` → **Actions**: aspetta che l'esecuzione diventi **verde** (5–10 minuti). Se diventa rossa apri il passo in rosso e mandami la foto.
7. Controlla sul repository `ristorante-apk-rilascio` il file `versione_testVittorio000.json`: deve dire `"versionName": "1.1.1"` e `"versionCode": 10101`.
8. Sul telefono di prova apri l'app → **Impostazioni** → **Aggiornamenti** → **Controlla** (oppure aspetta: il controllo automatico parte all'apertura, al massimo ogni 10 minuti).
9. Compare la finestra con le note → **AGGIORNA** → barra di scaricamento → installatore di Android → **Installa**.
   La prima volta Android può chiedere **"Installa app sconosciute"**: concedi il permesso all'app e torna indietro.
10. Riapri l'app: in **Impostazioni** la versione deve essere **1.1.1**; login, menu, tavoli e impostazioni devono essere rimasti.

---

## 5. Fase C — Aggiornare la Root

1. Nella Root → **Sistema e log** → **AVVIA BUILD ROOT** → scrivi le note nella conferma → conferma.
2. Su GitHub → repository `RistoranteRootApp_V2` → **Actions**: aspetta il **verde**.
3. Su `ristorante-apk-rilascio` devono comparire (o aggiornarsi) `RistoranteRootApp.apk` e `versione_root.json` con `1.1.1`.
4. Sul telefono chiudi la Root e riaprila (il controllo parte quando torna in primo piano, al massimo ogni 10 minuti).
5. Compare l'aggiornamento → **AGGIORNA** → **Installa** → riapri: in **Sistema e log** la card degli aggiornamenti dice **"Aggiornata · v1.1.1"**.

---

## 6. Fase D — Il cliente vero (solo quando la prova è andata bene)

1. Il codice su `master` è già quello provato: **non serve un altro merge**, a meno che tu non abbia cambiato qualcosa dopo.
2. Root → **Cloud APK** → spunta il cliente vero → decidi se **obbligatorio** → note → **AVVIA BUILD** → **AVVIA COMPILAZIONE**.
3. Controlla Actions (verde) e il suo `versione_<idCliente>.json`.
4. Fallo preferibilmente **a locale chiuso**: ogni telefono del ristorante mostrerà la finestra e chiederà **Installa**.
5. **Solo la prima volta per quel cliente**: segui anche il **§8** (Authentication e regole Firebase), nell'ordine indicato.

Ad ogni rilascio successivo si riparte dal §1 con un numero più alto (`1.1.2`, `1.2.0`…).

---

## 7. Se qualcosa non va

| Cosa vedi | Perché | Cosa fare |
|---|---|---|
| Nessuna finestra di aggiornamento | Versione pubblicata non più alta di quella installata, oppure meno di 10 minuti dall'ultimo controllo | Controlla il file `versione_….json`; usa **Controlla** nelle Impostazioni |
| "App non installata" / conflitto di pacchetto | Sul telefono c'è la versione debug (firma diversa) | Disinstalla e installa quella di `APK_PROVA/` (si perdono solo i dati locali del telefono, non quelli su Firebase) |
| Workflow rosso "versione più vecchia" | Numero più basso di quello pubblicato | Aumenta la versione (§1), commit, merge, push, rilancia |
| Workflow giallo/avviso "versione uguale" | Hai dimenticato di aumentare la versione | Come sopra: i telefoni non vedrebbero nulla |
| Workflow rosso sulla firma | La chiave nei segreti di GitHub non è quella di sempre | Non cambiare mai la chiave: controlla i segreti `RELEASE_*` del repository |
| L'aggiornamento contiene il codice vecchio | Il merge su `master` non è stato fatto o non è stato pushato | Rifai la Fase A, poi rilancia la build |
| Scarica ma non installa | Manca il permesso "Installa app sconosciute" | Concedilo all'app e riprova |

---

## 8. Cliente vero: Authentication e regole Firebase (passo passo)

> Queste operazioni si fanno **una sola volta per ogni cliente**, nella **console di Firebase** (dal browser del PC), sul **progetto Firebase del cliente**. Sono le stesse già fatte sul ristorante di prova (`ristorante-test-1`).
> Servono perché l'app nuova entra nel database in modo sicuro: con le regole nuove possono leggere e scrivere **solo** i telefoni con l'app nuova e una password giusta, e la Root con il suo account tecnico. Chiunque altro riceve "Permission denied".

### 8.0 Prima di tutto: l'ordine giusto

Fai i passi **in questo ordine**. Il punto delicato è uno solo: **le regole nuove (§8.4) si pubblicano solo quando TUTTI i telefoni del ristorante hanno l'app nuova**. Un telefono con l'app vecchia, dopo le regole nuove, non entra più.

| Passo | Cosa | Quando | Effetto sui telefoni |
|---|---|---|---|
| 8.1 | Accendere i metodi di accesso (Authentication) | Quando vuoi, anche subito | Nessuno |
| 8.2 | Far creare alla Root il suo account tecnico | Subito dopo l'8.1 | Nessuno |
| 8.3 | App nuova su **tutti** i telefoni (§6) e controllo delle versioni | A locale chiuso | Ognuno va aggiornato con **Installa** |
| 8.4 | Pubblicare le regole nuove | A locale chiuso, dopo l'8.3, d'accordo con il titolare | Chi ha l'app nuova lavora come prima |
| 8.5 | Prove sui telefoni e dal browser | Subito dopo l'8.4 | — |

Ti servono: il PC con il browser, **l'account Google del cliente** (vedi §8.0-bis), il telefono con la Root, un telefono del ristorante.

### 8.0-bis Quale account Google usare (importante)

Ogni progetto Firebase **appartiene a un account Google**. Nel tuo caso sono **tre account diversi**:

| Cosa | Progetto Firebase | Account Google con cui entri |
|---|---|---|
| Console Root | `mia-console-root-ristoranti` | l'account della **Root** |
| Ristorante di prova (`testVittorio000`) | `ristorante-test-1` | l'account del **ristorante di prova** |
| Cliente vero (`fraBitonti001`) | `ristorante-francesco-bitonti` | l'account **del cliente** |

- Per **tutto il §8** devi entrare nella console di Firebase con l'**account Google del cliente**, quello sotto cui è stato creato il suo progetto (lo stesso con cui hai scaricato il suo `google-services.json` all'inizio).
- Con l'account sbagliato **non vedi** la card del progetto del cliente: è il segnale che sei nell'account sbagliato.
- La **Root non c'entra** con questi account: la Root entra nel database del cliente con un suo **account tecnico interno** (§8.2), che non è un account Google.
- Il `projectId` di ogni cliente è scritto nel suo file `config clienti/<idCliente>/google-services.json` (riga `"project_id"`): così sai sempre quale progetto cercare.

**Come tenere separati gli account nel browser (consigliato).** Così non sbagli progetto:
1. In **Chrome** clicca la tua foto/iniziale in alto a destra → **Aggiungi** (profilo) → **Continua senza account** → chiamalo "Cliente Bitonti" (o simile) → nella nuova finestra entra con l'**account Google del cliente**.
2. D'ora in poi, per il cliente apri **sempre quel profilo** (foto in alto a destra → scegli il profilo). Il profilo del test e quello della Root restano separati.
3. In alternativa usa una **finestra in incognito** (Ctrl+Maiusc+N) ed entra con l'account del cliente; chiudendola esci.

> **Se l'account del cliente non lo hai tu** (lo ha il titolare): chiedi al titolare di entrare lui e farti aggiungere al progetto come collaboratore: console Firebase → ⚙️ (accanto a "Panoramica del progetto") → **Impostazioni progetto** → scheda **Utenti e autorizzazioni** → **Aggiungi membro** → la **tua** email → ruolo **Proprietario** (o **Editor**) → **Aggiungi membro**. Tu ricevi un'email di invito: accettala e da quel momento vedi il progetto del cliente **anche dal tuo account**. Non farti mai dare la password dell'account del cliente per scritto.

### 8.1 Accendere i metodi di accesso (Authentication)

1. Sul PC apri il browser (il **profilo del cliente**, vedi §8.0-bis) e vai su `https://console.firebase.google.com`.
   - Se ti chiede di accedere: entra con l'**account Google del cliente**.
   - Per controllare con quale account sei dentro: in alto a destra clicca la foto/iniziale e leggi l'email. Se è quella del test o della Root: **Esci** (o cambia profilo) ed entra con quella del cliente.
2. Nella pagina iniziale c'è la card del progetto del cliente (`ristorante-francesco-bitonti`; il nome mostrato può essere scritto in modo leggermente diverso, es. "Ristorante-Francesco_Bitonti"). Cliccala.
   - ✅ In alto a sinistra compare il nome del progetto del cliente. **Controllalo ogni volta prima di cambiare qualcosa.**
   - ❌ Non vedi la card: sei nell'account sbagliato (torna al punto 1) oppure non hai accesso al progetto (vedi il riquadro "Se l'account del cliente non lo hai tu" nel §8.0-bis).
3. Nel menu a sinistra apri **Build** (a volte in italiano **Crea**) → **Authentication**.
   - Se compare il pulsante **Inizia** (in inglese **Get started**), cliccalo: vuol dire che l'Authentication non era mai stata usata.
4. In alto clicca la scheda **Metodo di accesso** (in inglese **Sign-in method**).
5. Nell'elenco dei provider devono esserci, entrambi **Attivato** (in inglese **Enabled**):
   - **Anonimo** (in inglese **Anonymous**): serve ai telefoni del ristorante;
   - **Email/password**: serve alla Root.
6. Se uno dei due manca o è disattivato:
   - clicca **Aggiungi nuovo provider** (oppure direttamente sulla riga del provider);
   - scegli **Anonimo** (o **Email/password**);
   - accendi **solo il primo interruttore** (per Email/password **non** accendere "Link via email / accesso senza password");
   - clicca **Salva**.
   - ✅ Ora la riga dice **Attivato**.

> Questo passo da solo non cambia niente per chi lavora: i telefoni continuano come prima.

### 8.2 Far creare alla Root il suo account tecnico

La Root entra nel database di ogni cliente con un suo **account tecnico** (un utente Email/password che crea da sola). Va creato **prima** delle regole, altrimenti dopo la Root non potrebbe più gestire il ristorante.

1. Sul telefono apri la **Root** ed entra.
2. **Ristoranti clienti** → scegli il **cliente** → aspetta circa **10 secondi** sulla sua pagina (in quel momento la Root fa l'accesso e, se manca, crea l'account tecnico).
3. Torna sul PC, nella console del progetto del cliente: **Authentication** → scheda **Utenti** (in inglese **Users**) → premi **F5** per ricaricare.
   - ✅ Nell'elenco c'è un utente **con un'email**: è l'account tecnico della Root. È la stessa email per tutti i clienti: se vuoi confrontarla, nel **profilo del test** apri `ristorante-test-1` → **Authentication** → **Utenti**.
   - ✅ Ci possono essere anche righe **senza email** (identificativo anonimo): sono i telefoni del ristorante, è normale.
   - ❌ Se l'utente con l'email **non** c'è: rifai il punto 2 aspettando un po' di più, poi ricarica. Se ancora non c'è, **fermati e scrivimelo**: non andare avanti con le regole.
4. Se nella Root, sulla pagina del cliente, compare un **banner arancione** sull'accesso tecnico: il provider Email/password non è attivo → torna al §8.1, punto 6.

### 8.3 App nuova su tutti i telefoni e controllo delle versioni

1. Aggiorna l'app del cliente come al **§6** (Root → Cloud APK → **solo il cliente** → AVVIA BUILD → workflow verde).
2. Su **ogni telefono** del ristorante (anche quelli usati poco: cassa, schermi cucina/griglia/pizza, tablet): apri l'app → finestra di aggiornamento → **AGGIORNA** → **Installa**.
   - Se l'installazione dice **"App non installata"** o **conflitto di pacchetto**: quel telefono ha una versione vecchia firmata in modo diverso. Disinstalla l'app (tieni premuta l'icona → **Disinstalla**) e installa l'APK nuovo scaricato da `ristorante-apk-rilascio` (il file `APK_<idCliente>.apk`). I dati del ristorante sono su Firebase e **non si perdono**: sul telefono va solo rifatto l'accesso.
3. Controlla che non manchi nessuno: Root → **Ristoranti clienti** → il **cliente** → **Entra nel ristorante ›** → **Impostazioni app** → **Telefoni e turni**.
   - ✅ Accanto a **ogni** telefono che si usa c'è **App v1.1.1** (o la versione che hai appena pubblicato).
   - ❌ Un telefono con una versione più vecchia o **App v?**: aggiornalo prima di andare avanti. Se è un telefono che non si usa più, puoi ignorarlo (dopo le regole non entrerà).
4. Root → stesso cliente → **Impostazioni app** → **Moduli**: controlla gli interruttori (in particolare reparti, grafici nei report, **Magazzino** acceso di default, **Pianta della sala** spenta di default). Se cambi qualcosa → **SALVA MODULI**.

### 8.4 Pubblicare le regole nuove (a locale chiuso)

**A. Prepara la cartella di ritorno (solo la prima volta)**
1. Esplora file → **Questo PC** → **Disco locale (C:)** → clic destro → **Nuovo** → **Cartella** → nome `chiavi-ristorante` → Invio. Se esiste già, usala.

**B. Salva le regole attuali (il tuo "torna indietro")**

2. Console Firebase (profilo/account **del cliente**) → progetto **del cliente** (controlla il nome in alto a sinistra!) → **Build** → **Realtime Database** → scheda **Regole** (in inglese **Rules**).
   - Vedi un riquadro con un testo che comincia con `{` e contiene `"rules"`. Se il cliente non è mai stato messo in sicurezza c'è scritto più o meno `".read": true, ".write": true`.
3. Clicca dentro il riquadro → **Ctrl+A** (seleziona tutto) → **Ctrl+C** (copia).
4. Apri il **Blocco note** → **Ctrl+V** → **File** → **Salva con nome** → cartella `C:\chiavi-ristorante` → in basso **Salva come**: **Tutti i file (\*.\*)** → **Nome file**: `regole-vecchie-<nome cliente>.txt` (es. `regole-vecchie-cliente1.txt`) → **Salva**. Chiudi il Blocco note.
   - ✅ Nella cartella c'è il file. **Non andare avanti senza questo file.**

**C. Copia le regole nuove**

5. Esplora file → `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase` → clic destro su `database.rules.cliente.json` → **Apri con** → **Blocco note**.
6. **Ctrl+A** → **Ctrl+C** → chiudi il Blocco note **senza salvare** (se chiede di salvare: **Non salvare**).
   - È lo **stesso file** già pubblicato sul ristorante di prova: vale per tutti i clienti, non contiene nomi né password.

**D. Pubblica**

7. Torna nel browser, scheda **Regole** del progetto **del cliente** → clicca dentro il riquadro → **Ctrl+A** → **Ctrl+V** (il testo vecchio viene sostituito da quello nuovo).
8. Clicca **Pubblica** (in inglese **Publish**).
   - ✅ Compare un messaggio di conferma e nessuna scritta rossa.
   - ❌ Scritte rosse (errore nel testo): **non pubblicare**. Fai **Ctrl+A** e reincolla dal file (forse la copia era incompleta). Se l'errore resta, screenshot e mandamelo.

### 8.5 Prove subito dopo la pubblicazione

**Dal browser (1 minuto)**
1. Nella console: **Realtime Database** → scheda **Dati** (in inglese **Data**). In alto c'è l'indirizzo del database, del tipo `https://<nome-progetto>-default-rtdb.europe-west1.firebasedatabase.app/`. Copialo.
2. Apri una **nuova scheda** del browser → incolla l'indirizzo e aggiungi `.json` in fondo → Invio.
   - ✅ Risponde `{"error" : "Permission denied"}`: da fuori nessuno legge più i dati.
   - ❌ Se vedi i dati del ristorante: le regole non sono state pubblicate sul progetto giusto. Ricontrolla il nome del progetto e ripeti il §8.4 D.

**Dalla Root (2 minuti)**

3. Root → **Ristoranti clienti** → il **cliente** → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli**.
   - ✅ Si aprono con i valori di sempre, senza avvisi arancioni e senza "Permesso negato".

**Dai telefoni (10 minuti)**

4. Su un telefono del ristorante entra come **Titolare**.
   - ✅ Entri e in alto vedi **Online · Titolare (Admin)**.
5. Esci e prova a entrare come **Comanda** con una password **sbagliata** (es. `xxx`).
   - ✅ Compare **Password errata** e non entri.
6. Entra come **Comanda** con la password giusta → apri un **tavolo libero** (quello che ti indica il titolare) con 2 adulti → aggiungi un piatto → **INVIA**.
   - ✅ Il piatto parte senza errori (e arriva a schermi o stampanti dei reparti, se ci sono).
7. Come **Titolare** → **Cassa** → quel tavolo → **chiudi il conto**.
   - ✅ Il tavolo sparisce.
8. Come **Titolare** → **Configurazione** → **📦 Magazzino** (e **🪑 Pianta della sala**, se è accesa).
   - ✅ Si aprono senza l'avviso "⚠️ … le regole Firebase vanno aggiornate". Esci con **INDIETRO** senza cambiare nulla.
9. Accendi uno per uno gli altri telefoni (cucina, griglia, pizza, cassa) ed entra con il loro ruolo.
   - ✅ Tutti entrano e vedono i dati.

### 8.6 Se qualcosa non va: tornare indietro in 30 secondi

Segnali tipici: l'app gira all'infinito all'accesso, compare "Permesso negato" o "Permission denied" sui telefoni, la Root non vede i dati del ristorante.

1. Console (account **del cliente**) → progetto **del cliente** → **Realtime Database** → **Regole** → clicca nel riquadro → **Ctrl+A**.
2. Apri `C:\chiavi-ristorante\regole-vecchie-<nome cliente>.txt` con il Blocco note → **Ctrl+A** → **Ctrl+C** → torna nel browser → **Ctrl+V** → **Pubblica**.
3. Il ristorante torna a funzionare come prima. **Nessun dato si perde**: le regole decidono solo chi può entrare, non cancellano nulla.
4. Mandami lo screenshot di cosa non funzionava.

### 8.7 Cose da NON fare

- **Non** pubblicare le regole nuove finché c'è anche un solo telefono in uso con l'app vecchia.
- **Non** cancellare dalla scheda **Utenti** l'utente con l'email dell'account tecnico della Root, né le righe anonime dei telefoni.
- **Non** disattivare i provider **Anonimo** o **Email/password** dopo aver pubblicato le regole: telefoni e Root non entrerebbero più.
- **Non** modificare a mano il testo delle regole nel riquadro: incolla sempre il file `database.rules.cliente.json` intero.
- **Non** fare queste operazioni a servizio aperto.
- **Non** lavorare nel profilo del browser sbagliato: prima di ogni modifica controlla in alto a sinistra il **nome del progetto** e in alto a destra l'**account**.

---

## 9. Guida per nuovo cliente (da zero, tutti i passaggi)

> Da usare ogni volta che acquisisci un ristorante nuovo. Esempio usato in tutta la sezione: titolare **Mario Rossi**, ristorante **Trattoria da Mario**, città **Milano**. Sostituisci con i dati veri.
> Tempo totale: circa **1 ora e mezza** (più il tempo per scrivere il menu).

### 9.0 Panoramica e cosa preparare

| Fase | Cosa | Dove | Paragrafo |
|---|---|---|---|
| 1 | Account Google del cliente | PC, browser | 9.1 |
| 2 | Progetto Firebase, database, regole, accessi | PC, console Firebase | 9.2 → 9.5 |
| 3 | Codice su GitHub pronto | PC, Git | 9.6 |
| 4 | Cliente registrato nella Root | Telefono Root | 9.7 → 9.8 |
| 5 | Moduli e menu | Telefono Root (+ PC per il file del menu) | 9.9 |
| 6 | App del cliente compilata | Telefono Root + GitHub | 9.10 |
| 7 | Installazione al ristorante | Telefoni del ristorante | 9.11 → 9.12 |

**Prepara prima:**
- nome e cognome del titolare, nome del ristorante come deve comparire sotto l'icona, città;
- il **logo** in **PNG**, meglio quadrato e almeno 512×512 pixel (facoltativo: senza logo l'app usa l'icona standard);
- il menu del ristorante, meglio già in Excel o CSV (vedi `documentazione/manuali/scaricaxls.html`);
- il PC, il **telefono con la Root** (con il token GitHub già impostato) e il gestore di password dove salverai account e password.

**Regola**: ogni passo ha un ✅ (cosa devi vedere se va bene) e un ❌ (cosa fare se no). Non andare avanti se un ✅ non torna.

### 9.1 Crea l'account Google del cliente

Ogni cliente ha il suo progetto Firebase sotto **un suo account Google** (come per il ristorante di prova e per il cliente vero, §8.0-bis).

1. Sul PC apri **Chrome** → foto/iniziale in alto a destra → **Aggiungi** → **Continua senza account** → chiama il profilo con il nome del cliente (es. "Cliente Rossi"). Si apre una finestra nuova: tutto il §9.1 → §9.5 si fa **in questa finestra**.
2. Vai su `https://accounts.google.com/signup`.
3. **Nome** e **Cognome**: ad esempio il nome del ristorante (es. "Trattoria" "da Mario") → **Avanti**.
4. Data di nascita e genere (dati del titolare o tuoi, come preferite) → **Avanti**.
5. Scegli **Crea un indirizzo Gmail** e scrivine uno riconoscibile, del tipo `[nome-ristorante].gestionale@gmail.com` → **Avanti**.
6. **Password**: lunga e unica (almeno 12 caratteri). **Salvala subito nel gestore di password**: non scriverla in nessun file né in chat.
7. Numero di telefono per la verifica: quello del titolare o il tuo (serve a recuperare l'account) → codice SMS → **Avanti** → accetta i termini → **Accetto**.
   - ✅ Sei dentro: in alto a destra c'è l'iniziale del nuovo account.
8. **Consigliato**: `https://myaccount.google.com` → **Sicurezza** → **Verifica in due passaggi** → **Attiva** (con il telefono del titolare o il tuo).
9. **Decidi chi è il proprietario**: se l'account lo tiene il titolare, dagli le credenziali di persona; tu ti farai aggiungere come collaboratore al §9.5-bis. Se lo tieni tu, tienilo nel gestore di password.

### 9.2 Crea il progetto Firebase

1. Nella finestra del profilo del cliente vai su `https://console.firebase.google.com`.
   - ✅ In alto a destra c'è l'account del cliente (clicca l'iniziale e leggi l'email).
2. Clicca **Crea un progetto** (o **Aggiungi progetto** / *Create a project*).
3. **Nome del progetto**: `rist-<cognome>-<città>` → es. `rist-rossi-milano`.
   - ✅ Sotto il nome compare l'**ID progetto** (può avere dei numeri in più). **Annotalo**: ______________
4. Se chiede di accettare i termini: spunta → **Continua**.
5. Se propone l'assistente AI (Gemini): lascialo spento → **Continua**.
6. **Google Analytics**: **spegni** l'interruttore → **Crea progetto**.
   - ✅ Rotellina di attesa, poi *Il nuovo progetto è pronto* → **Continua**.
7. Controlla il piano: in basso a sinistra (o accanto al nome) deve esserci **Spark** (gratuito).
   - ❌ Se propone **Blaze** / **Upgrade**: **non accettare** (è a pagamento e chiede la carta).

### 9.3 Crea il database e metti subito le regole

1. Menu a sinistra → **Build** (o **Crea**) → **Realtime Database** → **Crea database** (*Create Database*).
2. **Posizione**: **Belgio (europe-west1)** → **Avanti**.
3. Scegli **Avvia in modalità bloccata** (*Start in locked mode*).
   - ⚠️ **Mai** "modalità di prova" (*test mode*): scade dopo 30 giorni e blocca l'app.
4. **Attiva** (*Enable*).
   - ✅ Scheda **Dati** con in alto l'indirizzo del database, del tipo `https://rist-rossi-milano-default-rtdb.europe-west1.firebasedatabase.app/`. **Annotalo**.
5. **Regole subito** (su un progetto nuovo non ci sono app vecchie da aspettare):
   - Esplora file → `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase` → clic destro su `database.rules.cliente.json` → **Apri con** → **Blocco note** → **Ctrl+A** → **Ctrl+C** → chiudi **senza salvare**;
   - nel browser: scheda **Regole** → clic nel riquadro → **Ctrl+A** → **Ctrl+V** → **Pubblica**.
   - ✅ Conferma senza scritte rosse.
6. Verifica: nuova scheda del browser → l'indirizzo del punto 4 con `.json` in fondo → Invio.
   - ✅ `{"error" : "Permission denied"}`.

### 9.4 Accendi i metodi di accesso (Authentication)

1. Menu a sinistra → **Build** → **Authentication** → **Inizia** (*Get started*).
2. Scheda **Metodo di accesso** (*Sign-in method*) → **Anonimo** (*Anonymous*) → accendi l'interruttore → **Salva**.
   - ✅ *Anonimo — Attivato*.
3. **Aggiungi nuovo provider** → **Email/password** → accendi **solo il primo** interruttore (non "Link via email") → **Salva**.
   - ✅ *Email/password — Attivato*.
4. **Non creare utenti a mano**: l'account tecnico lo crea la Root da sola (§9.8).

### 9.5 Registra l'app Android e scarica `google-services.json`

1. Calcola l'**ID cliente** come fa la Root: prime 3 lettere del nome del titolare in minuscolo + cognome con l'iniziale maiuscola + numero di 3 cifre successivo al più alto già usato (oggi il più alto è `001`, quindi il prossimo è `002`). Esempio: Mario Rossi → `marRossi002`. Annotalo: ______________ (al §9.7 la Root te lo mostra: se è diverso, **vale quello della Root**).
2. ⚙️ (accanto a **Panoramica del progetto**) → **Impostazioni progetto** → scheda **Generali**.
3. In fondo, **Le tue app** → icona **Android** (il robottino).
4. **Nome pacchetto Android**: `com.example.ristoranteapp.` + ID cliente **tutto minuscolo** → es. `com.example.ristoranteapp.marrossi002`. (Se sbagli non è grave: la build lo corregge.)
5. **Nickname**: il nome del ristorante. **SHA-1**: lascia **vuoto**.
6. **Registra app** → **Scarica google-services.json**.
   - ✅ Il file è nella cartella **Download** del PC.
7. Controlla il nome del file: deve essere **esattamente** `google-services.json`. Se è `google-services (1).json`, sposta altrove quello vecchio e rinomina il nuovo.
8. Nella console: **Avanti** → **Avanti** → **Continua alla console**.
9. Copia per sicurezza il file in `C:\Users\pvittorio\Documents\app personali\config clienti\<ID cliente>\google-services.json` (crea la cartella; la Root comunque lo carica su GitHub da sola al §9.7).

### 9.5-bis (Consigliato) Aggiungi il tuo account come collaboratore

Così gestisci il progetto anche dal tuo account, senza dover entrare ogni volta con quello del cliente.

1. Console del progetto (account del cliente) → ⚙️ → **Impostazioni progetto** → scheda **Utenti e autorizzazioni** → **Aggiungi membro**.
2. Scrivi la **tua** email → ruolo **Proprietario** (o **Editor**) → **Aggiungi membro**.
3. Apri la tua casella email → invito di Firebase → **Accetta**.
   - ✅ Dal tuo account (profilo del browser tuo) vedi anche la card `rist-rossi-milano`.

### 9.6 Git: il codice da compilare è pronto?

Per un **cliente nuovo non si cambia il codice** e non si fa nessun commit: la configurazione del cliente (nome, ID, `google-services.json`, logo) la carica la Root nel repository privato `ristorante-config-rilascio` (§9.7). GitHub compila sempre il ramo **`master`** di `RistoranteApp_V2`.

Controlla solo che `master` contenga l'ultima versione buona:

```bash
cd "C:/Users/pvittorio/Documents/app personali/RistoranteApp_V2"
git fetch origin
git log origin/master --oneline -3      # il primo deve essere l'ultimo merge che hai fatto (§3)
git status                               # su sviluppo-004 non devono esserci lavori a metà da rilasciare
```

- ✅ L'ultimo commit di `origin/master` è quello dell'ultima versione provata → vai avanti.
- ❌ Hai modifiche su `sviluppo-004` che devono andare anche al cliente nuovo → prima fai il **§3** (versione, commit, merge, push).

> Non serve alzare la versione per un cliente nuovo: la sua app parte dalla versione attuale.

### 9.7 Registra il cliente nella Root

**A. Porta i file sul telefono della Root**
1. **Telefono vero**: cavo USB → sul telefono notifica "Ricarica tramite USB" → **Trasferimento file** → in Esplora file apri il telefono → cartella **Download** → copia `google-services.json` e il logo PNG.
   In alternativa: carica i due file su Google Drive dal PC; sul telefono app **Drive** → **⋮** accanto al file → **Scarica**.
2. **Emulatore**: trascina i due file sulla finestra dell'emulatore (finiscono in **Download**).

**B. Crea il cliente**
3. Root → Home → **Cloud APK e rilascio** → card **Nuovo cliente** → **+ Nuovo cliente**.
   - ✅ Finestra **Nuovo cliente** con **Nome Titolare**, **Cognome Titolare**, **Nome App sul Telefono**, **ID cliente (calcolato in automatico)** e i riquadri **File Firebase · google-services.json** e **Icona dell'app · logo_app.png**.
4. **Nome Titolare** `Mario`, **Cognome Titolare** `Rossi`.
   - ✅ **ID cliente** si compila da solo (es. `marRossi002`). **Non modificarlo**. Annotalo.
5. **Nome App sul Telefono**: es. `Trattoria da Mario`.
6. **File Firebase** → **Carica file JSON** → **Download** → `google-services.json`.
   - ✅ *google-services.json caricato! Progetto: <ID progetto>*: deve essere l'ID annotato al §9.2.
   - ❌ *File non valido*: hai scelto il file sbagliato.
7. **Icona dell'app** → **Carica immagine** → il logo (facoltativo).
   - ✅ *Icona logo_app.png caricata correttamente!*
8. **Salva e sincronizza**.
   - ✅ *Cliente salvato! Avvio sync su GitHub…* e poi *Cartella '<ID cliente>' sincronizzata su GitHub (ristorante-config-rilascio)!*; nella lista **Clienti e APK** compare la riga nuova.
   - ❌ *Errore durante il caricamento su GitHub. Controlla il Token GitHub*: card **Repository GitHub** → **Imposta token** → incolla il token valido → poi sulla riga del cliente **Mostra azioni** → **Dati e logo** → **Salva e sincronizza**.

### 9.8 Primo collegamento: account tecnico e password iniziali

1. Root → Home → **Ristoranti clienti** → campo sotto **Scegli il ristorante** → tocca il ristorante nuovo.
   - ✅ Scritta verde **Connesso (accesso sicuro) a <nome>**. In questo momento la Root crea il suo **account tecnico** nel progetto del cliente.
   - ❌ Avviso arancione: Email/password non è attivo → §9.4 punto 3 → poi **Aggiorna** in alto.
2. Compare (subito o appena tocchi **Entra nel ristorante ›**) la finestra **🔑 Password iniziali dei ruoli** (Titolare, Comanda, Preparazione). **Compare una sola volta.**
3. **📤 CONDIVIDI** → salvale nel gestore di password (o mandale in privato al titolare). **Non** scriverle in file o chat di gruppo. → **CHIUDI**.
   (Se le perdi: Root → **Impostazioni app** → **Password ruoli** → nuove password → **SALVA PASSWORD**.)
4. Sul PC, console del progetto del cliente → **Authentication** → **Utenti** → **F5**.
   - ✅ C'è un utente **con un'email**: è l'account tecnico della Root (la stessa email che vedi negli altri progetti clienti). Non cancellarlo mai e non cambiargli la password.
5. Root → **Entra nel ristorante ›** → **Licenza e APK**.
   - ✅ Card **Licenza**: **Licenza attiva**; card **Identità, JSON e logo**: titolare e ID giusti.

### 9.9 Moduli e menu

1. Root → cliente → **Entra nel ristorante ›** → **Impostazioni app** → **Moduli**.
2. Apri una sezione alla volta e imposta quello che usa il ristorante:
   - **Reparti e smistamento** (Cucina / Griglia / Pizza, schermi e stampanti, smistamento con la pizza, chiamata piatti);
   - **Cassa** (stampante cassa, bambini, saletta);
   - **Funzioni, prenotazioni e carni** (prenotazioni, consigliati, caricamento CSV, **Magazzino** acceso di default, **Pianta della sala** spenta di default);
   - **Scontrino, logo e QR**; **Sezioni del menu**; **Ordine delle sezioni**; **Formato comande** (anche "cosa stampano i reparti con una rettifica"); **Report e grafici**.
3. In fondo **SALVA MODULI**.
   - ✅ *Configurazione salvata sul Firebase di <nome>!*
4. **Menu**: compila il file con la guida `documentazione/manuali/scaricaxls.html` (modello o esempio completo) → copialo sul telefono della Root (come al §9.7 A) → Root → cliente → **Importa da file** → **Scegli file .xls o .csv**.
   - ✅ Messaggio con *nuove voci* e nessuna riga scartata (o solo quelle che ti aspetti).
   - In alternativa: i piatti uno a uno da **Menu completo**, oppure lo fa il titolare dall'app (Configurazione → Importa menu da CSV / XLS).

### 9.10 Compila l'app del cliente

1. Root → **Cloud APK e rilascio** → **Clienti e APK** → **Nessuno** (toglie tutte le spunte) → spunta **solo il cliente nuovo**.
2. **Aggiornamento obbligatorio**: spento. Note: es. "Prima installazione".
3. **AVVIA BUILD (1)** → **AVVIA COMPILAZIONE** → **PERFETTO**.
4. Sul PC: GitHub → `RistoranteApp_V2` → **Actions** → aspetta la spunta **verde** (5–10 minuti).
   - ❌ Rossa: apri il passo rosso e mandami la foto (spesso: token GitHub scaduto o file `google-services.json` sbagliato).
5. Controlla su `ristorante-apk-rilascio` che ci siano `APK_<ID cliente>.apk` e `versione_<ID cliente>.json`.
6. Root → riga del cliente → **Mostra azioni** → **Scarica**.
   - ✅ *APK Scaricata in Download!* con il nome `APK_<ID cliente>.apk`.
   - ❌ *APK non ancora presente su GitHub*: aspetta la spunta verde e riprova.
7. Invia l'APK al titolare: riga del cliente → **Invia APK su WhatsApp** (o **Mostra azioni** → **WhatsApp**).

### 9.11 Installazione al ristorante

1. Su **ogni** telefono del ristorante: apri il file APK (dal messaggio WhatsApp, oppure app **File** → **Download**) → se chiede **"Installa app sconosciute"** → **Impostazioni** → **Consenti da questa fonte** → indietro → **Installa**.
   - ✅ Icona con il logo e il nome del ristorante.
2. Apri l'app.
   - ✅ Schermata di accesso con **Titolare**, **Comanda**, **Preparazione** e in basso **Versione 1.1.x**.
3. Sul telefono del titolare: **Titolare** → password iniziale del Titolare (§9.8) → spunta **Ricorda l'accesso su questo telefono** → **ENTRA** → **Registrazione operatore**: nome e cognome → **SALVA E CONTINUA**.
   - ✅ **Online · Titolare (Admin)**.
4. Il titolare cambia subito le 3 password: **Configurazione** → **Impostazioni** → **Password, telefoni e turno** → **Cambio password** → scrive le nuove password di Titolare, Preparazione e Comanda → **SALVA PASSWORD**.
   - ✅ *Password salvate con successo!*
5. Ogni collaboratore, sul suo telefono: tocca il suo ruolo → password → **ENTRA** → **Registrazione operatore**: nome e cognome → **SALVA E CONTINUA**.
6. **Stampanti**: configurale sul posto seguendo `operazioni_manuali.md` (Blocco 7 per le stampanti di rete, Blocco 8 per le Bluetooth); alla fine salva gli IP nella Cassaforte IP della Root.
7. **Prova completa**: apri un tavolo, invia un piatto (deve arrivare al reparto), chiudi il conto in Cassa.

### 9.12 Controllo finale

- [ ] Root → cliente → **Impostazioni app** → **Telefoni e turni**: ogni telefono c'è, con il nome scritto al primo accesso, il ruolo e **App v1.1.x**.
- [ ] Indirizzo del database con `.json` in fondo → **Permission denied**.
- [ ] Console → **Authentication** → **Utenti**: c'è l'utente con l'email dell'account tecnico della Root + le righe anonime dei telefoni.
- [ ] Nel gestore di password: account Google del cliente, password iniziali (o nuove) dei ruoli.
- [ ] `config clienti/<ID cliente>/` sul PC con `google-services.json` (copia di sicurezza).
- [ ] Per gli aggiornamenti futuri di questo cliente segui i §1 → §6 (le regole e gli accessi sono già a posto: il §8 **non** serve per i clienti creati con questa guida).

**Da non fare mai per un cliente nuovo**
- Database in **modalità di prova** (scade dopo 30 giorni).
- Accettare il piano **Blaze**.
- Creare a mano utenti in Authentication, o cancellare l'utente dell'account tecnico della Root.
- Scrivere password o credenziali in file, chat o email non private.
- Spuntare in Cloud APK altri clienti oltre a quello nuovo.

---

## 10. Promemoria veloce (aggiornamento)

1. Versione +1 nel file del §1 (app e/o Root).
2. Commit su `sviluppo-004` → push.
3. `master`: pull → merge `sviluppo-004` → push → torna su `sviluppo-004`.
4. Root → Cloud APK → **solo il cliente scelto** → AVVIA BUILD → AVVIA COMPILAZIONE (Root: Sistema e log → AVVIA BUILD ROOT).
5. GitHub Actions verde → file `versione_….json` aggiornato.
6. Telefono → Controlla → AGGIORNA → Installa → verifica la versione.
