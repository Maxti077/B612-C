// B-612 — Tutti i testi modificabili dell’esperienza.
// Conserva le chiavi e i segnaposto {count}, {number}, {current}, {total}.
// I testi sono semplici stringhe, non codice HTML.
window.B612 = window.B612 || {};
window.B612.TEXTS = {
    // I — Disegno delle pecore
    "sheepGame": {
        "title": "I. Il Deserto",
        "eyebrow": "Il piccolo principe",
        "initialInstruction": "Segui la traccia con il dito.",
        "clear": "Cancella",
        "submit": "Consegna disegno",
        "sheep1Title": "La pecora malata",
        "sheep1Prompt": "Mi disegni una pecora?",
        "sheep1Reply": "No! Questa pecora è già molto malata. Fanne un'altra.",
        "sheep2Title": "L'ariete",
        "sheep2Prompt": "Prova a disegnarmene un'altra.",
        "sheep2Reply": "Lo vedi anche tu che non è una pecora. È un ariete. Ha le corna...",
        "sheep3Title": "La pecora vecchia",
        "sheep3Prompt": "Forse questa volta sarà quella giusta...",
        "sheep3Reply": "Questa è troppo vecchia. Voglio una pecora che viva a lungo.",
        "instruction": "Segui la traccia tratteggiata.",
        "retry": "Riprova a seguire la traccia.",
        "missing": "Manca ancora qualche parte del disegno. Completa la traccia!",
        "accuracy": "Cerca di seguire meglio le linee tratteggiate.",
        "boxDialogue": "Questa è soltanto la sua cassetta. La pecora che volevi sta dentro.",
        "boxInstruction": "Tocca la cassetta per guardare dentro",
        "completed": "È proprio così che la volevo!",
        "reward": "Hai trovato il Frammento #1",
        "collect": "Raccogli e torna all'Asteroide"
    },
    // II — Tramonti e buoni regalo
    "sunsetGame": {
        "title": "II. I Tramonti",
        "eyebrow": "Il piccolo principe",
        "cycle": "Il ciclo del sole",
        "dawn": "Alba",
        "day": "Giorno",
        "sunset": "Tramonto",
        "night": "Notte",
        "start": "Inizia",
        "instruction": "Ferma l'indicatore all'interno della zona dorata.",
        "startSunset": "Inizia il tramonto",
        "stop": "Ferma il sole",
        "waiting": "Aspetta il momento giusto...",
        "early": "Troppo presto!",
        "late": "Troppo tardi! Aspetta il prossimo tramonto.",
        "success": "Un tramonto perfetto!",
        "reveal": "Rivela il frammento",
        "next": "Sposta la sedia",
        "completed": "Anche il sole tramonta, ma i ricordi restano.",
        "reward": "Hai trovato il Frammento #2",
        "collect": "Raccogli e torna all'Asteroide",
        "progress": "Tramonto {current} di {total}",
        "quotes": [
            "Primo tramonto: spostiamo la sedia di qualche passo per osservare l'orizzonte.",
            "Secondo tramonto: il cielo si tinge di viola e corallo sopra i vulcani.",
            "Buono #1 (Placeholder): Vale per una cioccolata calda offerta da me.",
            "Quarto tramonto: le prime stelle iniziano a brillare nel crepuscolo.",
            "Buono #2 (Placeholder): Vale per una serata film scelta interamente da te. Frammento sbloccato!"
        ]
    },
    // III — Costellazione
    "starsGame": {
        "title": "III. La Costellazione",
        "eyebrow": "Il piccolo principe",
        "close": "Chiudi",
        "introduction": "Ogni stella custodisce un piccolo segreto.",
        "instruction": "Unisci le stelle seguendo i numeri.",
        "gesture": "Tocca o trascina il dito da una stella all'altra.",
        "error": "Segui l'ordine dei numeri.",
        "blockCompleted": "Una nuova costellazione si è accesa.",
        "completed": "La nostra costellazione.",
        "finalQuote": "L'essenziale è invisibile agli occhi.",
        "reveal": "Rivela il frammento",
        "rewardDialogue": "Ci sono stelle che brillano solo per noi.",
        "reward": "Hai trovato il Frammento #3",
        "collect": "Raccogli e torna all'Asteroide"
    },
    // Dialoghi dinamici della volpe e progressione
    "hub": {
        "chestOpen": "Apri lo scrigno",
        "chestReady": "Inserisci i tre codici",
        "chestLocked": "Completa tutte le missioni per sbloccare lo scrigno",
        "chestOpened": "Scrigno aperto",
        "unlocked": "Il firmamento dei vostri ricordi ti aspetta...",
        "allCompleted": "Hai raccolto tutti i frammenti! Ora prova ad aprire lo scrigno.",
        "welcome": "Ci sono ancora tanti ricordi da scoprire. Ti aiuterò a ritrovarli.",
        "alreadyCompleted": "Questo ricordo lo hai già recuperato. Prova a cercarne un altro!",
        "needFragments": "Prima devi recuperare tutti e tre i frammenti!",
        "chestProgress": "Scrigno ({count}/3)",
        "progress": "Hai recuperato {count} frammenti su 3. Continua così!",
        "codeObtained": "Codice {number} ottenuto",
        "codeMissing": "Codice {number} mancante",
        "questCompleted": "Missione {number} completata",
        "quest": "Missione {number}"
    },
    // Scrigno e verifica codici
    "chest": {
        "close": "Chiudi",
        "eyebrow": "IL SEGRETO FINALE",
        "title": "Lo scrigno dei ricordi",
        "introduction": "Hai raccolto tutti i frammenti. Ora manca soltanto l'ultima combinazione per scoprire cosa custodisce lo scrigno.",
        "instruction": "Ricomponi i tre codici nell'ordine corretto",
        "first": "Primo frammento",
        "firstPlaceholder": "Inserisci il primo codice",
        "second": "Secondo frammento",
        "secondPlaceholder": "Inserisci il secondo codice",
        "third": "Terzo frammento",
        "thirdPlaceholder": "Inserisci il terzo codice",
        "footer": "Alcuni tesori meritano di essere scoperti lentamente.",
        "error": "I codici non sono corretti. Riprova!"
    },
    // Impostazioni e ripristino
    "settings": {
        "title": "Impostazioni",
        "eyebrow": "Asteroide B-612",
        "introduction": "Gestisci i tuoi progressi e i tuoi ricordi.",
        "resetTitle": "Ripristina il viaggio",
        "resetDescription": "Elimina i progressi, i frammenti raccolti e le stelle aggiunte, tornando all'inizio dell'avventura.",
        "resetButton": "Cancella tutti i dati",
        "footer": "Ogni viaggio ha un nuovo inizio.",
        "confirmTitle": "Conferma ripristino",
        "confirmQuestion": "Vuoi ricominciare il viaggio?",
        "confirmDescription": "Tutti i progressi e i ricordi aggiunti verranno cancellati definitivamente.",
        "cancel": "Annulla",
        "confirm": "Cancella tutto",
        "holdConfirm": "Vuoi davvero azzerare tutti i progressi? Questa operazione non può essere annullata."
    },
    // Planetario e ricordi predefiniti
    "planetarium": {
        "fallback": "Stella",
        "close": "Chiudi",
        "eyebrow": "IL NOSTRO UNIVERSO",
        "title": "Una nuova stella",
        "introduction": "Ogni ricordo merita un posto nel cielo. Raccontaci il tuo.",
        "dateQuestion": "Quando è successo?",
        "titleQuestion": "Dai un nome al ricordo",
        "titlePlaceholder": "Es. Una notte speciale...",
        "descriptionQuestion": "Racconta la tua storia",
        "descriptionPlaceholder": "Scrivi ciò che vuoi conservare...",
        "hint": "Anche le piccole cose possono brillare per sempre.",
        "submit": "Aggiungi al firmamento",
        "defaultStars": [
            {
                "rawDate": "2026-10-15",
                "dateLabel": "15 Ottobre 2026",
                "title": "Primo Incontro (Placeholder)",
                "desc": "Modifica questo testo in js/texts.js con il ricordo del vostro primo giorno."
            },
            {
                "rawDate": "2026-11-20",
                "dateLabel": "20 Novembre 2026",
                "title": "L'Inizio (Placeholder)",
                "desc": "Il giorno in cui avete iniziato questo viaggio insieme."
            },
            {
                "rawDate": "2026-12-25",
                "dateLabel": "25 Dicembre 2026",
                "title": "Primo Natale Insieme",
                "desc": "Una nuova stella accesa nel cielo dell'Asteroide B-612."
            }
        ]
    },
    // Lettera finale
    "finalLetter": {
        "title": "Buon Natale (Titolo Placeholder)",
        "paragraphs": [
            "Inserisci qui il primo paragrafo della tua dedica personalizzata.",
            "Inserisci qui il secondo paragrafo per raccontare perché hai creato questo piccolo mondo per lei.",
            "Ora puoi aprire il pacchetto regalo!"
        ],
        "signature": "Firma Placeholder"
    },
    // Testi statici dell’interfaccia
    "interface": {
        "pageTitle": "Asteroide B-612 — Un Viaggio di Natale",
        "heading": "ASTEROIDE B-612",
        "audio": "Audio",
        "settings": "Impostazioni",
        "quest1": "I. Il Deserto",
        "quest2": "II. I Tramonti",
        "quest3": "III. Le Stelle",
        "chest": "Scrigno (0/3)",
        "enterPlanetarium": "Entra nel Planetario",
        "inventory": "Frammenti",
        "speaker": "La Volpe",
        "initialDialogue": "Benvenuta sull'Asteroide B-612. Esplora i tre luoghi luminosi per raccogliere i frammenti del codice segreto.",
        "back": "Asteroide",
        "coordinates": "AZ 0° · AL 0°",
        "addStar": "+ Nuova Stella",
        "rotateHint": "Trascina per guardarti intorno nella volta celeste 3D"
    }
};

// Applica i testi statici dell'HTML senza alterare le icone o gli eventi.
(function (ns) {
    ns.escapeText = value => String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
    const read = path => path.split(".").reduce((value, key) => value[key], ns.TEXTS);
    document.querySelectorAll("[data-text]").forEach(el => {
        el.textContent = read(el.dataset.text);
    });
    document.querySelectorAll("[data-text-aria]").forEach(el => {
        el.setAttribute("aria-label", read(el.dataset.textAria));
    });
})(window.B612);
