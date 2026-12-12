window.B612 = window.B612 || {};

(function (ns) {
    const STORAGE_KEY = "b612_xmas_modular_v1";

    ns.state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
        fragments: [null, null, null],
        unlocked: false,
        customStars: [...ns.CONFIG.defaultStars]
    };

    if (!ns.state.customStars || !ns.state.customStars.length) {
        ns.state.customStars = [...ns.CONFIG.defaultStars];
    }

    // Aggiorna i ricordi predefiniti senza cancellare quelli aggiunti.
    const defaultsById = new Map(ns.CONFIG.defaultStars.map(star => [star.id, star]));
    ns.state.customStars = ns.state.customStars.map(star => {
        const initial = defaultsById.get(star.id);
        return initial ? {
            ...star, rawDate: initial.rawDate, dateLabel: initial.dateLabel,
            title: initial.title, desc: initial.desc
        } : star;
    });

    ns.saveState = function () {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ns.state));
        if (typeof ns.renderHub === "function") ns.renderHub();
    };

    ns.resetState = function () {

        // Ripristina i progressi dei minigiochi.
        ns.state.fragments = [null, null, null];
        ns.state.unlocked = false;

        // Salva i progressi azzerati.
        ns.saveState();

        // Cancella tutti gli achievement.
        localStorage.removeItem("b612_wonders_v1");

        // Ricarica l'applicazione.
        location.reload();
    };

    // Audio sintetizzato Web Audio API
    let audioEnabled = false;
    let audioCtx = null;

    ns.playChime = function (freq = 523.25, duration = 0.35) {
        if (!audioEnabled) return;
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    };

    document.getElementById("btn-audio").addEventListener("click", () => {
        audioEnabled = !audioEnabled;
        const icon = document.getElementById("audio-icon");
        if (audioEnabled) {
            icon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`;
            ns.playChime(659.25, 0.3);
        } else {
            icon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
        }
    });

    // Gestione Modali
    const modalOverlay = document.getElementById("modal-overlay");
    const modalCard = document.getElementById("modal-card");

    ns.openModal = function (html, compact = false) {
        modalCard.classList.toggle("compact", compact);
        modalCard.innerHTML = html;
        modalOverlay.classList.add("open");
    };

    ns.closeModal = function () {
        modalOverlay.classList.remove("open");
        document.documentElement.style.setProperty("--sky-top", "#060918");
        document.documentElement.style.setProperty("--sky-mid", "#101935");
        document.documentElement.style.setProperty("--sky-bottom", "#1b264b");
    };

    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) ns.closeModal();
    });

    // Sfondo stellato hub
    const bgCanvas = document.getElementById("starfield");
    const bgCtx = bgCanvas.getContext("2d");
    let bgStars = [];

    function initBgStars() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
        bgStars = Array.from({ length: 90 }, () => ({
            x: Math.random() * bgCanvas.width,
            y: Math.random() * bgCanvas.height,
            r: Math.random() * 1.6 + 0.4,
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.005
        }));
    }

    function animateBgStars() {
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        bgStars.forEach(s => {
            s.alpha += s.speed;
            const opacity = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.75;
            bgCtx.beginPath();
            bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            bgCtx.fillStyle = `rgba(255, 248, 231, ${opacity})`;
            bgCtx.fill();
        });
        requestAnimationFrame(animateBgStars);
    }

    window.addEventListener("resize", initBgStars);
    initBgStars();
    animateBgStars();
})(window.B612);