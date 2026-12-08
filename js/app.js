
(() => {
    "use strict";

    const ns = window.B612 = window.B612 || {};
    const CONFIG = ns.CONFIG;

    if (!CONFIG || !ns.state) {
        console.error("[B612] App: CONFIG o state non disponibili.");
        return;
    }

    // --------------------------------------------------
    // ELEMENTI DOM
    // --------------------------------------------------

    const titleBadge = document.getElementById("title-badge");
    const chestButton = document.getElementById("btn-chest");
    const foxDialogue = document.getElementById("fox-dialogue");
    const chestLabel = document.getElementById("chest-label");
    const app = document.getElementById("app");

    const questNodes = document.querySelectorAll(".quest-node");

    const slots = [
        document.getElementById("slot-0"),
        document.getElementById("slot-1"),
        document.getElementById("slot-2")
    ];

    // --------------------------------------------------
    // UTILITY
    // --------------------------------------------------

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function setFoxDialogue(message) {
        if (foxDialogue) {
            foxDialogue.textContent = message;
        }
    }

    // --------------------------------------------------
    // GESTIONE PROGRESSIONE
    // --------------------------------------------------

    function getFragment(index) {
        const fragments = ns.state.fragments || [];

        return fragments[index];
    }

    function hasFragment(index) {
        return Boolean(getFragment(index));
    }

    function isQuestCompleted(index) {
        return hasFragment(index);
    }

    function allQuestsCompleted() {
        return CONFIG.codes.every((_, index) =>
            isQuestCompleted(index)
        );
    }

    function isChestUnlocked() {
        const unlocked = ns.state.unlocked;

        if (typeof unlocked === "boolean") {
            return unlocked;
        }

        if (Array.isArray(unlocked)) {
            return unlocked.includes("chest");
        }

        return Boolean(unlocked?.chest);
    }

    function setChestUnlocked(value) {
        if (typeof ns.state.unlocked === "boolean") {
            ns.state.unlocked = value;
            return;
        }

        if (Array.isArray(ns.state.unlocked)) {
            if (value && !ns.state.unlocked.includes("chest")) {
                ns.state.unlocked.push("chest");
            }

            if (!value) {
                ns.state.unlocked = ns.state.unlocked.filter(
                    item => item !== "chest"
                );
            }

            return;
        }

        if (!ns.state.unlocked || typeof ns.state.unlocked !== "object") {
            ns.state.unlocked = {};
        }

        ns.state.unlocked.chest = value;
    }

    // --------------------------------------------------
    // AGGIORNAMENTO SLOT
    // --------------------------------------------------

    function renderSlots() {
        slots.forEach((slot, index) => {
            if (!slot) return;

            const fragment = getFragment(index);
            const completed = Boolean(fragment);

            slot.classList.toggle("filled", completed);
            slot.classList.toggle("empty", !completed);

            if (completed) {
                const value = typeof fragment === "string"
                    ? fragment
                    : CONFIG.codes[index];

                slot.textContent = value;
                slot.setAttribute(
                    "aria-label",
                    `Codice ${index + 1} ottenuto`
                );
            } else {
                slot.textContent = "?";
                slot.setAttribute(
                    "aria-label",
                    `Codice ${index + 1} mancante`
                );
            }
        });
    }

    // --------------------------------------------------
    // AGGIORNAMENTO QUEST
    // --------------------------------------------------

    function renderQuests() {
        questNodes.forEach(node => {
            const index = Number(node.dataset.quest);

            if (!Number.isInteger(index) || index < 0 || index > 2) {
                return;
            }

            const completed = isQuestCompleted(index);

            // La classe .done corrisponde al CSS esistente.
            node.classList.toggle("done", completed);
            node.classList.toggle("available", !completed);

            node.setAttribute(
                "aria-pressed",
                completed ? "true" : "false"
            );

            node.setAttribute(
                "aria-label",
                completed
                    ? `Missione ${index + 1} completata`
                    : `Missione ${index + 1}`
            );
        });
    }

    // --------------------------------------------------
    // AGGIORNAMENTO SCRIGNO
    // --------------------------------------------------

    function renderChest() {
        if (!chestButton) return;

        const completedCount = CONFIG.codes.filter((_, index) =>
            isQuestCompleted(index)
        ).length;

        const ready = allQuestsCompleted();
        const unlocked = isChestUnlocked();

        chestButton.disabled = !ready && !unlocked;

        chestButton.classList.toggle("locked", !ready && !unlocked);

        // La classe .ready corrisponde al CSS esistente.
        chestButton.classList.toggle("ready", ready && !unlocked);

        chestButton.classList.toggle("unlocked", unlocked);

        chestButton.setAttribute(
            "aria-label",
            unlocked
                ? "Apri lo scrigno"
                : ready
                    ? "Inserisci i tre codici"
                    : "Completa tutte le missioni per sbloccare lo scrigno"
        );

        if (chestLabel) {
            chestLabel.textContent = unlocked
                ? "Scrigno aperto"
                : `Scrigno (${completedCount}/3)`;
        }
    }

    // --------------------------------------------------
    // RENDER HUB COMPLETO
    // --------------------------------------------------

    ns.renderHub = function () {
        renderQuests();
        renderSlots();
        renderChest();

        const planetariumUnlocked = isChestUnlocked();

        // Cambia la schermata principale dopo l'apertura dello scrigno
        if (app) {
            app.classList.toggle(
                "planetarium-unlocked",
                planetariumUnlocked
            );
        }

        if (planetariumUnlocked) {
            setFoxDialogue("Il firmamento dei vostri ricordi ti aspetta...");
        } else if (allQuestsCompleted()) {
            setFoxDialogue("Hai raccolto tutti i frammenti! Ora prova ad aprire lo scrigno.");
        } else {
            const completed = CONFIG.codes.filter((_, index) =>
                isQuestCompleted(index)
            ).length;

            if (completed === 0) {
                setFoxDialogue("Ci sono ancora tanti ricordi da scoprire. Ti aiuterò a ritrovarli.");
            } else {
                setFoxDialogue(`Hai recuperato ${completed} frammenti su 3. Continua così!`);
            }
        }
    };

    // --------------------------------------------------
    // AVVIO MINIGIOCHI
    // --------------------------------------------------

    const minigames = [
        () => ns.openSheepGame?.(),
        () => ns.openSunsetGame?.(),
        () => ns.openStarsGame?.()
    ];

    function openQuest(index) {
        if (isQuestCompleted(index)) {
            setFoxDialogue(
                "Questo ricordo lo hai già recuperato. " +
                "Prova a cercarne un altro!"
            );
            return;
        }

        if (typeof minigames[index] !== "function") return;

        const functionNames = [
            "openSheepGame",
            "openSunsetGame",
            "openStarsGame"
        ];

        if (typeof ns[functionNames[index]] !== "function") {
            console.error(`[B612] Minigioco ${index} non disponibile.`);
            return;
        }

        minigames[index]();
    }

    document.querySelectorAll("[data-quest]").forEach(node => {
        node.addEventListener("click", () => {
            const index = Number(node.dataset.quest);

            if (index >= 0 && index < 3) {
                openQuest(index);
            }
        });
    });

    // --------------------------------------------------
    // VERIFICA CODICI E SCRIGNO
    // --------------------------------------------------


    function openChestModal() {
        if (!allQuestsCompleted() && !isChestUnlocked()) {
            setFoxDialogue("Prima devi recuperare tutti e tre i frammenti!");
            return;
        }

        if (isChestUnlocked()) {
            showFinalLetter();
            return;
        }

        const html = `
        <div class="chest-modal">

            <div class="chest-modal-header">
                <button
                    type="button"
                    class="chest-close"
                    onclick="window.B612.closeModal()"
                    aria-label="Chiudi"
                >✕</button>

                <div class="chest-emblem">
                    <svg viewBox="0 0 64 64" fill="none">
                        <path d="M12 27V20C12 9 52 9 52 20V27"
                            stroke="currentColor" stroke-width="2"/>
                        <rect x="9" y="25" width="46" height="30" rx="5"
                            fill="currentColor" fill-opacity=".12"
                            stroke="currentColor" stroke-width="2"/>
                        <path d="M9 35H55" stroke="currentColor"
                            stroke-width="2"/>
                        <circle cx="32" cy="40" r="6"
                            stroke="currentColor" stroke-width="2"/>
                        <path d="M32 46V49" stroke="currentColor"
                            stroke-width="2"/>
                        <path d="M32 2L35 10L43 13L35 16L32 24L29 16L21 13L29 10L32 2Z"
                            fill="currentColor"/>
                    </svg>
                </div>

                <span class="chest-eyebrow">IL SEGRETO FINALE</span>
                <h2>Lo scrigno dei ricordi</h2>

                <p class="chest-intro">
                    Hai raccolto tutti i frammenti.
                    Ora manca soltanto l'ultima combinazione
                    per scoprire cosa custodisce lo scrigno.
                </p>
            </div>

            <form id="form-chest" class="chest-form">

                <div class="chest-instruction">
                    <span class="chest-instruction-icon">✦</span>
                    <span>Ricomponi i tre codici nell'ordine corretto</span>
                </div>

                <div class="chest-code-field">
                    <div class="chest-code-number">01</div>
                    <div class="chest-code-content">
                        <label for="chest-code-0">Primo frammento</label>
                        <input
                            type="text"
                            id="chest-code-0"
                            placeholder="Inserisci il primo codice"
                            autocomplete="off"
                            autocapitalize="characters"
                            maxlength="20"
                            required
                        >
                    </div>
                    <span class="chest-code-star">✧</span>
                </div>

                <div class="chest-code-field">
                    <div class="chest-code-number">02</div>
                    <div class="chest-code-content">
                        <label for="chest-code-1">Secondo frammento</label>
                        <input
                            type="text"
                            id="chest-code-1"
                            placeholder="Inserisci il secondo codice"
                            autocomplete="off"
                            autocapitalize="characters"
                            maxlength="20"
                            required
                        >
                    </div>
                    <span class="chest-code-star">✧</span>
                </div>

                <div class="chest-code-field">
                    <div class="chest-code-number">03</div>
                    <div class="chest-code-content">
                        <label for="chest-code-2">Terzo frammento</label>
                        <input
                            type="text"
                            id="chest-code-2"
                            placeholder="Inserisci il terzo codice"
                            autocomplete="off"
                            autocapitalize="characters"
                            maxlength="20"
                            required
                        >
                    </div>
                    <span class="chest-code-star">✧</span>
                </div>

                <p id="chest-error" class="chest-error" role="alert"></p>

                <button type="submit" class="chest-submit">
                    <span>✦</span>
                    Apri lo scrigno
                    <span>✦</span>
                </button>

                <p class="chest-footer">
                    Alcuni tesori meritano di essere scoperti lentamente.
                </p>

            </form>
        </div>
    `;

        ns.openModal(html, true);

        requestAnimationFrame(() => {
            const form = document.getElementById("form-chest");

            if (!form) return;

            form.addEventListener("submit", event => {
                event.preventDefault();

                const enteredCodes = [0, 1, 2].map(index =>
                    document
                        .getElementById(`chest-code-${index}`)
                        ?.value.trim().toUpperCase() || ""
                );

                const correct = CONFIG.codes.every((code, index) =>
                    enteredCodes[index] === code.toUpperCase()
                );

                if (!correct) {
                    const error = document.getElementById("chest-error");

                    if (error) {
                        error.textContent =
                            "I codici non sono corretti. Riprova!";
                    }

                    if (typeof ns.playChime === "function") {
                        ns.playChime(180, 0.15);
                    }

                    return;
                }

                setChestUnlocked(true);

                if (typeof ns.saveState === "function") {
                    ns.saveState();
                }

                if (typeof ns.playChime === "function") {
                    ns.playChime(880, 0.5);
                }

                ns.renderHub();

                showFinalLetter();
            });
        });
    }


    chestButton?.addEventListener("click", openChestModal);

    // --------------------------------------------------
    // LETTERA FINALE
    // --------------------------------------------------

    function showFinalLetter() {
        const letter = CONFIG.finalLetter;

        if (!letter) {
            console.error("[B612] CONFIG.finalLetter non definita.");
            return;
        }

        // Supporta anche una lettera definita direttamente come stringa.
        if (typeof letter === "string") {
            ns.openModal(letter, false);
            return;
        }

        const paragraphs = Array.isArray(letter.paragraphs)
            ? letter.paragraphs
                .map(paragraph => `<p>${escapeHTML(paragraph)}</p>`)
                .join("")
            : "";

        const html = `
            <div class="letter-paper">
                <h3>${escapeHTML(letter.title || "")}</h3>

                ${paragraphs}

                <p class="letter-signature">
                    ${escapeHTML(letter.signature || "")}
                </p>
            </div>
        `;

        ns.openModal(html, false);
    }

    // --------------------------------------------------
    // RESET PROGRESSI (PRESSIONE 2 SECONDI)
    // --------------------------------------------------

    let holdTimer = null;

    const HOLD_DURATION = 2000;

    function startHold() {
        if (!titleBadge || holdTimer) return;

        holdTimer = setTimeout(() => {
            holdTimer = null;

            const confirmed = window.confirm(
                "Vuoi davvero azzerare tutti i progressi? " +
                "Questa operazione non può essere annullata."
            );

            if (confirmed) {
                ns.resetState();
            }
        }, HOLD_DURATION);
    }

    function cancelHold() {
        if (holdTimer) {
            clearTimeout(holdTimer);
            holdTimer = null;
        }
    }

    if (titleBadge) {
        titleBadge.addEventListener("pointerdown", event => {
            if (event.button !== undefined && event.button !== 0) return;

            event.preventDefault();
            startHold();
        });

        titleBadge.addEventListener("pointerup", cancelHold);
        titleBadge.addEventListener("pointerleave", cancelHold);
        titleBadge.addEventListener("pointercancel", cancelHold);

        titleBadge.addEventListener("contextmenu", event => {
            event.preventDefault();
        });
    }

    // --------------------------------------------------
    // IMPOSTAZIONI
    // --------------------------------------------------

    function openSettingsModal() {

        ns.openModal(`
        <div class="settings-modal">

            <header class="modal-header">
                <h2 class="modal-title">Impostazioni</h2>

                <button class="close-btn"
                    onclick="window.B612.closeModal()">
                    ✕
                </button>
            </header>

            <div class="settings-intro">

                <span class="settings-symbol">⚙</span>

                <span class="settings-eyebrow">
                    Asteroide B-612
                </span>

                <p>
                    Gestisci i tuoi progressi e i tuoi ricordi.
                </p>

            </div>

            <div class="settings-danger-zone">

                <h3>Ripristina il viaggio</h3>

                <p>
                    Elimina i progressi, i frammenti raccolti
                    e le stelle aggiunte, tornando all'inizio
                    dell'avventura.
                </p>

                <button class="settings-reset-btn"
                    id="btn-reset-data">

                    Cancella tutti i dati

                </button>

            </div>

            <div class="settings-footer">
                Ogni viaggio ha un nuovo inizio.
            </div>

        </div>
    `, true);

        document.getElementById("btn-reset-data").onclick = () => {
            openResetConfirmation();
        };
    }

    function openResetConfirmation() {

        ns.openModal(`
        <div class="settings-modal">

            <header class="modal-header">
                <h2 class="modal-title">Conferma ripristino</h2>

                <button class="close-btn"
                    onclick="window.B612.closeModal()">
                    ✕
                </button>
            </header>

            <div class="settings-intro">

                <span class="settings-symbol">↺</span>

                <h3>Vuoi ricominciare il viaggio?</h3>

                <p>
                    Tutti i progressi e i ricordi aggiunti
                    verranno cancellati definitivamente.
                </p>

            </div>

            <div class="settings-confirm-actions">

                <button class="btn-secondary"
                    id="btn-cancel-reset">
                    Annulla
                </button>

                <button class="settings-reset-btn"
                    id="btn-confirm-reset">
                    Cancella tutto
                </button>

            </div>

        </div>
    `, true);

        document.getElementById("btn-cancel-reset").onclick = () => {
            openSettingsModal();
        };

        document.getElementById("btn-confirm-reset").onclick = () => {

            ns.resetState();

            ns.closeModal();

            location.reload();
        };
    }

    document.getElementById("btn-settings")
        ?.addEventListener("click", openSettingsModal);

    // --------------------------------------------------
    // INIZIALIZZAZIONE
    // --------------------------------------------------

    ns.renderHub();

    console.log("[B612] App inizializzata correttamente.");

})();
