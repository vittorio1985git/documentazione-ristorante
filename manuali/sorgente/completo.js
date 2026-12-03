const L = require("./lib");
const { H1, H1c, H2, H3, P, punti, passi, nota, tabella, schermate, schema, copertina, indice, documento, salva } = L;
const { capitoliApp } = require("./app");
const path = require("path");

const OWNER = "vittorio1985git";
const c = [];

c.push(copertina("Manuale d'uso completo", "Console Root e App del ristorante",
  ["Configurazione, rilascio, gestione dei clienti e uso quotidiano", "Versione software 1.1.0 · 24/11/2026",
    "Le immagini sono prese dal ristorante di prova (testVittorio000). Password, token, email e UID sono coperti."]));
c.push(indice());

// =====================================================================================
c.push(H1("Come usare questo manuale"));
c.push(P("Il manuale è scritto per una persona che parte da zero. Segui le parti nell'ordine:"));
c.push(L.tabella(["Parte", "Per chi", "Contenuto"], [
  ["**A. Il sistema**", "Chi gestisce il software", "Come sono collegati app, Firebase e GitHub; i repository; i file di configurazione; Git per principianti; preparazione una tantum"],
  ["**B. Console Root**", "Chi gestisce il software", "Ogni pagina della Root e ogni opzione dei Moduli, con le configurazioni possibili"],
  ["**C. Nuovo cliente**", "Chi gestisce il software", "Dalla creazione del progetto Firebase alla consegna dei telefoni"],
  ["**D. Rilasci e manutenzione**", "Chi gestisce il software", "Aggiornamenti, regole di sicurezza, backup, controlli periodici, problemi comuni"],
  ["**E. App del ristorante**", "Titolare e personale", "Accesso, configurazione, comande, schermi, cassa, prenotazioni, report"],
  ["**F. Regole e vincoli**", "Tutti", "Cosa si può e non si può fare, cosa fare se qualcosa non funziona"],
], [22, 22, 56]));
c.push(L.nota("info", "Esiste anche la **Guida per il ristorante** (file separato): contiene solo la parte E e i vincoli per il cliente, senza le parti tecniche. È quella da consegnare al titolare."));
c.push(H2("Convenzioni"));
c.push(...punti([
  "I nomi in **grassetto** sono pulsanti o voci da toccare, scritti come compaiono sullo schermo.",
  "I testi in `questo carattere` sono nomi di file, cartelle, campi o comandi da copiare esattamente.",
  "`<idCliente>` è l'ID del ristorante (es. `testVittorio000`); i segni < > non vanno scritti.",
  "I riquadri colorati sono: ℹ️ informazione, ✅ esito atteso, ⚠️ attenzione, ⛔ divieto.",
]));
c.push(...nota("pericolo", "Non scrivere mai password, token o chiavi in documenti, chat o email. In questo manuale compaiono solo i **nomi** dei segreti, mai i valori."));

// =====================================================================================
c.push(H1("A. Il sistema"));
c.push(H2("A.1 Come sono collegati i pezzi"));
c.push(P("Il software è fatto di **due app Android** (la Console Root per te e l'app del ristorante per ogni cliente), **Firebase** (i database, gratuiti, di Google) e **GitHub** (dove stanno il codice e dove vengono compilati gli APK)."));
c.push(...schema("schema_architettura", "Schema generale"));
c.push(...tabella(["Parola", "Cosa vuol dire"], [
  ["**Root** (Console Root)", "L'app di amministrazione, solo per te. Gestisce tutti i ristoranti clienti, le loro impostazioni, il menu, la licenza e la compilazione degli APK."],
  ["**App del ristorante**", "L'app installata sui telefoni del locale. Ogni cliente ha il suo APK, con nome e logo del ristorante e il suo database."],
  ["**APK**", "Il file di installazione di un'app Android."],
  ["**Firebase**", "Servizio Google che ospita i database. 1 progetto per la Root + 1 progetto per ogni ristorante, tutti sul piano gratuito **Spark**."],
  ["**Realtime Database**", "Il database di un progetto: un albero di dati che si aggiorna in tempo reale su tutti i telefoni."],
  ["**Authentication**", "Chi può entrare nel database: tu con email e password (Root), i telefoni con un accesso anonimo automatico più la password del ruolo, la Root sui clienti con l'account tecnico `console-root@example.com`."],
  ["**Regole**", "Il \"buttafuori\" del database: decide chi legge e chi scrive."],
  ["**google-services.json**", "La \"carta d'identità\" di un progetto Firebase (indirizzo del database, chiave API). Va dentro l'APK."],
  ["**GitHub**", "Il sito dove stanno i 4 repository e dove le **Actions** compilano gli APK."],
  ["**Repository**", "Una cartella di progetto su GitHub, con tutta la sua storia."],
  ["**Token GitHub (PAT)**", "Una chiave personale che permette alla Root di leggere e scrivere su GitHub e di avviare le compilazioni. Scade dopo un anno."],
  ["**Chiave di firma**", "Il file `ristorante-release.jks` che \"firma\" gli APK. Deve essere sempre la stessa, altrimenti i telefoni rifiutano gli aggiornamenti."],
  ["**OTA**", "Aggiornamento automatico: l'app trova da sola la versione nuova e si aggiorna senza disinstallare."],
  ["**ID cliente**", "Codice unico del ristorante, es. `fraBitonti001` (3 lettere del nome + cognome + numero). Non cambia mai."],
], [26, 74]));

c.push(H2("A.2 Cosa ti serve"));
c.push(...tabella(["Cosa", "Perché", "Note"], [
  ["Account **Google** proprietario dei progetti", "Crea e possiede i progetti Firebase", "Con verifica in due passaggi ed email/telefono di recupero aggiornati. Se lo perdi, perdi tutti i database."],
  ["Account **GitHub** `" + OWNER + "`", "Possiede i 4 repository e i token", "Accesso con verifica in due passaggi."],
  ["**PC Windows** con Android Studio e Git", "Modificare il codice, compilare in locale, firmare", "Android Studio include il JDK (`C:\\Program Files\\Android\\Android Studio\\jbr`)."],
  ["**Chiave di firma** `C:\\chiavi-ristorante\\ristorante-release.jks` e la sua password", "Firma di tutti gli APK", "Copia su chiavetta e su un cloud privato; password in un gestore di password, in un posto diverso dal file."],
  ["**Telefono Android** con la Root", "Usare la Console Root", "Android 8 o successivo."],
  ["Un **ristorante di prova**", "Provare ogni versione prima dei clienti", "Oggi `testVittorio000` (progetto Firebase `ristorante-test-1`)."],
], [30, 30, 40]));

