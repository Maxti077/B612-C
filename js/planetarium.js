
(() => {
    "use strict";

    const ns = window.B612 = window.B612 || {};
    const CONFIG = ns.CONFIG;

    const canvas = document.getElementById("planetarium-canvas");
    const screen = document.getElementById("planetarium-screen");
    const app = document.getElementById("app");

    const coordsElement = document.getElementById("celestial-coords");
    const cardElement = document.getElementById("planetarium-card");

    const btnArchive = document.getElementById("btn-archive");
    const btnBack = document.getElementById("btn-back-hub");
    const btnAddStar = document.getElementById("btn-open-add-star");

    if (!canvas || !screen || !CONFIG) {
        console.error("[B612] Planetarium: elementi necessari mancanti.");
        return;
    }

    const ctx = canvas.getContext("2d");

    const SETTINGS = {
        backgroundStars: 220,
        selectionRadius: 18,
        minStarDistance: 28,
        dragSensitivity: 0.005,
        pitchLimit: Math.PI / 2 - 0.08
    };

    let width = 0;
    let height = 0;
    let dpr = 1;

    // Rotazione della visuale: radianti.
    let yaw = 0;
    let pitch = 0;

    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    let selectedStar = null;
    let backgroundStars = [];
    let animationFrame = null;

    const clamp = (value, min, max) =>
        Math.max(min, Math.min(max, value));

    const random = (min, max) =>
        Math.random() * (max - min) + min;

    const toRadians = degrees => degrees * Math.PI / 180;

    const normalizeAngle = angle =>
        ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    let cloud = null;
    let cloudState = {stars: [], connected: false, synced: false};
    let entering = false;
    const cloudText = ns.TEXTS.cloud;
    const deletionText = {
        button: "Elimina stella",
        title: "Spegnere questa stella?",
        warning: "Il ricordo verrà eliminato definitivamente dal firmamento di entrambi.",
        cancel: "Annulla",
        confirm: "Elimina definitivamente",
        pending: "Eliminazione in corso…",
        success: "La stella è stata eliminata.",
        error: "Non è stato possibile confermare l'eliminazione. Controlla la connessione.",
        ...ns.TEXTS.cloud.deleteStar
    };
    let deletingStar = false;
    const loadCloud = () => import('./database.js?v=3');
    function getStars() { return cloudState.stars; }
    function updateCloud(state) {
        cloudState = state;
        const label = document.getElementById('cloud-status');
        if (label) label.textContent = state.error ? cloudText.connectionError : !state.connected ? (state.stars.length ? cloudText.offline : cloudText.syncing) : state.synced ? cloudText.online : cloudText.syncing;
        if (btnAddStar) btnAddStar.disabled = !state.connected || !state.synced;
        if (selectedStar) {
            const updated = state.stars.find(star => star.id === selectedStar.id);
            if (updated) selectStar(updated);
            else { selectedStar = null; cardElement?.classList.remove('visible'); if(cardElement) cardElement.innerHTML=''; }
        }
        if (state.error || !state.role) closePlanetarium();
        render();
    }

    function getStarName(star) {
        return star.title || ns.TEXTS.planetarium.fallback;
    }

    // --------------------------------------------------
    // GENERAZIONE STELLE DI SFONDO
    // --------------------------------------------------

    function generateBackgroundStars() {
        backgroundStars = [];

        for (let i = 0; i < SETTINGS.backgroundStars; i++) {
            backgroundStars.push({
                yaw: random(0, 360),
                pitch: Math.asin(random(-1, 1)) * 180 / Math.PI,
                radius: random(0.5, 1.8),
                alpha: random(0.25, 0.85),
                phase: random(0, Math.PI * 2)
            });
        }
    }

    // --------------------------------------------------
    // PROIEZIONE 3D -> 2D
    // Le coordinate delle stelle sono in gradi.
    // La visuale è gestita in radianti.
    // --------------------------------------------------

    function projectPoint(pointYaw, pointPitch) {
        const pointYawRad = toRadians(pointYaw);
        const pointPitchRad = toRadians(pointPitch);

        const relativeYaw = normalizeAngle(
            pointYawRad - yaw + Math.PI
        ) - Math.PI;

        const relativePitch = pointPitchRad - pitch;

        const x3d =
            Math.cos(relativePitch) * Math.sin(relativeYaw);

        const y3d =
            Math.sin(relativePitch);

        const z3d =
            Math.cos(relativePitch) * Math.cos(relativeYaw);

        if (z3d <= 0.01) return null;

        const focalLength = Math.min(width, height) * 0.85;

        return {
            x: width / 2 + x3d * focalLength / z3d,
            y: height / 2 - y3d * focalLength / z3d,
            depth: z3d
        };
    }

    // --------------------------------------------------
    // RESIZE CANVAS
    // --------------------------------------------------

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = rect.width;
        height = rect.height;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        render();
    }

    // --------------------------------------------------
    // DISEGNO SFONDO
    // --------------------------------------------------

    function drawBackground() {
        const gradient = ctx.createRadialGradient(
            width / 2,
            height / 2,
            0,
            width / 2,
            height / 2,
            Math.max(width, height) * 0.8
        );

        gradient.addColorStop(0, "#111b36");
        gradient.addColorStop(0.6, "#080f20");
        gradient.addColorStop(1, "#030713");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        backgroundStars.forEach(star => {
            const position = projectPoint(star.yaw, star.pitch);

            if (!position) return;

            const twinkle =
                0.75 + Math.sin(Date.now() * 0.001 + star.phase) * 0.25;

            ctx.globalAlpha = star.alpha * twinkle;
            ctx.fillStyle = "#dce8ff";

            ctx.beginPath();
            ctx.arc(
                position.x,
                position.y,
                star.radius,
                0,
                Math.PI * 2
            );
            ctx.fill();
        });

        ctx.globalAlpha = 1;
    }

    // --------------------------------------------------
    // LINEE DELLE COSTELLAZIONI
    // --------------------------------------------------


    function drawConstellationLines() {
        const stars = getStars();

        if (stars.length < 2) return;

        // Converte le coordinate sferiche in un vettore 3D.
        function toVector(star) {
            const yaw = toRadians(star.yaw);
            const pitch = toRadians(star.pitch);

            return {
                x: Math.cos(pitch) * Math.sin(yaw),
                y: Math.sin(pitch),
                z: Math.cos(pitch) * Math.cos(yaw)
            };
        }

        // Interpolazione sferica tra due stelle (SLERP).
        function interpolate(a, b, t) {
            const dot = clamp(
                a.x * b.x + a.y * b.y + a.z * b.z,
                -1,
                1
            );

            const angle = Math.acos(dot);
            const sinAngle = Math.sin(angle);

            if (sinAngle < 0.0001) {
                return {
                    x: a.x + (b.x - a.x) * t,
                    y: a.y + (b.y - a.y) * t,
                    z: a.z + (b.z - a.z) * t
                };
            }

            const weightA = Math.sin((1 - t) * angle) / sinAngle;
            const weightB = Math.sin(t * angle) / sinAngle;

            return {
                x: a.x * weightA + b.x * weightB,
                y: a.y * weightA + b.y * weightB,
                z: a.z * weightA + b.z * weightB
            };
        }

        ctx.save();

        ctx.strokeStyle = "rgba(151, 185, 255, 0.35)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 5]);

        // Evita che le linee si estendano eccessivamente
        // vicino all'orizzonte della visuale.
        const visibilityLimit = 0.08;

        // Numero di campioni per ogni collegamento.
        const segments = 64;

        for (let i = 1; i < stars.length; i++) {
            const start = toVector(stars[i - 1]);
            const end = toVector(stars[i]);

            const angle = Math.acos(clamp(
                start.x * end.x +
                start.y * end.y +
                start.z * end.z,
                -1,
                1
            ));

            // Due stelle quasi sovrapposte non richiedono una linea.
            if (angle < 0.001) continue;

            ctx.beginPath();

            let drawing = false;

            for (let j = 0; j <= segments; j++) {
                const t = j / segments;
                const point = interpolate(start, end, t);

                // Il punto deve trovarsi davanti alla visuale.
                const yaw = Math.atan2(point.x, point.z);
                const pitch = Math.asin(clamp(point.y, -1, 1));

                const relativeYaw = normalizeAngle(
                    yaw - yaw + Math.PI
                ) - Math.PI;

                // Proiezione tramite la funzione già esistente.
                const pointYaw = Math.atan2(point.x, point.z) * 180 / Math.PI;
                const pointPitch = Math.asin(
                    clamp(point.y, -1, 1)
                ) * 180 / Math.PI;

                const position = projectPoint(pointYaw, pointPitch);

                if (!position || position.depth <= visibilityLimit) {
                    drawing = false;
                    continue;
                }

                if (!drawing) {
                    ctx.moveTo(position.x, position.y);
                    drawing = true;
                } else {
                    ctx.lineTo(position.x, position.y);
                }
            }

            ctx.stroke();
        }

        ctx.restore();
    }


    // --------------------------------------------------
    // DISEGNO STELLE IMPORTANTI
    // --------------------------------------------------

    function drawImportantStars() {
        getStars().forEach(star => {
            const position = projectPoint(star.yaw, star.pitch);

            if (!position) return;

            const isSelected = selectedStar === star;
            const radius = isSelected ? 5 : 3.2;

            const glow = ctx.createRadialGradient(
                position.x,
                position.y,
                0,
                position.x,
                position.y,
                isSelected ? 24 : 15
            );

            glow.addColorStop(0, "rgba(255, 235, 190, 0.35)");
            glow.addColorStop(1, "rgba(255, 235, 190, 0)");

            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(position.x, position.y, 24, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = isSelected ? "#fff0bc" : "#f5e8c9";

            ctx.beginPath();
            ctx.arc(
                position.x,
                position.y,
                radius,
                0,
                Math.PI * 2
            );
            ctx.fill();

            if (isSelected) {
                ctx.font = "12px sans-serif";
                ctx.fillStyle = "#ffffff";
                ctx.textAlign = "center";

                ctx.fillText(
                    getStarName(star),
                    position.x,
                    position.y - 17
                );
            }
        });
    }

    // --------------------------------------------------
    // RENDER PRINCIPALE
    // --------------------------------------------------

    function render() {
        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        drawBackground();
        drawConstellationLines();
        drawImportantStars();
    }

    // --------------------------------------------------
    // SELEZIONE STELLE
    // --------------------------------------------------

    function selectStar(star) {
        selectedStar = star;

        if (cardElement) {
            cardElement.innerHTML = `
                <div class="star-detail-card">
                    <span class="star-date">
                        ${escapeHTML(star.dateLabel || "")}
                    </span>

                    <h3 class="star-title">
                        ${escapeHTML(getStarName(star))}
                    </h3>

                    <p class="star-desc">
                        ${escapeHTML(star.desc || "")}
                    </p>
                    ${star.authorUid && cloud?.author(star.authorUid) ? `<p class="cloud-author">${escapeHTML(cloud.author(star.authorUid) === "principe" ? cloudText.authorPrincipe : cloudText.authorVolpe)}</p>` : ""}
                    <button type="button" class="settings-reset-btn" id="delete-selected-star"
                        style="margin-top:12px;padding:8px 12px;width:auto;align-self:flex-end;font-size:.75rem;"
                        ${!cloudState.connected || !cloudState.synced || deletingStar ? 'disabled' : ''}>
                        ${escapeHTML(deletionText.button)}
                    </button>
                </div>
            `;

            cardElement.querySelector('#delete-selected-star')?.addEventListener('click', () => openDeleteStarModal(star.id));
            cardElement.classList.add("visible");
        }

        if (coordsElement) {
            coordsElement.textContent =
                `YAW ${Number(star.yaw).toFixed(1)}° · ` +
                `PITCH ${Number(star.pitch).toFixed(1)}°`;
        }

        render();
    }

    function openDeleteStarModal(id) {
        const star = getStars().find(item => item.id === id);
        if (!star || !cloudState.connected || !cloudState.synced || deletingStar) return;
        const e = escapeHTML;
        ns.openModal(`
            <div class="settings-modal" id="delete-star-modal">
                <header class="modal-header">
                    <h2 class="modal-title">${e(deletionText.title)}</h2>
                    <button type="button" class="close-btn" id="delete-star-close" aria-label="${e(deletionText.cancel)}">✕</button>
                </header>
                <div class="settings-danger-zone">
                    <h3>${e(getStarName(star))}</h3>
                    <p>${e(star.dateLabel || '')}</p>
                    <p>${e(deletionText.warning)}</p>
                </div>
                <p id="delete-star-status" role="status" style="font-size:.82rem;color:var(--text-muted);margin:0"></p>
                <div class="settings-confirm-actions">
                    <button type="button" class="btn-secondary" id="delete-star-cancel">${e(deletionText.cancel)}</button>
                    <button type="button" class="settings-reset-btn" id="delete-star-confirm">${e(deletionText.confirm)}</button>
                </div>
            </div>`, true);
        const modal = document.getElementById('delete-star-modal');
        const confirm = modal.querySelector('#delete-star-confirm');
        const cancel = modal.querySelector('#delete-star-cancel');
        const close = modal.querySelector('#delete-star-close');
        const message = modal.querySelector('#delete-star-status');
        const isOpen = () => modal.isConnected && document.getElementById('modal-overlay').classList.contains('open');
        cancel.onclick = close.onclick = () => ns.closeModal();
        confirm.onclick = async () => {
            if (deletingStar) return;
            if (!cloudState.connected || !cloudState.synced) { message.textContent = deletionText.error; return; }
            deletingStar = true;
            confirm.disabled = cancel.disabled = close.disabled = true;
            message.textContent = deletionText.pending;
            try {
                await cloud.deleteStar(id);
                if (selectedStar?.id === id) {
                    selectedStar = null;
                    if (cardElement) { cardElement.innerHTML = ''; cardElement.classList.remove('visible'); }
                    render();
                }
                if (isOpen()) {
                    message.textContent = deletionText.success;
                    confirm.hidden = true;
                    cancel.textContent = deletionText.cancel;
                }
            } catch (error) {
                console.error('[B612] deleteStar:', error);
                if (isOpen()) message.textContent = deletionText.error;
            } finally {
                deletingStar = false;
                confirm.disabled = cancel.disabled = close.disabled = false;
                if (selectedStar) selectStar(selectedStar);
            }
        };
    }

    function findStarAt(x, y) {
        let closest = null;
        let closestDistance = SETTINGS.selectionRadius;

        getStars().forEach(star => {
            const position = projectPoint(star.yaw, star.pitch);

            if (!position) return;

            const distance = Math.hypot(
                position.x - x,
                position.y - y
            );

            if (distance < closestDistance) {
                closest = star;
                closestDistance = distance;
            }
        });

        return closest;
    }

    // --------------------------------------------------
    // MOUSE E TOUCH
    // --------------------------------------------------

    function pointerDown(event) {
        if (!screen.classList.contains("active")) return;

        dragging = true;
        moved = false;

        lastX = event.clientX;
        lastY = event.clientY;

        canvas.setPointerCapture?.(event.pointerId);
    }

    function pointerMove(event) {
        if (!dragging) return;

        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;

        if (Math.abs(dx) + Math.abs(dy) > 3) {
            moved = true;
        }

        yaw -= dx * SETTINGS.dragSensitivity;

        pitch = clamp(
            pitch + dy * SETTINGS.dragSensitivity,
            -SETTINGS.pitchLimit,
            SETTINGS.pitchLimit
        );

        lastX = event.clientX;
        lastY = event.clientY;

        render();
    }

    function pointerUp(event) {
        if (!dragging) return;

        dragging = false;

        if (!moved) {
            const rect = canvas.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const star = findStarAt(x, y);

            if (star) {
                selectStar(star);
            }
        }

        if (canvas.hasPointerCapture?.(event.pointerId)) {
            canvas.releasePointerCapture(event.pointerId);
        }
    }

    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);

    canvas.addEventListener("pointercancel", () => {
        dragging = false;
    });

    canvas.style.touchAction = "none";

    // --------------------------------------------------
    // APERTURA E CHIUSURA PLANETARIO
    // --------------------------------------------------

    async function openPlanetarium() {
        if (!app || !screen) return;

        const unlocked = ns.state?.unlocked;

        const canEnter =
            typeof unlocked === "boolean"
                ? unlocked
                : Array.isArray(unlocked)
                    ? unlocked.includes("chest")
                    : Boolean(unlocked?.chest);

        if (!canEnter || entering) return;
        entering = true;
        const e = ns.escapeText;
        ns.openModal(`<div class="cloud-login" id="cloud-loading"><button class="close-btn" onclick="window.B612.closeModal()">✕</button><p>${e(cloudText.loading)}</p></div>`, true);
        try {
            cloud = await loadCloud();
            const role = await cloud.session();
            if (!document.getElementById('cloud-loading') || !document.getElementById('modal-overlay').classList.contains('open')) return;
            if (!role) { showCloudLogin(); return; }
            await cloud.start(updateCloud);
            ns.closeModal();
            enterSky();
        } catch (error) {
            if (document.getElementById('cloud-loading')) document.getElementById('cloud-loading').innerHTML = `<button class="close-btn" onclick="window.B612.closeModal()">✕</button><p>${e(cloudText.connectionError)}</p>`;
            console.error('[B612] Firebase:', error);
        } finally { entering = false; }
    }

    function showCloudLogin() {
        const e = ns.escapeText;
        ns.openModal(`<div class="cloud-login"><header class="modal-header"><h2 class="modal-title">${e(cloudText.title)}</h2><button class="close-btn" onclick="window.B612.closeModal()">✕</button></header><p>${e(cloudText.intro)}</p>
        <form id="cloud-login-form" class="add-star-form"><div class="cloud-roles"><label><input type="radio" name="role" value="principe" required><span>♛<br>${e(cloudText.principe)}</span></label><label><input type="radio" name="role" value="volpe" required><span>✦<br>${e(cloudText.volpe)}</span></label></div>
        <div class="add-star-field"><label for="cloud-password">${e(cloudText.password)}</label><input id="cloud-password" name="password" type="password" autocomplete="current-password" required></div><p id="cloud-login-error" role="alert"></p><button class="btn-primary" type="submit">${e(cloudText.enter)}</button></form></div>`,true);
        const form=document.getElementById('cloud-login-form');
        form.onsubmit=async event=>{
            event.preventDefault(); const data=new FormData(form), button=form.querySelector('button'); button.disabled=true;
            try {
                await cloud.login(data.get('role'),data.get('password'));
                form.reset();
                if (!form.isConnected || !document.getElementById('modal-overlay').classList.contains('open')) return;
                await cloud.start(updateCloud); ns.closeModal(); enterSky();
            } catch { if(form.isConnected) document.getElementById('cloud-login-error').textContent=cloudText.loginError; }
            finally { button.disabled=false; }
        };
    }

    function enterSky() {

        app.classList.add("hidden-view");
        screen.classList.add("active");

        requestAnimationFrame(() => {
            resizeCanvas();
        });

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        function animate() {
            if (!screen.classList.contains("active")) {
                animationFrame = null;
                return;
            }

            render();
            animationFrame = requestAnimationFrame(animate);
        }

        animate();
    }

    function closePlanetarium() {
        if (!app || !screen) return;

        screen.classList.remove("active");
        app.classList.remove("hidden-view");

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    }

    btnArchive?.addEventListener("click", openPlanetarium);
    btnBack?.addEventListener("click", closePlanetarium);
    document.getElementById('cloud-logout')?.addEventListener('click', async () => {
        try { await cloud?.logout(); closePlanetarium(); } catch { alert(cloudText.connectionError); }
    });

    // --------------------------------------------------
    // DISTANZA ANGOLARE TRA DUE STELLE
    // --------------------------------------------------

    function angularDistance(a, b) {
        const yawA = toRadians(a.yaw);
        const pitchA = toRadians(a.pitch);

        const yawB = toRadians(b.yaw);
        const pitchB = toRadians(b.pitch);

        const cosDistance =
            Math.sin(pitchA) * Math.sin(pitchB) +
            Math.cos(pitchA) * Math.cos(pitchB) *
            Math.cos(yawA - yawB);

        return Math.acos(clamp(cosDistance, -1, 1));
    }

    // --------------------------------------------------
    // POSIZIONE AUTOMATICA PER NUOVE STELLE
    // --------------------------------------------------

    function findAvailablePosition() {
        const existingStars = getStars();

        const minimumDistance =
            toRadians(SETTINGS.minStarDistance);

        let bestPosition = null;
        let bestDistance = -1;

        for (let i = 0; i < 300; i++) {
            const candidate = {
                yaw: random(0, 360),
                pitch: Math.asin(random(-1, 1)) * 180 / Math.PI
            };

            let nearestDistance = Infinity;

            existingStars.forEach(star => {
                const distance = angularDistance(candidate, star);
                nearestDistance = Math.min(nearestDistance, distance);
            });

            if (nearestDistance > bestDistance) {
                bestDistance = nearestDistance;
                bestPosition = candidate;
            }

            if (nearestDistance >= minimumDistance) {
                return candidate;
            }
        }

        return bestPosition || {
            yaw: random(0, 360),
            pitch: random(-30, 30)
        };
    }

    // --------------------------------------------------
    // MODALE AGGIUNTA STELLA
    // --------------------------------------------------


    function openAddStarModal() {
        if (typeof ns.openModal !== "function" || !cloudState.connected || !cloudState.synced) return;

        const html = `
        <div class="add-star-modal">

            <div class="add-star-header">
                <button
                    type="button"
                    class="add-star-close"
                    onclick="window.B612.closeModal()"
                    aria-label="${ns.escapeText(ns.TEXTS.planetarium.close)}"
                >✕</button>

                <div class="add-star-icon">
                    <svg viewBox="0 0 48 48" fill="none">
                        <path d="M24 3L29.5 18.5L45 24L29.5 29.5L24 45L18.5 29.5L3 24L18.5 18.5L24 3Z"
                            fill="currentColor"/>
                        <circle cx="37" cy="9" r="2" fill="currentColor"/>
                        <circle cx="9" cy="38" r="1.5" fill="currentColor"/>
                    </svg>
                </div>

                <span class="add-star-eyebrow">${ns.escapeText(ns.TEXTS.planetarium.eyebrow)}</span>
                <h2>${ns.escapeText(ns.TEXTS.planetarium.title)}</h2>

                <p class="add-star-description">
                    ${ns.escapeText(ns.TEXTS.planetarium.introduction)}
                </p>
            </div>

            <form id="form-add-star" class="add-star-form">

                <div class="add-star-field">
                    <label for="star-date">
                        <span class="field-number">01</span>
                        ${ns.escapeText(ns.TEXTS.planetarium.dateQuestion)}
                    </label>
                    <input
                        type="date"
                        id="star-date"
                        name="date"
                        required
                    >
                </div>

                <div class="add-star-field">
                    <label for="star-title">
                        <span class="field-number">02</span>
                        ${ns.escapeText(ns.TEXTS.planetarium.titleQuestion)}
                    </label>
                    <input
                        type="text"
                        id="star-title"
                        name="title"
                        placeholder="${ns.escapeText(ns.TEXTS.planetarium.titlePlaceholder)}"
                        maxlength="60"
                        required
                    >
                </div>

                <div class="add-star-field">
                    <label for="star-desc">
                        <span class="field-number">03</span>
                        ${ns.escapeText(ns.TEXTS.planetarium.descriptionQuestion)}
                    </label>
                    <textarea
                        id="star-desc"
                        name="desc"
                        placeholder="${ns.escapeText(ns.TEXTS.planetarium.descriptionPlaceholder)}"
                        maxlength="300"
                        rows="4"
                        required
                    ></textarea>
                    <span class="add-star-hint">
                        ${ns.escapeText(ns.TEXTS.planetarium.hint)}
                    </span>
                </div>

                <p id="cloud-save-status" role="status"></p>
                <button type="submit" class="add-star-submit">
                    <span>✦</span>
                    ${ns.escapeText(ns.TEXTS.planetarium.submit)}
                </button>

            </form>
        </div>
    `;

        ns.openModal(html, true);

        requestAnimationFrame(() => {
            const form = document.getElementById("form-add-star");

            if (!form) return;

            form.addEventListener("submit", async event => {
                event.preventDefault();

                const formData = new FormData(form);

                const date = formData.get("date");
                const title = String(formData.get("title") || "").trim();
                const desc = String(formData.get("desc") || "").trim();

                if (!date || !title || !desc) return;

                const position = findAvailablePosition();
                const dateObject = new Date(`${date}T12:00:00`);

                const dateLabel = dateObject.toLocaleDateString(
                    "it-IT",
                    {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    }
                );

                const newStar = {
                    yaw: position.yaw,
                    pitch: position.pitch,
                    rawDate: date,
                    dateLabel,
                    title,
                    desc
                };

                const submit = form.querySelector('button[type="submit"]');
                const message = form.querySelector('#cloud-save-status');
                submit.disabled = true; message.textContent = cloudText.saving;
                let saved;
                try { saved = await cloud.addStar(newStar); }
                catch { message.textContent = cloudText.saveError; submit.disabled=false; return; }
                if (!form.isConnected || !document.getElementById('modal-overlay').classList.contains('open')) return;

                if (typeof ns.playChime === "function") {
                    ns.playChime(660, 0.3);
                }

                if (typeof ns.closeModal === "function") {
                    ns.closeModal();
                }

                selectStar(saved);
            });
        });
    }


    btnAddStar?.addEventListener("click", openAddStarModal);

    // --------------------------------------------------
    // INIZIALIZZAZIONE
    // --------------------------------------------------

    generateBackgroundStars();

    window.addEventListener("resize", resizeCanvas);

    ns.planetarium = {
        open: openPlanetarium,
        close: closePlanetarium,
        render,
        selectStar,
        resize: resizeCanvas
    };

})();
