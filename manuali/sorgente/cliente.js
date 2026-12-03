const { H1, P, punti, nota, tabella, copertina, indice, documento, salva } = require("./lib");
const { capitoliApp } = require("./app");
const { vincoli } = require("./vincoli");
const path = require("path");

const c = [];
c.push(copertina("Guida per il ristorante", "Come si usa l'app del locale",
  ["Per il Titolare e per tutto il personale: sala, cucina, griglia, pizzeria e cassa", "Versione software 1.1.0 · 24/11/2026",
    "Le immagini sono di un ristorante di prova: nomi, piatti e prezzi del tuo locale saranno diversi."]));
c.push(indice());
c.push(H1("Prima di iniziare"));
c.push(P("Questa guida spiega come usare l'app del ristorante. Alcune funzioni (reparti, stampanti, coperto bambini, prenotazioni, consigliati, peso delle carni, chiamata dei piatti…) si attivano secondo le esigenze del locale: se non vedi una voce descritta qui, non è attiva per il tuo locale."));
c.push(...tabella(["Se sei…", "Leggi"], [
  ["**Titolare**", "Tutta la guida"],
  ["**Cameriere**", "1. Primi passi, 3. Comande, 7. Regole"],
  ["**Cucina, griglia, pizzeria**", "1. Primi passi, 4. Schermi, 7. Regole"],
  ["**Cassa**", "1. Primi passi, 5. Cassa, 7. Regole"],
], [35, 65]));
c.push(...punti([
  "I nomi in **grassetto** sono pulsanti o voci da toccare, scritti come compaiono sullo schermo.",
  "I riquadri colorati sono: ℹ️ informazione, ✅ esito atteso, ⚠️ attenzione, ⛔ divieto.",
]));
c.push(...nota("pericolo", "Non scrivere mai le password in chat, email o fogli lasciati in vista."));
c.push(capitoliApp(true));
c.push(H1("7. Regole e vincoli"));
c.push(vincoli(true));

if (require.main === module) {
  salva(documento("Guida per il ristorante", c), path.join(__dirname, "Guida_ristorante_utente.docx"));
}