c.push(H2("A.3 I quattro repository GitHub"));
c.push(P("Tutti sotto l'account `" + OWNER + "` (indirizzo `https://github.com/" + OWNER + "/<nome>`)."));
c.push(...tabella(["Repository", "Visibilità", "Contenuto", "Chi lo scrive"], [
  ["`RistoranteApp_V2`", "**Privato**", "Codice dell'app del ristorante; workflow `.github/workflows/build_apk_clienti.yml`; regole `firebase/database.rules.cliente.json`; segreti delle build", "Tu (codice, con Git). La build parte dalla Root"],
  ["`RistoranteRootApp_V2`", "**Privato**", "Codice della Root; workflow `build_apk_root.yml`; `app/google-services.json` del progetto Root; regole `firebase/database.rules.root.json`", "Tu (codice, con Git)"],
  ["`ristorante-config-rilascio`", "**Privato**", "Una cartella per cliente (`fraBitonti001/`, `testVittorio000/`…) con `config_cliente.properties`, `google-services.json`, `logo_app.png`", "La Root (Nuovo cliente, Dati e logo)"],
  ["`ristorante-apk-rilascio`", "**Pubblico**", "Solo i file da scaricare: `APK_<id>.apk`, `versione_<id>.json`, `RistoranteRootApp.apk`, `versione_root.json`", "Le Actions dopo ogni build"],
], [24, 12, 44, 20]));
c.push(...nota("pericolo", ["`ristorante-apk-rilascio` deve restare **pubblico**: i telefoni scaricano da lì gli aggiornamenti.",
  "Gli altri tre devono restare **privati**: contengono codice, chiavi API dei database e configurazioni dei clienti."]));
c.push(H3("Branch (rami) del codice"));
c.push(...punti([
  "`master` è il ramo **ufficiale**: le build avviate dalla Root compilano sempre `master`.",
  "Le modifiche si fanno su un ramo di sviluppo (es. `sviluppo-004`), si provano con gli APK compilati sul PC e solo dopo le prove si uniscono su `master`.",
  "Quindi: niente **AVVIA BUILD** finché le modifiche provate non sono su `master`, altrimenti GitHub compila la versione vecchia.",
]));

c.push(H2("A.4 I file di configurazione"));
c.push(...tabella(["File", "Dove sta", "A cosa serve"], [
  ["`google-services.json` (cliente)", "Scaricato dalla console Firebase del cliente; caricato nella Root (box 1); salvato in `ristorante-config-rilascio/<id>/`", "Collega l'APK del cliente al suo database. La build riscrive da sola il nome del pacchetto."],
  ["`google-services.json` (Root)", "`RistoranteRootApp_V2/app/`", "Collega la Root al progetto `mia-console-root-ristoranti`."],
  ["`config_cliente.properties`", "`ristorante-config-rilascio/<id>/` (lo scrive la Root)", "Identità del cliente usata dalla build (tabella sotto)."],
  ["`logo_app.png`", "`ristorante-config-rilascio/<id>/`", "Icona dell'app (PNG o JPEG, quadrato, almeno 512×512). La build lo trasforma in icone di tutte le misure."],
  ["`ristorante-release.jks`", "`C:\\chiavi-ristorante\\` + backup", "Chiave di firma unica per app e Root (alias `ristorante`)."],
  ["`keystore.properties`", "Cartella di ogni progetto sul PC (**mai** su Git)", "Dice ad Android Studio dove sono la chiave e la sua password, per le build firmate sul PC."],
  ["Segreti GitHub", "Settings → Secrets and variables → Actions di `RistoranteApp_V2` e `RistoranteRootApp_V2`", "`RELEASE_KEYSTORE_BASE64`, `RELEASE_KEYSTORE_PASSWORD`, `RELEASE_KEY_ALIAS`, `RELEASE_KEY_PASSWORD`, `GH_PAT`: chiave di firma e token per le build."],
  ["`VersioneAppConfig.java` / `VersioneRootConfig.java`", "Codice dell'app e della Root", "Numero di versione (`VERSIONE_SOFTWARE`, `VERSIONE_ROOT`, es. `1.1.0`). Va alzato a ogni rilascio."],
  ["`versione_<id>.json`, `versione_root.json`", "`ristorante-apk-rilascio`", "Scritti dalla build: versione, note, obbligatorio, indirizzo dell'APK. I telefoni li leggono per l'OTA."],
  ["`database.rules.cliente.json`, `database.rules.root.json`", "Cartella `firebase/` dei due progetti", "Regole di sicurezza da incollare nella console Firebase (D.2)."],
], [27, 33, 40]));
c.push(H3("config_cliente.properties"));
c.push(...tabella(["Campo", "Esempio", "Significato"], [
  ["`NOME_APP_TELEFONO`", "Gestione St James", "Nome sotto l'icona del telefono"],
  ["`NOME_COGNOME_CLIENTE`", "Francesco Bitonti", "Titolare (finisce nel file di versione)"],
  ["`ID_UNIVOCO_CLIENTE`", "fraBitonti001", "ID del cliente: nome dell'APK, del file di versione e del pacchetto Android (`com.example.ristoranteapp.frabitonti001`, in minuscolo)"],
  ["`URL_CLOUD_APK`", "indirizzo raw di ristorante-apk-rilascio (ramo main)", "Dove l'app cerca gli aggiornamenti (lo imposta la Root)"],
], [28, 30, 42]));
c.push(...nota("attenzione", "Il file lo scrive la Root quando salvi un cliente: non modificarlo a mano. L'ID non deve mai cambiare, altrimenti i telefoni non riconoscono più gli aggiornamenti."));

