# Guida Firebase — Root e clienti, passo passo

Questa guida spiega **cos'è e come va configurato** ogni pezzo di Firebase usato dalle due app, sia nel progetto della **Root** sia nei progetti dei **clienti**.
Per ogni passo trovi **dove cliccare** e **cosa devi vedere**. Se lo schermo è diverso da quanto scritto, fermati e mandami uno screenshot.

> I nomi dei menu sono in italiano, con l'inglese tra parentesi: la console Firebase a volte li mostra in inglese.
> Nella barra a sinistra, i prodotti sono raggruppati sotto **Build** (o **Crea** / **Creazione**). Se la barra è chiusa, clicca le tre lineette ☰ in alto a sinistra.

---

## 1. I concetti in 2 minuti

| Parola | Cos'è | Nelle nostre app |
|---|---|---|
| **Progetto Firebase** | Un "contenitore" gratuito su Google con dentro database, accessi e regole | 1 progetto per la **Root** + 1 progetto **per ogni ristorante** |
| **Piano Spark** | Il piano gratuito. Non chiede carta di credito e non addebita mai nulla | Tutti i progetti devono restare **Spark** |
| **Realtime Database** | Il database: un grande albero di dati che si aggiorna in tempo reale su tutti i telefoni | Tavoli, menu, impostazioni, report del ristorante; elenco clienti per la Root |
| **Authentication** | Chi sta usando il database | Root: **la tua email e password**. App ristorante: un accesso **anonimo** automatico per ogni telefono. Root verso i clienti: l'**account tecnico** `console-root@example.com` |
| **Regole** (Rules) | Il "buttafuori" del database: decide chi può leggere e scrivere | Oggi aperte a tutti (`true`). Le regole nuove sono già pronte nei file del progetto |
| **`google-services.json`** | La "carta d'identità" del progetto (indirizzo del database, chiave API) che si mette dentro l'APK | Root: in `RistoranteRootApp_V2/app/`. Clienti: caricato nella Root (box 1) e salvato nel repository privato `ristorante-config-rilascio` |
| **UID** | Il codice unico di un utente di Authentication | Il tuo è `ocXjX6n7YHW1E1WJK3Y9Om3IMl82`, già scritto nelle regole della Root |

### Chi entra dove

```
                 ┌──────────────────────────────────────────┐
  TU (Root) ───► │ Progetto ROOT  mia-console-root-ristoranti│  elenco clienti, token GitHub,
  email+password │  - Realtime Database                      │  password tecnica clienti
                 │  - Authentication: Email/password (tu)    │
                 └──────────────────────────────────────────┘
        │
        │ la Root apre ogni cliente con l'account tecnico console-root@example.com
        ▼
                 ┌──────────────────────────────────────────┐
  TELEFONI ────► │ Progetto CLIENTE  (es. ristorante-test-1) │  tavoli, menu, cassa, report
  accesso anonimo│  - Realtime Database                      │
  + password     │  - Authentication: Anonimo + Email/password│
    del ruolo    └──────────────────────────────────────────┘
```

- **Telefono del ristorante**: l'app entra in modo anonimo. Poi il cameriere o il titolare scrive la password del ruolo, e l'app crea una "sessione" (`sessioni/<uid>`). Le regole controllano che quella password sia giusta, che il telefono non sia bloccato e che la licenza sia attiva.
- **Root verso il cliente**: la Root crea da sola, in ogni progetto cliente, l'utente `console-root@example.com`. La password di quell'utente è casuale (24 caratteri): la genera la Root e la salva nel database della Root (`configurazione_accesso_root/passwordTecnicaClienti`). Con questo utente la Root può gestire tutto il database del cliente.
- **Tu verso la Root**: entri con email e password. Le regole della Root fanno entrare **solo** il tuo UID.

---

## 2. Le email "Il tuo database non è sicuro" (Insecure rules)

**Perché arrivano**: Firebase controlla le regole di ogni database. Le nostre oggi sono `".read": true, ".write": true`, cioè chiunque abbia l'indirizzo può leggere e cancellare tutto. Firebase te lo segnala per email, giustamente.

**Come farle smettere**: pubblicare le regole nuove (sezione 5). Le email si fermano qualche giorno dopo la pubblicazione, perché Firebase ricontrolla periodicamente.

**Quando**:
- **Progetto Root: subito.** Lo usa solo la Root, e la Root 1.1.0 che hai installato entra già con email e password. Segui la **sezione 5.3** adesso: è sicuro.
- **Progetto `ristorante-test-1`**: dopo le prove della Tappa 1, con l'app 1.1.0 su tutti i telefoni di prova (sezione 5.2).
- **Progetto `Ristorante-Francesco_Bitonti`**: dopo aver installato l'app nuova sui suoi telefoni (Tappa 6 di `operazioni_manuali.md`).

