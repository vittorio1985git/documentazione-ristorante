# Piano di test completo — App Ristorante e Console Root

Questo documento contiene **tutte** le prove da fare per poter dire che l'app del ristorante e la Console Root funzionano senza errori, **in tutte le configurazioni che la Root permette di scegliere**.

Contiene anche, riordinate, **tutte le prove che ti avevo già chiesto e che non hai ancora fatto**:
- Tappa 1, prove 1.1–1.22;
- Blocchi 4, 5.1–5.6, 6.3 e 7 di `operazioni_manuali.md`.

Nessuna è stata tolta: in fondo (Sezione E) c'è la tabella "vecchio numero → nuovo codice".

> Scritto il 21/11/2026 sul codice del branch `sviluppo-004`, con la Fase 10 compresa: app 1.1.0, Root 1.1.0.

---

## Come usare questo documento

**Ordine consigliato**
1. **Sezione 0** — preparazione: si fa una volta sola, circa 1 ora.
2. **Sezione B, profilo C1** (tutto come di fabbrica): esegui **tutti** i casi della Sezione C. È il giro più lungo.
3. **Profili C2 … C20**: per ognuno imposti la configurazione nella Root ed esegui **solo** i casi indicati nella sua scheda, che sono quelli toccati da quella configurazione.
4. **Sezione C, gruppi OTA, SIC, REG**: aggiornamento automatico, regole di sicurezza e regressione finale.
5. **Sezione D**: criteri finali e modulo riepilogo.

**Perché non si provano tutte le combinazioni.** Le opzioni della Root sono più di 40: tutte le combinazioni sarebbero milioni. Si usa il metodo "a coppie" (pairwise), come nei collaudi professionali. Ogni opzione viene provata accesa e spenta, e ogni coppia di opzioni che si influenzano a vicenda (per esempio reparti e stampanti, bambini e saletta, ingredienti e rimozione) compare insieme in almeno un profilo. Con 21 profili (C1…C20, con C5 diviso in C5a e C5b) si copre tutto quello che può davvero rompersi.

**Dispositivi**

| Dispositivo | A cosa serve |
|---|---|
| **Telefono A** | Cameriere (ruolo Comanda) e poi Titolare |
| **Telefono B** | Cucina, Griglia o Pizza (ruolo Preparazione) e Cassa (ruolo Titolare) |
| **Telefono C / tablet** (facoltativo) | Secondo schermo di reparto, per le prove con 3 reparti |
| **Emulatore Android Studio** | Secondo cameriere per le prove "due telefoni sullo stesso tavolo"; Root |
| **Telefono Root** | La Console Root (può essere il Telefono A) |

**Cosa NON si può provare sull'emulatore**:
- Bluetooth: l'emulatore non ce l'ha;
- **Cerca stampanti in rete**: l'emulatore vive in una rete finta;
- stampa reale su carta;
- installazione dell'aggiornamento automatico: si prova meglio su un telefono vero.

Tutto il resto (tavoli, menu, cassa, schermi, report, Root) va bene anche sull'emulatore.

**Cliente di prova**: usa **sempre** `testVittorio000` (progetto Firebase `ristorante-test-1`). **Mai** `fraBitonti001` finché non arrivi alla Sezione C, gruppo OTA-05.

**Come annotare**
- Ogni caso ha un codice (es. `COM-07`). Accanto scrivi **OK**, **KO** oppure **N/A** (non applicabile in quel profilo).
- Per i profili annota anche il profilo: `COM-07 @C6 = OK`.
- Puoi spuntare le caselle `[ ]` → `[x]` direttamente in questo file con il Blocco note.

**Come mandarmi un KO**
1. Codice del caso e profilo (es. `CAS-12 @C9`).
2. Cosa hai fatto, in 2–3 righe, e cosa ti aspettavi.
3. Screenshot (Volume giù + accensione) o foto della stampa.
4. Ora approssimativa: serve per cercare nei log della Root (Sistema e log → sorgente del ristorante).

**Parole usate**
- **Titolare**: login con il ruolo "Titolare" (password admin).
- **Comanda**: login con il ruolo "Comanda" (cameriere).
- **Preparazione**: login con il ruolo "Cucina" (stessa password per Cucina, Griglia e Pizza).
- **SALVA MODULI**: pulsante verde in fondo alla pagina Root → cliente → Impostazioni app → **Moduli**.
- **Riapri l'app**: chiudila dalle app recenti e riaprila. Le impostazioni arrivano comunque in tempo reale, ma riaprire elimina i dubbi.

---

## Sezione 0 — Preparazione (una sola volta)

### 0.1 App e versioni
- [ ] Sul Telefono A, sul Telefono B e sull'emulatore è installato `APK_testVittorio000_1.1.0.apk` della cartella `APK_PROVA`.
- [ ] Sul telefono Root è installato `RistoranteRootApp_1.1.0.apk`.
- [ ] Nella schermata di login dell'app in basso c'è **"Versione 1.1.0"**.
- [ ] La Root entra con **email e password** di Firebase (Blocco 2.1).

### 0.2 Password e ruoli
- [ ] Root → **Ristoranti clienti** → `Ristorante Test` → **Entra nel ristorante ›** → **Impostazioni app** → **Password ruoli**.
- [ ] Annota su carta, mai in chat, le 3 password: **Titolare (Admin e Cassa)**, **Preparazione (Cucina/Griglia/Pizza)**, **Comanda (Camerieri)**.
- [ ] Se una è ancora quella iniziale (es. `admin123`), lasciala per ora: la cambi nel caso `LOG-06`.

### 0.3 Configurazione di partenza (profilo C1 = "di fabbrica")
Root → cliente → Impostazioni app → **Moduli**, poi imposta quanto segue e premi **SALVA MODULI**:
- [ ] **Reparti e smistamento**:
  - **Cucina + griglia**;
  - **+ Reparto Pizza** spento;
  - Cucina: Schermo cucina **acceso**, Stampante cucina **accesa**, Raggruppa piatti uguali **acceso**;
  - Griglia: Schermo griglia **acceso**, Stampante griglia **accesa**, Raggruppa piatti uguali **acceso**;
  - Smistamento: **Tutto a entrambi i reparti** (gli altri 3 spenti).
- [ ] **Cassa**: Stampante cassa **accesa**.
- [ ] **Funzioni, prenotazioni e carni**:
  - Coperto bambini **acceso**, Saletta baby sitter **accesa**;
  - fasce Pranzo 10:00–17:00 e Cena fino alle 04:00;
  - Ingredienti del piatto **acceso**, Rimozione ingredienti **accesa**, Sconto per rimozione **acceso**;
  - Grammatura carni **accesa**, Peso carni da Comanda **acceso**;
  - Consigliati **acceso**;
  - Prenotazioni **accese**, tipo **Semplice**;
  - Carica CSV / XLS **acceso**.
- [ ] **Scontrino, logo e QR**: tutto spento (lo provi nel profilo C17).
- [ ] **Sezioni del menu**: tutte accese; **Gruppi di sezioni** tutti spenti.
- [ ] **Ordine delle sezioni**: premi **Ripristina ordine standard**.
- [ ] **Formato comande**: **Normale**.
- [ ] **Report e grafici**: Report presenze e ricavi **acceso**, Grafici nei report **acceso**.
- ✅ Atteso: compare il messaggio "✅ Configurazione salvata sul Firebase di Ristorante Test!".

> In un cliente nuovo, mai configurato, le impostazioni sono quelle della tabella in Sezione A (colonna "Default"). Il profilo C1 sopra accende alcune funzioni in più, così il primo giro prova più cose.

### 0.4 Menu di prova minimo
Dall'app, come **Titolare** → **Configurazione** → **Menu e prezzi**, oppure dalla Root → **Menu completo**, crea **almeno** queste voci. Usa questi nomi, così i casi di test li citano.

| Sezione | Voce | Prezzo | Note |
|---|---|---|---|
| Ingredienti | **Mozzarella** | + 1,50 / − 0,50 | prezzo meno = detrazione per rimozione |
| Ingredienti | **Pancetta** | + 2,00 / − 1,00 | |
| Ingredienti | **Rucola** | + 1,00 | senza prezzo meno |
| Antipasti | **Bruschetta** (n° 1) | 5,00 | ingredienti: Rucola |
| Angolo gastronomico | **Tagliere** (n° 2) | 12,00 | |
| Crudi | **Carpaccio** (n° 3) | 14,00 | |
| Primi | **Carbonara** (n° 10) | 11,00 | ingredienti: Pancetta; Invia in Cucina |
| Primi | **Amatriciana** (n° 11) | 10,00 | |
| Pizze | **Margherita** (n° 20) | 7,00 | ingredienti: Mozzarella |
| Pizze | **Diavola** (n° 21) | 8,50 | |
| Secondi | **Tagliata** (n° 30) | 18,00 | **Invia alla Griglia** |
| Carni a peso | **Costata** (n° 31) | 6,00 /etto | Invia alla Griglia |
| Panini | **Hamburger** (n° 40) | 9,00 | Griglia |
| Contorni | **Patate al forno** (n° 50) | 4,00 | Cucina |
| Piatti vegani | **Bowl vegana** | 10,00 | |
| Menu baby | **Pasta al pomodoro baby** | 6,00 | |
| Bibite | **Acqua naturale** | 2,00 | non da preparare |
| Bibite | **Coca Cola** | 3,00 | |
| Birre | **Birra media** | 5,00 | |
| Vini | **Calice rosso** | 6,00 | |
| Liquori | **Amaro** | 4,00 | |
| Dolci | **Tiramisù** (n° 60) | 6,00 | Cucina |
| Menu fisso | **Menu pranzo** | 15,00 | |
| Coperto | **Coperto Adulti** | 2,00 | riga fissa |
| Coperto | **Coperto Bambini** | 1,00 | riga fissa (Fase 10) |
| Saletta | **Saletta bambini** | 5,00 | riga fissa (Fase 10) |

- [ ] Sul **Tiramisù**, dal suo modulo di modifica, metti "Non disponibile oggi" **solo** durante il caso `MEN-06`; altrimenti lascialo disponibile.
- [ ] Prepara un file **CSV** di 5 voci per gli import (`MEN-08`, `ROOT-MENU-04`): Root → cliente → **Importa da file** → **1 Scarica il modello** → **CSV**, compila 5 righe con il PC e salvalo.

### 0.5 Stampanti
- [ ] Almeno **una stampante termica di rete** (IP fisso, Blocco 7). Se ne hai una sola, usala per Cucina e Cassa; per Griglia e Pizza usa un IP inesistente (es. `192.168.1.250`) quando la prova richiede una stampante "rotta".
- [ ] (Facoltativo) una stampante **Bluetooth** per il gruppo `STA-BT`.

---

## Sezione A — Matrice delle configurazioni

Le opzioni impostabili dalla **Root** (pagina Moduli e altre pagine) e dal **Titolare** nell'app.
- **Default** = valore quando il cliente è nuovo e nessuno ha mai salvato.
- **Test** = codici dei casi (Sezione C) che verificano l'effetto. I profili (Sezione B) indicano quando ripeterli.

### A.1 Reparti e smistamento (Root → Moduli → Reparti e smistamento)