c.push(H2("A.5 Firebase"));
c.push(H3("Progetto della Root (`mia-console-root-ristoranti`)"));
c.push(...punti([
  "**Realtime Database** (Belgio, europe-west1) con `miei_clienti_ristoranti` (un figlio per cliente: ID, titolare, nome, JSON, logo, IP di backup delle stampanti) e `configurazione_accesso_root` (`githubToken`, `passwordTecnicaClienti`).",
  "**Authentication**: solo **Email/password**, con un solo utente (tu). Le regole fanno entrare solo il tuo UID.",
  "Non modificare i dati a mano dalla console: si fa tutto dalla Root.",
]));
c.push(H3("Progetto di ogni cliente"));
c.push(...punti([
  "**Realtime Database** (europe-west1) con i dati del locale: `configurazione` (menu), `impostazioni_app`, `impostazioni_immagini`, `tavoli_attivi`, `storico`, `report_statistiche`, `report_comande`, `utenti_app` (password dei ruoli), `sessioni`, `dispositivi_registrati`, `stato_licenza_app`, `stampanti`, `cucina_eseguiti` / `griglia_eseguiti` / `pizza_eseguiti`, `cucina_marcia` (chiamate), `stampe_in_attesa`, prenotazioni, notifiche, log.",
  "**Authentication**: **Anonimo** (i telefoni) ed **Email/password** (l'account tecnico della Root, che la Root crea da sola).",
  "Non cancellare `console-root@example.com` e non cambiargli la password dalla console: la Root non potrebbe più gestire il cliente.",
]));
c.push(H3("Limiti del piano gratuito Spark (per ogni progetto)"));
c.push(...tabella(["Limite", "Valore", "Controllo"], [
  ["Dati salvati", "1 GB", "Root → Calcola memoria; console → Realtime Database → Utilizzo"],
  ["Dati scaricati", "10 GB al mese", "Console → Utilizzo"],
  ["Telefoni collegati insieme", "100", "—"],
], [30, 20, 50]));
c.push(...nota("pericolo", ["Non passare mai un progetto al piano **Blaze** (a pagamento) e non creare database in **modalità di prova** (scade dopo 30 giorni e blocca l'app).",
  "Se un ristorante supera i limiti, Firebase può fermare il suo database fino al mese dopo: per questo c'è il controllo mensile della memoria."]));

c.push(H2("A.6 Git e GitHub per chi parte da zero"));
c.push(...tabella(["Termine", "Cosa vuol dire"], [
  ["**clone**", "Scaricare un repository sul PC la prima volta"],
  ["**commit**", "Una \"fotografia\" delle modifiche, con una descrizione"],
  ["**push**", "Mandare i commit dal PC a GitHub"],
  ["**pull**", "Scaricare da GitHub le modifiche fatte altrove"],
  ["**branch**", "Un ramo di lavoro separato (es. `sviluppo-004`)"],
  ["**pull request / merge**", "Proposta di unire un ramo su `master`, e l'unione vera e propria"],
  ["**Actions**", "I programmi automatici di GitHub che compilano gli APK"],
], [25, 75]));
c.push(H3("Prima volta sul PC"));
c.push(...passi([
  "Installa **Git** da https://git-scm.com (opzioni predefinite) e **Android Studio** da https://developer.android.com/studio.",
  "Apri **PowerShell** e configura il tuo nome: `git config --global user.name \"Nome Cognome\"` e `git config --global user.email \"tua-email\"`.",
  "Scegli la cartella di lavoro (es. `C:\\Users\\<utente>\\Documents\\app personali`) e scarica i repository:",
  ["`git clone https://github.com/" + OWNER + "/RistoranteApp_V2.git`", "`git clone https://github.com/" + OWNER + "/RistoranteRootApp_V2.git`", "`git clone https://github.com/" + OWNER + "/ristorante-config-rilascio.git` (facoltativo: lo gestisce la Root)"],
  "Alla prima operazione GitHub chiede di accedere: si apre il browser, entra con l'account `" + OWNER + "`.",
  "Copia `keystore.properties` nelle cartelle `RistoranteApp_V2` e `RistoranteRootApp_V2` (D.1, preparazione una tantum).",
]));
c.push(H3("Lavoro di tutti i giorni"));
c.push(...passi([
  "Entra nella cartella del progetto: `cd RistoranteApp_V2`.",
  "Aggiorna il PC: `git checkout master` e poi `git pull`.",
  "Crea un ramo per il lavoro: `git checkout -b sviluppo-005`.",
  "Modifica il codice con Android Studio e prova (D.1).",
  "Salva le modifiche: `git add -A` e poi `git commit -m \"descrizione chiara\"`.",
  "Mandale su GitHub: `git push -u origin sviluppo-005`.",
  "Quando le prove sono OK, unisci su `master` dal sito (sotto).",
]));
c.push(H3("Unire un ramo su master dal sito GitHub"));
c.push(...passi([
  "Apri `https://github.com/" + OWNER + "/RistoranteApp_V2` → scheda **Pull requests** → **New pull request**.",
  "In alto scegli **base: master** ← **compare: sviluppo-005**.",
  "**Create pull request** → di nuovo **Create pull request**.",
  "**Merge pull request** → **Confirm merge**.",
  "Ripeti per `RistoranteRootApp_V2` se hai modificato anche la Root.",
]));
c.push(...nota("ok", "Sulla pagina del repository `master` mostra l'ultimo commit. Nella scheda **Actions** non parte nulla da solo: le build partono dalla Root o a mano."));
c.push(H3("Vedere l'esito di una build"));
c.push(...punti([
  "`https://github.com/" + OWNER + "/RistoranteApp_V2/actions` (app) oppure `.../RistoranteRootApp_V2/actions` (Root).",
  "Pallino **giallo** = in corso (5–10 minuti), **verde** = riuscita, **rosso** = fallita.",
  "Se è rossa: apri l'esecuzione → **build-apks** → leggi le righe rosse. Se un cliente fallisce, gli altri vengono pubblicati lo stesso.",
  "Nell'esecuzione c'è la riga **\"Impronta certificato di firma\"**: deve essere quella della chiave ufficiale (SHA-256 che inizia con `3F:B4:C8:1E`).",
]));
c.push(H3("Il token GitHub (creazione e rinnovo annuale)"));
c.push(...passi([
  "GitHub → foto profilo → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.",
  "**Token name**: `ristorante-root-<anno>`; **Expiration**: Custom, tra un anno (metti un promemoria una settimana prima).",
  "**Resource owner** `" + OWNER + "`; **Repository access**: Only select repositories → i 4 repository.",
  "**Permissions → Repository permissions**: **Contents** = Read and write (Metadata resta Read-only, tutto il resto No access).",
  "**Generate token** e copialo (compare una sola volta) in un Blocco note **senza salvarlo**.",
  "Mettilo nel segreto `GH_PAT` di `RistoranteApp_V2` e di `RistoranteRootApp_V2` (Settings → Secrets and variables → Actions → matita → Update secret).",
  "Mettilo nella Root: **Cloud APK e rilascio** → **Imposta token** → incolla → **SALVA TOKEN**.",
  "Prova con **Leggi da GitHub** nella Root; poi revoca il token vecchio e chiudi il Blocco note senza salvare.",
]));
c.push(...nota("attenzione", "Se il token scade, l'app dei clienti continua a funzionare, ma dalla Root non puoi più compilare né salvare clienti."));

