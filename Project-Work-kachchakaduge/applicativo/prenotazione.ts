interface PrenotazioneInput {
  nome: string;
  persone: number;
  orario: string;
}

interface RisultatoPrenotazione {
  successo: boolean;
  messaggio: string;
}

interface OrarioRange {
  apertura: number;
  chiusura: number;
}

const ORARIO_RISTORANTE: OrarioRange = {
  apertura: 19 * 60,
  chiusura: 23 * 60,
};

const MAX_PERSONE_ONLINE = 6;
const TELEFONO_RISTORANTE = "02 1234567";

function orarioInMinuti(orario: string): number | null {
  const parti = orario.split(":");
  if (parti.length !== 2) return null;

  const ore = parseInt(parti[0], 10);
  const minuti = parseInt(parti[1], 10);

  if (isNaN(ore) || isNaN(minuti)) return null;
  if (ore < 0 || ore > 23 || minuti < 0 || minuti > 59) return null;

  return ore * 60 + minuti;
}

function validaPrenotazione(input: PrenotazioneInput): string | null {
  if (input.nome.trim() === "") {
    return "Inserisci il tuo nome.";
  }

  if (isNaN(input.persone)) {
    return "Inserisci il numero di persone.";
  }

  if (input.persone < 1 || input.persone > MAX_PERSONE_ONLINE) {
    return `Per gruppi numerosi (più di ${MAX_PERSONE_ONLINE} persone) ti invitiamo a contattarci telefonicamente al ${TELEFONO_RISTORANTE}.`;
  }

  if (input.orario === "") {
    return "Inserisci l'orario desiderato.";
  }

  const minutiTotali = orarioInMinuti(input.orario);

  if (minutiTotali === null) {
    return "Formato orario non valido. Usa il formato HH:MM.";
  }

  if (
    minutiTotali < ORARIO_RISTORANTE.apertura ||
    minutiTotali > ORARIO_RISTORANTE.chiusura
  ) {
    return "Orario non disponibile. Il ristorante accetta prenotazioni dalle 19:00 alle 23:00.";
  }

  return null;
}

function elaboraPrenotazione(input: PrenotazioneInput): RisultatoPrenotazione {
  const errore = validaPrenotazione(input);

  if (errore !== null) {
    return { successo: false, messaggio: errore };
  }

  const personaLabel = input.persone === 1 ? "persona" : "persone";
  const conferma =
    `Prenotazione confermata! Grazie ${input.nome}, ` +
    `ti aspettiamo alle ${input.orario} ` +
    `con ${input.persone} ${personaLabel}.`;

  return { successo: true, messaggio: conferma };
}

function prenota(): void {
  const nomeEl = document.getElementById("nome") as HTMLInputElement | null;
  const personeEl = document.getElementById("persone") as HTMLInputElement | null;
  const orarioEl = document.getElementById("orario") as HTMLInputElement | null;
  const messaggioEl = document.getElementById("messaggio") as HTMLElement | null;

  if (!nomeEl || !personeEl || !orarioEl || !messaggioEl) {
    console.error("Uno o più elementi del form non trovati nel DOM.");
    return;
  }

  const input: PrenotazioneInput = {
    nome: nomeEl.value.trim(),
    persone: parseInt(personeEl.value, 10),
    orario: orarioEl.value,
  };

  const risultato = elaboraPrenotazione(input);

  messaggioEl.style.display = "block";
  messaggioEl.className = risultato.successo ? "successo" : "errore";
  messaggioEl.textContent = risultato.messaggio;
}
