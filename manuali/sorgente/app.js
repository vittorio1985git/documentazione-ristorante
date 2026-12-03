// Capitoli dell'app del ristorante: usati nel manuale completo e nella guida per il cliente.
// perCliente = true: niente riferimenti tecnici (Root, Firebase, GitHub).
const { H1, H2, H3, P, punti, passi, nota, tabella, schermate, schema } = require("./lib");

function capitoliApp(perCliente) {
  const n = perCliente ? "" : " (dalla Root)";
  const chiAttiva = perCliente ? "chi gestisce il software" : "la Root";
  const out = [];

  // ------------------------------------------------------------------ ACCESSO
  out.push(H1(perCliente ? "1. Primi passi: installazione e accesso" : "E. App del ristorante: accesso e ruoli"));
  out.push(P("L'app del ristorante si installa su ogni telefono o tablet Android del locale (Android 8 o successivo). Ha il nome e il logo del ristorante e lavora sempre collegata al database del locale: quello che fa un telefono si vede subito su tutti gli altri."));
  out.push(H2("Installare l'app"));
  out.push(...passi([
    perCliente ? "Apri sul telefono il link o il file APK che ti è stato mandato (WhatsApp o email)." : "Manda l'APK con il pulsante **Invia su WhatsApp** della Root, oppure apri nel browser del telefono il link `https://raw.githubusercontent.com/vittorio1985git/ristorante-apk-rilascio/main/APK_<idCliente>.apk`.",
    "Tocca il file scaricato. Se Android dice che non è consentito installare app da questa fonte: **Impostazioni** → attiva **Consenti da questa fonte** → torna indietro → **Installa**.",
    "Se compare l'avviso di **Play Protect** (\"App non verificata\"): **Altri dettagli** → **Installa comunque**. Succede con tutte le app che non vengono dal Play Store.",
    "Apri l'app: compare la schermata di accesso con il nome del ristorante e, in basso, la versione installata.",
  ]));
  out.push(...nota("attenzione", "Non disinstallare l'app per \"aggiornarla\": gli aggiornamenti arrivano da soli (vedi Aggiornamenti). Disinstallare non cancella i dati del locale, ma il telefono dovrà rifare il primo accesso."));

  out.push(H2("I tre ruoli"));
  out.push(...tabella(["Ruolo", "Chi lo usa", "Cosa vede"], [
    ["**Titolare**", "Il proprietario o il responsabile", "Tutto: Configurazione (menu, prezzi, impostazioni, stampanti), Gestione (Comanda, Cassa, schermi reparto, Consigliati, Prenotazioni), Pulizia, Report"],
    ["**Comanda**", "I camerieri", "Solo la presa delle comande (tavoli, piatti, invio, chiamata dei piatti)"],
    ["**Preparazione**", "Cucina, griglia, pizzeria", "Solo gli schermi dei reparti attivi (Cucina, Griglia, Pizza)"],
  ], [18, 27, 55]));
  out.push(...schermate([["a01_avvio", "Scelta del ruolo e password"], ["a02_dashboard_1", "Home del Titolare"], ["a58_ruolo_comanda", "Home di un cameriere (Comanda)"]]));

  out.push(H2("Entrare"));
  out.push(...passi([
    "Tocca il ruolo: **Titolare**, **Comanda** o **Preparazione**.",
    "Scrivi la password del ruolo (l'occhio mostra cosa stai scrivendo).",
    "Se il telefono è sempre dello stesso ruolo, spunta **Ricorda l'accesso su questo telefono**: alla prossima apertura entra da solo. La password non viene salvata sul telefono.",
    "Tocca **ENTRA**.",
    "Solo la prima volta su quel telefono: scrivi **Nome e Cognome** di chi lo usa e tocca **SALVA E CONTINUA**. Serve al Titolare per riconoscere i telefoni del personale.",
  ]));
  out.push(...schermate([["a58_registrazione", "Primo accesso: nome dell'operatore"], ["a59_ruolo_preparazione", "Home di Preparazione: solo gli schermi attivi"]]));
  out.push(...punti([
    "**Esci** (in alto a destra) chiude la sessione su quel telefono.",
    "Se il Titolare cambia la password di un ruolo, i telefoni di quel ruolo escono subito e devono rientrare con la password nuova.",
    "Messaggio **\"Sessione terminata\"** o **\"Accesso non più valido\"**: il telefono è stato messo a riposo o bloccato, il turno è chiuso, oppure la licenza è sospesa. Chiedi al Titolare.",
    "In alto c'è sempre lo stato: **Online** (verde) oppure **Offline**. Offline l'app continua a lavorare e manda tutto appena torna la rete.",
  ]));

  out.push(H2("La Home del Titolare"));
  out.push(P("In alto il **banner del servizio** (Pranzo o Cena in corso) con presenze e incasso dei soli tavoli aperti; toccandolo vedi i tavoli aperti. Sotto la **barra della memoria** del database (16 pallini). Poi le quattro aree:"));
  out.push(...tabella(["Area", "Contiene"], [
    ["⚙️ **Configurazione**", "Menu e prezzi (piatti, ingredienti, coperti, sconti), Impostazioni, Stampanti (se previste)" + n],
    ["🍽️ **Gestione**", "Comanda, Cassa, schermi Cucina / Griglia / Pizza, Consigliati, Prenotazioni (le card compaiono solo se la funzione è attiva)"],
    ["🧹 **Pulizia**", "Cancellazione dei conti chiusi e delle prenotazioni vecchie"],
    ["📊 **Report**", "Piatti più ordinati, presenze e ricavi, cronologia comande degli ultimi 8 giorni"],
  ], [25, 75]));
  out.push(...schermate([["a03_config_1", "Configurazione"], ["a16_gestione_1", "Gestione sala e reparti"]]));

  // ------------------------------------------------------------------ CONFIGURAZIONE
  out.push(H1(perCliente ? "2. Configurare il locale (Titolare)" : "E2. Configurazione del locale (Titolare)"));
  out.push(H2("Menu e prezzi"));
  out.push(P("Configurazione → **Menu e prezzi**. In alto la barra delle sezioni (Antipasti, Primi, Pizze…, con il numero di voci); in fondo alla barra ci sono anche **Ingredienti**, **Coperto**, **Saletta** e **Sconti**. La lente 🔍 cerca in tutto il menu."));
  out.push(...schermate([["a04_menu_1", "Voci di una sezione"], ["a05_menu_voce_1", "Modifica di un piatto"], ["a05_menu_nuovo", "Nuovo piatto"]]));
  out.push(H3("Aggiungere o modificare un piatto"));
  out.push(...passi([
    "Scegli la sezione nella barra in alto.",
    "Tocca **+ NUOVO PIATTO**, oppure tocca un piatto esistente per modificarlo.",
    "Compila: **N°** (numero nel menu), **Nome del piatto**, **Prezzo**, **Nome breve per stampa e cucina** (facoltativo: es. \"antip.casa\", è quello che leggono i reparti), **Descrizione** (facoltativa).",
    "**Ingredienti** → **Scegli**: gli ingredienti che compongono il piatto (servono per toglierli in comanda e, se attivo, per lo sconto sulla rimozione).",
    "Scegli dove va il piatto: **Va in cucina**, **Va alla griglia**, **Va al reparto pizza** (compaiono solo i reparti attivi). Un piatto con tutti i reparti spenti è \"di sala\" (bevande, coperti): non arriva a nessuno schermo né stampa.",
    "**Disponibile oggi**: spegnilo quando un piatto è finito; i camerieri non potranno ordinarlo.",
    "**SALVA PIATTO**. Il cestino 🗑️ in alto lo elimina.",
  ]));
  out.push(...nota("info", "Se cambi il prezzo di un piatto già ordinato in un tavolo aperto, il prezzo nuovo vale solo per le righe non ancora inviate."));
  out.push(H3("Ingredienti, coperto, saletta e sconti"));
  out.push(...punti([
    "**Ingredienti**: le aggiunte che il cameriere può mettere su un piatto (\"+ cotoletta\"), con prezzo dell'aggiunta, **detrazione** (quanto si toglie se l'ingrediente viene rimosso), nome breve per la stampa e reparto. \"Non usabile come aggiunta\" lo lascia solo come componente dei piatti.",
    "**Coperto**: il prezzo del coperto adulti e bambini (i bambini solo se il coperto bambini è attivo" + n + ").",
    "**Saletta**: il prezzo della sala bambini / baby sitter (se attiva).",
    "**Sconti**: sconti programmati in percentuale su una voce del menu o su **tutto l'ordine**, con data di inizio e di fine facoltative. Senza data di inizio vale da subito.",
  ]));
  out.push(...schermate([["a06_menu_ingredienti", "Ingredienti"], ["a06_menu_coperto", "Coperto"], ["a06_menu_sconti", "Sconti programmati"]]));
  out.push(...nota("info", perCliente ? "Il menu si può caricare anche tutto insieme da un file Excel o CSV: chiedi a chi gestisce il software, oppure usa la card di importazione del menu, se è attiva per il tuo locale." : "Il menu si carica in blocco anche da Root → cliente → Importa da file (modello .xls o .csv), oppure dall'app se è attivo \"Carica CSV / XLS\"."));

  out.push(H2("Impostazioni"));
  out.push(P("Configurazione → **Impostazioni** raccoglie i dati del locale, gli orari, il personale e gli aggiornamenti."));
  out.push(...schermate([["a07_impost_1", "Impostazioni"], ["a08_dati_scontrino_1", "Dati ristorante e scontrino con anteprima"]]));
  out.push(...tabella(["Voce", "A cosa serve"], [
    ["🧾 **Dati ristorante e scontrino**", "Nome, ragione sociale, indirizzo, telefono, partita IVA e messaggio in fondo allo scontrino. L'anteprima si aggiorna mentre scrivi; le righe vuote non si stampano."],
    ["🔔 **Suoneria e notifiche**", "Vale solo per **questo** telefono: notifiche accese o spente e il suono (campanello, trillo, sirena, suono del telefono, allarme)."],
    ["🕒 **Fasce orarie**", "Orari di Pranzo e Cena. La Cena inizia da sola 1 minuto dopo la fine del Pranzo. **Fuori fascia non si possono aprire tavoli.** Un tavolo appartiene al servizio in cui è stato aperto; dopo mezzanotte (entro la fine della Cena) conta nella giornata precedente."],
    ["🗂️ **Sezioni menu e ordinamento**", "Spegni le sezioni che non usi e cambia l'ordine con ⬆️ ⬇️: vale per Comanda, Menu e Cassa. \"Ripristina ordine predefinito\" rimette l'ordine standard."],
    ["📲 **Installa l'app su un altro telefono**", "Condivide l'APK (per esempio su WhatsApp) per installarlo su un telefono nuovo del personale."],
    ["🔄 **Aggiornamenti software**", "Versione installata e pulsante **Controlla** per cercare subito un aggiornamento."],
    ["🛡️ **Password, telefoni e turno**", "Cambio password dei ruoli, telefoni in turno o a riposo, telefoni bloccati per sempre (vedi sotto)."],
    ["🧹 **Pulizia menu**", "Cancella tutto il menu o una sola sezione."],
    ["⚠️ **Cancella tutto e riparti da zero**", "Azzera menu, report, prenotazioni e piatti fatti (chiede una doppia conferma). Restano tavoli aperti, impostazioni, stampanti, password e telefoni."],
  ], [32, 68]));
  out.push(...schermate([["a09_suoneria_1", "Suoneria"], ["a10_fasce_1", "Fasce orarie"], ["a11_sezioni_1", "Sezioni e ordine"]]));

  out.push(H3("Password, telefoni e turno"));
  out.push(...schermate([["a12_password_tel_1", "Sicurezza e personale"], ["a13_cambio_pwd", "Cambio password (campi coperti nell'immagine)"], ["a14_turno", "Telefoni e turno"]]));
  out.push(...punti([
    "**Cambio password**: scrivi solo le password che vuoi cambiare (un campo vuoto non viene toccato) → **SALVA PASSWORD**. I telefoni collegati con la password vecchia escono subito.",
    "**Telefoni e turno**: l'interruttore accanto a ogni telefono lo mette **a riposo** per oggi o lo rimette in turno. **CHIUDI IL TURNO PER TUTTI** a fine giornata blocca tutti i telefoni del personale finché non riapri il turno.",
    "**Telefoni bloccati per sempre**: per gli ex dipendenti. Spunta il telefono → **BLOCCA DEFINITIVAMENTE**. Con ✏️ NOME rinomini un dispositivo; **SBLOCCA** lo riammette.",
  ]));
  out.push(...schermate([["a15_bloccati", "Telefoni bloccati per sempre"]], 210));
  out.push(...nota("attenzione", "Alla consegna dell'app il Titolare cambia subito le tre password iniziali e non le comunica a chi non deve usarle."));

  out.push(H2("Stampanti"));
  out.push(P("La card **Stampanti** compare in Configurazione solo se è prevista almeno una stampante (Cucina, Griglia, Pizza o Cassa)" + n + ". Per ogni reparto:"));
  out.push(...passi([
    "Scegli il tipo: **Rete (IP)** per le stampanti collegate al router (consigliato) oppure **Bluetooth**.",
    "Rete: scrivi l'indirizzo IP e la porta `9100`, oppure tocca **Cerca stampanti in rete** e scegli quella trovata. Bluetooth: prima associa la stampante dalle impostazioni Bluetooth del telefono, poi sceglila dall'elenco.",
    "**Prova connessione**: deve comparire ✅ Raggiungibile. **Stampa di prova**: deve uscire il foglio con € e lettere accentate corretti (se escono strani, spegni \"Stampa € e lettere accentate\").",
    "Scegli la larghezza della carta (**58 mm** = 32 caratteri, **80 mm** = 48 caratteri) e **Salva**.",
    "Ripeti **Prova connessione** su ogni telefono che stamperà.",
  ]));
  out.push(...punti([
    "**Stato** (solo il Titolare): **Attiva**, **In pausa** (non stampa e mette in coda senza errori, banner giallo) oppure **Deviata** su un'altra stampante. Si cambia dalla pagina Stampanti o dal tasto rapido nell'intestazione.",
    "**Pallini** accanto alle stampanti (in Comanda, sugli schermi e nella pagina Stampanti): 🟢 risponde, 🟡 da verificare, 🔴 non risponde, ⚪ mai controllata. Il controllo avviene ogni 45 secondi da un solo telefono.",
    "Le stampanti di rete funzionano anche senza Internet, purché telefono e stampante siano sulla stessa rete Wi-Fi del locale.",
  ]));
  out.push(...nota("attenzione", ["La stampante deve avere un **IP fisso**: se il router le cambia indirizzo dopo un blackout, le stampe non escono. L'IP fisso si imposta una volta sola, nel router (prenotazione DHCP) o nella stampante.",
    "I telefoni del personale devono usare il Wi-Fi principale del locale, **non** la rete Ospiti/Guest."]));

  // ------------------------------------------------------------------ COMANDA
  out.push(H1(perCliente ? "3. Prendere le comande (Comanda)" : "E3. Comanda"));
  out.push(...schema("schema_comanda", "Il percorso di una comanda"));
  out.push(H2("Aprire un tavolo"));
  out.push(...passi([
    "Gestione → **Comanda** (il cameriere ci entra direttamente).",
    "In alto ci sono i **tavoli aperti** (un chip per tavolo). Tocca **+** per aprirne uno nuovo.",
    "Scrivi il **numero del tavolo**, i **coperti adulti** e, se previsti, **bambini** e **di cui in saletta** → **APRI TAVOLO**.",
    "Il tavolo è aperto: i coperti si correggono in qualsiasi momento con − e +.",
  ]));
  out.push(...schermate([["a17_comanda_home", "Comanda: tavoli aperti"], ["a18_nuovo_tavolo", "Apri nuovo tavolo"], ["a19_tavolo_vuoto", "Tavolo aperto, ancora vuoto"]]));
  out.push(...nota("info", ["Se due camerieri aprono lo stesso numero di tavolo quasi insieme, il tavolo resta uno solo (con i coperti di chi l'ha aperto per primo).",
    "Fuori dalle fasce orarie non si possono aprire tavoli. **🗑️ Annulla** cancella il tavolo solo se non è ancora stato inviato nulla."]));

  out.push(H2("Scegliere i piatti"));
  out.push(...passi([
    "Tocca una **sezione** (Antipasti, Primi, Pizze…). Le sezioni con la freccia **›** sono gruppi (es. Bevande = Bibite, Birre, Vini, Liquori): dentro trovi le sotto-schede.",
    "Tocca **+** accanto al piatto (una volta per ogni porzione). Tocca il nome per vedere descrizione e ingredienti. La lente cerca un piatto per nome.",
    "In basso, **DA AGGIUNGERE ALLA COMANDA**, ogni piatto ha la sua riga con la priorità (**P1…P6**, con − e +), il prezzo e la ✕ per toglierlo.",
    "Sulla riga puoi aggiungere **+ Ingrediente**, togliere **− Ingrediente** e scrivere una **Nota** per la cucina (\"ben cotto\", \"senza sale\"…).",
    "**CONFERMA**: i piatti passano nel tavolo, nell'elenco \"Da inviare\".",
  ]));
  out.push(...schermate([["a20_scelta_piatti", "Scelta dei piatti e righe da aggiungere"], ["a21_aggiungi_ingr", "Aggiungi ingrediente"], ["a22_nota", "Nota per la cucina"]]));
  out.push(...punti([
    "**Una riga = un piatto**: due carbonare sono due righe, così si possono variare, spostare o chiamare una alla volta. In stampa e sugli schermi possono comparire raggruppate (\"2 × carbonara\").",
    "**Bevande** (Bibite, Birre, Vini, Liquori) e **Dolci**: niente ingredienti, solo la Nota.",
    "**Priorità** = ordine di uscita: P1 antipasti, P2 primi e pizze, P3 secondi, P4 contorni, P5 dolci, P6 bevande. Si cambia su ogni riga.",
    "**⭐ Consigliati** (in alto, lampeggia): i piatti che il Titolare vuole proporre per primi.",
    "**PESI**: per le carni a peso il cameriere inserisce i grammi (chip rapidi 150, 200, 250, 300 g), se la funzione è attiva.",
  ]));
  out.push(...schermate([["a23_bevande", "Bevande: solo Nota"], ["a24_tavolo_bozza_1", "Tavolo con i piatti da inviare"]]));

  out.push(H2("Inviare l'ordine"));
  out.push(...passi([
    "Controlla l'elenco **Da inviare** (puoi ancora cambiare priorità, modificare ✏️ o togliere 🗑️ ogni riga) ed eventualmente una **+ Nota ordine** per tutto l'invio.",
    "Tocca **INVIA N PIATTI**.",
    "L'ordine compare subito sugli schermi dei reparti e, se ci sono le stampanti, viene stampato reparto per reparto.",
    "Il primo invio è l'**Ordine iniziale**; i successivi sono **Aggiornamento 1**, **Aggiornamento 2**… Ogni invio resta in un riquadro a sé, con l'ora.",
  ]));
  out.push(...schermate([["a25_inviato", "Ordine inviato"], ["a34_rettifica_1", "Rettifica: l'invio riaperto"], ["a35_rettifica_modifica", "Avviso prima di modificare"]]));
  out.push(H3("Se la stampa non riesce"));
  out.push(P("L'ordine è già salvato e visibile sugli schermi. Compare una finestra con la stampante che non ha risposto, il motivo e cosa controllare, e tre scelte:"));
  out.push(...punti([
    "**RIPROVA**: ristampa solo i reparti falliti;",
    "**STAMPA SU ALTRA STAMPANTE**: manda la comanda a un'altra stampante, con l'intestazione \"CUCINA → stampato su GRIGLIA\";",
    "**PROSEGUI SENZA STAMPARE**: chiede conferma, permette di vedere il testo da trascrivere a mano e mette la stampa nella **coda di ristampa**, da stampare più tardi.",
  ]));

  out.push(H2("Modificare o eliminare un piatto già inviato (Rettifica)"));
  out.push(...passi([
    "Nel riquadro dell'invio tocca **Rettifica**: le righe tornano modificabili.",
    "**Prima chiedi in cucina** se il piatto è già in preparazione: l'app lo ricorda con un avviso.",
    "✏️ per **modificare** (puoi anche scegliere un piatto di un'altra sezione) oppure 🗑️ per **eliminare**.",
    "Tocca **INVIA**: la rettifica arriva ai reparti (stampa con la tabella PIATTI MODIFICATI / ELIMINATI).",
    "**Chiudi rettifica** quando hai finito.",
  ]));
  out.push(...punti([
    "Sugli schermi il piatto modificato compare barrato con la scritta **MODIFICATO**, per intero (aggiunte e nota), subito sopra il piatto nuovo; sparisce quando il reparto fa il piatto nuovo.",
    "Il piatto eliminato compare barrato con **ELIMINATO**: il reparto lo spunta per toglierlo.",
    "Un piatto già fatto resta fatto anche dopo una rettifica di altri piatti.",
  ]));

  out.push(H2("Chiamare una portata o dei piatti"));
  out.push(P("Quando il tavolo è pronto per la portata successiva, il cameriere la \"chiama\". Il pulsante **📣 Chiama portata o piatti** compare se la chiamata è attiva" + n + "."));
  out.push(...passi([
    "Tocca **📣 Chiama portata o piatti**.",
    "Per una portata intera tocca il suo pulsante (es. **P2 · Primi, Pizze**). Compaiono solo i piatti non ancora fatti.",
    "Per scegliere i singoli piatti tocca **☑️ Scegli i singoli piatti…**, spunta quelli da far uscire (divisi per Ordine iniziale e Aggiornamenti) e tocca **📣 CHIAMA I PIATTI SCELTI**.",
    "Ogni chiamata ha un numero: **1° chiamata**, **2° chiamata**… Riparte da 1° quando il conto viene chiuso.",
  ]));
  out.push(...schermate([["a26_chiama", "Chiama: portate o singoli piatti"], ["a27_scegli_piatti", "Scelta dei singoli piatti"]]));
  out.push(...punti([
    "Sugli schermi i piatti chiamati lampeggiano con la striscia arancione \"📣 2° CHIAMATA · ora · cameriere\" e il badge su ogni piatto.",
    "Se è attiva la **chiamata in stampa**, ogni reparto stampa i suoi piatti chiamati non ancora fatti, con \"N° CHIAMATA\" e \"TAVOLO N\" in grande.",
    "Un piatto non è più chiamabile appena uno dei reparti che lo ricevono lo segna fatto.",
    "**Togli le chiamate dagli schermi** spegne tutti i 📣 del tavolo.",
  ]));

  // ------------------------------------------------------------------ SCHERMI
  out.push(H1(perCliente ? "4. Schermi della cucina, griglia e pizzeria" : "E4. Schermi dei reparti"));
  out.push(P("Ogni reparto attivo (Cucina, Griglia, Pizza) ha il suo schermo. Ci si entra da Gestione (Titolare) o dalla Home di **Preparazione**. In alto: piatti da fare e tavoli; tre schede."));
  out.push(H2("Per tavolo"));
  out.push(...punti([
    "Una card per ogni invio, **in ordine di arrivo** (in alto chi ha ordinato prima), con tavolo, tipo di invio, ora e minuti di attesa.",
    "Colore del bordo: **verde** meno di 10 minuti, **arancione** 10–20, **rosso** oltre 20.",
    "Ogni piatto mostra quantità, nome breve, aggiunte e rimozioni (con il reparto tra parentesi se il piatto è di più reparti), nota, priorità e i badge: 📣 chiamata, 🔗 **TOT** (lo stesso piatto è ordinato anche in altri tavoli: tocca per il dettaglio), 🆕 piatto nuovo di una rettifica.",
    "Spunta i piatti pronti (o la casella del tavolo per tutto l'invio) e tocca **SEGNA FATTI (N)** → **CONFERMA FATTO**.",
  ]));
  out.push(...schermate([["a29_griglia_tavolo_1", "Per tavolo: invii, chiamate, modificati"], ["a29_griglia_selezione", "Piatto spuntato"], ["a32_conferma_fatti", "Conferma dei piatti fatti"]]));
  out.push(H2("Produzione"));
  out.push(P("Raggruppa lo stesso piatto di tutti i tavoli: \"4 × ANTIP.CASA\", diviso per variazione, con i tavoli e i minuti. Il filtro **Da fare ora** mostra per ogni tavolo la portata più bassa ancora da fare più i piatti chiamati; **Tutte** mostra tutto. Con − e + scegli quante porzioni segnare e tocca **✔ FATTE N**: vengono segnate partendo dai tavoli che aspettano da più tempo."));
  out.push(H2("Storico"));
  out.push(P("I piatti segnati fatti, i più recenti in alto. **↩️ Ripristina** rimette un piatto tra quelli da fare (se l'hai segnato per errore). Lo storico di un tavolo si svuota quando il conto viene chiuso."));
  out.push(...schermate([["a30_griglia_produzione", "Produzione"], ["a31_griglia_storico", "Storico con Ripristina"], ["a33_pizza_tavolo", "Schermo Pizza con la 2° chiamata"]]));
  out.push(...nota("info", "Ogni reparto segna fatti i piatti solo sul proprio schermo: se un piatto arriva a due reparti (per esempio con \"Tutto a entrambi i reparti\"), ognuno lo toglie dal suo."));

  // ------------------------------------------------------------------ CASSA
  out.push(H1(perCliente ? "5. Cassa e conti" : "E5. Cassa"));
  out.push(P("Gestione → **Cassa**. In alto: **CHIUDI SERVIZIO** e le schede **Conto**, **Aperti**, **Listino**, **Storico**."));
  out.push(...schermate([["a37_cassa_scelta", "Scelta del tavolo"], ["a38_cassa_conto_1", "Ordine dettagliato"], ["a39_cassa_scontrino_1", "Scontrino e totale"]]));
  out.push(H2("Fare il conto"));
  out.push(...passi([
    "Scheda **Conto** → tocca **Seleziona un tavolo** e scegli il tavolo (vedi coperti, ora di apertura e totale).",
    "**Ordine dettagliato**: tutte le voci con ora di invio, aggiunte e note. Puoi correggere i coperti (−1 / +1), segnare una voce **Non paga** (resta nei report ma vale € 0), aggiornare i grammi delle carni a peso; **AGGIUNGI** inserisce una voce dal listino; **SALVA** registra le modifiche.",
    "**Scontrino**: le voci da pagare e il **Riepilogo raggruppato**, con **Totale** e **Alla romana** (a testa).",
    "Se serve dividere: **DIVIDI PER PAGANTI** (alla romana, con quante quote in contanti e quante con POS) oppure **CONSUMI PER PAGANTI** (assegni ogni voce a un pagante).",
    "**TOT. REALE** per scrivere l'importo effettivamente incassato (per esempio arrotondato).",
    "**CHIUDI CONTO** → conferma. Il tavolo si chiude, va nello storico e nei report; i piatti in bozza non inviati vengono scartati.",
  ]));
  out.push(...schermate([["a40_dividi", "Dividi alla romana"], ["a41_consumi", "Per consumi"], ["a45_chiudi_conto", "Chiusura del conto"]]));
  out.push(...punti([
    "Con la stampante della cassa puoi stampare **preconto** e **scontrino non fiscale** con logo e QR; con la stampante in pausa l'app propone subito Condividi o PDF.",
    "**Aperti**: tutti i tavoli aperti in tempo reale, con coperti, piatti e totale.",
    "**Listino**: tutti i prezzi per sezione, con ricerca.",
    "**Storico**: i conti chiusi per giorno, divisi per Pranzo e Cena, con l'incasso di ogni servizio.",
    "La linguetta **◀** a destra apre gli **Strumenti cassa** (calcolatrice, chiudi le sezioni aperte).",
  ]));
  out.push(...schermate([["a42_cassa_aperti", "Tavoli aperti"], ["a46_cassa_storico", "Storico conti"], ["a44_cassa_strumenti", "Strumenti cassa"]]));
  out.push(...nota("pericolo", "Lo scontrino dell'app è **non fiscale**: non sostituisce il registratore telematico né la ricevuta fiscale."));

  // ------------------------------------------------------------------ ALTRO
  out.push(H1(perCliente ? "6. Consigliati, prenotazioni, pulizia e report" : "E6. Consigliati, prenotazioni, pulizia e report"));
  out.push(H2("Consigliati"));
  out.push(P("Gestione → **Consigliati** (se attivo): fino a 10 piatti da proporre per primi, per esempio quelli da smaltire. **+ AGGIUNGI DAL MENU**, ordina con ▴ ▾, togli con ✕, poi **SALVA**. In Comanda il tasto ⭐ Consigliati lampeggia e mostra l'elenco nello stesso ordine."));
  out.push(H2("Prenotazioni"));
  out.push(P("Gestione → **Prenotazioni** (se attive). Ci sono due tipi di agenda, scelti" + (perCliente ? " da chi gestisce il software" : " dalla Root") + ":"));
  out.push(...punti([
    "**Semplice**: conta le persone rispetto alla **capienza** della sala (es. 80). Per ogni giorno e servizio vedi prenotati e posti liberi; **💾 TETTO** cambia la capienza del giorno.",
    "**A tavoli**: pianta della sala con i tavoli e un semaforo libero/occupato.",
  ]));
  out.push(...passi([
    "**📐 CONFIG. SALA**: per ogni giorno della settimana scegli Chiuso, Solo Pranzo, Solo Cena o Pranzo e Cena.",
    "**📅 PRENOTAZIONI**: scegli il giorno con ◀ ▶ e il servizio, poi **➕ NUOVA PRENOTAZIONE**: numero di persone e nome del cliente (obbligatori), orario e tavolo (facoltativi) → **SALVA**.",
    "**📊 RIEPILOGO**: persone prenotate, posti liberi e tavoli occupati del giorno.",
  ]));
  out.push(...schermate([["a47_consigliati_1", "Consigliati"], ["a48_prenotazioni_1", "Prenotazioni del giorno"], ["a49_nuova_prenotazione", "Nuova prenotazione"]]));
  out.push(H2("Pulizia"));
  out.push(P("Home → **Pulizia**: mostra lo spazio usato e cancella i **conti chiusi** o le **prenotazioni** più vecchi di 6 mesi, di 1 anno o di un periodo scelto. I report non vengono toccati."));
  out.push(H2("Report"));
  out.push(...tabella(["Report", "Cosa mostra"], [
    ["🍽️ **Cibi e bevande più consumati**", "Classifica dei piatti (schede Cibi e Bevande) per 7 giorni, mese, sempre o periodo scelto, con incasso e variazioni più richieste."],
    ["👥 **Presenze e ricavi**", "Oggi (Pranzo e Cena: presenze, tavoli chiusi, incasso, spesa media), **Servizi** e **Confronti** per settimana e fine mese (se attivi)."],
    ["🕒 **Report comande (ultimi 8 giorni)**", "La linea del tempo di ogni tavolo: invii, modifiche ed eliminati, con orari e importi. Tocca un tavolo per il dettaglio."],
  ], [32, 68]));
  out.push(...schermate([["a54_report_cibi_1", "Più ordinati"], ["a55_report_presenze_1", "Presenze e ricavi"], ["a56_report_comande_1", "Cronologia comande"]]));
  out.push(...nota("info", "Il report comande conserva solo gli ultimi 8 giorni. I report di presenze e piatti restano finché non li cancelli."));

  // ------------------------------------------------------------------ AGGIORNAMENTI
  out.push(H2("Aggiornamenti dell'app"));
  out.push(...punti([
    "Quando esce una versione nuova, all'apertura dell'app compare **\"Aggiornamento disponibile\"**: tocca **AGGIORNA**.",
    "La prima volta Android chiede di permettere all'app di installare aggiornamenti: **Impostazioni** → attiva → torna indietro → **Aggiorna / Installa**.",
    "L'app si aggiorna senza perdere nulla e senza rifare l'accesso. Se l'aggiornamento è **obbligatorio**, la finestra non si può chiudere.",
    "Per controllare a mano: Impostazioni → Aggiornamenti software → **Controlla**.",
  ]));
  return out;
}

module.exports = { capitoliApp };