c.push(H2("A.7 Preparazione una tantum (già fatta: serve se cambi PC o account)"));
c.push(...tabella(["Passo", "Cosa fare", "Dettagli"], [
  ["1. Chiave di firma", "Crearla una sola volta con `keytool` (JDK di Android Studio) in `C:\\chiavi-ristorante\\ristorante-release.jks`, alias `ristorante`", "Backup su chiavetta + cloud privato. **Mai** crearne una nuova: gli aggiornamenti smetterebbero di funzionare."],
  ["2. Segreti GitHub", "Nei due repository di codice: `RELEASE_KEYSTORE_BASE64` (il file .jks in Base64), `RELEASE_KEYSTORE_PASSWORD`, `RELEASE_KEY_ALIAS` = `ristorante`, `RELEASE_KEY_PASSWORD`, `GH_PAT`", "Il comando per copiare la chiave in Base64 è sotto la tabella."],
  ["3. keystore.properties", "Nelle cartelle dei due progetti: `storeFile=C:/chiavi-ristorante/ristorante-release.jks`, `storePassword=…`, `keyAlias=ristorante`, `keyPassword=…`", "Salvalo come \"Tutti i file\" (non .txt). È escluso da Git: non va mai su GitHub."],
  ["4. Firebase Root", "Progetto `mia-console-root-ristoranti`: Authentication → Email/password attivo → Aggiungi utente (tua email)", "Copia l'UID e mettilo in `database.rules.root.json`, poi pubblica le regole (D.2)."],
  ["5. Token GitHub", "A.6", "Nei segreti e nella Root."],
  ["6. Root sul telefono", "Installa `RistoranteRootApp.apk` da `ristorante-apk-rilascio` e accedi con la tua email", "B.1"],
], [18, 45, 37]));
c.push(P("Per copiare negli appunti la chiave in Base64 (segreto `RELEASE_KEYSTORE_BASE64`), in PowerShell:"));
c.push(P("`[Convert]::ToBase64String([IO.File]::ReadAllBytes(\"C:\\chiavi-ristorante\\ristorante-release.jks\")) | Set-Clipboard`"));
c.push(P("Poi nel segreto su GitHub: clic nel riquadro → Ctrl+V → Add secret. Non incollarlo da nessun'altra parte."));

// =====================================================================================
c.push(H1("B. Console Root"));
c.push(P("La Root è la tua console: un'app Android che gestisce tutti i ristoranti. In alto ci sono sempre lo stato (**Online · Root · nome del cliente**), **Aggiorna** (ricarica i dati del cliente), **Esci** e il percorso (Home › Ristoranti › …). Il riquadro **Database** mostra la memoria del database attivo: tocca **Calcola** per misurarla."));
c.push(H2("B.1 Installazione e accesso"));
c.push(...passi([
  "Installa la Root dal link `https://raw.githubusercontent.com/" + OWNER + "/ristorante-apk-rilascio/main/RistoranteRootApp.apk` (Consenti da questa fonte → Installa).",
  "Scrivi la **email** e la **password** del tuo utente Firebase della Root.",
  "**Rimani connesso** (spento di default): se lo accendi, alle aperture successive entri senza credenziali. La password non viene salvata; **Esci** lo spegne.",
  "**Password dimenticata?** manda l'email per sceglierne una nuova (controlla anche lo Spam).",
]));
c.push(...nota("info", "Se in Home compare l'avviso arancione \"Accesso sicuro non ancora attivo\", la Root sta usando il vecchio accesso provvisorio: crea il tuo utente Firebase (A.7, passo 4)."));
c.push(H2("B.2 Home"));
c.push(...schermate([["r01_home", "Home della Root"], ["r02_clienti", "Ristoranti clienti"], ["r03_scelta_ristorante", "Scelta del ristorante"]]));
c.push(...tabella(["Card", "Cosa contiene"], [
  ["🍽️ **Ristoranti clienti**", "Scelta del cliente e tutta la sua gestione: licenza, impostazioni, moduli, password, telefoni, stampanti, menu, import"],
  ["🚀 **Cloud APK e rilascio**", "Token GitHub, lettura dei clienti da GitHub, **+ Nuovo cliente**, elenco clienti con build e invio APK su WhatsApp"],
  ["⚙️ **Sistema e log**", "Versione e aggiornamento della Root, log per ristorante, APK della Root, password della console"],
], [30, 70]));
c.push(H2("B.3 Ristoranti clienti"));
c.push(...passi([
  "Tocca il campo **Scegli il ristorante**: si apre l'elenco dei clienti (nome, ID, titolare). Il cliente attivo è evidenziato.",
  "Scegli il cliente: la Root si collega al suo database con l'account tecnico. Sotto compare **Connesso (accesso sicuro) a …**.",
  "**Entra nel ristorante ›** apre la sua dashboard.",
  "**Rimuovi cliente** toglie il cliente solo dalla Root (chiede conferma): il suo database Firebase e la sua cartella su GitHub restano.",
]));
c.push(...nota("attenzione", ["Se compare un avviso arancione sul cliente, nel suo progetto Firebase manca Email/password o l'account tecnico (vedi D.5).",
  "Ogni salvataggio viene bloccato se i dati mostrati appartengono a un altro cliente: non puoi scrivere per sbaglio sul ristorante sbagliato."]));

c.push(H2("B.4 Dashboard del cliente"));
c.push(...schermate([["r04_dashboard", "Dashboard del cliente"], ["r05_licenza_1", "Licenza e identità"], ["r05_licenza_2", "Backup e pacchetto APK"]]));
c.push(H3("Licenza e APK"));
c.push(...tabella(["Riquadro", "Cosa fa"], [
  ["**Licenza**", "**Sospendi**: tutti i telefoni del locale escono subito e non possono rientrare (es. mancato pagamento). **Riattiva**: tornano a funzionare."],
  ["**Identità, JSON e logo**", "Titolare, ID, logo. **Scarica JSON** / **Condividi JSON** del `google-services.json`. **Modifica dati, JSON e logo**: le modifiche vengono salvate anche su GitHub (l'ID non cambia)."],
  ["**Backup del database**", "**Esporta backup completo**: salva tutto il database del cliente in un file JSON nella cartella Download (`backup_<id>_<data>.json`). Il piano gratuito non fa backup automatici: fallo ogni mese."],
  ["**Pacchetto APK**", "**Scarica APK**, **Invia su WhatsApp** dell'ultima versione compilata, oppure **Apri Cloud APK e rilascio**."],
], [26, 74]));

c.push(H2("B.5 Impostazioni dell'app del cliente"));
c.push(...schermate([["r06_impostazioni", "Impostazioni"], ["r07_moduli", "Moduli: 8 sezioni"]]));
c.push(P("Le impostazioni si dividono in **Moduli** (cosa fa l'app), **Password ruoli**, **Telefoni e turni**, **Stampanti**. Nei Moduli ogni sezione si apre toccandola e mostra quante opzioni sono attive; le **i** spiegano ogni voce. Dopo le modifiche premi **SALVA MODULI**: i telefoni del locale si adeguano subito."));
c.push(...nota("info", "Se mentre lavori qualcuno cambia le impostazioni da un telefono, la Root non sovrascrive le tue modifiche non salvate e mostra un banner per ricaricare."));

