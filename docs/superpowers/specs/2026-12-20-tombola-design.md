# Tombola napoletana — design (piccolo)

**Perché:** chi chiama i numeri durante una tombola in famiglia; gli altri giocano con cartelle di carta.

**Obiettivi:** estrarre 1–90 senza ripetizioni, con panariello animato, tombolino di legno (numero e bordo fucsia) e definizione della smorfia.
**Non-obiettivi:** cartelle digitali giocabili a schermo, controllo automatico delle vincite, suoni, multigiocatore, salvataggio partita.
**Anti-obiettivi:** perdere la partita per sbaglio.

**Approcci:** (scelto) un unico `index.html` con CSS/JS inline, zero dipendenze, funziona offline. Scartati: framework/build (inutili per una pagina), immagini esterne (il legno si fa con gradienti CSS).

**Deciso con l'utente:**
- Pulsante **Estrai**: il panariello si agita, poi appare il tombolino col numero e la smorfia.
- Tabellone 1–90 con i numeri usciti nello stile tombolino.
- **Nuova partita**: primo clic → "Sicuro? Clicca di nuovo" (rosso), conferma entro 3 s, altrimenti torna normale.
- `beforeunload` attivo solo se è uscito almeno un numero.
- **Cartelle da stampare:** campo "Quante cartelle?" + Genera + Stampa. Cartella classica 3×9, 15 numeri (5 per riga), colonna k = decina (1–10, 11–20 … 81–90). Generate a serie da 6 che coprono tutti i 90 numeri; se N non è multiplo di 6 si prende l'inizio dell'ultima serie. In stampa si vedono solo le cartelle.

**Lasciato al costruttore:** testi della smorfia (versione tradizionale più diffusa; l'utente li ricontrolla), dettagli grafici.
