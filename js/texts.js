// B-612 — Tutti i testi modificabili dell’esperienza.
// Conserva le chiavi e i segnaposto {count}, {number}, {current}, {total}.
// I testi sono semplici stringhe, non codice HTML.
window.B612 = window.B612 || {};
window.B612.TEXTS = {
    // I — Disegno delle pecore
    "sheepGame": {
        "title": "I. Il Disegno",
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
        "boxDialogue": "Questa è soltanto la sua cassetta. La pecora che volevi è lì dentro.",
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
        "startSunset": "Inizia",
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
            "Il sole sfiora l'orizzonte, tingendo di rosso il piccolo asteroide. Spostiamo ancora un po' la sedia.",
            "Quarto tramonto: le prime stelle iniziano a brillare nel crepuscolo.",
            "Il sole scompare per l'ultima volta, lasciando spazio alle stelle. Anche quando qualcosa finisce, può lasciare dietro di sé qualcosa di meraviglioso."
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
        "resetDescription": "Azzera i progressi e i frammenti raccolti, senza cancellare i ricordi del firmamento.",
        "resetButton": "Azzera i progressi",
        "footer": "Ogni viaggio ha un nuovo inizio.",
        "confirmTitle": "Conferma ripristino",
        "confirmQuestion": "Vuoi ricominciare il viaggio?",
        "confirmDescription": "I progressi dei minigiochi verranno azzerati. I ricordi saranno conservati.",
        "cancel": "Annulla",
        "confirm": "Ricomincia",
        "holdConfirm": "Vuoi davvero azzerare tutti i progressi? Questa operazione non può essere annullata."
    },
    // Planetario e ricordi predefiniti
    "planetarium": {
        "fallback": "Stella",
        "close": "Chiudi",
        "eyebrow": "IL NOSTRO UNIVERSO",
        "title": "Una nuova stella",
        "introduction": "Ogni ricordo merita un posto nel cielo",
        "dateQuestion": "Quando è successo?",
        "titleQuestion": "Dai un nome al ricordo",
        "titlePlaceholder": "Es. Una notte speciale...",
        "descriptionQuestion": "Racconta la tua storia",
        "descriptionPlaceholder": "Scrivi ciò che vuoi conservare...",
        "hint": "Anche le piccole cose possono brillare per sempre.",
        "submit": "Aggiungi al firmamento",
        "defaultStars": [
            {
                "rawDate": "2026-10-09",
                "dateLabel": "9 Ottobre 2026",
                "title": "Il Primo Messaggio",
                "desc": "Come è assurdo l'effetto farfalla..."
            },
            {
                "rawDate": "2026-11-22",
                "dateLabel": "22 Novembre 2026",
                "title": "La vuoi una pizza?",
                "desc": "La dichiarazione meno diretta di sempre, ma da noi non ci si può aspettare niente di più."
            },
            {
                "rawDate": "2026-11-28",
                "dateLabel": "28 Novembre 2026",
                "title": "E' ufficiale",
                "desc": ""
            }
        ]
    },
    "cloud": {
        "title": "Il nostro firmamento",
        "intro": "Ci sono stelle che appartengono soltanto a noi.",
        "principe": "Il Piccolo Principe",
        "volpe": "La Volpe",
        "password": "La tua parola segreta",
        "enter": "Entra nel firmamento",
        "loading": "Il firmamento si sta risvegliando…",
        "loginError": "Non riesco ad aprire il firmamento. Controlla la parola segreta e la connessione.",
        "connectionError": "Impossibile raggiungere il firmamento. Riprova quando sei online.",
        "online": "Firmamento condiviso",
        "offline": "Non in linea · ultimi ricordi disponibili",
        "syncing": "Sincronizzazione in corso…",
        "saveError": "Non è stato possibile confermare il salvataggio. Controlla la connessione.",
        "saving": "Sto accendendo la stella…",
        "logout": "Esci dall’account",
        "authorPrincipe": "Accesa dal Piccolo Principe",
        "authorVolpe": "Accesa dalla Volpe",
        "deleteStar": {
            "button": "Elimina stella",
            "title": "Spegnere questa stella?",
            "warning": "Il ricordo verrà eliminato definitivamente dal firmamento di entrambi.",
            "cancel": "Annulla",
            "confirm": "Elimina definitivamente",
            "pending": "Eliminazione in corso…",
            "success": "La stella è stata eliminata.",
            "error": "Non è stato possibile confermare l'eliminazione. Controlla la connessione."
        }
    },
    // Lettera finale
    "finalLetter": {
        "title": "Buon Natale ❤️",
        "paragraphs": [
            "Inserisci qui il primo paragrafo della tua dedica personalizzata.",
            "Inserisci qui il secondo paragrafo per raccontare perché hai creato questo piccolo mondo per lei.",
            "Ora puoi aprire il pacchetto regalo!"
        ],
        "signature": "Firma Placeholder"
    },
    // Meraviglie e indizi
    "wonders": {
        "title": "Le piccole meraviglie",
        "eyebrow": "I segreti dell’asteroide",
        "intro": "Anche il più piccolo dei mondi custodisce meraviglie per chi sa osservare.",
        "progress": "{count} / {total} meraviglie scoperte",
        "locked": "???",
        "unlocked": "Meraviglia scoperta",
        "close": "Chiudi",
        "continue": "Continua a esplorare",
        "catchStar": "Esprimi un desiderio",
        "completeTitle": "Custode dell’asteroide",
        "completeText": "Hai imparato a conoscere ogni piccolo angolo di questo mondo. Anche le cose più semplici possono diventare straordinarie, quando impariamo a guardarle insieme.",
        "hatTitle": "Che cosa vedi?",
        "hatIntro": "A prima vista sembra un cappello...",
        "hatReveal": "Guarda meglio",
        "hatResult": "Non era affatto un cappello. Era un boa che aveva inghiottito un elefante!",
        "foxTalk": [
            "Se vuoi un amico, bisogna avere un po’ di pazienza.",
            "I piccoli gesti fanno crescere i legami.",
            "Che bello ritrovarti su questo piccolo pianeta.",
            "Ormai riconoscerei i tuoi passi tra mille altri.",
            "Mi hai addomesticata."
        ],
        "chairTalk": "Ancora un piccolo passo, e il sole tramonta di nuovo.",
        "chairEnd": "Su un pianeta così piccolo basta spostare una sedia per ritrovare il tramonto.",
        "roseTalk": "È il tempo che dedichiamo a un fiore a renderlo speciale.",
        "baobabTalk": "Un germoglio in meno. Anche le piccole cure contano.",
        "volcanoTalk": "Un vulcano pulito, un pensiero in meno.",
        "wishTalk": "Un desiderio custodito tra le stelle.",
        "objects": {
            "rose": "La rosa",
            "hat": "Il cappello",
            "fox": "La volpe",
            "chair": "La sedia",
            "baobab": "Un germoglio",
            "volcano": "Un vulcano"
        },
        "items": {
            "rose": {
                "name": "Una rosa unica al mondo",
                "hint": "Anche il più piccolo dei fiori ha bisogno di qualcuno che si prenda cura di lui.",
                "description": "Hai dedicato un momento alla rosa sotto la sua campana di vetro."
            },
            "baobab": {
                "name": "Un piccolo gesto di cura",
                "hint": "Tre piccoli germogli si nascondono lungo i bordi del mondo.",
                "description": "Hai sradicato tutti e tre i baobab."
            },
            "hat": {
                "name": "Non era un cappello",
                "hint": "Gli adulti vedono soltanto ciò che conoscono. Tu riesci a vedere oltre?",
                "description": "Hai scoperto il segreto del boa."
            },
            "fox": {
                "name": "Mi hai addomesticata",
                "hint": "Per creare un legame occorre un po’ di pazienza. Torna a trovare chi ti accompagna.",
                "description": "Hai conquistato la fiducia della volpe."
            },
            "volcano": {
                "name": "Un mondo ben custodito",
                "hint": "Anche ciò che sembra spento merita qualche attenzione.",
                "description": "Hai pulito tutti e tre i vulcani, anche quello spento."
            },
            "chair": {
                "name": "Ancora un tramonto",
                "hint": "Su un mondo così piccolo basta spostare una sedia. Fallo tre volte.",
                "description": "Hai seguito il sole lungo la superficie dell’asteroide."
            },
            "wish": {
                "name": "Un desiderio tra le stelle",
                "hint": "Nel firmamento, non tutte le stelle restano ferme. Cogli l’attimo!",
                "description": "Hai catturato una stella cadente."
            },
            "prince": {
                "name": "Il Piccolo Principe",
                "hint": "Ogni piccola meraviglia è un passo verso un mondo che conosci davvero.",
                "description": "Hai scoperto tutte le meraviglie di B-612."
            }
        }
    },
    // Testi statici dell’interfaccia
    "interface": {
        "pageTitle": "Asteroide B-612",
        "heading": "ASTEROIDE B-612",
        "audio": "Audio",
        "settings": "Impostazioni",
        "quest1": "I. Il Disegno",
        "quest2": "II. I Tramonti",
        "quest3": "III. Le Stelle",
        "chest": "Scrigno (0/3)",
        "enterPlanetarium": "Osserva il Cielo",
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
