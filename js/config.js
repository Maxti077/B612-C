window.B612 = window.B612 || {};

window.B612.CONFIG = {
    // I 3 codici sbloccati dai minigiochi (personalizzabili)
    codes: ["ROSA", "B612", "2512"],

    // Testi placeholder per il minigioco dei Tramonti (modifica qui i tuoi testi/buoni)
    sunsets: [
        {
            sky: ["#1e3c72", "#2a5298", "#f3904f"],
            quote: "Primo tramonto: spostiamo la sedia di qualche passo per osservare l'orizzonte."
        },
        {
            sky: ["#2c1654", "#8e3563", "#ff7e5f"],
            quote: "Secondo tramonto: il cielo si tinge di viola e corallo sopra i vulcani."
        },
        {
            sky: ["#1a103c", "#5c255c", "#d95b43"],
            quote: "Buono #1 (Placeholder): Vale per una cioccolata calda offerta da me."
        },
        {
            sky: ["#0f0c29", "#302b63", "#6a3093"],
            quote: "Quarto tramonto: le prime stelle iniziano a brillare nel crepuscolo."
        },
        {
            sky: ["#060918", "#101935", "#1b264b"],
            quote: "Buono #2 (Placeholder): Vale per una serata film scelta interamente da te. Frammento sbloccato!"
        }
    ],

    // Stelle iniziali nel planetario 3D (yaw: -180..180 gradi, pitch: -45..45 gradi)
    defaultStars: [
        {
            id: "star-1",
            yaw: -32,
            pitch: 12,
            rawDate: "2026-10-15",
            dateLabel: "15 Ottobre 2026",
            title: "Primo Incontro (Placeholder)",
            desc: "Modifica questo testo in js/config.js con il ricordo del vostro primo giorno."
        },
        {
            id: "star-2",
            yaw: 18,
            pitch: -8,
            rawDate: "2026-11-20",
            dateLabel: "20 Novembre 2026",
            title: "L'Inizio (Placeholder)",
            desc: "Il giorno in cui avete iniziato questo viaggio insieme."
        },
        {
            id: "star-3",
            yaw: 65,
            pitch: 18,
            rawDate: "2026-12-25",
            dateLabel: "25 Dicembre 2026",
            title: "Primo Natale Insieme",
            desc: "Una nuova stella accesa nel cielo dell'Asteroide B-612."
        }
    ],

    // Lettera finale dello scrigno (testo placeholder da personalizzare)
    finalLetter: {
        title: "Buon Natale (Titolo Placeholder)",
        paragraphs: [
            "Inserisci qui il primo paragrafo della tua dedica personalizzata.",
            "Inserisci qui il secondo paragrafo per raccontare perché hai creato questo piccolo mondo per lei.",
            "Ora puoi aprire il pacchetto regalo!"
        ],
        signature: "Firma Placeholder"
    }
};