c.push(H3("Sezione 1 · Reparti e smistamento"));
c.push(...schermate([["r08_mod_reparti_1", "Modalità e reparti"], ["r08_mod_reparti_2", "Schermi, stampanti, smistamento"], ["r08_mod_reparti_3", "Chiamata piatti dalla sala"]]));
c.push(P("**Modalità** (una sola scelta): quali reparti di preparazione ha il locale."));
c.push(...tabella(["Modalità", "Cosa succede"], [
  ["**Solo cucina**", "Tutto ciò che si prepara va alla cucina."],
  ["**Solo griglia**", "Tutto ciò che si prepara va alla griglia."],
  ["**Cucina + griglia**", "Due reparti: ogni piatto ha i suoi flag (Va in cucina / Va alla griglia). Compare **Smistamento ordini**."],
  ["**Solo pizza**", "Solo la pizzeria: ogni voce da preparare va in pizzeria."],
  ["**+ Reparto Pizza**", "Aggiunge la pizzeria come terzo reparto a Solo cucina, Solo griglia o Cucina + griglia, con schermo e stampante propri. Compare **Smistamento con la Pizza**."],
], [25, 75]));
c.push(P("Per **ogni reparto**: **Schermo** (comande sul monitor del reparto), **Stampante** (comande stampate), **Raggruppa piatti uguali** (in stampa \"2 × carbonara\" invece di due righe). Almeno uno tra schermo e stampante deve essere acceso. **Sposta voci in pizzeria…** sceglie le sezioni del menu da mandare alla pizza (Pizze già spuntata)."));
c.push(P("**Smistamento ordini** (Cucina + griglia, una sola scelta). Esempio: carbonara (cucina), tagliata (griglia), tagliata con aggiunta di patate (cucina):"));
c.push(...tabella(["Regola", "Cucina riceve", "Griglia riceve"], [
  ["**Tutto a entrambi i reparti**", "Tutto, con l'etichetta del reparto (CUC/GRI)", "Tutto, con l'etichetta del reparto"],
  ["**Cucina e griglia unificate**", "Un solo schermo e una sola stampa per tutto", "—"],
  ["**Gli extra seguono il piatto**", "Carbonara", "Tagliata con le patate (l'aggiunta segue il piatto)"],
  ["**Solo al reparto di competenza**", "Carbonara + le patate della tagliata", "Tagliata"],
], [30, 35, 35]));
c.push(P("**Smistamento con la Pizza** (con + Reparto Pizza, una sola scelta):"));
c.push(...tabella(["Regola", "Pizzeria", "Cucina / Griglia"], [
  ["**Pizza da sola** (predefinito)", "Solo le pizze", "Non ricevono pizze"],
  ["**La pizzeria vede tutto**", "Pizze + i piatti degli altri reparti, con l'etichetta", "Non ricevono pizze"],
  ["**Tutti vedono tutto**", "Come sopra", "Ricevono anche le pizze, con le aggiunte"],
], [30, 35, 35]));
c.push(...nota("info", "Le voci senza reparto (bevande, coperti) non arrivano mai a nessuno schermo né stampante. Ogni reparto segna fatti i piatti solo sul proprio schermo."));
c.push(P("**📣 Chiamata piatti dalla sala**: **Chiamata sugli schermi** (accesa di default, solo se c'è almeno uno schermo di reparto) e **Chiamata in stampa** (spenta di default, solo se c'è almeno una stampante di reparto: ogni reparto stampa i suoi piatti chiamati, secondo lo smistamento). Con tutte e due spente il pulsante 📣 non compare in Comanda."));

c.push(H3("Sezione 2 · Cassa"));
c.push(P("**Stampante cassa**: stampa di preconti e scontrini non fiscali in Cassa."));
c.push(H3("Sezione 3 · Funzioni, prenotazioni e carni"));
c.push(...schermate([["r09_mod_funzioni_1", "Coperti e fasce orarie"], ["r09_mod_funzioni_2", "Ingredienti e carni"], ["r09_mod_funzioni_3", "Prenotazioni e import"]]));
c.push(...tabella(["Opzione", "Effetto nell'app"], [
  ["**Coperto bambini**", "Bambini in Comanda, Menu e Cassa, con il loro coperto"],
  ["**Saletta baby sitter**", "Sala bambini (sottoinsieme dei bambini) con il suo prezzo"],
  ["**Fasce orarie dei servizi**", "Pranzo dalle/alle, Cena fino alle (inizia 1 minuto dopo il pranzo). Fuori fascia non si aprono tavoli. Le modifica anche il Titolare dall'app."],
  ["**Ingredienti del piatto**", "Mostra gli ingredienti dei piatti in Comanda"],
  ["**Rimozione ingredienti**", "Permette di togliere ingredienti (\"senza cipolla\")"],
  ["**Sconto per rimozione**", "Toglie dal prezzo la detrazione dell'ingrediente rimosso"],
  ["**Grammatura carni**", "Mostra i grammi delle carni a peso"],
  ["**Peso carni da Comanda**", "Il cameriere inserisce il peso (pagina PESI); prezzo = prezzo all'etto × grammi / 100"],
  ["**Consigliati**", "Card Consigliati e tasto ⭐ in Comanda"],
  ["**Prenotazioni** + **Tipo di agenda**", "Card Prenotazioni; **Semplice** (capienza della sala) o **A tavoli** (pianta con semaforo)"],
  ["**Carica CSV / XLS**", "Card di import del menu nell'app del Titolare"],
], [30, 70]));
c.push(H3("Sezione 4 · Scontrino, logo e QR"));
c.push(P("**Personalizza scontrino**: logo e QR code sullo scontrino, scelti da una galleria di immagini (con posizione e dimensione). **Logo delle notifiche**: sostituisce l'icona standard delle notifiche. Le immagini si salvano in un nodo separato del database, così i telefoni non le riscaricano di continuo."));
c.push(...schermate([["r09_mod_scontrino_1", "Scontrino, logo e QR"], ["r09_mod_sezioni_1", "Sezioni del menu"], ["r09_mod_formato_1", "Formato comande"]]));
c.push(H3("Sezione 5 · Sezioni del menu"));
c.push(...punti([
  "Le **19 sezioni** (Antipasti, Angolo gastronomico, Crudi, Primi, Pizze, Secondi, Carni a peso, Panini, Contorni, Piatti vegani, Menu baby, Bibite, Birre, Vini, Liquori, Dolci, Menu fisso, Piatto personalizzato, Piatto del giorno), con la sigla di stampa. Una sezione spenta qui non esiste per il cliente.",
  "Il Titolare può a sua volta spegnere, tra quelle permesse, le sezioni che non usa e cambiarne l'ordine.",
  "**Gruppi di sezioni** (spenti di default): 🥤 Bevande (Bibite, Birre, Vini, Liquori), 🥟 Antipasti (Antipasti, Angolo gastronomico, Crudi), 🥩 Secondi (Secondi, Carni a peso). Un gruppo con almeno 2 sezioni attive diventa una sola pillola in Comanda, con le sotto-schede. Cambia solo la visualizzazione.",
]));
c.push(H3("Sezione 6 · Ordine delle sezioni"));
c.push(P("Frecce ▲ ▼ sulle sole sezioni attive; **Ripristina ordine standard**. È l'ordine predefinito, che il Titolare può cambiare dall'app."));
c.push(H3("Sezione 7 · Formato comande"));
c.push(...tabella(["Stile", "Come esce in stampa e sugli schermi"], [
  ["**Normale**", "Elenco dei piatti nell'ordine dell'invio"],
  ["**Personalizzata**", "Ordinamento scelto (per priorità o per sezione)"],
  ["**Tabellare**", "Tabella con colonne priorità, piatto, sezione, reparto (58 / 80 mm), raggruppata per **Priorità** o **Sezione**"],
], [25, 75]));
c.push(H3("Sezione 8 · Report e grafici"));
c.push(P("**Report presenze e ricavi** (confronti per settimana e fine mese) e **Grafici nei report** (settimana / mese e cibi più venduti): si attivano in modo indipendente."));