> Le email arrivano per ogni progetto con regole aperte. Se dopo aver pubblicato le regole della Root ne ricevi ancora una, guarda **di quale progetto** parla: probabilmente è uno dei due clienti.

---

## 3. Lato ROOT — controllo completo del progetto `mia-console-root-ristoranti`

Il progetto esiste già. Qui verifichi che ogni pezzo sia a posto. Spunta ogni casella.

### 3.1 Piano e progetto
- [ ] Apri https://console.firebase.google.com con l'account Google proprietario dei progetti.
- [ ] Clicca la card **mia-console-root-ristoranti**.
- [ ] In basso a sinistra deve esserci scritto **Spark**. Se c'è "Blaze", scrivimelo prima di fare altro.
- [ ] Ingranaggio ⚙️ accanto a "Panoramica del progetto" → **Impostazioni progetto** → scheda **Generali**:
  - **ID progetto** = `mia-console-root-ristoranti`;
  - in fondo, **Le tue app** → c'è un'app Android con nome pacchetto `com.example.ristoranterootapp`.
  - ✅ Se c'è, non toccare nulla: il suo `google-services.json` è già nel progetto della Root.

### 3.2 Realtime Database
- [ ] **Build → Realtime Database** → scheda **Dati**.
- [ ] In alto vedi l'indirizzo `https://mia-console-root-ristoranti-default-rtdb.europe-west1.firebasedatabase.app`.
- [ ] Nell'albero ci sono i nodi `miei_clienti_ristoranti` (un figlio per ogni cliente) e `configurazione_accesso_root`.
- ⚠️ Non modificare a mano i dati da qui: si fa sempre dalla Root.

### 3.3 Authentication
- [ ] **Build → Authentication** → scheda **Metodo di accesso** (Sign-in method):
  - **Email/password**: *Attivato*, con il solo primo interruttore acceso ("Link email" spento);
  - nessun altro provider serve: se ce ne sono altri attivi, non toccarli e scrivimelo.
- [ ] Scheda **Utenti** (Users): c'è **un solo** utente, con la tua email e UID `ocXjX6n7YHW1E1WJK3Y9Om3IMl82`.
- [ ] **Email di reset in italiano** (facoltativo, consigliato):
  1. scheda **Modelli** (Templates) → **Reimpostazione della password**;
  2. matita ✏️ → in basso **Lingua del modello** → **Italiano** → **Salva**.
- [ ] Prova "Password dimenticata?" dalla Root: deve arrivarti l'email. Controlla anche nello Spam.

### 3.4 Regole della Root
Vedi la sezione 5.3: oggi sono ancora aperte e vanno pubblicate.

### 3.5 Pulizia dei vecchi dati di accesso (dopo la 5.3)
Prima esisteva un login della Root con nome utente e password, salvati nel database. Ora non serve più.
- [ ] **Realtime Database → Dati** → apri `configurazione_accesso_root`.
- [ ] Se ci sono i campi `username`, `password` e `pinRecupero`: passa il mouse su ciascuno → icona **🗑️ (Elimina)** → conferma.
- [ ] **Non** cancellare `githubToken` e `passwordTecnicaClienti`: servono.
- ✅ Esito: la Root continua a entrare con la tua email.

### 3.6 Protezione dell'account Google
È la chiave di tutto: se lo perdi, perdi tutti i progetti.
- [ ] https://myaccount.google.com → **Sicurezza** → **Verifica in due passaggi** → attivala, se non lo è.
- [ ] Nella stessa pagina controlla **Email di recupero** e **Numero di telefono di recupero**.

---

## 4. Lato CLIENTE — progetto Firebase di un ristorante

### 4.1 Controllo di un cliente esistente (`ristorante-test-1`, `Ristorante-Francesco_Bitonti`)
Ripeti per ciascuno dei due progetti:
- [ ] Console → card del progetto → in basso a sinistra **Spark**.
- [ ] **Impostazioni progetto → Generali**: c'è un'app Android.
  - Il nome pacchetto registrato non è importante: la build lo riscrive da sola con quello giusto (`com.example.ristoranteapp.<idcliente>`).
  - La SHA-1 **non serve**.
- [ ] **Realtime Database → Dati**: indirizzo in `europe-west1`. Vedi i nodi del ristorante: `configurazione`, `impostazioni_app`, `tavoli_attivi`, `utenti_app` e gli altri.
- [ ] **Authentication → Metodo di accesso**: **Anonimo** *Attivato* ed **Email/password** *Attivato*.
- [ ] **Authentication → Utenti**:
  - c'è `console-root@example.com`. Lo crea la Root la prima volta che apri quel cliente dopo aver attivato Email/password. Se manca, apri il cliente nella Root e attendi qualche secondo;
  - ci sono anche righe **senza email** (*Anonimo*): sono i telefoni che hanno usato l'app. È normale che crescano nel tempo.
  - ⚠️ **Non** cancellare `console-root@example.com` e **non** cambiargli la password dalla console: la Root non potrebbe più gestire quel cliente.