| Opzione (scritta nella Root) | Campo nel database | Valori | Default | Cosa cambia nell'app | Test |
|---|---|---|---|---|---|
| Modalità reparti: **Solo cucina / Solo griglia / Cucina + griglia / Solo pizza** | `modalitaReparto` | SOLO_CUCINA, SOLO_GRIGLIA, ENTRAMBI, SOLO_PIZZA | ENTRAMBI | Quali schermi compaiono nella Home (Cucina, Griglia, Pizza), quali stampanti di reparto si usano, dove va ogni piatto | REP-01…05, COM-20…24, STA-01 |
| **+ Reparto Pizza** | `previstoRepartoPizza` | sì/no (con Solo pizza è sempre sì e bloccato) | no | Aggiunge schermo e stampante Pizza e il flag "Va al reparto pizza" sulle voci | REP-04, COM-23, MEN-04 |
| **Schermo cucina** | `schermoCucina` | sì/no | no | Card **Cucina** (Monitor comande) nella Home per il ruolo Preparazione | REP-01 |
| **Stampante cucina** | `utilizzoStampanteCucina` | sì/no | sì | Stampa della comanda in cucina all'**INVIA** | STA-10 |
| **Raggruppa piatti uguali** (cucina) | `raggruppaStampaCucina` | sì/no | sì | Sulla stampa «2 × carbonara» invece di 2 righe | STA-12 |
| **Schermo griglia** | `utilizzoSchermoGriglia` | sì/no | no | Card **Griglia** (Monitor cotture) | REP-02 |
| **Stampante griglia** | `utilizzoStampanteGriglia` | sì/no | sì | Stampa in griglia | STA-10 |
| **Raggruppa piatti uguali** (griglia) | `raggruppaStampaGriglia` | sì/no | sì | Come sopra, per la griglia | STA-12 |
| **Schermo pizza** | `schermoPizza` | sì/no | no | Card **Pizza** (Monitor pizzeria) | REP-04 |
| **Stampante pizza** | `utilizzoStampantePizza` | sì/no | no (all'accensione del reparto la Root la propone accesa) | Stampa in pizzeria | STA-10 |
| **Raggruppa piatti uguali** (pizza) | `raggruppaStampaPizza` | sì/no | no (la Root lo propone acceso) | «2 × margherita» | STA-12 |
| Regola: almeno uno tra schermo e stampante per reparto | — | — | — | Se li spegni entrambi, la Root riaccende la stampante | ROOT-MOD-03 |
| Smistamento **Tutto a entrambi i reparti** | `inviaTuttoSiaGrigliaCheCucina` | sì/no (solo con Cucina + griglia, una sola scelta) | sì | Cucina e griglia ricevono **tutta** la comanda, con l'etichetta del reparto | COM-21 |
| Smistamento **Cucina e griglia unificate** | `unificaRepartiCucinaGriglia` | sì/no | no | Un solo schermo e una sola stampa per entrambi | COM-22 |
| Smistamento **Gli extra seguono il piatto** | `ingredienteExtraSeguePiattoPrincipale` | sì/no | no | L'ingrediente aggiunto va al reparto del piatto, non al suo | COM-24 |
| Smistamento **Solo al reparto di competenza** | `inviaAiRepartiDiCompetenza` | sì/no | no | Ogni piatto va solo al suo reparto (Carbonara in cucina, Tagliata in griglia) | COM-20 |
| **Smistamento con la Pizza** (con "+ Reparto Pizza" e almeno un altro reparto, una sola scelta) | `smistamentoPizza` | `DA_SOLA` / `VEDE_TUTTO` / `TUTTI_TUTTO` | `DA_SOLA` | Pizza da sola / la pizzeria riceve anche le voci di cucina e griglia / anche cucina e griglia ricevono le pizze. Le voci senza reparto non arrivano a nessuno | COM-31 |
| **Chiamata sugli schermi** (solo con almeno uno schermo di reparto) | `chiamataSuSchermi` | sì/no | sì | I piatti chiamati lampeggiano sugli schermi con "N° chiamata" | COM-26, COM-32 |
| **Chiamata in stampa** (solo con almeno una stampante di reparto) | `chiamataInStampa` | sì/no | no | Ogni reparto stampa i suoi piatti chiamati, secondo lo smistamento. Con le due chiamate spente il pulsante 📣 non compare | COM-33 |
| **Sposta voci in pizzeria…** (pulsante) | scrive `inviaAllaPizza` sulle voci | sezioni scelte | — | Le voci scelte vanno solo in pizzeria | ROOT-MOD-06 |

### A.2 Cassa (Root → Moduli → Cassa)

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Stampante cassa** | `utilizzoStampanteCassa` | sì/no | sì | Pulsante **STAMPA** (preconto e scontrino non fiscale) in Cassa e stampa paganti/storico | CAS-08, STA-11 |

### A.3 Funzioni, prenotazioni e carni (Root → Moduli → Funzioni, prenotazioni e carni)

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Coperto bambini** | `opzioneBambini` | sì/no | sì | Contatore Bambini in Comanda e in "Apri nuovo tavolo", riga Coperto bambini in Menu e prezzi, coperto B in Cassa | TAV-02, MEN-05, CAS-03 |
| **Saletta baby sitter** | `opzioniSaletta` | sì/no | sì | Contatore Saletta (≤ bambini), scheda Saletta in Menu e prezzi, voce Saletta in Cassa | TAV-03, MEN-05, CAS-04 |
| **Fasce orarie** Pranzo inizio/fine, Cena fine | `fasciaPranzoInizio`, `fasciaPranzoFine`, `fasciaCenaFine` | orari HH:MM | 10:00–17:00, 17:01–04:00 | Fuori fascia non si aprono tavoli; pranzo/cena nei report | TAV-05, RPT-03 |
| **Ingredienti del piatto** | `checkIngredienti` | sì/no | no | Ingredienti visibili in Comanda e nel modulo del piatto | COM-08 |
| **Rimozione ingredienti** | `logicaRimozioneIngrediente` | sì/no | no | Il cameriere può togliere un ingrediente ("senza …") | COM-09 |
| **Sconto per rimozione** | `detrazionePerRimozione` | sì/no | no | Togliendo un ingrediente con "prezzo meno" il prezzo scende | COM-10 |
| **Grammatura carni** | `mostraGrammaturaInComanda` | sì/no | no | Campo grammi nella sezione Carni a peso | COM-12 |
| **Peso carni da Comanda** | `opzioneInserimentoPesoComanda` | sì/no | no | Pulsante **PESI (n)** in Comanda: il cameriere inserisce il peso | COM-13 |
| **Consigliati** | `opzioneConsigliati` | sì/no | no | Card **Consigliati** nella Home del Titolare e tasto **⭐ Consigliati** in Comanda | COM-16, IMP-06 |
| **Prenotazioni** | `attivaPrenotazioni` | sì/no | no | Card **Prenotazioni** nella Home del Titolare | PRE-01 |
| Tipo di agenda **Semplice / A tavoli** | `modalitaPrenotazioni` | SEMPLICE, TAVOLI | SEMPLICE | Semplice: capienza della sala. A tavoli: pianta con semaforo | PRE-02, PRE-03 |
| **Carica CSV / XLS** | `abilitaCaricaCsv` | sì/no | no | Card "Importa menu da file CSV / XLS" nell'app del Titolare | MEN-08 |

### A.4 Scontrino, logo e QR (Root → Moduli → Scontrino, logo e QR)

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Logo delle notifiche** + Aggiungi/Rimuovi | `opzioneLogoNotifiche` + galleria in `impostazioni_immagini` | sì/no + immagine | no | Icona delle notifiche dell'app | NOT-03 |
| **Personalizza scontrino** | `personalizzaScontrino` | sì/no | no | Abilita logo e QR sullo scontrino | CAS-09 |
| **Logo del ristorante** + immagine | `opzioneLogoScontrino`, `logoBase64`/galleria | sì/no | no | Logo stampato in testa allo scontrino | CAS-09 |
| Posizione logo **Sopra / Sotto / Affianco** | `posizioneVerticaleLogo` | SOPRA, SOTTO, AFFIANCO | SOPRA | Posizione rispetto al nome | CAS-09 |
| Allineamento **Sinistra / Centro / Destra** | `allineamentoOrizzontaleLogo` | | CENTRALE | | CAS-09 |
| **QR code** + immagine + **Frase del QR code** | `opzioneQrCodeScontrino`, `testoQrCode` | | no | QR e frase sullo scontrino | CAS-10 |
| **Frase sopra / Frase sotto** | `testoPosizioneQrCode` | SOPRA, SOTTO | SOPRA | | CAS-10 |
| Posizione QR (in alto / in basso × sinistra/centro/destra) | `posizioneQrCodeScontrino` | 6 valori | BASSO_CENTRALE | | CAS-10 |

### A.5 Sezioni, gruppi, ordine (Root → Moduli → Sezioni del menu / Ordine delle sezioni)

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| Interruttore per ognuna delle 19 sezioni | `sezioniMenuDisabilitate` | elenco | tutte attive | Le sezioni spente non compaiono **da nessuna parte** nell'app | COM-02, ROOT-MOD-04 |
| **Gruppi di sezioni**: 🥤 Bevande, 🥟 Antipasti, 🥩 Secondi | `gruppoSezioniBevande/Antipasti/Secondi` | sì/no | no | Una pillola sola in Comanda, sotto-schede nella pagina, sezioni vicine in Cassa | COM-03, COM-04, CAS-06 |
| **Ordine delle sezioni** (frecce) + **Ripristina ordine standard** | `ordineSezioniPersonalizzato` | ordine | standard | Ordine delle pillole in Comanda, delle schede in Menu e prezzi, delle sezioni in Cassa | COM-02, ROOT-MOD-05 |
| Titolare: sezioni spente e ordine dal **suo** elenco (Home Titolare) | `sezioniDisabilitateDaCliente` | elenco | nessuna | Come sopra, ma solo tra quelle permesse dalla Root | IMP-04 |

### A.6 Formato comande (Root → Moduli → Formato comande)

| Opzione | Campo | Valori | Default | Effetto | Test |
|---|---|---|---|---|---|
| **Normale / Personalizzata / Tabellare** | `stileVisualizzazioneComanda` | NORMALE, PERSONALIZZATA, TABELLARE | NORMALE | Aspetto di stampa e schermo di Cucina/Griglia/Pizza | REP-06, STA-13 |
| Personalizzata: **Ordina i piatti per Priorità / Sezione / Inserimento** | `ordinamentoComandaPersonalizzata` | | PRIORITA | Ordine delle righe | REP-06 |
| Tabellare: **Raggruppa la tabella per Priorità / Sezione** | `raggruppamentoComandaTabellare` | | PRIORITA | Colonne priorità, piatto, sezione, reparto (58/80 mm) | STA-13 |

### A.7 Report (Root → Moduli → Report e grafici)

| Opzione | Campo | Default | Effetto | Test |
|---|---|---|---|---|
| **Report presenze e ricavi** | `abilitaReportAvanzati` | no | Card "Report presenze e ricavi" (confronti settimana / fine mese) | RPT-02…05 |
| **Grafici nei report** | `abilitaGraficiReport` | no | Grafici settimana/mese e cibi più venduti | RPT-06 |

### A.8 Altre pagine della Root

| Pagina | Cosa si imposta | Test |
|---|---|---|
| **Licenza e APK** → Licenza **Sospendi / Riattiva** | `stato_licenza_app/bloccato_da_root` | LOG-09, ROOT-LIC-01 |
| **Licenza e APK** → Identità, JSON e logo, **Esporta backup completo**, Pacchetto APK | dati cliente, backup | ROOT-CLI-04, ROOT-BCK-01 |
| **Password ruoli** | `utenti_app` | LOG-06 |
| **Telefoni e turni** → Turno **Chiudi/Apri**, telefoni registrati | `blocco_temporaneo_collaboratori`, `dispositivi_registrati` | LOG-07, LOG-08 |
| **Stampanti** → Cassaforte IP + RIPRISTINA IP | `backupIp*` nella Root, `stampanti/<rep>` sul cliente | ROOT-STA-01 |
| **Menu completo** | `configurazione` (CRUD, Invia in Cucina/Griglia/Va al reparto pizza, Non disponibile oggi, Non usabile come aggiunta) | ROOT-MENU-01…03 |
| **Importa da file** | modello .xls/.csv e caricamento | ROOT-MENU-04 |
| **Cloud APK e rilascio** | token, Leggi da GitHub, + Nuovo cliente, AVVIA BUILD, Aggiornamento obbligatorio | ROOT-APK-01…05, OTA |
| **Sistema e log** | log per ristorante, APK della Root, password della console | ROOT-SYS-01…04 |

### A.9 Opzioni del Titolare nell'app

| Dove | Cosa | Test |
|---|---|---|
| Configurazione → **Menu e prezzi** | voci per sezione, coperti, saletta, ingredienti, **sconti di giornata** | MEN-01…07, CAS-05 |
| Configurazione → **Stampanti** | tipo, formato, IP e porta, Bluetooth, € e lettere accentate, controllo carta | STA-01…09 |
| Configurazione → **Impostazioni** → Dati ristorante e scontrino | nome, ragione sociale, indirizzo, telefono, P.IVA, messaggio finale | IMP-01 |
| Impostazioni → **Suoneria e notifiche** | suono delle notifiche | NOT-02 |
| Impostazioni → **Fasce orarie** | fasce pranzo/cena (le stesse della Root) | TAV-05 |
| Impostazioni → **Installa l'app su un altro telefono** | link/QR all'APK | IMP-03 |
| Impostazioni → **Aggiornamenti software** → Controlla | OTA | OTA-02 |
| Impostazioni → **Password, telefoni e turno** | cambio password, riposo, blocco definitivo | LOG-06…08 |
| Impostazioni → **Pulizia menu** / **Cancella tutto e riparti da zero** | azzeramenti | IMP-05 |
| Home → **Sezioni** (elenco spunte + frecce) | sezioni del locale e ordine | IMP-04 |
| Home → **Consigliati** | elenco piatti da proporre (max 10) | IMP-06 |
| Home → **Pulizia** (Storici ordini e prenotazioni) | pulizia archivi | RPT-09 |

---

## Sezione B — Profili di configurazione (C1 … C20)

Ogni profilo dice **cosa cambiare rispetto a C1**. Dopo ogni profilo **torna a C1** prima del successivo: è più semplice ripartire sempre dalla stessa base.

**Come impostare un profilo (vale per tutti)**
1. Telefono Root → **Ristoranti clienti** → **Ristorante Test** → **Entra nel ristorante ›**.
2. **Impostazioni app** → **Moduli**.
3. Apri la sezione indicata (tocca l'intestazione), cambia gli interruttori, poi premi **SALVA MODULI**.
4. Atteso: il messaggio "✅ Configurazione salvata…".
5. Sui telefoni dell'app: torna alla Home (o riapri l'app). Le card e i pulsanti si adeguano.

| Profilo | Cosa cambiare rispetto a C1 | Casi da eseguire |
|---|---|---|
| **C1 — Base** | niente (Sezione 0.3) | **Tutta la Sezione C** |
| **C2 — Solo cucina, senza stampanti di reparto** | Reparti: **Solo cucina**; Stampante cucina **spenta** (Schermo cucina acceso) | REP-01, REP-05, COM-20, COM-25, STA-10, CAS-01, CAS-07 |
| **C3 — Solo griglia** | Reparti: **Solo griglia**; Schermo griglia acceso, Stampante griglia accesa, Raggruppa **spento** | REP-02, REP-05, COM-20, STA-10, STA-12 |
| **C4 — Cucina + griglia unificate** | Smistamento: **Cucina e griglia unificate** | COM-22, REP-01, REP-02, STA-10 |
| **C5a — Reparti di competenza** | Smistamento: **Solo al reparto di competenza** | COM-20, COM-24, REP-01, REP-02, REP-07 |
| **C5b — Extra seguono il piatto** | Smistamento: **Gli extra seguono il piatto** | COM-24, COM-09 |
| **C6 — Solo pizza** | Reparti: **Solo pizza** (Schermo pizza acceso, Stampante pizza accesa) | REP-04, REP-05, COM-23, MEN-04, STA-10, ROOT-MOD-06, REP-08 |
| **C7 — Cucina + Pizza** | Reparti: **Solo cucina** + **+ Reparto Pizza** acceso (schermo e stampante pizza accesi) | COM-23, REP-01, REP-04, MEN-04, STA-10, REP-08 |
| **C8 — Griglia + Pizza** | Reparti: **Solo griglia** + **+ Reparto Pizza** | COM-23, REP-02, REP-04, STA-10 |
| **C9 — Cucina + griglia + pizza** | **Cucina + griglia** + **+ Reparto Pizza**; Smistamento **Solo al reparto di competenza** | COM-20, COM-23, REP-01, REP-02, REP-04, REP-07, REP-08, STA-10, STA-14 |
| **C10 — Schermi soli, senza stampanti** | (da C9) tutte e 3 le stampanti di reparto **spente**, i 3 schermi accesi; Stampante cassa **spenta** | COM-25, CAS-08, STA-11, REP-01…04 |
| **C11 — Stampanti sole, senza schermi** | (da C9) i 3 schermi **spenti**, stampanti accese | REP-05, STA-10, STA-14…19 |
| **C12 — Niente bambini e saletta** | Coperto bambini **spento** e Saletta baby sitter **spenta** | TAV-01, TAV-02, MEN-05, CAS-03, CAS-04 |
| **C13 — Bambini sì, saletta no** | Coperto bambini **acceso**, Saletta **spenta** | TAV-02, TAV-03, MEN-05, CAS-04 |
| **C14 — Ingredienti e carni spenti** | Ingredienti del piatto, Rimozione, Sconto per rimozione, Grammatura, Peso carni **tutti spenti**; Consigliati **spento** | COM-08…13, COM-16, IMP-06 |
| **C15 — Rimozione senza sconto** | Ingredienti e Rimozione **accesi**, Sconto per rimozione **spento** | COM-09, COM-10 |
| **C16 — Prenotazioni a tavoli, CSV e report spenti** | Prenotazioni tipo **A tavoli**; Carica CSV **spento**; Report presenze e ricavi **spento**, Grafici **spenti** | PRE-01…03, MEN-08, RPT-01…06 |
| **C17 — Scontrino personalizzato e notifiche con logo** | Personalizza scontrino **acceso**, Logo del ristorante con immagine (Affianco, Sinistra), QR code con frase (Frase sotto, In basso a destra); Logo delle notifiche con immagine | CAS-09, CAS-10, NOT-03 |
| **C18 — Sezioni e gruppi** | Sezioni: spegni **Crudi** e **Menu baby**; gruppi **Bevande**, **Antipasti**, **Secondi** accesi; nell'ordine sposta **Dolci** in cima | COM-02…05, CAS-06, MEN-01, ROOT-MOD-04, ROOT-MOD-05, IMP-04 |
| **C19 — Formati comanda** | Ripeti 3 volte: **Personalizzata** (Ordina per Sezione), **Tabellare** (Raggruppa per Priorità), **Tabellare** (per Sezione) | REP-06, STA-13 |
| **C20 — Fasce orarie strette** | Pranzo **12:00–12:30**, Cena fine **23:00** (scegli orari per cui *adesso* sei fuori fascia) | TAV-05, RPT-03 |

> **C19 e C20** sono brevi. Ricordati di rimettere le fasce di C1 alla fine di C20, altrimenti non apri più tavoli.

---

## Sezione C — Casi di test

Ogni caso ha:
- **Pre**: le condizioni di partenza;
- **Passi**: le azioni numerate;
- **✅ Atteso**: cosa deve succedere;
- **Ripeti in**: i profili in cui rifarlo (oltre a C1).

Se non è indicato diversamente, il profilo è **C1**.

### C.1 Login, ruoli, telefoni, licenza (LOG)

**LOG-01 — Login dei 3 ruoli** *(ex prova 1.1, ex 6.3)*
- Pre: app appena aperta, nessun login ricordato.
- Passi:
  1. Tocca **Titolare**, scrivi la password Titolare e tocca **ENTRA**.
  2. Torna al login (tasto **Esci** in alto a destra nella Home).
  3. Ripeti con **Comanda**, poi con **Cucina**.
- ✅ Atteso:
  - il Titolare vede la Home completa (Configurazione, Gestione, Pulizia, Report);
  - Comanda vede solo le funzioni da cameriere (Comanda);
  - Cucina vede solo gli schermi di reparto attivi (Cucina e Griglia in C1);
  - in alto c'è "Online".
- [ ] OK  - [ ] KO

**LOG-02 — Password sbagliata** *(ex 1.1, ex 6.3)*
- Passi: scegli **Comanda**, scrivi `sbagliata`, tocca **ENTRA**.
- ✅ Atteso: messaggio "Password errata". Non si entra e l'app non si chiude.
- [ ] OK  - [ ] KO

**LOG-03 — Primo accesso di un collaboratore**
- Pre: telefono mai usato con il ruolo Comanda (es. l'emulatore).
- Passi: login come **Comanda**.
- ✅ Atteso: l'app chiede **Nome e Cognome**. Dopo averli inseriti, si entra e nella Root (**Telefoni e turni**) compare il telefono con quel nome.
- [ ] OK  - [ ] KO

**LOG-04 — "Ricorda l'accesso"**
- Passi:
  1. Login come Titolare con la spunta **Ricorda l'accesso su questo telefono**.
  2. Chiudi l'app dalle app recenti e riaprila.
- ✅ Atteso: entri direttamente, senza password.
- [ ] OK  - [ ] KO

**LOG-05 — Senza "Ricorda l'accesso"**
- Passi: come LOG-04, ma senza la spunta.
- ✅ Atteso: riaprendo, chiede di nuovo il ruolo e la password.
- [ ] OK  - [ ] KO

**LOG-06 — Cambio password dal Titolare e dalla Root** *(ex 6.3)*
- Pre: Telefono B collegato come Comanda.
- Passi:
  1. Telefono A come Titolare → **Impostazioni** → **Password, telefoni e turno** → **Cambio password** → cambia la password **Comanda** → salva.
  2. Guarda il Telefono B.
  3. Rientra sul B con la password nuova.
  4. Rifai lo stesso dalla Root: cliente → **Impostazioni app** → **Password ruoli** → cambia **Comanda (Camerieri)**.
  5. Alla fine rimetti una password che ricordi.
- ✅ Atteso:
  - al passo 2 il Telefono B **esce subito** (al più entro pochi secondi);
  - con la password vecchia: "Password errata"; con quella nuova si entra;
  - dalla Root vale lo stesso;
  - cambiare la password del Titolare dal Titolare stesso **non** lo fa uscire in modo anomalo (al massimo chiede di rientrare).
- [ ] OK  - [ ] KO

**LOG-07 — Turno chiuso (riposo)**
- Passi:
  1. Root → **Telefoni e turni** → **Chiudi turno**, oppure dal Titolare **Telefoni e turno (Fine giornata / Riposo)**.
  2. Prova a usare il Telefono B (Comanda).
  3. Poi **Apri turno**.
- ✅ Atteso: con il turno chiuso camerieri e cucina non possono entrare (messaggio chiaro); il Titolare sì. Con **Apri turno** rientrano.
- [ ] OK  - [ ] KO

**LOG-08 — Blocco di un telefono** *(ex 6.3)*
- Passi:
  1. Root → **Telefoni e turni** → **Telefoni registrati** → blocca l'emulatore.
  2. Poi sbloccalo.
  3. Ripeti dal Titolare: **Telefoni bloccati per sempre (Ex-dipendenti)** → blocca, poi sblocca o rinomina.
- ✅ Atteso: il telefono bloccato **esce** e non rientra; sbloccato, rientra.
- [ ] OK  - [ ] KO

**LOG-09 — Licenza sospesa** *(ex 6.3)*
- Passi:
  1. Root → cliente → **Licenza e APK** → **Sospendi** → conferma.
  2. Guarda tutti i telefoni.
  3. **Riattiva**.
- ✅ Atteso: tutti i telefoni dell'app escono con un messaggio di licenza sospesa. Con **Riattiva** si torna a entrare.
- [ ] OK  - [ ] KO

**LOG-10 — Indicatore Online/Offline**
- Passi: con l'app aperta spegni il Wi-Fi, poi riaccendilo.
- ✅ Atteso: lo stato in alto passa a non connesso e poi torna "Online", senza chiusure dell'app.
- [ ] OK  - [ ] KO

### C.2 Apertura del tavolo (TAV)

**TAV-01 — Apri nuovo tavolo (solo adulti)** *(ex 1.21)*
- Pre: profilo **C12** (bambini spenti), login Comanda.
- Passi: Comanda → **+** → numero `5`, Coperti adulti `3` → **APRI TAVOLO**.
- ✅ Atteso: nella finestra c'è **solo** "Coperti adulti". Il tavolo 5 è aperto con Adulti 3 e non si vedono Bambini e Saletta.
- Ripeti in: C12.
- [ ] OK  - [ ] KO

**TAV-02 — Apri tavolo con bambini** *(ex 1.21, Fase 10)*
- Pre: C1 (bambini e saletta accesi).
- Passi: **+** → tavolo `6`, adulti `2`, **Coperti bambini** `2`, **di cui in saletta** `1` → **APRI TAVOLO**.
- ✅ Atteso: sotto ci sono Adulti 2, Bambini 2, Saletta 1. In Cassa il conto mostra 2 coperti adulti, 2 bambini e 1 saletta, con i prezzi della Sezione 0.4.
- Ripeti in: C13.
- [ ] OK  - [ ] KO

**TAV-03 — Saletta maggiore dei bambini** *(ex 1.21)*
- Passi: **+** → tavolo `7`, adulti `2`, bambini `1`, saletta `3` → **APRI TAVOLO**.
- ✅ Atteso: il tavolo si apre con Saletta **1** e compare l'avviso "ℹ️ Saletta portata a 1: non può superare i coperti bambini.".
- [ ] OK  - [ ] KO

**TAV-04 — Contatori − / + e regola della saletta**
- Passi:
  1. Sul tavolo 6 tocca **−** sui Bambini fino a 0.
  2. Poi tocca **+** sulla Saletta.
- ✅ Atteso: la Saletta scende insieme ai bambini. Con 0 bambini, il + della Saletta mostra "⚠️ La Saletta si può usare solo se il tavolo ha coperti bambini!".
- Ripeti in: profilo particolare "bambini spenti e saletta accesa" (Coperto bambini spento, Saletta accesa): la saletta non deve poter salire sopra 0.
- [ ] OK  - [ ] KO

**TAV-05 — Fuori fascia oraria**
- Pre: profilo **C20**.
- Passi: Comanda → **+** → prova ad aprire un tavolo.
- ✅ Atteso: compare "In questo momento non è possibile aprire nuovi tavoli…" con le fasce del locale. I tavoli già aperti restano utilizzabili. Rimettendo le fasce di C1, l'apertura torna possibile.
- [ ] OK  - [ ] KO

**TAV-06 — Tavolo già aperto**
- Passi: **+** → numero di un tavolo già aperto.
- ✅ Atteso: "⛔ Il Tavolo N è già aperto in sala!" e non si crea un doppione.
- [ ] OK  - [ ] KO

**TAV-07 — Stesso tavolo aperto quasi insieme da 2 telefoni** *(ex 5.1)*
- Passi:
  1. Sul Telefono A e sull'emulatore premi **+** e scrivi `9`.
  2. A: adulti 2; emulatore: adulti 4.
  3. Tocca **APRI TAVOLO** su entrambi quasi nello stesso momento.
- ✅ Atteso: esiste **un solo** tavolo 9, con i coperti di chi l'ha aperto **per primo**. L'altro telefono vede quel tavolo, senza duplicati.
- [ ] OK  - [ ] KO

**TAV-08 — Annulla tavolo vuoto**
- Passi: apri un tavolo senza piatti → **🗑️ Annulla** → conferma.
- ✅ Atteso: il tavolo sparisce dagli aperti su tutti i telefoni.
- [ ] OK  - [ ] KO

### C.3 Comanda (COM)

**COM-01 — Pillole delle sezioni**
- Pre: C1, tavolo aperto.
- ✅ Atteso: le pillole seguono l'ordine standard (Antipasti, Angolo gastr., Crudi, Primi, Pizze, Secondi, Carni a peso, …). Non compaiono Coperto, Saletta, Ingredienti e Sconti.
- [ ] OK  - [ ] KO

**COM-02 — Sezioni spente e ordine** *(ex 5.3 per la Root)*
- Pre: **C18** (Crudi e Menu baby spenti, Dolci in cima).
- ✅ Atteso: Crudi e Baby non compaiono né in Comanda, né in Cassa (Listino e Aggiungi), né in Menu e prezzi. Dolci è la prima pillola, o la prima dopo i gruppi se il gruppo occupa quel posto.
- [ ] OK  - [ ] KO

**COM-03 — Gruppi di sezioni: pillola unica** *(ex 1.22)*
- Pre: **C18** (gruppi accesi).
- ✅ Atteso: compaiono le pillole **Bevande ›**, **Antipasti ›**, **Secondi ›** (bordo azzurro) al posto delle singole sezioni. Con Crudi spento, il gruppo Antipasti contiene solo Antipasti e Angolo gastronomico.
- [ ] OK  - [ ] KO

**COM-04 — Gruppi: sotto-schede e piatti scelti** *(ex 1.22)*
- Passi:
  1. Tocca **Bevande ›**. In alto ci sono le sotto-schede **Bibite | Birre | Vini | Liquori**.
  2. In Birre tocca **+** su **Birra media**: la sotto-scheda diventa "Birre · 1".
  3. Passa a **Vini**, tocca **+** su **Calice rosso**.
  4. Tocca **CONFERMA 2 PIATTI**.
  5. **INVIA**.
- ✅ Atteso: entrambi i piatti sono nel tavolo; il titolo della pagina è "🥤 Bevande"; nessun piatto si perde passando da una sotto-scheda all'altra. Le bevande non vanno né in cucina né in griglia, come prima.
- [ ] OK  - [ ] KO

**COM-05 — Gruppi con una sola sezione attiva**
- Passi: nella Root spegni Birre, Vini e Liquori (gruppo Bevande acceso) → SALVA MODULI.
- ✅ Atteso: compare la normale pillola **Bibite**, senza "›" e senza sotto-schede.
- [ ] OK  - [ ] KO

**COM-06 — Gruppi spenti = come prima**
- Passi: spegni i 3 gruppi → SALVA MODULI.
- ✅ Atteso: le pillole tornano una per sezione, come in C1.
- [ ] OK  - [ ] KO

**COM-07 — Ricerca nella pagina della sezione**
- Passi: apri **Primi** e scrivi `carb` nella barra "Cerca un piatto".
- ✅ Atteso: resta solo Carbonara; cancellando il testo ricompaiono tutte.
- [ ] OK  - [ ] KO

**COM-08 — Ingredienti visibili**
- Pre: C1 (Ingredienti del piatto acceso).
- Passi: Primi → Carbonara → apri il dettaglio (tocco sulla card o ℹ️).
- ✅ Atteso: si vedono gli ingredienti (Pancetta). In **C14** non si vedono.
- Ripeti in: C14.
- [ ] OK  - [ ] KO

**COM-09 — Rimozione ingrediente**
- Passi: Carbonara → togli **Pancetta** → aggiungi → **INVIA**.
- ✅ Atteso: sulla riga c'è "senza Pancetta" (o la dicitura dell'app), arriva in cucina e sulla stampa. In C14 la rimozione non è possibile.
- Ripeti in: C5b, C14, C15.
- [ ] OK  - [ ] KO

**COM-10 — Sconto per rimozione**
- Passi: come COM-09.
- ✅ Atteso: in C1 il prezzo scende di 1,00 (11,00 → 10,00). In **C15** resta 11,00.
- Ripeti in: C15.
- [ ] OK  - [ ] KO

**COM-11 — Aggiunta ingrediente (variazione +)**
- Passi: Margherita → aggiungi **Rucola** e **Mozzarella** extra.
- ✅ Atteso: prezzo 7,00 + 1,00 + 1,50 = 9,50; le variazioni compaiono in cucina, in pizzeria e in stampa.
- [ ] OK  - [ ] KO

**COM-12 — Grammatura carni**
- Pre: C1.
- Passi: Carni a peso → nel campo "Grammi richiesti dal cliente" scrivi `450` → **+** su Costata.
- ✅ Atteso: la riga riporta 450 g e il prezzo è calcolato a etto (6,00 × 4,5 = 27,00), o è indicato come "a peso" se l'app lo calcola in Cassa. In C14 il campo non c'è.
- Ripeti in: C14.
- [ ] OK  - [ ] KO

**COM-13 — Peso carni da Comanda (PESI)**
- Pre: C1, Costata ordinata senza grammi.
- Passi: tocca **PESI (1)** → inserisci il peso → conferma.
- ✅ Atteso: il contatore PESI scende a 0 e il peso arriva in Cassa. In C14 il pulsante non c'è.
- Ripeti in: C14.
- [ ] OK  - [ ] KO

**COM-14 — Menu fisso**
- Passi: Menu fisso → componi le portate con i menu a tendina → **+** sulla card del Menu → CONFERMA → INVIA.
- ✅ Atteso: una riga "Menu pranzo" con le portate scelte; le portate arrivano ai reparti giusti.
- [ ] OK  - [ ] KO

**COM-15 — Piatto personalizzato**
- Passi: **Piatto personalizzato** → "Tocca + sulle voci qui sotto per unirle in un unico piatto" → unisci 2 voci → conferma.
- ✅ Atteso: compare una riga "Piatto Creato: …" con il prezzo coerente.
- [ ] OK  - [ ] KO

**COM-16 — Consigliati**
- Pre: C1 e almeno un piatto nei Consigliati (IMP-06).
- Passi: in Comanda tocca **⭐ Consigliati**.
- ✅ Atteso: il tasto lampeggia quando ci sono consigliati e apre l'elenco nello stesso ordine scelto dal Titolare. In **C14** il tasto non c'è.
- Ripeti in: C14.
- [ ] OK  - [ ] KO

**COM-17 — Note e portate (priorità)**
- Passi:
  1. Aggiungi Bruschetta (P1), Carbonara (P2), Tagliata (P3).
  2. Su una riga scrivi una nota ("ben cotta").
  3. INVIA.
- ✅ Atteso: in cucina e in griglia le righe sono separate per portata e la nota è visibile e stampata.
- [ ] OK  - [ ] KO

**COM-18 — Rettifica di un piatto già inviato**
- Passi: tocca una riga già inviata → modifica (cambia piatto o quantità, usa la barra delle sezioni in alto) → SALVA MODIFICA → INVIA.
- ✅ Atteso: in cucina compare la rettifica e i piatti già "fatti" restano fatti *(ex 5.1)*. Nel Report comande la modifica è registrata.
- [ ] OK  - [ ] KO

**COM-19 — Eliminazione di una riga non inviata e di una inviata**
- ✅ Atteso: la riga non inviata sparisce senza notifiche. Quella inviata viene segnata come eliminata e il reparto lo vede o la stampa lo indica.
- [ ] OK  - [ ] KO

**COM-20 — Smistamento: reparto di competenza / solo cucina / solo griglia**
- Passi: ordina Carbonara (Cucina), Tagliata (Griglia), Hamburger (Griglia), Patate (Cucina) → INVIA.
- ✅ Atteso:
  - **C5a e C9**: Carbonara e Patate solo in Cucina, Tagliata e Hamburger solo in Griglia;
  - **C2** (solo cucina): tutto in Cucina;
  - **C3** (solo griglia): tutto in Griglia.
- Ripeti in: C2, C3, C5a, C9.
- [ ] OK  - [ ] KO

**COM-21 — Smistamento: tutto a entrambi**
- Pre: C1.
- ✅ Atteso: cucina e griglia ricevono **tutta** la comanda, con l'etichetta del reparto di competenza su ogni piatto.
- [ ] OK  - [ ] KO

**COM-22 — Smistamento: unificate**
- Pre: **C4**.
- ✅ Atteso: un solo schermo e una sola stampa con tutti i piatti di cucina e griglia.
- [ ] OK  - [ ] KO

**COM-23 — Pizze al reparto Pizza** *(ex 5.4)*
- Pre: C6, C7, C8, C9.
- Passi: tavolo con Margherita, Diavola, Carbonara, Tagliata → INVIA.
- ✅ Atteso:
  - le pizze arrivano **solo** su schermo e stampante della **Pizza**; i primi in cucina; la Tagliata in griglia, secondo il profilo;
  - in **C6** (solo pizza) **tutto** ciò che si prepara va in Pizza;
  - con la Pizza spenta (C1) comande, stampe e schermi restano identici a prima della Fase 5.
- Ripeti in: C6, C7, C8, C9.
- [ ] OK  - [ ] KO

**COM-24 — Extra che seguono il piatto**
- Pre: **C5b** (poi anche C5a).
- Passi: Tagliata (griglia) con **Rucola** aggiunta (la Rucola è un ingrediente "da cucina").
- ✅ Atteso: in C5b la Rucola compare sotto la Tagliata in **griglia**, non da sola in cucina. In C5a il risultato è coerente con la regola "solo reparto di competenza": annota cosa succede.
- Ripeti in: C5a.
- [ ] OK  - [ ] KO

**COM-25 — Invio senza stampanti di reparto**
- Pre: **C2** o **C10**.
- ✅ Atteso: INVIA non tenta di stampare e non mostra errori; le comande sono sugli schermi.
- Ripeti in: C10.
- [ ] OK  - [ ] KO

**COM-26 — Chiama portata** *(ex 1.11, 5.6)*
- Pre: tavolo con P1, P2 e P3 inviate; schermo Cucina aperto sul Telefono B.
- Passi: in Comanda, sul tavolo → **📣 Chiama portata o piatti** → scegli **P2**.
- ✅ Atteso:
  - nella finestra ogni pulsante ha la sezione giusta (mai "Altro", anche per i piatti aggiunti dopo il primo invio) e sotto i nomi dei piatti;
  - in cucina **solo** i piatti P2 del tavolo hanno il 📣 e lampeggiano, in Produzione e in Per tavolo (striscia arancione "📣 1° CHIAMATA · ora · nome" e badge "📣 1° chiamata");
  - le portate precedenti non ancora fatte restano "Da fare ora" ma senza 📣.
- [ ] OK  - [ ] KO

**COM-32 — Chiamata dei singoli piatti e numero progressivo** *(Fase 10)*
- Pre: tavolo con 2 carbonare (P2), 1 tagliata (P3) e, in un aggiornamento, 1 cacio e pepe (P2). Una carbonara già segnata fatta in cucina.
- Passi: 📣 → **Scegli i singoli piatti…** → spunta la carbonara rimasta e la cacio e pepe → CHIAMA. Poi chiama la portata **P3**.
- ✅ Atteso:
  - l'elenco non mostra la carbonara già fatta ed è diviso in ORDINE INIZIALE / AGGIORNAMENTO 1; senza spunte il pulsante avvisa "Spunta almeno un piatto";
  - prima chiamata: 📣 solo sui due piatti scelti, striscia "📣 1° CHIAMATA"; seconda: banner "2° chiamata (portata P3)", la tagliata ha "📣 2° chiamata" e i piatti della prima restano chiamati;
  - "Togli le chiamate dagli schermi" toglie tutti i 📣 del tavolo; dopo la chiusura del conto la numerazione riparte da 1°.
- [ ] OK  - [ ] KO

**COM-33 — Chiamata in stampa** *(Fase 10)*
- Pre: Root → "Chiamata in stampa" accesa; stampanti Cucina e Griglia attive.
- Passi: ripeti con **Tutto a entrambi i reparti**, **Solo al reparto di competenza** e (con la Pizza) **La pizzeria vede tutto**; chiama piatti di cucina, griglia e pizza.
- ✅ Atteso:
  - lo scontrino ha in grande "N° CHIAMATA" e "TAVOLO N", poi ora e cameriere, e i piatti con lo stesso formato della comanda (stile, raggruppamento, reparto su piatti e aggiunte), divisi per ORDINE INIZIALE / AGGIORNAMENTO N;
  - ogni reparto riceve esattamente i piatti chiamati che gli arrivano con lo smistamento scelto; le bevande non escono mai;
  - stampante in pausa → banner e coda di ristampa; stampante spenta → finestra "N° chiamata NON stampata" con RIPROVA / ALTRA STAMPANTE / PROSEGUI;
  - con "Chiamata sugli schermi" spenta gli schermi non mostrano i 📣, ma la stampa esce lo stesso.
- [ ] OK  - [ ] KO

**COM-27 — Due telefoni sullo stesso tavolo** *(ex 1.2, 5.1)*
- Passi: tavolo 10 aperto su A ed emulatore; aggiungi piatti diversi da entrambi e invia da entrambi.
- ✅ Atteso: alla fine ci sono **tutti** i piatti; nessuno sparisce né si duplica.
- [ ] OK  - [ ] KO

**COM-28 — Peso cambiato in Cassa con il tavolo aperto in Comanda** *(ex 5.1)*
- Passi: con il tavolo aperto in Comanda su A, cambia un peso in Cassa su B.
- ✅ Atteso: il cameriere vede subito il nuovo peso.
- [ ] OK  - [ ] KO

**COM-29 — Prezzo cambiato con il tavolo aperto** *(ex 5.1)*
- Passi: dal Titolare cambia il prezzo della Carbonara, già presente in un tavolo aperto.
- ✅ Atteso: cambia **solo** nelle righe **non ancora inviate**.
- [ ] OK  - [ ] KO

**COM-30 — Piatto non disponibile**
- Pre: Tiramisù "Non disponibile oggi" (MEN-06).
- ✅ Atteso: in Comanda il Tiramisù non si può ordinare (oppure appare segnato come non disponibile).
- [ ] OK  - [ ] KO

**COM-31 — Smistamento con la Pizza** *(Fase 10)*
- Pre: Root → Reparti: Cucina + griglia + "+ Reparto Pizza", con schermi o stampanti di tutti e tre i reparti. Comanda: 1 margherita, 1 carbonara, 1 tagliata, 1 acqua.
- Passi: ripeti la comanda con ognuna delle 3 scelte di **Smistamento con la Pizza** (SALVA MODULI ogni volta).
- ✅ Atteso, **Pizza da sola**: pizzeria solo margherita; cucina e griglia come da "Smistamento ordini", senza pizze.
- ✅ Atteso, **La pizzeria vede tutto**: pizzeria margherita + carbonara (CUCINA) + tagliata (GRIGLIA); cucina e griglia senza pizze.
- ✅ Atteso, **Tutti vedono tutto**: come sopra, e in più cucina e griglia ricevono la margherita (PIZZA), con le sue aggiunte.
- ✅ Sempre: l'acqua non arriva a nessun reparto. Segnare fatta la carbonara in pizzeria non la toglie dalla cucina.
- ✅ Con **Solo griglia + Pizza** e **Solo cucina + Pizza** il riquadro compare; con **Solo pizza** no.
- [ ] OK  - [ ] KO

**COM-34 — Bevande senza ingredienti** *(Fase 10)*: aggiungi una voce per ognuna di Bibite, Birre, Vini, Liquori, poi un dolce e un primo; prova anche in **Rettifica** su una bevanda già inviata.
- ✅ Atteso: bevande e dolci senza "+ Ingrediente" / "− Ingrediente", con **Nota**; il primo ha tutti e tre i pulsanti.
- [ ] OK  - [ ] KO

**COM-35 — La chiamata non elenca i piatti fatti** *(Fase 10)*
- Pre: schermi Cucina e Griglia attivi. Ripeti con **Solo al reparto di competenza** e con **Tutto a entrambi i reparti**.
- Passi: segna fatti alcuni piatti su uno schermo → Comanda → 📣 Chiama portata o piatti (pulsanti portata e Scegli i singoli piatti).
- ✅ Atteso: un piatto segnato fatto da **almeno uno** dei reparti che lo ricevono non compare più; una portata con tutti i piatti fatti non ha il pulsante. Gli schermi tolgono il piatto solo da quello che l'ha segnato.
- [ ] OK  - [ ] KO

### C.4 Schermi di reparto (REP)

**REP-01 — Schermo Cucina**
- Pre: login **Cucina** su B → card **Cucina**.
- ✅ Atteso:
  - in alto "N piatti · M tavoli" e le schede **Per tavolo | Produzione | Storico**;
  - in Per tavolo ogni invio è una card, in **ordine di arrivo** (il più vecchio in alto): un aggiornamento di T1 arrivato dopo sta sotto T4 se T4 ha ordinato prima;
  - colori per tempo di attesa: meno di 10 min, 10–20, oltre 20;
  - selezionando dei piatti, **SEGNA FATTI (n)** li segna fatti.
- Ripeti in: C2, C4, C5a, C7, C9, C10.
- [ ] OK  - [ ] KO

**REP-02 — Schermo Griglia**: come REP-01 sulla card **Griglia**. Ripeti in: C3, C4, C5a, C8, C9, C10.
- [ ] OK  - [ ] KO

**REP-03 — Produzione e Da fare ora** *(ex 1.10, 5.6)*
- Passi:
  1. Ordina **Carbonara** da 3 tavoli diversi, una con "senza Pancetta".
  2. In cucina apri **Produzione**.
- ✅ Atteso:
  - una card "Carbonara" con il totale diviso per variazione;
  - **✔ FATTE N** segna le porzioni come fatte in tutti i tavoli, partendo dai più vecchi;
  - il filtro **( ● Da fare ora ) ( Tutte )** funziona.
- [ ] OK  - [ ] KO

**REP-04 — Schermo Pizza** *(ex 5.4)*: come REP-01 sulla card **Pizza**, con la scheda Produzione. Ripeti in: C6, C7, C8, C9, C10.
- [ ] OK  - [ ] KO

**REP-05 — Schermi spenti**
- Pre: C11 (schermi spenti).
- ✅ Atteso: il ruolo Cucina non vede le card dei reparti senza schermo, e l'app non si blocca. Se un reparto ha schermo spento e stampante accesa, la comanda arriva solo in stampa.
- Ripeti in: C2, C3, C6, C11.
- [ ] OK  - [ ] KO

**REP-06 — Formato comande sullo schermo**
- Pre: **C19**.
- ✅ Atteso: Normale, Personalizzata (ordine per Sezione/Priorità/Inserimento) e Tabellare cambiano l'aspetto in modo coerente con la scelta.
- [ ] OK  - [ ] KO

**REP-07 — Storico e Ripristina** *(ex 5.1)*
- Passi:
  1. Segna fatti alcuni piatti.
  2. Scheda **Storico** → **↩️ Ripristina** su uno.
  3. Poi chiudi il conto del tavolo in Cassa.
- ✅ Atteso:
  - il piatto ripristinato torna tra quelli da preparare;
  - dopo la chiusura lo Storico di quel tavolo si svuota;
  - riaprendo **lo stesso numero di tavolo**, nessun piatto risulta già "fatto".
- [ ] OK  - [ ] KO

**REP-08 — Pizza: fatti e chiusura**: come REP-07 sullo schermo Pizza (nodo `pizza_eseguiti`). Ripeti in: C6, C7, C9.
- [ ] OK  - [ ] KO

**REP-09 — Rettifica e piatti già fatti** *(ex 5.1)*: segna fatti dei piatti, fai una rettifica dalla Comanda.
- ✅ Atteso: i piatti fatti restano fatti.
- [ ] OK  - [ ] KO

**REP-10 — Piatto modificato sullo schermo** *(Fase 10)*
- Passi: invia un piatto con un'aggiunta e un altro piatto dello stesso reparto; modificalo due volte (due INVIA); poi segna fatto solo il piatto nuovo. Ripeti modificando un piatto di griglia in uno di cucina.
- ✅ Atteso: le righe MODIFICATO mostrano il piatto per intero (aggiunte, rimozioni, nota), stanno subito sopra il piatto nuovo con "⬇ sostituito dal piatto qui sotto" e spariscono quando il piatto nuovo è fatto. Se il piatto nuovo va a un altro reparto, nel reparto vecchio la riga ha la casella e "➜ ora: … (non per questo reparto)". Vale anche per i tavoli aperti prima dell'aggiornamento.
- [ ] OK  - [ ] KO

**REP-11 — Piatto eliminato con la spunta** *(Fase 10)*: elimina dopo l'invio un piatto di un invio con altri piatti; sullo schermo spunta la riga ELIMINATO → SEGNA FATTI; poi Storico → Ripristina.
- ✅ Atteso: la riga sparisce e nello Storico c'è "❌ … eliminato, visto"; Ripristina la rimette. La casella del tavolo (seleziona tutti) **non** spunta gli eliminati. Senza spunta la riga sparisce quando l'invio è finito.
- [ ] OK  - [ ] KO

### C.5 Cassa (CAS)

**CAS-01 — Conto del tavolo**
- Pre: login Titolare → **Gestione** → **Cassa** → scheda **Conto** → "Seleziona un tavolo aperto".
- ✅ Atteso: **Voci del conto** e **Riepilogo raggruppato** corretti; **Totale** e **Alla romana** (€ a testa) giusti.
- [ ] OK  - [ ] KO

**CAS-02 — Ordine dettagliato / Scontrino**: le due viste mostrano le stesse cifre.
- [ ] OK  - [ ] KO

**CAS-03 — Coperti adulti e bambini**: con il tavolo di TAV-02 il conto ha 2 × 2,00 + 2 × 1,00. In C12 non c'è il coperto bambini.
- [ ] OK  - [ ] KO

**CAS-04 — Saletta**: 1 × 5,00 (o la regola di calcolo dell'app; annota). In C12 e C13 la saletta non compare.
- [ ] OK  - [ ] KO

**CAS-05 — Sconto di giornata**
- Passi:
  1. Titolare → **Menu e prezzi** → scheda **Sconti** → scegli la Carbonara, **% Sconto** 10, senza date → **➕ SALVA SCONTO PROGRAMMATO**.
  2. Ordina una Carbonara.
- ✅ Atteso: prezzo 9,90 in Comanda e in Cassa. Con le date "Dal/Al" future lo sconto non vale oggi.
- [ ] OK  - [ ] KO

**CAS-06 — Aggiungi dal listino** *(ex 5.1; Fase 10)*
- Passi: Cassa → **AGGIUNGI** → "1. Sezione" → scegli → "2. Piatto dal listino" → conferma.
- ✅ Atteso:
  - ci sono tutte le sezioni attive (Pizze, Panini, ecc.) più "✨ VOCE LIBERA / FUORI MENU";
  - in **C18** le sezioni dei gruppi sono vicine, con il prefisso (es. "🥤 12. BEVANDE › Birre");
  - il piatto aggiunto entra nel conto.
- Ripeti in: C18.
- [ ] OK  - [ ] KO

**CAS-07 — Listino con accordion**: scheda **Listino**, cerca "carb", apri e chiudi le sezioni. Ingredienti in testa; Coperto e Saletta in fondo (la Saletta solo se attiva).
- [ ] OK  - [ ] KO

**CAS-08 — STAMPA preconto**
- Pre: Stampante cassa accesa e configurata.
- ✅ Atteso: esce il preconto con i dati di IMP-01. In **C10** (stampante cassa spenta) non c'è nessun tentativo di stampa e nessun errore.
- Ripeti in: C10.
- [ ] OK  - [ ] KO

**CAS-09 — Scontrino con logo** *(C17)*: logo Affianco/Sinistra; prova anche Sopra/Centro e Sotto/Destra.
- ✅ Atteso: il logo è leggibile, nella posizione scelta.
- [ ] OK  - [ ] KO

**CAS-10 — Scontrino con QR** *(C17)*: QR con la frase sotto, in basso a destra.
- ✅ Atteso: il QR è leggibile dalla fotocamera del telefono.
- [ ] OK  - [ ] KO

**CAS-11 — Dividi conto**
- Passi:
  1. **DIVIDI PER PAGANTI** → **Alla romana**, Persone che pagano 3 → **GENERA**.
  2. Prova anche **Per consumi** → assegna i piatti → **CONFERMA PAGANTE** → **STAMPA PAGANTI**.
- ✅ Atteso: le quote sommate danno il totale (con eventuali centesimi di arrotondamento indicati).
- [ ] OK  - [ ] KO

**CAS-12 — CHIUDI CONTO** *(ex 5.1)*
- Pre: il cameriere ha lo stesso tavolo aperto sul suo telefono.
- Passi: **CHIUDI CONTO** → conferma.
- ✅ Atteso:
  - il tavolo **non ricompare** in Comanda;
  - va nello **Storico**;
  - spariscono dagli schermi i suoi piatti, la coda di ristampa del tavolo e la "Chiama portata".
- [ ] OK  - [ ] KO

**CAS-13 — Storico conti**: scheda **Storico** → Oggi / Ieri / Tutti / Periodo → **CERCA** → **STAMPA STORICO**. Incasso di oggi diviso fra Pranzo e Cena.
- [ ] OK  - [ ] KO

**CAS-14 — CHIUDI SERVIZIO**: comportamento coerente (riepilogo del servizio); nessun tavolo aperto viene perso senza conferma.
- [ ] OK  - [ ] KO

**CAS-15 — TOT. REALE / CONSUMI PER PAGANTI**: i due pulsanti mostrano totali coerenti con il conto.
- [ ] OK  - [ ] KO

### C.6 Stampanti (STA)

Questo gruppo comprende anche il Blocco 7. Le prove da STA-01 a STA-09 si fanno con il Titolare → Configurazione → **Stampanti**.

**STA-01 — Card dei reparti**
- ✅ Atteso: compaiono le card **Cucina, Griglia, Pizza, Cassa** solo per i reparti previsti dal profilo (in C1 niente Pizza; in C6 Pizza e Cassa). Le stampanti non configurate hanno il badge "DA CONFIGURARE".
- Ripeti in: C2, C3, C6, C9.
- [ ] OK  - [ ] KO

**STA-02 — IP e porta**
- Passi: **Modifica** su Cucina → **Termica (58/80mm)** → 80 mm → IP della stampante e porta `9100` → **SALVA TUTTE**.
- ✅ Atteso:
  - con un IP sbagliato (es. `192.168.1`) compare l'avviso sotto il campo e non si salva un indirizzo non valido;
  - con l'IP giusto il badge diventa "configurata".
- [ ] OK  - [ ] KO

**STA-03 — Prova connessione** *(ex 1.8)*
- ✅ Atteso: con la stampante accesa compare il messaggio verde. Con la stampante spenta o l'IP sbagliato compare un messaggio con la spiegazione e l'app non si blocca.
- [ ] OK  - [ ] KO

**STA-04 — Cerca stampanti in rete** *(ex 7.5, solo su telefono vero)*
- ✅ Atteso: trova la stampante sulla porta 9100 e toccandola si compila l'IP.
- [ ] OK  - [ ] KO

**STA-05 — Stampa di prova e € / lettere accentate** *(ex 1.16)*
- Passi: tocca la ℹ️ accanto a "Stampa € e lettere accentate (à è ì ò ù)", poi **Stampa di prova**.
- ✅ Atteso: la spiegazione è chiara; sulla carta la riga "Caratteri: àèéìòù ÀÈÉ € 12,50" è corretta. Spegnendo la spunta escono "a' e' …" ed "EUR".
- [ ] OK  - [ ] KO

**STA-06 — Controllo carta/coperchio**
- Passi: Stampa di prova con carta e poi senza carta (o con il coperchio aperto).
- ✅ Atteso: senza carta compare una finestra con causa e soluzione. La spunta "Controllo carta/coperchio" si imposta da sola dopo la prova, se la stampante lo supporta.
- [ ] OK  - [ ] KO

**STA-07 — Formati della stampante normale**: **Normale (A4/A5)** → Simula 58 / 80 mm, A5, A4.
- ✅ Atteso: il formato viene salvato e la stampa di prova lo rispetta (se hai una stampante normale; altrimenti N/A).
- [ ] OK  - [ ] KO

**STA-08 — Rimuovi**: **Rimuovi** su una stampante → conferma.
- ✅ Atteso: torna "DA CONFIGURARE" e INVIA non tenta di stampare su quel reparto.
- [ ] OK  - [ ] KO

**STA-BT — Bluetooth** *(Blocco 8, solo se hai una stampante BT)*
- Passi: abbina la stampante nelle Impostazioni di Android, poi **Cerca Bluetooth** → scegli → **SALVA TUTTE** → Stampa di prova.
- ✅ Atteso: la stampa esce. Spegnendo la stampante compare l'errore con le 3 scelte.
- [ ] OK  - [ ] KO

**STA-09 — IP che non cambia (Blocco 7)** *(ex 7.2/7.3, presso il ristorante)*
- Passi: spegni e riaccendi router e stampante → Prova connessione → stampa una comanda.
- ✅ Atteso: stesso IP, stampa riuscita, pallino verde.
- [ ] OK  - [ ] KO

**STA-10 — Stampa per reparto all'INVIA**
- ✅ Atteso: ogni reparto stampa **solo** i suoi piatti, secondo il profilo (vedi COM-20…23). Ogni foglio ha tavolo, coperti, ora, numero di invio.
- Ripeti in: C2, C3, C4, C6, C7, C8, C9, C11.
- [ ] OK  - [ ] KO

**STA-11 — Stampante cassa spenta**: in C10 il pulsante STAMPA in Cassa non stampa e non dà errori (o non c'è).
- [ ] OK  - [ ] KO

**STA-12 — Raggruppa piatti uguali**
- Passi: 2 Carbonara nella stessa comanda.
- ✅ Atteso: con l'opzione accesa «2 × Carbonara»; con l'opzione spenta (C3, griglia) 2 righe.
- Ripeti in: C3.
- [ ] OK  - [ ] KO

**STA-13 — Formato Tabellare / Personalizzata in stampa** *(C19)*: colonne priorità, piatto, sezione, reparto, leggibili su 58 e su 80 mm.
- [ ] OK  - [ ] KO

**STA-14 — Stampante non disponibile all'invio** *(ex 1.5, 5.5)*
- Passi: Griglia con IP inesistente `192.168.1.250` (o stampante spenta) → INVIA con un piatto di griglia.
- ✅ Atteso:
  - compare **una** finestra con la causa ("La stampante non risponde"), la soluzione e **RIPROVA / STAMPA SU ALTRA STAMPANTE / PROSEGUI SENZA STAMPARE**;
  - l'ordine è **già** sullo schermo della griglia, qualunque cosa scegli.
- [ ] OK  - [ ] KO

**STA-15 — RIPROVA**: riaccendi la stampante e tocca RIPROVA.
- ✅ Atteso: stampa una sola volta (se esce doppia, annotalo: è un caso noto da verificare).
- [ ] OK  - [ ] KO

**STA-16 — STAMPA SU ALTRA STAMPANTE**: scegli Cucina.
- ✅ Atteso: il foglio della griglia esce sulla stampante della cucina.
- [ ] OK  - [ ] KO

**STA-17 — PROSEGUI SENZA STAMPARE** *(ex 1.6)*
- ✅ Atteso: chiede conferma ("Proseguire senza stampare?"), poi nessun errore. Nello storico della comanda risulta "✍️ … NON stampata: proseguito senza stampare" e il lavoro è nella **coda di ristampa**.
- [ ] OK  - [ ] KO

**STA-18 — Pausa e deviazione (solo Titolare)** *(ex 1.7, 5.5)*
- Passi:
  1. In Comanda o in uno schermo di reparto, tocca il **pallino della stampante** in alto → **METTI IN PAUSA** (motivo facoltativo).
  2. Invia una comanda.
  3. Poi **Devia…** verso un'altra stampante e invia di nuovo.
  4. Rimetti **Attiva**.
  5. Prova a fare la stessa cosa con un login Comanda.
- ✅ Atteso:
  - **in pausa**: nessun tentativo, nessun errore, banner giallo "… in pausa: la comanda è sugli schermi e nella coda di ristampa.", pallino con ⏸;
  - **deviata**: stampa sull'altra stampante, con ↪ sul pallino;
  - **con il ruolo Comanda** il cambio di stato **non** è disponibile.
- [ ] OK  - [ ] KO

**STA-19 — Coda di ristampa** *(ex 5.5)*
- Passi: tocca il pallino → coda → **🖨️ RISTAMPA TUTTE (n)**.
- ✅ Atteso: chiede sempre conferma; i fogli escono con l'intestazione "*** RISTAMPA delle hh:mm"; la coda si svuota. Alla chiusura del conto i lavori di quel tavolo spariscono.
- [ ] OK  - [ ] KO

**STA-20 — Carta finita durante il servizio** *(ex 5.5)*: togli la carta e invia.
- ✅ Atteso: compare la finestra con la soluzione; prova tutti e 3 i pulsanti. Quando la carta torna OK, compare la proposta di ristampa.
- [ ] OK  - [ ] KO

**STA-21 — Pallini di salute**
- Pre: Cassa o uno schermo di reparto aperto (il controllo gira lì).
- ✅ Atteso:
  - 🟢 con la stampante OK;
  - 🔴 entro circa 1 minuto se la spegni;
  - ⚪ se il dato è vecchio;
  - di nuovo 🟢 alla riaccensione.
- [ ] OK  - [ ] KO

**STA-22 — Stampa senza Internet** *(ex Blocco 7)*
- Passi: stacca il cavo Internet del router (il Wi-Fi resta acceso) → invia una comanda.
- ✅ Atteso: la stampa di rete esce lo stesso. Gli altri telefoni ricevono i dati quando Internet torna.
- [ ] OK  - [ ] KO

### C.7 Menu e prezzi (MEN)

**MEN-01 — Voci per sezione**
- Passi: Titolare → **Menu e prezzi** → in una sezione **+ NUOVO PIATTO** → compila → **SALVA**; poi modifica la voce ed eliminala.
- ✅ Atteso: crea, modifica ed elimina funzionano; il contatore "N piatti" si aggiorna; la voce appare e scompare in Comanda. Le schede seguono l'ordine e le sezioni attive (in C18 niente Crudi e Baby).
- Ripeti in: C18.
- [ ] OK  - [ ] KO

**MEN-02 — Numero di menu duplicato**: crea una voce con lo stesso numero di un'altra.
- ✅ Atteso: avviso o suggerimento del numero libero (annota il comportamento).
- [ ] OK  - [ ] KO

**MEN-03 — Ingredienti**: scheda **Ingredienti** → **+ NUOVO INGREDIENTE** con prezzo + e prezzo −.
- ✅ Atteso: compare tra le aggiunte in Comanda; il prezzo − serve per lo sconto per rimozione (COM-10).
- [ ] OK  - [ ] KO

**MEN-04 — Va al reparto pizza**
- Pre: Pizza prevista (C6/C7).
- ✅ Atteso:
  - nel modulo della voce c'è l'interruttore della pizzeria;
  - una voce nuova nella sezione Pizze parte con "pizza" acceso e cucina/griglia spenti;
  - in **C6** ogni voce da preparare va in Pizza e gli ingredienti partono con la pizzeria accesa.
- Ripeti in: C6, C7.
- [ ] OK  - [ ] KO

**MEN-05 — Coperto e Saletta, righe fisse** *(ex 1.20, Fase 10)*
- Passi:
  1. Scheda **Coperto**: elimina temporaneamente "Coperto Bambini".
  2. Scheda **Saletta**: elimina la voce.
- ✅ Atteso:
  - niente "+ Nuovo piatto";
  - aprendo una voce il titolo è "Modifica coperto" / "Modifica saletta" e il tasto "SALVA COPERTO" / "SALVA SALETTA" (mai "piatto");
  - compare la riga gialla "👶 Coperto bambini · ⚠️ non impostato · tocca", e toccandola si apre il prezzo da inserire;
  - lo stesso per "🧸 Saletta bambini";
  - in **C12** la riga dei bambini non compare; in C12 e C13 la scheda Saletta non compare.
- Ripeti in: C12, C13.
- [ ] OK  - [ ] KO

**MEN-06 — Non disponibile oggi / Non usabile come aggiunta**
- ✅ Atteso: il Tiramisù non disponibile non si ordina (COM-30), e il contatore indica "· 1 non disponibile". Una voce "non usabile come aggiunta" non compare tra gli extra.
- [ ] OK  - [ ] KO

**MEN-07 — SVUOTA SEZIONE**: in una sezione di prova → svuota → conferma.
- ✅ Atteso: si svuota solo quella sezione. In Coperto e Saletta il pulsante non è utilizzabile.
- [ ] OK  - [ ] KO

**MEN-08 — Import CSV dall'app** *(ex 5.1)*
- Pre: Carica CSV acceso.
- Passi: Home → **Importa menu da file CSV / XLS** → scegli il file della Sezione 0.4 → importa. **Ripeti lo stesso file una seconda volta.**
- ✅ Atteso: le voci non raddoppiano; il messaggio finale indica quante sono nuove, aggiornate e scartate. In **C16** la card non c'è.
- Ripeti in: C16.
- [ ] OK  - [ ] KO

### C.8 Prenotazioni (PRE)

**PRE-01 — Card Prenotazioni**: in C1 c'è nella Home del Titolare; spegnendo "Prenotazioni" nella Root sparisce.
- [ ] OK  - [ ] KO

**PRE-02 — Agenda Semplice**
- Pre: C1.
- Passi: Prenotazioni → scegli una data → **+ PRENOTA** → nome, telefono, persone, pranzo/cena → salva; poi modifica ed elimina.
- ✅ Atteso: i conteggi Pranzo/Cena si aggiornano e la prenotazione resta dopo aver riaperto l'app.
- [ ] OK  - [ ] KO

**PRE-03 — Agenda A tavoli** *(C16)*
- Passi:
  1. ⚙️ → **Pianta standard**: Tavoli 10, Posti default 4 → **SALVA CONFIGURAZIONE STANDARD**.
  2. **Griglia giorno**: imposta il giorno come Chiuso / Solo Pranzo / Solo Cena / Pranzo+Cena e **Abilita doppio turno (Cena)**.
  3. Prenota un tavolo, poi prova **Lista / Filtro** con "almeno N posti".
- ✅ Atteso:
  - il semaforo mostra Liberi / Parziali / Occupati;
  - in un giorno chiuso compare l'avviso "Il locale è impostato come CHIUSO…";
  - il doppio turno funziona.
- [ ] OK  - [ ] KO

### C.9 Report (RPT)

**RPT-01 — Report cibi / bevande**: dopo aver chiuso almeno 3 conti → **Report cibi più consumati** e **Report bevande più consumate** → schede 7 giorni / Mese / Totale / Periodo.
- ✅ Atteso: le classifiche sono coerenti con i conti chiusi.
- [ ] OK  - [ ] KO

**RPT-02 — Presenze e ricavi: Oggi**: presenze e incasso di oggi corretti; Pranzo e Cena separati in base all'ora di **apertura** del tavolo.
- [ ] OK  - [ ] KO

**RPT-03 — Fasce e servizi**: in C20 i conti aperti dopo le 12:30 contano come Cena.
- [ ] OK  - [ ] KO

**RPT-04 — Confronti tra settimane** *(ex 5.1)*: il "<giorno> a confronto" mostra anche i giorni registrati **prima** dell'aggiornamento (es. il 14 novembre).
- [ ] OK  - [ ] KO

**RPT-05 — Report spenti**: in **C16** la card "Report presenze e ricavi" non c'è.
- [ ] OK  - [ ] KO

**RPT-06 — Grafici**: accesi in C1, spariscono in C16.
- [ ] OK  - [ ] KO

**RPT-07 — PULISCI MEMORIA** *(ex 1.19)*
- Passi: Report → **PULISCI MEMORIA** → "🧹 Pulisci più vecchi di 30 giorni" → conferma.
- ✅ Atteso: nessuna spunta; la finestra dice che lo storico conti e le prenotazioni non vengono toccati; spariscono dai report solo i giorni più vecchi di 30; lo Storico conti in Cassa resta uguale.
- [ ] OK  - [ ] KO

**RPT-08 — Azzera tutto** *(ex 1.19, solo sul cliente di test)*
- Passi: Report → **PULISCI MEMORIA** → "🗑️ Azzera tutto".
- ✅ Atteso: **due** conferme ("Azzerare tutto?" e "Ultima conferma"); i report si svuotano; lo Storico conti in Cassa resta.
- [ ] OK  - [ ] KO

**RPT-09 — Pulizia archivi (Home → Pulizia)**: schede Storico conti / Prenotazioni → "Più vecchi di 6 mesi", "Più vecchi di 1 anno", "Scegli date" → **ELIMINA SELEZIONATI**.
- ✅ Atteso:
  - l'avviso giallo dice "Cancella solo l'elenco dei conti chiusi. I report non vengono toccati.";
  - si cancellano solo i mesi scelti;
  - **dopo la cancellazione dello storico, il Report (presenze, incassi, cibi, bevande) è identico a prima**; la pulizia delle prenotazioni tocca solo le prenotazioni.
- [ ] OK  - [ ] KO

**RPT-10 — Report comande (ultimi 8 giorni)**: linea del tempo con Tavoli / Modificati / Eliminati coerenti con COM-18/19; **PULISCI** chiede conferma.
- [ ] OK  - [ ] KO

### C.10 Notifiche (NOT)

**NOT-01 — Due notifiche ravvicinate** *(ex 5.1)*: due invii in cucina a pochi secondi.
- ✅ Atteso: arrivano **entrambe**.
- [ ] OK  - [ ] KO

**NOT-02 — Suoneria**: Impostazioni → **Suoneria e notifiche** → cambia il suono.
- ✅ Atteso: le notifiche successive usano il suono scelto.
- [ ] OK  - [ ] KO

**NOT-03 — Logo delle notifiche** *(C17)*
- ✅ Atteso: l'icona della notifica è il logo caricato dalla Root; con **Rimuovi** torna quella standard.
- [ ] OK  - [ ] KO

### C.11 Rete instabile (NET)

**NET-01 — Piatto senza Wi-Fi** *(ex 1.4, 5.1)*: spegni il Wi-Fi → aggiungi un piatto → INVIA → riaccendi.
- ✅ Atteso: il piatto arriva in cucina appena torna la rete, senza duplicati.
- [ ] OK  - [ ] KO

**NET-02 — Cassa offline**: chiudi un conto con il Wi-Fi spento, poi riaccendi.
- ✅ Atteso: il conto risulta chiuso su tutti i telefoni dopo il ritorno della rete, oppure l'app avvisa che serve la rete (annota il comportamento).
- [ ] OK  - [ ] KO

**NET-03 — Cambio di rete durante il servizio**: passa da Wi-Fi a dati mobili e ritorno.
- ✅ Atteso: nessun crash; dopo qualche secondo i dati sono di nuovo aggiornati.
- [ ] OK  - [ ] KO

### C.12 Impostazioni del Titolare (IMP)

**IMP-01 — Dati scontrino**: Impostazioni → **Dati ristorante e scontrino** → compila nome, ragione sociale, indirizzo, telefono, P.IVA, messaggio → **SALVA**.
- ✅ Atteso: l'anteprima si aggiorna mentre scrivi; le righe vuote non si stampano; il preconto (CAS-08) li riporta.
- [ ] OK  - [ ] KO

**IMP-02 — Fasce orarie dal Titolare**: cambia le fasce dall'app ("✅ Fasce orarie salvate: …").
- ✅ Atteso: la Root mostra le stesse fasce (Moduli → Funzioni).
- [ ] OK  - [ ] KO

**IMP-03 — Installa l'app su un altro telefono**: il link o QR porta all'APK del cliente.
- [ ] OK  - [ ] KO

**IMP-04 — Sezioni e ordine del Titolare**
- Pre: C1 o C18.
- Passi: Home Titolare → elenco sezioni ("Spunta le sezioni che vuoi usare nel tuo locale…") → spegni Panini, sposta Pizze in cima → salva.
- ✅ Atteso:
  - Comanda, Menu e Cassa seguono la scelta;
  - le sezioni spente dalla Root **non** compaiono in questo elenco;
  - "🔄 Ripristina ordine predefinito" funziona.
- Ripeti in: C18.
- [ ] OK  - [ ] KO

**IMP-05 — Pulizia menu / Cancella tutto e riparti da zero** *(solo sul cliente di test, alla fine)*
- ✅ Atteso: chiedono conferme chiare; con "Cancella tutto" i tavoli aperti e i piatti fatti restano coerenti (scelta Fase 9).
- [ ] OK  - [ ] KO

**IMP-06 — Consigliati**: Home → **Consigliati** → **+ AGGIUNGI DAL MENU** → scegli fino a 10 → ordina con ▴ ▾ → **SALVA**.
- ✅ Atteso: il contatore "n / 10" e l'ordine sono gli stessi in Comanda (COM-16). In **C14** la card non c'è.
- Ripeti in: C14.
- [ ] OK  - [ ] KO

### C.13 Console Root (ROOT)

**ROOT-LOG-01 — Login con email** *(ex 5.2)*
- Passi: apri la Root → **Email amministratore** + **Password** → **ENTRA**.
- ✅ Atteso: entri; **non** compare l'avviso arancione "Accesso sicuro non ancora attivo". In **Sistema** compare "Il tuo UID Firebase" con il pulsante **COPIA**, e l'UID è `ocXjX6n7YHW1E1WJK3Y9Om3IMl82`.
- [ ] OK  - [ ] KO

**ROOT-LOG-02 — Password dimenticata** *(ex 5.2)*
- Passi: **Password dimenticata? Ricevi l'email di reset**.
- ✅ Atteso: arriva l'email di Firebase alla tua casella (controlla anche lo spam).
- [ ] OK  - [ ] KO

**ROOT-LOG-03 — Password sbagliata**
- ✅ Atteso: messaggio d'errore generico, senza dire se l'email esiste.
- [ ] OK  - [ ] KO

**ROOT-NAV-01 — Tutte le pagine** *(ex 1.12, 5.3)*
- Passi: apri **ogni** pagina:
  - Home;
  - Ristoranti clienti → scelta del ristorante → dashboard (Licenza e APK, Impostazioni app → Moduli / Password ruoli / Telefoni e turni / Stampanti, Menu completo, Importa da file);
  - Cloud APK e rilascio;
  - Sistema e log.
- ✅ Atteso: tutte si aprono, il percorso in alto (Home › Ristorante › …) è giusto e **INDIETRO** torna alla pagina precedente.
- [ ] OK  - [ ] KO

**ROOT-CLI-01 — Campi del cliente** *(ex 1.13)*
- Passi: dashboard di `Ristorante Test` → **Licenza e APK** → Identità.
- ✅ Atteso: "Titolare: … · ID: testVittorio000" è pieno. Se qualche campo è vuoto, compilalo con **Modifica dati, JSON e logo** e salva (è normale dopo la Fase 9).
- [ ] OK  - [ ] KO

**ROOT-CLI-02 — L'ID non cambia** *(ex 5.1)*
- Passi: **Modifica dati, JSON e logo** → cambia il cognome del titolare → salva.
- ✅ Atteso: l'**ID cliente non cambia**; le modifiche vengono sincronizzate su GitHub.
- [ ] OK  - [ ] KO

**ROOT-CLI-03 — Cambio cliente** *(ex 5.1)*
- Passi:
  1. Seleziona il cliente A (test), poi il cliente B (Bitonti).
  2. Da un altro telefono cambia un'impostazione di A.
  3. Nella pagina Moduli di B controlla, poi premi **SALVA MODULI**.
- ✅ Atteso: in B **non** cambia nulla; SALVA MODULI scrive su **B**. Se l'app rileva che il cliente è cambiato, lo dice e non salva sul cliente sbagliato.
- [ ] OK  - [ ] KO

**ROOT-CLI-04 — Scarica / Condividi JSON**: i pulsanti producono il `google-services.json` del cliente.
- [ ] OK  - [ ] KO

**ROOT-CLI-05 — Aggiorna più volte** *(ex 5.1)*: premi **Aggiorna** 5 volte.
- ✅ Atteso: nessun rallentamento e nessun cliente doppio.
- [ ] OK  - [ ] KO

**ROOT-CLI-06 — Nuovo cliente e Rimuovi cliente** *(con un cliente fittizio, alla fine)*
- ✅ Atteso: **+ Nuovo cliente** (solo in Cloud APK & Rilascio, Fase 10) con JSON e logo genera l'ID (3 lettere del nome + cognome + numero). **Rimuovi cliente** (Ristoranti clienti) chiede conferma e toglie solo quel cliente dalla Root (il suo database Firebase resta).
- [ ] OK  - [ ] KO

**ROOT-CLI-08 — Scelta del ristorante** *(Fase 10)*: Ristoranti clienti → tocca il campo del ristorante, su un telefono stretto e su uno largo.
- ✅ Atteso: si apre una finestra con tutti i clienti, ognuno su due righe (nome in grassetto; ID e titolare sotto), niente testo tagliato; quello attivo è evidenziato. Scegliendone uno la Root si collega e il campo lo mostra.
- [ ] OK  - [ ] KO

**ROOT-CLI-07 — Account tecnico** *(ex 1.15, 5.2)*
- Passi: apri il cliente test nella Root, poi console Firebase → **ristorante-test-1** → Authentication → Utenti.
- ✅ Atteso: c'è l'utente `console-root@example.com`.
- [ ] OK  - [ ] KO

**ROOT-MOD-01 — Ogni sezione dei Moduli salva e ricarica**
- Passi: per **ognuna** delle 8 sezioni (Reparti e smistamento, Cassa, Funzioni prenotazioni e carni, Scontrino logo e QR, Sezioni del menu, Ordine delle sezioni, Formato comande, Report e grafici):
  1. cambia un valore → **SALVA MODULI**;
  2. esci dal cliente e rientra.
- ✅ Atteso: il valore è rimasto; il badge "x di y attivi" accanto al titolo è corretto; l'app del ristorante si adegua.
- [ ] OK  - [ ] KO

**ROOT-MOD-02 — Modifiche non salvate**: cambia un interruttore ed esci senza salvare.
- ✅ Atteso: la Root avvisa delle modifiche non salvate, oppure il valore non viene scritto (annota cosa succede).
- [ ] OK  - [ ] KO

**ROOT-MOD-03 — Regole automatiche**
- Passi:
  1. Spegni **Schermo** e **Stampante** dello stesso reparto, salva e riapri.
  2. Accendi due opzioni di **Smistamento ordini (una sola scelta)**.
  3. Scegli **Solo pizza**.
  4. Tocca **Dettagli** sotto ogni modalità.
- ✅ Atteso:
  - al passo 1 la stampante risulta riaccesa;
  - al passo 2 resta accesa solo l'ultima;
  - al passo 3 "+ Reparto Pizza" è acceso e bloccato, e le righe Cucina/Griglia spariscono;
  - al passo 4 ogni spiegazione è coerente;
  - in Reparti i 4 pulsanti stanno su 2 righe, senza scritte tagliate *(ex 1.17)*.
- [ ] OK  - [ ] KO

**ROOT-MOD-04 — Sezioni del menu e gruppi**: spegni una sezione e accendi un gruppo → SALVA MODULI → controlla COM-02 e COM-03. Tocca ℹ️ "Gruppi di sezioni": la spiegazione è chiara.
- [ ] OK  - [ ] KO

**ROOT-MOD-05 — Ordine delle sezioni**: frecce ⬆️ ⬇️ solo sulle sezioni attive; **Ripristina ordine standard** riporta l'ordine originale.
- [ ] OK  - [ ] KO

**ROOT-MOD-06 — Sposta voci in pizzeria…** *(ex 1.18, Fase 10)*
- Pre: Reparto Pizza **salvato** (C7).
- Passi:
  1. Tocca **Sposta voci in pizzeria…**.
  2. Prova anche con il Reparto Pizza **non** salvato.
- ✅ Atteso:
  - compare l'elenco delle sezioni con "Pizze · 2 voci" già spuntata; bevande, coperti e ingredienti non ci sono;
  - **AVANTI** → conferma "Confermi lo spostamento?" → "Voci spostate in pizzeria";
  - nella Root → **Menu completo** le pizze hanno "Va al reparto pizza" acceso e Cucina/Griglia spenti;
  - con la Pizza non salvata compare "Reparto Pizza non ancora salvato".
- [ ] OK  - [ ] KO

**ROOT-PWD-01 — Password ruoli**: vedi LOG-06. Il messaggio "Cambiare una password disconnette i telefoni di quel ruolo." è visibile.
- [ ] OK  - [ ] KO

**ROOT-TEL-01 — Telefoni e turni**: vedi LOG-03, LOG-07 e LOG-08. L'elenco "Telefoni registrati" mostra nome, ruolo e versione dell'app.
- [ ] OK  - [ ] KO

**ROOT-STA-01 — Cassaforte IP e RIPRISTINA IP**
- Passi:
  1. Root → **Stampanti** → "Copia questi indirizzi nella Cassaforte" → **Salva nella Cassaforte**.
  2. Nell'app cambia l'IP della Cucina con uno sbagliato.
  3. Root → **RIPRISTINA IP** → Cucina.
- ✅ Atteso: l'app torna all'IP giusto (con `:9100` se mancava). Lo **stato** (pausa/deviata), la salute e il formato carta **non** si perdono.
- [ ] OK  - [ ] KO

**ROOT-MENU-01 — Menu completo: nuova voce**: "Sezione del menu" → **Nuova voce** → interruttori **Invia in Cucina / Invia alla Griglia / Va al reparto pizza** → **Salva voce**.
- ✅ Atteso: la voce appare nell'app con i reparti giusti.
- [ ] OK  - [ ] KO

**ROOT-MENU-02 — Modifica / elimina / Non disponibile oggi / Non usabile come aggiunta**: dalla Root.
- ✅ Atteso: l'app si aggiorna in tempo reale.
- [ ] OK  - [ ] KO

**ROOT-MENU-03 — Pizza di default**
- Pre: C6 / C7.
- ✅ Atteso: una voce nuova in Pizze parte con "Va al reparto pizza" acceso; in C6 anche gli ingredienti e le altre voci da preparare.
- [ ] OK  - [ ] KO

**ROOT-MENU-04 — Importa da file** *(ex 5.1)*
- Passi: **Importa da file** → **1 Scarica il modello** (Excel e CSV, nella cartella Download) → **2 Carica il file compilato** → **Scegli file .xls o .csv**. Poi **importa due volte lo stesso file**.
- ✅ Atteso: nessun duplicato; il messaggio finale dice quante voci sono nuove, aggiornate e scartate; la colonna `INVIA_PIZZA` (ultima) viene rispettata.
- [ ] OK  - [ ] KO

**ROOT-BCK-01 — Esporta backup completo**: Licenza e APK → **Esporta backup completo**.
- ✅ Atteso: nella cartella Download c'è un file JSON con tutto il database del cliente; si apre con un editor di testo.
- [ ] OK  - [ ] KO

**ROOT-MEM-01 — Memoria**: in alto "Memoria non ancora calcolata · tocca Calcola" → **Calcola**.
- ✅ Atteso: mostra la percentuale o i MB senza bloccare la Root.
- [ ] OK  - [ ] KO

**ROOT-LIC-01 — Licenza**: vedi LOG-09. Lo stato "Licenza attiva" / sospesa nella pagina è coerente.
- [ ] OK  - [ ] KO

**ROOT-APK-01 — Token** *(ex 1.14)*
- Passi: **Cloud APK e rilascio** → guarda lo stato del token → **Leggi da GitHub**.
- ✅ Atteso:
  - token presente (ultime cifre in chiaro, le altre nascoste);
  - "Leggi da GitHub" mostra i 2 clienti senza errori;
  - con **Imposta token** vuoto compare "ℹ️ Nessuna modifica…".
- [ ] OK  - [ ] KO

**ROOT-APK-02 — Selezione dei clienti**: **Solo test / Tutti / Nessuno** → il contatore di **AVVIA BUILD (n)** si aggiorna.
- [ ] OK  - [ ] KO

**ROOT-APK-03 — AVVIA BUILD** *(solo dopo l'unione su `master`, ex Blocco 3.4)*: vedi OTA-01.
- [ ] OK  - [ ] KO

**ROOT-APK-04 — Riga del cliente**: tocca la riga → Scarica APK / **Invia su WhatsApp**.
- ✅ Atteso: WhatsApp si apre con il link all'APK.
- [ ] OK  - [ ] KO

**ROOT-APK-05 — Aggiornamento obbligatorio**: build con l'interruttore acceso (solo sul test, Sezione OTA-04).
- [ ] OK  - [ ] KO

**ROOT-SYS-01 — Log e diagnostica**: Sistema e log → scegli la sorgente "Ristorante Test" → compaiono i log (badge "Connesso") → **Copia** / **Svuota**.
- [ ] OK  - [ ] KO

**ROOT-SYS-02 — APK della Console Root**: **Salva APK** / **Condividi**.
- [ ] OK  - [ ] KO

**ROOT-SYS-03 — Password della console** *(Fase 10)*: **Cambia password** (con accesso email arriva l'email di reset): il cambio funziona, poi si rientra con la password nuova. Il token GitHub non è più qui: si cambia in Cloud APK → Repository GitHub. **Compila su GitHub** chiede le note nella finestra di conferma.
- [ ] OK  - [ ] KO

**ROOT-SYS-04 — Rimani connesso** *(Fase 10)*: login con **Rimani connesso** spuntato → chiudi e riapri la Root → **Esci** → riapri.
- ✅ Atteso: alla prima riapertura entra senza credenziali; dopo Esci le richiede e la spunta è tolta. Di default la spunta è spenta.
- [ ] OK  - [ ] KO

### C.14 Aggiornamento automatico (OTA) — *dopo l'unione su `master`* (ex Blocco 4 e Tappa 4)

**OTA-01 — Build del cliente di test**
- Passi:
  1. Io porto la versione a **1.1.1** e faccio push.
  2. Root → **Cloud APK e rilascio** → **Solo test** → **AVVIA BUILD (1)**.
  3. Apri https://github.com/vittorio1985git/RistoranteApp_V2/actions.
- ✅ Atteso: dopo 5–10 minuti il pallino è **verde**. Nel passo 7 c'è "Impronta certificato di firma", senza "firmato con una chiave diversa".
- [ ] OK  - [ ] KO

**OTA-02 — Aggiornamento dell'app senza disinstallare**
- Passi:
  1. Sul telefono chiudi e riapri l'app, oppure Impostazioni → **Aggiornamenti software** → **Controlla**.
  2. Tocca **Aggiorna** e, la prima volta, consenti "Installa app sconosciute".
- ✅ Atteso: compare "Aggiornamento disponibile 1.1.1"; l'app si aggiorna **senza disinstallare**, resti collegato e il login mostra "Versione 1.1.1".
- ❌ Se compare "App non installata" o "il pacchetto è in conflitto", fermati e mandami lo screenshot.
- [ ] OK  - [ ] KO

**OTA-03 — Aggiornamento della Root**
- Passi: Root → **Sistema** → **Compila APK Root** → pallino verde su https://github.com/vittorio1985git/RistoranteRootApp_V2/actions → riapri la Root.
- ✅ Atteso: la Root propone la 1.1.1 e si aggiorna senza disinstallare.
- [ ] OK  - [ ] KO

**OTA-04 — Aggiornamento obbligatorio** *(sul test)*
- Passi: build 1.1.2 con **Aggiornamento obbligatorio** acceso.
- ✅ Atteso: l'app resta bloccata finché non viene aggiornata e non si può chiudere il popup.
- [ ] OK  - [ ] KO

**OTA-05 — Allineamento di `fraBitonti001`** *(ex Tappa 6)*
- Passi:
  1. Build per Bitonti.
  2. Sui suoi telefoni: disinstalla **una volta**, installa dal link o da WhatsApp, fai il login.
  3. Controlla la sua scheda nella Root (ROOT-CLI-01).
- ✅ Atteso: tutto come per il test; dalla build successiva si aggiorna da solo.
- [ ] OK  - [ ] KO

### C.15 Regole di sicurezza (SIC) — *dopo OTA* (ex Blocco 6 e Tappa 5)

**SIC-01 — Controlli prima della pubblicazione (cliente di test)**
- [ ] Tutti i telefoni del cliente hanno l'app **1.1.0 o successiva**.
- [ ] In Authentication del progetto c'è `console-root@example.com` (ROOT-CLI-07).
- [ ] Le regole attuali sono salvate in `C:\chiavi-ristorante\regole-vecchie-test.txt` (Blocco 6.1).

**SIC-02 — Pubblicazione sul test**: Blocco 6.2 (copia e incolla di `database.rules.cliente.json`, poi **Pubblica**).
- ✅ Atteso: nessun errore in rosso e il messaggio "Regole pubblicate".
- [ ] OK  - [ ] KO

**SIC-03 — Giro completo con le regole attive** *(ex 6.3)*: rifai, sul test, **LOG-01, LOG-02, LOG-06, LOG-08, LOG-09, TAV-02, COM-04, COM-23 (in C7), REP-03, CAS-12, PRE-02, RPT-02, MEN-01, ROOT-MOD-01, ROOT-MENU-01, ROOT-STA-01, STA-18, STA-19**.
- ✅ Atteso: tutto funziona **come prima**.
- ❌ Segnali di problema: schermate vuote, "Permesso negato" o "Permission denied", login che gira all'infinito, Root senza dati → **subito** Blocco 6.4 (rimetti le regole vecchie) e mandami lo screenshot.
- [ ] OK  - [ ] KO

**SIC-04 — Prova dal browser**: sul PC apri `https://<indirizzo del database del test>/.json`, cioè l'indirizzo che vedi nella scheda Dati con `/.json` in fondo.
- ✅ Atteso: la risposta è `{"error" : "Permission denied"}`.
- [ ] OK  - [ ] KO

**SIC-05 — Uso reale di 1–2 giorni sul test**: nessun problema → ripeti SIC-01…04 su `Ristorante-Francesco_Bitonti`.
- [ ] OK  - [ ] KO

**SIC-06 — Database della Root**: pubblica `database.rules.root.json` (con il tuo UID già inserito).
- ✅ Atteso:
  - la Root entra e vede l'elenco dei clienti;
  - `https://<database root>/.json` risponde "Permission denied";
  - smettono le email di Firebase che dicono che il database non è sicuro (possono servire alcuni giorni).
- [ ] OK  - [ ] KO

**SIC-07 — Ritorno indietro** *(prova a freddo, facoltativa)*: ripristina le regole vecchie dal file salvato, poi ripubblica le nuove.
- ✅ Atteso: entrambe le operazioni riescono in meno di 1 minuto.
- [ ] OK  - [ ] KO

### C.16 Regressione finale (REG)

Da fare **dopo l'ultima correzione**, su C1 e poi su C9, con 2 telefoni, simulando un servizio completo di circa 30 minuti.

**REG-01 — Servizio simulato**
1. Apri 4 tavoli (uno con bambini e saletta).
2. Su ogni tavolo ordina almeno 1 voce di ogni sezione, con variazioni, una carne a peso e un menu fisso.
3. Invia, rettifica 1 piatto ed eliminane 1.
4. In cucina, griglia e pizza usa Produzione e segna fatti; dalla sala usa Chiama portata.
5. Metti in pausa una stampante, invia, riattivala e ristampa dalla coda.
6. In Cassa applica uno sconto, dividi un conto, stampa i preconti, chiudi i 4 conti.
7. Report: presenze e incasso tornano con quanto incassato.

- ✅ Atteso:
  - nessun crash, nessun piatto perso o doppio;
  - i totali di Cassa e dei Report coincidono;
  - le stampe sono corrette;
  - schermi vuoti alla fine;
  - nessun tavolo "fantasma".
- [ ] OK @C1  - [ ] OK @C9

**REG-02 — Riavvio di tutto**: a metà di REG-01 chiudi e riapri l'app su tutti i telefoni.
- ✅ Atteso: tavoli, comande e schermi si ricaricano uguali.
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

| Gruppo | Casi | OK | KO | N/A | Note |
|---|---|---|---|---|---|
| LOG | 10 | | | | |
| TAV | 8 | | | | |
| COM | 30 | | | | |
| REP | 9 | | | | |
| CAS | 15 | | | | |
| STA | 23 | | | | |
| MEN | 8 | | | | |
| PRE | 3 | | | | |
| RPT | 10 | | | | |
| NOT | 3 | | | | |
| NET | 3 | | | | |
| IMP | 6 | | | | |
| ROOT | 35 | | | | |
| OTA | 5 | | | | |
| SIC | 7 | | | | |
| REG | 2 | | | | |
| **Totale** | **177** | | | | |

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