c.push(H2("B.6 Password ruoli, telefoni e stampanti"));
c.push(...schermate([["r10_password_1", "Password ruoli (coperte)"], ["r11_telefoni_1", "Telefoni e turni"], ["r12_stampanti_1", "Cassaforte IP stampanti"]]));
c.push(...punti([
  "**Password ruoli**: Titolare (Admin e Cassa), Preparazione (Cucina/Griglia/Pizza), Comanda (Camerieri) → **SALVA PASSWORD**. Cambiare una password disconnette i telefoni di quel ruolo. Alla prima connessione di un cliente nuovo la Root genera le password iniziali e le mostra **una sola volta**, con il tasto Condividi.",
  "**Telefoni e turni**: i dispositivi registrati (nome dell'operatore, modello, ultimo accesso, versione), il turno aperto o chiuso, il blocco temporaneo o definitivo.",
  "**Stampanti**: in alto gli indirizzi configurati ora nel locale; la **Cassaforte IP** li conserva nel database della Root. **Copia questi indirizzi nella Cassaforte** → **Salva nella Cassaforte**. Se il locale perde la configurazione, **RIPRISTINA IP** li rimanda all'app senza toccare stato e salute delle stampanti.",
]));

c.push(H2("B.7 Menu completo e importazione"));
c.push(...schermate([["r13_menu_1", "Menu completo"], ["r14_import_1", "Importa da file"]]));
c.push(...punti([
  "**Menu completo**: scegli la sezione (anche **Ingredienti**), compila la voce (nome, prezzo, detrazione, nome breve in stampa, descrizione, Non disponibile oggi, Non usabile come aggiunta, reparti) → **Salva voce**. Sotto, le voci presenti con ✎ (modifica) e ✕ (elimina).",
  "**Importa da file**: 1) **Scarica il modello** (Excel `.xls` o `CSV`, salvato in Download con tutte le sezioni); 2) compilalo; 3) **Scegli file .xls o .csv**. I piatti nuovi si aggiungono, quelli esistenti (stesso tipo e nome) si aggiornano, le celle vuote non cancellano nulla. Separatore `;`, tab o `,`; prezzi come `12,5`, `1.234,50` o `€ 12,00`. Alla fine un messaggio dice quante voci sono nuove, aggiornate e scartate.",
]));

c.push(H2("B.8 Cloud APK e rilascio"));
c.push(...schermate([["r15_cloud_1", "Cloud APK e rilascio"], ["r16_cloud_azioni", "Azioni di un cliente"], ["r17_nuovo_cliente_1", "Nuovo cliente"]]));
c.push(...tabella(["Elemento", "Cosa fa"], [
  ["**Repository GitHub** · stato della chiave", "Mostra se il token è valido. **Imposta token** lo cambia (si vede solo mascherato). **Leggi da GitHub** importa nella Root i clienti presenti in `ristorante-config-rilascio`."],
  ["**+ Nuovo cliente**", "Titolare, nome dell'app sul telefono, ID calcolato in automatico, `google-services.json` e logo → **Salva e sincronizza** (crea la cartella su GitHub). Vedi parte C."],
  ["**Clienti e APK**", "Elenco con ricerca. Spunta i clienti da compilare (**Solo test**, **Tutti**, **Nessuno**); tocca **Mostra azioni** per Scarica, WhatsApp, Dati e logo."],
  ["**AVVIA BUILD (N)**", "Chiede le note della versione e se l'aggiornamento è **obbligatorio**, poi avvia su GitHub la compilazione dei clienti spuntati. L'esito si vede nelle Actions (A.6)."],
  ["**Invia APK su WhatsApp**", "Manda al titolare il link dell'APK pubblicato."],
], [30, 70]));
c.push(...schermate([["r18_token", "Imposta token (mascherato)"]], 210));

c.push(H2("B.9 Sistema e log"));
c.push(...schermate([["r19_sistema_1", "Versione Root e log (dati coperti)"], ["r19_sistema_2", "APK e password della console"]]));
c.push(...punti([
  "**Versione Console Root**: **Controlla** cerca e installa una versione nuova della Root; **Compila su GitHub** crea su GitHub l'APK della nuova versione della Root (chiede le note nella finestra di conferma). Serve solo dopo aver cambiato il codice della Root e averlo unito su `master`.",
  "**Log e diagnostica**: un log per ogni ristorante (scegli la **Sorgente**): rete, accessi, errori, crash degli ultimi 10 minuti di ogni telefono. **Copia** e **Svuota**.",
  "**APK della Console Root**: **Salva APK** in Download o **Condividi** l'APK installato.",
  "**Password della console**: il tuo UID Firebase (con **Copia**, serve per le regole della Root) e **Cambia password** (con accesso email arriva l'email di reset).",
]));

