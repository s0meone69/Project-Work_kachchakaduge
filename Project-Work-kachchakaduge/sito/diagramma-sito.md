# Documento Architetturale — Sito Web HTML
## Ristorante Da Marco

---

## 1. Alberatura delle pagine (Site Map)

```
[Homepage]
index.html
    |
    |----[Menu]
    |    menu.html
    |
    |----[Chi Siamo]
    |    chi-siamo.html
    |
    |----[Contatti]
    |    contatti.html
    |
    └----[Prenotazione]
         prenotazione.html
              |
              └----> [Applicativo TypeScript]
                     ../applicativo/index.html
```

---

## 2. Descrizione delle sezioni principali

### index.html — Homepage
- **Barra di navigazione**: presente su tutte le pagine, con link alle 5 sezioni
- **Hero**: titolo del ristorante, sottotitolo, pulsante di chiamata all'azione (CTA) verso la prenotazione
- **Info strip**: orari, numero massimo ospiti, indirizzo
- **Sezione benvenuto**: breve descrizione del ristorante

### menu.html — Menu
- Griglia a due colonne con le categorie: Antipasti, Primi, Secondi, Dolci
- Ogni voce mostra il nome del piatto e il prezzo

### chi-siamo.html — Chi Siamo
- Testo descrittivo sulla storia e la filosofia del ristorante

### contatti.html — Contatti
- Elenco di informazioni: indirizzo, telefono, email, orari di apertura

### prenotazione.html — Prenotazione
- Pagina dedicata con **link ben visibile** all'applicativo di prenotazione TypeScript
- Riepiloga le condizioni (orari disponibili, max persone)

---

## 3. Navigazione tra le pagine

La navigazione è gestita da una barra comune (`<nav>`) presente in tutte le pagine.  
La voce attiva è evidenziata con la classe CSS `.active`.  
Il pulsante **Prenota** è sempre in evidenza (colore arancione) per facilitare l'accesso alla prenotazione.

La pagina `prenotazione.html` funge da ponte tra il sito HTML e l'applicativo TypeScript esterno.

---

## 4. Tecnologie utilizzate

| Elemento | Tecnologia |
|---|---|
| Struttura | HTML5 |
| Stile | CSS3 (file unico `style.css`) |
| Font | Georgia (serif, integrato nel sistema) |
| Responsive | Media query CSS per dispositivi mobili |
