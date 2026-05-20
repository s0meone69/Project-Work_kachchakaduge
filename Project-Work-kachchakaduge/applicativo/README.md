# Applicativo Prenotazione — Ristorante Da Marco

## Descrizione

Applicativo web per la prenotazione di un tavolo al ristorante. Sviluppato in **TypeScript**, eseguibile localmente nel browser tramite il file `index.html`.

## File

| File | Descrizione |
|---|---|
| `index.html` | Interfaccia utente del modulo di prenotazione |
| `prenotazione.ts` | Logica dell'applicativo in TypeScript |
| `prenotazione.js` | Versione compilata JS (usata dal browser) |
| `README.md` | Questo file |
| `diagramma-applicativo.md` | Documento architetturale con diagramma di flusso |

## Come eseguire in locale

1. Apri la cartella `applicativo/` in Cursor (o qualsiasi editor)
2. Apri `index.html` nel browser (doppio clic o Live Server)
3. Compila il TypeScript con: `tsc prenotazione.ts`

## Input del modulo

| Campo | Tipo | Obbligatorio |
|---|---|---|
| Nome cliente | Testo | Sì |
| Numero di persone | Numero intero | Sì |
| Orario | HH:MM | Sì |

## Controlli logici

1. **Nome**: non deve essere vuoto
2. **Persone**: deve essere un numero tra 1 e 6  
   → Se > 6: messaggio per gruppi numerosi
3. **Orario**: deve essere compreso tra le 19:00 e le 23:00  
   → Se fuori range: "Orario non disponibile"

## Output

- ✅ Messaggio verde di conferma con riepilogo prenotazione
- ❌ Messaggio rosso di errore con indicazione del problema
