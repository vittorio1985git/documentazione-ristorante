// Regole, vincoli e "cosa fare se" (manuale completo e guida per il cliente)
const { H2, P, punti, nota, tabella } = require("./lib");

function vincoli(perCliente) {
  const chi = perCliente ? "chi gestisce il software" : "il gestore del software (Root)";
  const out = [];
  out.push(P("Queste regole servono perché l'app lavori bene durante il servizio. Leggile con tutto il personale."));
  out.push(H2("Telefoni e installazione"));
  out.push(...punti([
    "Servono telefoni o tablet **Android 8 o successivi**. Non esiste una versione per iPhone.",
    "L'app non è nel Play Store: si installa dal file ricevuto e Android chiede di consentire l'installazione. È normale.",
    "**Non disinstallare** l'app: si aggiorna da sola. Se la disinstalli, al rientro il telefono rifà il primo accesso.",
    "Ogni telefono del personale si registra con il nome di chi lo usa. Un telefono perso o di un ex dipendente va bloccato (Impostazioni → Password, telefoni e turno → Telefoni bloccati per sempre).",
  ]));
  out.push(H2("Rete e stampanti"));
  out.push(...punti([
    "L'app ha bisogno di Internet per tenere allineati i telefoni. Se la rete cade continua a lavorare e manda tutto appena torna: non chiudere l'app nel frattempo.",
    "I telefoni devono usare il **Wi-Fi principale** del locale, non la rete Ospiti.",
    "Le stampanti di rete devono avere un **indirizzo IP fisso**. Dopo un blackout controlla il pallino della stampante; se è rosso, usa Prova connessione.",
    "Se una stampa non esce, l'ordine è comunque già sugli schermi: scegli Riprova, Altra stampante oppure Prosegui (la stampa va in coda).",
  ]));
  out.push(H2("Servizio e comande"));
  out.push(...punti([
    "I tavoli si aprono solo dentro le **fasce orarie** di Pranzo e Cena. Un tavolo conta nel servizio in cui è stato aperto.",
    "**Una riga = un piatto**: due porzioni sono due righe.",
    "Prima di **modificare o eliminare** un piatto già inviato, chiedi in cucina se è già in preparazione.",
    "Un tavolo si annulla solo se non è ancora stato inviato nulla; dopo il primo invio si chiude dalla Cassa.",
    "Alla chiusura del conto i piatti non inviati vengono scartati.",
    "Bevande e dolci non hanno ingredienti aggiuntivi: usa la Nota.",
    "I reparti segnano fatti i piatti sul proprio schermo: un piatto non è più chiamabile appena uno dei reparti che lo ricevono lo segna fatto.",
  ]));
  out.push(H2("Cassa, dati e privacy"));
  out.push(...punti([
    "Lo scontrino dell'app è **non fiscale**: per i pagamenti resta obbligatorio il registratore telematico o la ricevuta fiscale.",
    "Il report comande conserva solo gli **ultimi 8 giorni**. Gli altri report restano finché non li cancelli con la Pulizia.",
    "Lo spazio gratuito del database è di 1 GB: fai la Pulizia dello storico conti e delle prenotazioni vecchie quando la barra della memoria si riempie.",
    "Nelle prenotazioni inserisci solo i dati necessari (nome, persone, orario).",
  ]));
  out.push(H2("Password e accessi"));
  out.push(...punti([
    "Alla consegna il Titolare **cambia subito le tre password iniziali**.",
    "Ogni ruolo ha la sua password: non dare la password del Titolare a chi lavora in sala o in cucina.",
    "Cambiare una password fa uscire tutti i telefoni di quel ruolo.",
    "A fine giornata il Titolare può **chiudere il turno**: i telefoni del personale non entrano finché non lo riapre.",
    "Se " + chi + " sospende la licenza, tutti i telefoni escono finché non viene riattivata.",
  ]));
  out.push(H2("Aggiornamenti"));
  out.push(...punti([
    "Quando compare \"Aggiornamento disponibile\", tocca **AGGIORNA** appena puoi (meglio fuori dal servizio). Se è obbligatorio, va fatto subito.",
    "L'aggiornamento non cancella dati né accessi.",
  ]));
  out.push(H2("Cosa fare se…"));
  out.push(...tabella(["Problema", "Cosa fare"], [
    ["Password errata", "Controlla il ruolo scelto e le maiuscole. Se il Titolare l'ha cambiata, chiedi quella nuova."],
    ["\"Sessione terminata\" o \"Accesso non più valido\"", "Telefono a riposo o bloccato, turno chiuso o licenza sospesa: chiedi al Titolare."],
    ["Non riesco ad aprire un tavolo", "Sei fuori dalla fascia oraria, oppure il numero è già aperto (cercalo tra i chip in alto)."],
    ["La comanda non arriva allo schermo", "Controlla che in alto ci sia \"Online\"; aspetta qualche secondo; controlla che il piatto abbia un reparto (in Menu e prezzi)."],
    ["Non stampa", "Pallino della stampante; carta; stampante accesa; Wi-Fi principale; Configurazione → Stampanti → Prova connessione."],
    ["Un piatto è sparito dallo schermo per errore", "Schermo → Storico → ↩️ Ripristina."],
    ["Ho segnato \"Non paga\" per errore", "Cassa → Ordine dettagliato → togli \"Non paga\" → SALVA."],
    ["Non vedo una funzione descritta qui", "Non è attiva per il tuo locale: chiedi a " + chi + "."],
  ], [35, 65]));
  if (perCliente) out.push(...nota("info", "Per assistenza contatta chi gestisce il software, descrivendo cosa stavi facendo e, se puoi, con uno screenshot. Non mandare mai password per messaggio."));
  return out;
}

module.exports = { vincoli };