- [ ] **Regole**: vedi la sezione 5.2.

### 4.2 Nuovo cliente da zero
È la versione dettagliata del Blocco 9 di `operazioni_manuali.md`.

**A. Crea il progetto**
1. Console → **Aggiungi progetto** / **Crea un progetto**.
2. **Nome**: `rist-<cognome>-<città>` (es. `rist-rossi-milano`). L'ID sotto il nome viene creato da solo: annotalo.
3. Accetta i termini → **Continua**.
4. **Google Analytics**: **spento** → **Crea progetto** → attendi → **Continua**.
5. In basso a sinistra deve esserci **Spark**.

**B. Crea il database**
1. **Build → Realtime Database → Crea database**.
2. **Posizione**: **Belgio (europe-west1)** → **Avanti**.
3. **Avvia in modalità bloccata** (locked mode). **Mai** "modalità di prova": scade dopo 30 giorni e blocca l'app.
4. **Attiva**.
5. Scheda **Regole** → incolla il file delle regole cliente (sezione 5.2, passi 3–5) → **Pubblica**.
   - Su un progetto nuovo le regole si mettono **subito**: non ci sono app vecchie da aspettare.

**C. Attiva gli accessi**
1. **Build → Authentication → Inizia**.
2. **Metodo di accesso** → **Anonimo** → attiva → **Salva**.
3. **Aggiungi nuovo provider** → **Email/password** → solo il primo interruttore → **Salva**.
4. **Non** creare utenti: `console-root@example.com` lo crea la Root.

**D. Registra l'app e scarica `google-services.json`**
1. ⚙️ → **Impostazioni progetto** → **Generali** → in fondo **Aggiungi app** → icona **Android**.
2. **Nome pacchetto**: `com.example.ristoranteapp.<idcliente in minuscolo>`. Se non conosci ancora l'ID, va bene un qualsiasi nome valido: la build lo corregge.
3. **Nickname**: nome del ristorante. **SHA-1**: lascia vuoto (facoltativo).
4. **Registra app** → **Scarica google-services.json** → **Avanti** → **Avanti** → **Continua alla console**.

**E. Collega il cliente nella Root**
1. Root → **Gestione Ristoranti** → **+ Nuovo cliente**: nome, cognome, nome del ristorante, box 1 `google-services.json`, box 2 logo → **Salva**.
2. Apri il cliente: la Root crea l'account tecnico e le password iniziali dei 3 ruoli. Le password compaiono **una sola volta**: annotale.
3. ✅ Controlla in Authentication → Utenti del progetto cliente che sia comparso `console-root@example.com`.
4. Moduli, menu e build come nel Blocco 9.6.

---

## 5. Le regole: cosa sono e come si pubblicano

### 5.1 Cosa fanno le regole nuove
- **Cliente** (`RistoranteApp_V2\firebase\database.rules.cliente.json`):
  - la Root (account tecnico) può fare tutto;
  - un telefono può lavorare solo se ha una sessione con la password giusta di un ruolo, non è bloccato e la licenza è attiva;
  - password, impostazioni e dispositivi li cambia solo il **Titolare**;
  - la licenza (`stato_licenza_app`) la cambia solo la Root;
  - qualunque altro accesso viene rifiutato.
- **Root** (`RistoranteRootApp_V2\firebase\database.rules.root.json`): entra solo il tuo UID.

### 5.2 Pubblicare le regole su un progetto CLIENTE
**Prima di iniziare**:
- [ ] Tutti i telefoni di quel cliente hanno l'app **1.1.0 o successiva**: lo vedi in basso nella schermata di login.
- [ ] In Authentication → Utenti c'è `console-root@example.com`.

**Passi**:
1. Console → progetto cliente → **Realtime Database** → scheda **Regole**.
2. **Copia di sicurezza**: clic nel testo → **Ctrl+A** → **Ctrl+C** → Blocco note → **Ctrl+V** → salva come `C:\chiavi-ristorante\regole-vecchie-<cliente>.txt`.
3. Apri con il Blocco note `C:\Users\pvittorio\Documents\app personali\RistoranteApp_V2\firebase\database.rules.cliente.json` → **Ctrl+A** → **Ctrl+C**.
4. Torna nella console → clic nel riquadro delle regole → **Ctrl+A** → **Ctrl+V**.
5. **Pubblica**.
   - ✅ Compare "Regole pubblicate" senza scritte rosse.
   - ❌ Se compaiono errori in rosso, **non** pubblicare e mandami lo screenshot.
