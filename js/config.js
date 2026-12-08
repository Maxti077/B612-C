window.B612 = window.B612 || {};

window.B612.CONFIG = {
    // I 3 codici sbloccati dai minigiochi (personalizzabili)
    codes: ["ROSA", "B612", "2512"],

    // Palette dei tramonti; testi e buoni in texts.js
    sunsets: [
        {
            sky: ["#1e3c72", "#2a5298", "#f3904f"],
            quote: window.B612.TEXTS.sunsetGame.quotes[0]
        },
        {
            sky: ["#2c1654", "#8e3563", "#ff7e5f"],
            quote: window.B612.TEXTS.sunsetGame.quotes[1]
        },
        {
            sky: ["#1a103c", "#5c255c", "#d95b43"],
            quote: window.B612.TEXTS.sunsetGame.quotes[2]
        },
        {
            sky: ["#0f0c29", "#302b63", "#6a3093"],
            quote: window.B612.TEXTS.sunsetGame.quotes[3]
        },
        {
            sky: ["#060918", "#101935", "#1b264b"],
            quote: window.B612.TEXTS.sunsetGame.quotes[4]
        }
    ],

    // Stelle iniziali nel planetario 3D (yaw: -180..180 gradi, pitch: -45..45 gradi)
    defaultStars: [
        {
            id: "star-1",
            yaw: -32,
            pitch: 12,
            rawDate: window.B612.TEXTS.planetarium.defaultStars[0].rawDate,
            dateLabel: window.B612.TEXTS.planetarium.defaultStars[0].dateLabel,
            title: window.B612.TEXTS.planetarium.defaultStars[0].title,
            desc: window.B612.TEXTS.planetarium.defaultStars[0].desc
        },
        {
            id: "star-2",
            yaw: 18,
            pitch: -8,
            rawDate: window.B612.TEXTS.planetarium.defaultStars[1].rawDate,
            dateLabel: window.B612.TEXTS.planetarium.defaultStars[1].dateLabel,
            title: window.B612.TEXTS.planetarium.defaultStars[1].title,
            desc: window.B612.TEXTS.planetarium.defaultStars[1].desc
        },
        {
            id: "star-3",
            yaw: 65,
            pitch: 18,
            rawDate: window.B612.TEXTS.planetarium.defaultStars[2].rawDate,
            dateLabel: window.B612.TEXTS.planetarium.defaultStars[2].dateLabel,
            title: window.B612.TEXTS.planetarium.defaultStars[2].title,
            desc: window.B612.TEXTS.planetarium.defaultStars[2].desc
        }
    ],

    // Lettera finale dello scrigno (testo in texts.js)
    finalLetter: window.B612.TEXTS.finalLetter
};