// =====================================================================================
c.push(H1("C. Nuovo cliente, dalla A alla Z"));
c.push(P("Tempo: circa 1 ora, più l'installazione presso il locale. Segui i passi nell'ordine e spunta ogni casella."));
c.push(H2("C.1 Progetto Firebase"));
c.push(...passi([
  "https://console.firebase.google.com con l'account Google proprietario → **Aggiungi progetto**.",
  "Nome `rist-<cognome>-<città>` (es. `rist-rossi-milano`) → Continua → **Google Analytics spento** → **Crea progetto**. Controlla il piano **Spark** in basso a sinistra.",
  "**Build → Realtime Database → Crea database** → posizione **Belgio (europe-west1)** → **Avvia in modalità bloccata** (mai \"modalità di prova\") → Attiva.",
  "Scheda **Regole**: incolla tutto il file `RistoranteApp_V2\\firebase\\database.rules.cliente.json` → **Pubblica** (su un progetto nuovo si mettono subito).",
  "**Build → Authentication → Inizia** → **Anonimo** attivo → **Aggiungi nuovo provider** → **Email/password** (solo il primo interruttore) → Salva. Non creare utenti.",
  "⚙️ **Impostazioni progetto** → Generali → **Aggiungi app** → Android → nome pacchetto `com.example.ristoranteapp.<idcliente in minuscolo>` (se non conosci ancora l'ID, va bene un nome valido qualsiasi: la build lo corregge), nickname = nome del ristorante, SHA-1 vuoto → **Registra app** → **Scarica google-services.json** → Avanti → Continua alla console.",
]));
c.push(H2("C.2 Registrare il cliente nella Root"));
c.push(...passi([
  "Root → **Cloud APK e rilascio** → **+ Nuovo cliente**.",
  "Nome e cognome del titolare e **Nome App sul Telefono** (il nome sotto l'icona). L'ID viene calcolato da solo (es. `marRossi001`): annotalo.",
  "**Carica file JSON**: il `google-services.json` scaricato. **Carica immagine**: il logo (PNG quadrato, almeno 512×512).",
  "**Salva e sincronizza**: la Root salva il cliente e crea su GitHub la cartella `ristorante-config-rilascio/<id>/`.",
  "Ristoranti clienti → scegli il nuovo cliente. La Root crea l'account tecnico e le **password iniziali dei 3 ruoli**, che compaiono **una sola volta**: condividile in modo sicuro con il titolare.",
  "Nella console Firebase del cliente controlla in Authentication → Utenti che ci sia `console-root@example.com`.",
]));
c.push(H2("C.3 Configurare e compilare"));
c.push(...passi([
  "Root → cliente → Impostazioni → **Moduli**: reparti e smistamento, cassa, funzioni, scontrino, sezioni → **SALVA MODULI** (parte B.5).",
  "Menu: **Importa da file** con il modello compilato, oppure **Menu completo** voce per voce.",
  "Root → **Cloud APK e rilascio** → spunta solo il nuovo cliente → **AVVIA BUILD** → attendi il pallino verde nelle Actions.",
  "**Invia APK su WhatsApp** al titolare (o Mostra azioni → Scarica).",
]));
c.push(H2("C.4 Installazione presso il locale"));
c.push(...passi([
  "Su ogni telefono: installa l'APK (Consenti da questa fonte → Installa; Play Protect → Installa comunque).",
  "Primo accesso come **Titolare** con la password iniziale; il titolare cambia subito le 3 password (Impostazioni → Password, telefoni e turno → Cambio password).",
  "Ogni collaboratore fa il primo accesso con il suo ruolo e scrive Nome e Cognome.",
  "Stampanti: IP fisso (D.4), poi in app Configurazione → Stampanti → Cerca / IP → Prova connessione → Stampa di prova → Salva, e Prova connessione da ogni telefono.",
  "Root → cliente → Impostazioni → Stampanti → **Copia questi indirizzi nella Cassaforte** → **Salva nella Cassaforte**.",
  "Prova completa: un tavolo con piatti di tutti i reparti, invio, schermi/stampe, chiamata, conto, chiusura. Poi consegna la **Guida per il ristorante**.",
]));

// =====================================================================================
c.push(H1("D. Rilasci, sicurezza e manutenzione"));
c.push(H2("D.1 Rilasciare una versione nuova"));
c.push(...schema("schema_rilascio", "Dal codice ai telefoni"));
c.push(...passi([
  "Sul ramo di sviluppo alza la versione: `VERSIONE_SOFTWARE` in `RistoranteApp_V2/app/src/main/java/com/example/ristoranteapp/VersioneAppConfig.java` (es. da `1.1.0` a `1.1.1`). Per la Root: `VERSIONE_ROOT` in `VersioneRootConfig.java`.",
  "Compila e prova sul PC: in PowerShell, dalla cartella del progetto, `$env:JAVA_HOME=\"C:\\Program Files\\Android\\Android Studio\\jbr\"; .\\gradlew assembleRelease`. L'APK firmato è in `app\\build\\outputs\\apk\\release\\`; installalo sopra quello esistente sul telefono di prova.",
  "Prove OK → commit, push, unione su `master` (A.6).",
  "Root → **Cloud APK e rilascio** → spunta **solo il cliente di test** → **AVVIA BUILD** → pallino verde → sul telefono di prova compare l'aggiornamento → prova.",
  "Poi spunta gli altri clienti (**Tutti**) → **AVVIA BUILD**. Spunta **obbligatorio** solo per correzioni importanti.",
  "Root: Sistema e log → **Compila su GitHub** → poi **Controlla** per aggiornare la Root.",
]));
c.push(...nota("attenzione", ["Se la versione è uguale a quella pubblicata il workflow avvisa (i telefoni non vedrebbero nulla); se è più vecchia blocca la build.",
  "Un APK firmato con un'altra chiave (per esempio quello \"debug\" del tasto ▶ di Android Studio) non si installa sopra quello ufficiale: va disinstallata prima l'app."]));