6. **Verifica**:
   - nel browser apri l'indirizzo del database (lo vedi in alto nella scheda **Dati**) con `/.json` in fondo. Esempio: `https://ristorante-test-1-default-rtdb.europe-west1.firebasedatabase.app/.json`;
   - ✅ deve comparire `{"error" : "Permission denied"}`. Significa che da fuori nessuno legge più nulla.
7. Prove sui telefoni: Blocco 6.3 / Tappa 5 di `operazioni_manuali.md`.

### 5.3 Pubblicare le regole sul progetto ROOT (si può fare subito)
**Prima di iniziare**:
- [ ] Sul telefono la Root è la 1.1.0 ed entri con **email e password**.
- [ ] In Home **non** compare l'avviso arancione "Accesso sicuro non ancora attivo".
- [ ] Root → **Sistema** → "Il tuo UID Firebase" è `ocXjX6n7YHW1E1WJK3Y9Om3IMl82`.

**Passi**:
1. Console → **mia-console-root-ristoranti** → **Realtime Database** → **Regole**.
2. Copia di sicurezza in `C:\chiavi-ristorante\regole-vecchie-root.txt`, come al passo 2 della 5.2.
3. Apri `C:\Users\pvittorio\Documents\app personali\RistoranteRootApp_V2\firebase\database.rules.root.json`.
   - Controlla che ci sia il tuo UID e **non** la scritta `INSERISCI_QUI_IL_TUO_UID`.
   - **Ctrl+A** → **Ctrl+C**.
4. Console → riquadro regole → **Ctrl+A** → **Ctrl+V** → **Pubblica**.
5. **Verifica**:
   - apri `https://mia-console-root-ristoranti-default-rtdb.europe-west1.firebasedatabase.app/.json` → ✅ `Permission denied`;
   - chiudi e riapri la Root → ✅ entri e vedi l'elenco dei clienti, la sezione Cloud APK mostra il token e apri un cliente senza errori.
6. Poi fai la pulizia del punto 3.5.

### 5.4 Tornare indietro (30 secondi)
1. Console → progetto → **Realtime Database** → **Regole** → **Ctrl+A**.
2. Apri il file `regole-vecchie-….txt` → copia tutto → incolla → **Pubblica**.
3. Mandami cosa non funzionava. Nessun dato si perde: le regole decidono solo chi entra.

---

## 6. Consumi e limiti gratuiti (piano Spark)

Limiti di **ogni** progetto: **1 GB** di dati salvati, **10 GB al mese** di dati scaricati, **100** telefoni collegati insieme.

- [ ] **Controllo mensile**: Realtime Database → scheda **Utilizzo** (Usage).
  - Guarda **Archiviazione** (Storage) e **Download**.
  - Se uno dei due supera la metà del limite, avvisami.
- In alternativa usa il contatore **Memoria → Calcola** della Root, cliente per cliente.
- Con un uso normale di un ristorante si resta molto sotto. Le immagini (loghi, QR) sono in un nodo a parte, `impostazioni_immagini`, che i telefoni non riscaricano di continuo.

---

## 7. Problemi comuni

| Cosa vedi | Causa probabile | Cosa fare |
|---|---|---|
| Email "regole non sicure" | Regole ancora `true` su quel progetto | Sezione 5 per **quel** progetto |
| Dopo le regole, l'app gira all'infinito al login o dà "Permesso negato" | Telefono con app vecchia, oppure Anonimo non attivo | Controlla la versione dell'app e Authentication → Anonimo attivato. Se non basta, sezione 5.4 e scrivimi |
| La Root non vede i dati di un cliente, con avviso arancione sul cliente | Manca `console-root@example.com` o Email/password non attivo nel progetto cliente | Sezione 4.1, poi riapri il cliente nella Root |
| La Root non entra più dopo le regole Root | UID nelle regole diverso dal tuo utente, oppure stai entrando con il vecchio nome utente | Entra con l'email. Controlla l'UID in Authentication → Utenti. Se serve, sezione 5.4 |
| "Password dimenticata" non arriva | Email nello Spam, oppure indirizzo diverso da quello dell'utente | Controlla lo Spam e l'email in Authentication → Utenti |
| L'app dei telefoni si ferma a fine mese | Limite Spark superato | Sezione 6, poi scrivimi |

---

## 8. Cosa NON fare mai
- Non passare un progetto al piano **Blaze** (a pagamento) senza parlarne prima con me.
- Non creare un database in **modalità di prova** (scade dopo 30 giorni).
- Non cancellare l'utente `console-root@example.com` e non cambiargli la password dalla console.
- Non cancellare `configurazione_accesso_root/passwordTecnicaClienti` né `githubToken` nel database della Root.
- Non scrivere password o token in documenti, chat o email.
- Non modificare a mano i dati dei database dalla console, salvo i passaggi indicati qui (pulizia 3.5).
