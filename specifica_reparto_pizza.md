# Specifica tecnica comune — Reparto Pizza (Fase 5)

Riferimento unico per le due app: **i nomi dei campi devono essere identici** in RistoranteApp_V2 e RistoranteRootApp_V2.

## Principio
Il Reparto Pizza è un **terzo reparto di preparazione**, come Cucina e Griglia, con **schermo**, **stampante** e **flag sulle voci del menu**.
Parte **spento**: un cliente che non lo attiva non vede alcuna differenza. Tutti i campi nuovi valgono `false` o sono assenti.

## Configurazione (`impostazioni_app`, classe `ImpostazioniAppConfig`)
| Campo | Tipo | Default | Significato |
|---|---|---|---|
| `modalitaReparto` | String | `ENTRAMBI` | Valori: `SOLO_CUCINA`, `SOLO_GRIGLIA`, `ENTRAMBI` (come oggi) + **`SOLO_PIZZA`** (pizzeria senza cucina né griglia) |
| `previstoRepartoPizza` | boolean | `false` | Interruttore "+ Reparto Pizza": si **aggiunge** a Solo Cucina, Solo Griglia o Entrambi. Con `SOLO_PIZZA` vale sempre `true` |
| `schermoPizza` | boolean | `false` | Schermo Pizza attivo |
| `utilizzoStampantePizza` | boolean | `false` | Stampante Pizza attiva |
| `raggruppaStampaPizza` | boolean | `false` | Raggruppa piatti uguali sulla stampa Pizza |

Getter (app):
- `isPrevistoRepartoPizza()` = `SOLO_PIZZA.equals(modalitaReparto) || previstoRepartoPizza`;
- con `SOLO_PIZZA`: `isPrevistoRepartoCucina()` e `isPrevistoRepartoGriglia()` = `false`;
- `isSchermoPizza()` = `isPrevistoRepartoPizza() && schermoPizza`;
- `isUtilizzoStampantePizza()` = `isPrevistoRepartoPizza() && utilizzoStampantePizza`;
- `isRaggruppaStampaPizza()`.

Le **4 regole di smistamento** esistenti (`inviaTuttoSiaGrigliaCheCucina`, `unificaRepartiCucinaGriglia`, `ingredienteExtraSeguePiattoPrincipale`, `inviaAiRepartiDiCompetenza`) restano **solo per la coppia Cucina/Griglia**: la Pizza non vi partecipa. La pizzeria **non** riceve copia di tutta la comanda.

> **Aggiornamento Fase 10 (22/11/2026)**: con "+ Reparto Pizza" insieme ad almeno un altro reparto, il campo `smistamentoPizza` sceglie tra `DA_SOLA` (comportamento sopra, predefinito), `VEDE_TUTTO` (la pizzeria riceve anche le righe di Cucina e Griglia) e `TUTTI_TUTTO` (in più Cucina e Griglia ricevono le pizze). Le righe senza reparto non arrivano a nessuno.

## Voci del menu, righe e variazioni
- `ElementoConfig.inviaAllaPizza` (boolean, default `false`).
- `RigaOrdine.inviaAllaPizza` (boolean, default `false`): copiato dalla voce alla creazione della riga, come `inviaInCucina` e `inviaAllaGriglia`.
- `Variazione.inviaAllaPizza` (boolean, default `false`).
- **Default per una voce NUOVA**, se il Reparto Pizza è previsto:
  - sezione `PIZZA` → `inviaAllaPizza = true`, `inviaInCucina = false`, `inviaAllaGriglia = false`;
  - **ingredienti** (`INGREDIENTE`) → `inviaAllaPizza = true` (aggiornato il 16/11/2026). Un extra compare in pizzeria solo attaccato a una riga che va alla Pizza, quindi accenderlo non manda nulla in più. Con il flag spento, invece, in "Solo Pizza" l'extra diventerebbe "di sala" e sparirebbe dalla pizzeria;
  - con `SOLO_PIZZA` ogni voce da preparare (non bevande, coperti o saletta) → `inviaAllaPizza = true`;
  - in modifica, con `SOLO_PIZZA`, una voce che andava in Cucina o Griglia (non "di sala") propone "Va al reparto pizza" acceso.
- **Regola sala**: una voce o variazione con **tutti e tre** i flag a `false` è di competenza della sala e non va in nessun reparto.
- **Smistamento verso la Pizza**:
  - una riga va alla Pizza se e solo se `inviaAllaPizza == true` e la Pizza è prevista;
  - se ha anche altri flag va **anche** agli altri reparti;
  - le variazioni di una riga che va alla Pizza si mostrano e stampano in Pizza se la variazione non è "di sala" (almeno uno dei tre flag a `true`);
  - le rimozioni ("senza …") seguono sempre il piatto.

## Stampante, schermo, eseguiti
- Stampante: nodo `stampanti/pizza` con la stessa struttura di `cucina`, `griglia` e `cassa`.
- Schermo: `CucinaActivity` con extra `REPARTO_SCHERMO = "PIZZA"`. Titolo "Schermo Pizza", colore distintivo arancio `#E65100`.
- Piatti fatti: nodo `pizza_eseguiti`, con chiavi `tavolo_N__r_<idRiga>` come gli altri reparti. Va ripulito alla chiusura del conto e dal reset totale.
- Etichette e sigle: `PIZZA` / `PIZ` (58mm); combinazioni coerenti con `CUC`/`GRI` (es. `C+P`, `G+P`, `CGP`), che stiano in 32 colonne.

## Login e Home
- Ruolo **Preparazione** (`cucina`) unico, con password unica.
- Dopo il login compaiono le card degli schermi attivi: Cucina, Griglia, **Pizza** (nuova `cardRuoloPizza` o equivalente).
- La condizione "almeno uno schermo attivo" include la Pizza.

## Root
- Cassaforte IP: campo `backupIpPizza` in `miei_clienti_ristoranti/<pid>` e ripristino su `stampanti/pizza`.
- Moduli, accordion 1 (contenitore `boxRigheRepartiRoot`):
  - segmenti Solo Cucina · Solo Griglia · Cucina + Griglia · **Solo Pizza**;
  - interruttore **"+ Reparto Pizza"** (con Solo Pizza acceso e bloccato);
  - righe Schermo Pizza, Stampante Pizza, Raggruppa stampa Pizza;
  - le regole di smistamento sono visibili solo con Cucina + Griglia, come oggi.
- Menu remoto: interruttore "Va al reparto pizza", visibile solo se la Pizza è prevista.
- Pulsante facoltativo di migrazione: "Invia alla pizzeria tutte le voci della sezione Pizze": imposta `inviaAllaPizza=true`, `inviaInCucina=false`, `inviaAllaGriglia=false` sulle voci con `tipo == PIZZA`, con conferma.

## CSV
- Nuova colonna `INVIA_PIZZA` aggiunta **in fondo** in entrambi i formati (app e Root), così i file esistenti restano validi.
- Valori accettati: `SI`/`NO`, `1`/`0`, `true`/`false`, `X`/vuoto.

## Regole Firebase
`pizza_eseguiti` è già incluso tra i nodi operativi in `firebase/database.rules.cliente.json`.