c.push(H2("D.2 Regole di sicurezza Firebase"));
c.push(...passi([
  "Prima: tutti i telefoni di quel cliente hanno l'app 1.1.0 o successiva (versione in basso nel login) e in Authentication → Utenti c'è `console-root@example.com`.",
  "Console → progetto → **Realtime Database** → **Regole** → clic nel testo → Ctrl+A → Ctrl+C → incolla in un Blocco note e salva come `C:\\chiavi-ristorante\\regole-vecchie-<cliente>.txt` (il tuo \"ritorno indietro\").",
  "Apri `database.rules.cliente.json` (o `database.rules.root.json` per la Root, che deve contenere il tuo UID e non `INSERISCI_QUI_IL_TUO_UID`) → Ctrl+A → Ctrl+C.",
  "Nella console: Ctrl+A → Ctrl+V → **Pubblica**. Se compaiono errori in rosso, non pubblicare.",
  "Verifica: apri nel browser l'indirizzo del database con `/.json` in fondo → deve rispondere `Permission denied`. Poi prova login dei 3 ruoli, comande, cassa, Root.",
  "Se qualcosa non va: incolla di nuovo le regole vecchie → Pubblica (30 secondi, nessun dato si perde).",
]));
c.push(H2("D.3 Backup"));
c.push(...punti([
  "**Ogni mese**: Root → ogni cliente → Licenza e APK → **Esporta backup completo** → copia i file dalla cartella Download del telefono al tuo cloud privato.",
  "**Chiave di firma**: due copie (chiavetta + cloud privato) e la password in un gestore; controllale una volta l'anno.",
]));
c.push(H2("D.4 Stampanti con IP fisso"));
c.push(...passi([
  "Stampa l'autotest: stampante spenta, tieni premuto **FEED**, accendi, rilascia dopo 2–3 secondi. Leggi **IP Address** e **MAC Address**.",
  "Metodo consigliato, nel router (`192.168.1.1`, `192.168.0.1`, `192.168.1.254` o `fritz.box`): Rete locale / LAN → DHCP → **Indirizzi riservati / Assegnazione statica** → riconosci la stampante dal MAC → tieni l'IP attuale → Salva. Sul FRITZ!Box: Rete domestica → Rete → matita accanto alla stampante → \"Assegna sempre lo stesso indirizzo IPv4\".",
  "In alternativa, dalla pagina web della stampante: DHCP disattivato, IP fisso fuori dall'intervallo del router, maschera `255.255.255.0`, gateway = IP del router.",
  "Spegni e riaccendi router e stampante: l'IP deve restare lo stesso.",
  "Controlla che i telefoni siano sul Wi-Fi principale (non Ospiti) e che l'\"isolamento client\" del router sia spento: i primi tre numeri dell'IP del telefono devono essere uguali a quelli della stampante.",
]));
c.push(H2("D.5 Manutenzione periodica"));
c.push(...tabella(["Quando", "Cosa fare"], [
  ["Ogni mese", "Backup di ogni cliente; memoria (Root → Calcola: avvisa se oltre il 60%); email di Firebase (regole, consumi) e di GitHub (build fallite)"],
  ["A ogni versione", "Prima il cliente di test, poi gli altri; obbligatorio solo se serve"],
  ["Ogni anno", "Rinnovo del token GitHub una settimana prima della scadenza (A.6); controllo dei backup della chiave"],
  ["Ogni 1–2 anni", "Aggiornamento di manutenzione delle librerie Firebase e di Android"],
], [20, 80]));
c.push(H2("D.6 Problemi comuni"));
c.push(...tabella(["Cosa vedi", "Causa probabile", "Cosa fare"], [
  ["Email \"regole non sicure\"", "Regole ancora aperte su quel progetto", "D.2 per quel progetto"],
  ["Login che gira all'infinito o \"Permesso negato\" dopo le regole", "App vecchia sul telefono, oppure Anonimo non attivo", "Aggiorna l'app; Authentication → Anonimo; se serve, regole vecchie"],
  ["La Root non vede i dati di un cliente (avviso arancione)", "Manca Email/password o `console-root@example.com` nel progetto cliente", "Attiva Email/password, riapri il cliente nella Root"],
  ["Build rossa \"firmato con una chiave diversa\"", "Segreti della chiave sbagliati", "Ricontrolla i 4 segreti RELEASE_* (A.7)"],
  ["Build rossa \"versione più vecchia\"", "`VERSIONE_SOFTWARE` non alzata", "Alza la versione, commit, push, unione"],
  ["Il telefono non vede l'aggiornamento", "Versione non alzata, build non finita, oppure controllo fatto da meno di 10 minuti", "Impostazioni → Aggiornamenti → Controlla"],
  ["\"App non installata\" / \"pacchetto in conflitto\"", "APK firmato con un'altra chiave", "Usa solo APK ufficiali; disinstalla la versione debug"],
  ["Non stampa", "IP cambiato, stampante spenta o in pausa, telefono su rete Ospiti", "Pallino della stampante, Prova connessione, D.4"],
  ["\"Sessione terminata\" su tutti i telefoni", "Licenza sospesa o turno chiuso", "Root → Licenza → Riattiva; Titolare → riapri il turno"],
  ["La Root non compila (\"token\")", "Token scaduto o revocato", "A.6, rinnovo del token"],
  ["Database fermo a fine mese", "Limite Spark superato", "Pulizia archivi; controlla la memoria"],
], [30, 35, 35]));

// =====================================================================================
c.push(capitoliApp(false));

c.push(H1("E7. Come cambia l'app con le configurazioni"));
c.push(...tabella(["Se dalla Root…", "nell'app…"], [
  ["Modalità **Solo cucina / Solo griglia / Cucina + griglia / Solo pizza / + Pizza**", "Compaiono solo gli schermi e le stampanti di quei reparti; nel menu ci sono solo i flag dei reparti attivi"],
  ["Spegni lo **schermo** di un reparto", "Sparisce la sua card in Gestione e nella Home di Preparazione"],
  ["Spegni la **stampante** di un reparto", "Il reparto non stampa; la sua card in Stampanti sparisce"],
  ["Cambi lo **Smistamento**", "Cambia quali piatti arrivano a ogni schermo, stampa, Produzione e chiamata"],
  ["Spegni le due **chiamate**", "Sparisce il pulsante 📣 in Comanda"],
  ["Spegni **Coperto bambini** / **Saletta**", "Spariscono i campi bambini/saletta in Comanda, Menu e Cassa"],
  ["Accendi **Peso carni da Comanda**", "Compare il pulsante PESI in Comanda"],
  ["Spegni **Consigliati** / **Prenotazioni** / **Carica CSV**", "Spariscono le relative card e il tasto ⭐"],
  ["Accendi i **Gruppi di sezioni**", "In Comanda una sola pillola per gruppo, con le sotto-schede"],
  ["Spegni una **sezione**", "Sparisce da Comanda, Menu, Consigliati e Cassa"],
  ["Cambi il **Formato comande**", "Cambiano stampa e schermi dei reparti"],
  ["Spegni **Report presenze** o **Grafici**", "Spariscono le schede Confronti/grafici nei report"],
  ["**Sospendi** la licenza", "Tutti i telefoni escono con \"Sessione terminata\""],
], [45, 55]));

c.push(H1("F. Regole e vincoli"));
c.push(...require("./vincoli").vincoli(false));

module.exports = c;
if (require.main === module) {
  salva(documento("Manuale completo · Root e App Ristorante", c), path.join(__dirname, "Manuale_completo_Root_e_App.docx"));
}
