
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
                    ns.TEXTS.hub.codeObtained.replace("{number}", index + 1)
                );
            } else {
                slot.textContent = "?";
                slot.setAttribute(
                    "aria-label",
                    ns.TEXTS.hub.codeMissing.replace("{number}", index + 1)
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
                    ? ns.TEXTS.hub.questCompleted.replace("{number}", index + 1)
                    : ns.TEXTS.hub.quest.replace("{number}", index + 1)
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
                ? ns.TEXTS.hub.chestOpen
                : ready
                    ? ns.TEXTS.hub.chestReady
                    : ns.TEXTS.hub.chestLocked
        );

        if (chestLabel) {
            chestLabel.textContent = unlocked
                ? ns.TEXTS.hub.chestOpened
                : ns.TEXTS.hub.chestProgress.replace("{count}", completedCount);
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
            setFoxDialogue(ns.TEXTS.hub.unlocked);
        } else if (allQuestsCompleted()) {
            setFoxDialogue(ns.TEXTS.hub.allCompleted);
        } else {
            const completed = CONFIG.codes.filter((_, index) =>
                isQuestCompleted(index)
            ).length;

            if (completed === 0) {
                setFoxDialogue(ns.TEXTS.hub.welcome);
            } else {
                setFoxDialogue(ns.TEXTS.hub.progress.replace("{count}", completed));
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
                ns.TEXTS.hub.alreadyCompleted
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
            setFoxDialogue(ns.TEXTS.hub.needFragments);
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
                    aria-label="${ns.escapeText(ns.TEXTS.chest.close)}"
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

                <span class="chest-eyebrow">${ns.escapeText(ns.TEXTS.chest.eyebrow)}</span>
                <h2>${ns.escapeText(ns.TEXTS.chest.title)}</h2>

                <p class="chest-intro">
                    ${ns.escapeText(ns.TEXTS.chest.introduction)}
                </p>
            </div>

            <form id="form-chest" class="chest-form">

                <div class="chest-instruction">
                    <span class="chest-instruction-icon">✦</span>
                    <span>${ns.escapeText(ns.TEXTS.chest.instruction)}</span>
                </div>

                <div class="chest-code-field">
                    <div class="chest-code-number">01</div>
                    <div class="chest-code-content">
                        <label for="chest-code-0">${ns.escapeText(ns.TEXTS.chest.first)}</label>
                        <input
                            type="text"
                            id="chest-code-0"
                            placeholder="${ns.escapeText(ns.TEXTS.chest.firstPlaceholder)}"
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
                        <label for="chest-code-1">${ns.escapeText(ns.TEXTS.chest.second)}</label>
                        <input
                            type="text"
                            id="chest-code-1"
                            placeholder="${ns.escapeText(ns.TEXTS.chest.secondPlaceholder)}"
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
                        <label for="chest-code-2">${ns.escapeText(ns.TEXTS.chest.third)}</label>
                        <input
                            type="text"
                            id="chest-code-2"
                            placeholder="${ns.escapeText(ns.TEXTS.chest.thirdPlaceholder)}"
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
                    ${ns.escapeText(ns.TEXTS.hub.chestOpen)}
                    <span>✦</span>
                </button>

                <p class="chest-footer">
                    ${ns.escapeText(ns.TEXTS.chest.footer)}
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
                            ns.TEXTS.chest.error;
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
                ns.TEXTS.settings.holdConfirm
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
                <h2 class="modal-title">${ns.escapeText(ns.TEXTS.settings.title)}</h2>

                <button class="close-btn"
                    onclick="window.B612.closeModal()">
                    ✕
                </button>
            </header>

            <div class="settings-intro">

                <span class="settings-symbol">⚙</span>

                <span class="settings-eyebrow">
                    ${ns.escapeText(ns.TEXTS.settings.eyebrow)}
                </span>

                <p>
                    ${ns.escapeText(ns.TEXTS.settings.introduction)}
                </p>

            </div>

            <div class="settings-danger-zone">

                <h3>${ns.escapeText(ns.TEXTS.settings.resetTitle)}</h3>

                <p>
                    ${ns.escapeText(ns.TEXTS.settings.resetDescription)}
                </p>

                <button class="settings-reset-btn"
                    id="btn-reset-data">

                    ${ns.escapeText(ns.TEXTS.settings.resetButton)}

                </button>

            </div>

            <div class="settings-footer">
                ${ns.escapeText(ns.TEXTS.settings.footer)}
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
                <h2 class="modal-title">${ns.escapeText(ns.TEXTS.settings.confirmTitle)}</h2>

                <button class="close-btn"
                    onclick="window.B612.closeModal()">
                    ✕
                </button>
            </header>

            <div class="settings-intro">

                <span class="settings-symbol">↺</span>

                <h3>${ns.escapeText(ns.TEXTS.settings.confirmQuestion)}</h3>

                <p>
                    ${ns.escapeText(ns.TEXTS.settings.confirmDescription)}
                </p>

            </div>

            <div class="settings-confirm-actions">

                <button class="btn-secondary"
                    id="btn-cancel-reset">
                    ${ns.escapeText(ns.TEXTS.settings.cancel)}
                </button>

                <button class="settings-reset-btn"
                    id="btn-confirm-reset">
                    ${ns.escapeText(ns.TEXTS.settings.confirm)}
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
