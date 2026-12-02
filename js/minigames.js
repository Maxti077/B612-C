window.B612 = window.B612 || {};

(function (ns) {
    function unlockFragment(index) {
        if (!ns.state.fragments[index]) {
            ns.state.fragments[index] = ns.CONFIG.codes[index];
            ns.playChime(783.99, 0.5);
            ns.saveState();
        }
    }

    /* MINIGIOCO I: IL DESERTO */
    ns.openSheepGame = function () {
        let attempts = 0;
        const replies = [
            "Primo tentativo: prova a farne un altro disegno!",
            "Secondo tentativo: quasi ci siamo, riprova ancora una volta!",
            "Perfetto! Ecco la cassetta misteriosa."
        ];

        ns.openModal(`
      <div>
        <div class="modal-header">
          <h2 class="modal-title">I. Il Deserto</h2>
          <button class="close-btn" onclick="window.B612.closeModal()">✕</button>
        </div>
        <p id="sheep-prompt" style="margin:12px 0 0; font-size:0.9rem; color:var(--text-muted); line-height:1.4;">
          Disegna qualcosa sulla tela qui sotto!
        </p>
      </div>
      <div id="sheep-stage" style="flex:1; display:flex; flex-direction:column; justify-content:center;">
        <canvas id="sheep-canvas"></canvas>
      </div>
      <div id="sheep-controls" style="display:flex; gap:10px;">
        <button class="btn-secondary" id="sheep-clear">Cancella</button>
        <button class="btn-primary" id="sheep-submit">Consegna disegno</button>
      </div>
    `);

        const canvas = document.getElementById("sheep-canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        ctx.strokeStyle = "#2b2520";
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";

        let drawing = false;
        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };

        canvas.addEventListener("pointerdown", (e) => {
            drawing = true;
            const p = getPos(e);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
        });
        canvas.addEventListener("pointermove", (e) => {
            if (!drawing) return;
            const p = getPos(e);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
        });
        window.addEventListener("pointerup", () => { drawing = false; });

        document.getElementById("sheep-clear").onclick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        };

        document.getElementById("sheep-submit").onclick = () => {
            ns.playChime(440 + attempts * 110, 0.25);
            const promptEl = document.getElementById("sheep-prompt");
            promptEl.textContent = replies[attempts];
            promptEl.style.color = "var(--gold)";

            if (attempts < 2) {
                attempts++;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            } else {
                document.getElementById("sheep-stage").innerHTML = `
          <div id="box-tap" style="background:#18213e; border:1.5px solid var(--gold); border-radius:18px; padding:32px 18px; text-align:center; cursor:pointer;">
            <svg width="210" height="160" viewBox="0 0 200 150">
              <polygon points="30,50 100,25 170,50 100,75" fill="#d4a36a" stroke="#5e3e1c" stroke-width="2"/>
              <polygon points="30,50 100,75 100,130 30,105" fill="#b8844c" stroke="#5e3e1c" stroke-width="2"/>
              <polygon points="100,75 170,50 170,105 100,130" fill="#9c6b36" stroke="#5e3e1c" stroke-width="2"/>
              <circle cx="55" cy="82" r="4.5" fill="#2b1b0e"/>
              <circle cx="70" cy="88" r="4.5" fill="#2b1b0e"/>
              <circle cx="85" cy="94" r="4.5" fill="#2b1b0e"/>
            </svg>
            <div style="font-size:0.9rem; color:var(--gold); font-weight:600; margin-top:8px;">Tocca la cassetta per guardare dentro</div>
          </div>
        `;
                document.getElementById("sheep-controls").innerHTML = "";
                document.getElementById("box-tap").onclick = () => {
                    unlockFragment(0);
                    document.getElementById("sheep-stage").innerHTML = `
            <div style="text-align:center; padding:28px 16px; background:rgba(243,198,105,0.12); border:1px solid var(--gold); border-radius:16px;">
              <div style="font-size:0.85rem; color:var(--text-muted);">Hai trovato il Frammento #1</div>
              <div style="font-family:var(--font-serif); font-size:2rem; color:var(--gold); font-weight:700; margin:10px 0;">${ns.CONFIG.codes[0]}</div>
            </div>
          `;
                    document.getElementById("sheep-controls").innerHTML = `<button class="btn-primary" onclick="window.B612.closeModal()">Raccogli e torna all'Asteroide</button>`;
                };
            }
        };
    };

    /* MINIGIOCO II: I TRAMONTI */
    ns.openSunsetGame = function () {
        let step = 0;

        function renderStep() {
            const current = ns.CONFIG.sunsets[step];
            const [c1, c2, c3] = current.sky;
            document.documentElement.style.setProperty("--sky-top", c1);
            document.documentElement.style.setProperty("--sky-mid", c2);
            document.documentElement.style.setProperty("--sky-bottom", c3);

            const sunX = 70 + step * 52;
            const sunY = 65 + step * 32;
            const isLast = step === ns.CONFIG.sunsets.length - 1;

            if (isLast) unlockFragment(1);

            ns.openModal(`
        <div class="modal-header">
          <h2 class="modal-title">II. I Tramonti (${step + 1}/${ns.CONFIG.sunsets.length})</h2>
          <button class="close-btn" onclick="window.B612.closeModal()">✕</button>
        </div>
        <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:16px;">
          <div class="sunset-scene" style="background: linear-gradient(180deg, ${c1}, ${c2}, ${c3});">
            <svg width="100%" height="100%" viewBox="0 0 360 280">
              <circle cx="${sunX}" cy="${sunY}" r="26" fill="${isLast ? '#fff4d2' : '#ffcf6e'}" opacity="${isLast ? '0.18' : '0.95'}"/>
              <path d="M -20 280 Q 180 185 380 280 Z" fill="#12182b"/>
              <g transform="translate(${105 + step * 28}, 204)">
                <line x1="0" y1="0" x2="0" y2="26" stroke="#f3c669" stroke-width="2.6"/>
                <line x1="0" y1="13" x2="14" y2="13" stroke="#f3c669" stroke-width="2.6"/>
                <line x1="14" y1="13" x2="14" y2="26" stroke="#f3c669" stroke-width="2.6"/>
              </g>
            </svg>
          </div>
          <p style="margin:0; font-size:0.95rem; line-height:1.5; text-align:center; color:var(--text-main); padding:0 6px;">
            ${current.quote}
          </p>
        </div>
        <div>
          ${isLast
                    ? `<div style="text-align:center; padding:12px; margin-bottom:10px; background:rgba(243,198,105,0.12); border:1px solid var(--gold); border-radius:12px;">
                 <span style="font-size:0.82rem; color:var(--text-muted);">Frammento #2 sbloccato:</span>
                 <strong style="font-family:var(--font-serif); font-size:1.3rem; color:var(--gold); margin-left:6px;">${ns.CONFIG.codes[1]}</strong>
               </div>
               <button class="btn-primary" onclick="window.B612.closeModal()">Torna all'Asteroide</button>`
                    : `<button class="btn-primary" id="btn-move-chair">Sposta la sedia di qualche passo</button>`
                }
        </div>
      `);

            if (!isLast) {
                document.getElementById("btn-move-chair").onclick = () => {
                    step++;
                    ns.playChime(392 + step * 65, 0.3);
                    renderStep();
                };
            }
        }

        renderStep();
    };

    /* MINIGIOCO III: LA COSTELLAZIONE */
    ns.openStarsGame = function () {
        const nodes = [
            { x: 100, y: 215 }, { x: 122, y: 155 }, { x: 118, y: 115 }, { x: 146, y: 118 },
            { x: 154, y: 168 }, { x: 176, y: 205 }, { x: 208, y: 205 }, { x: 214, y: 148 },
            { x: 212, y: 108 }, { x: 236, y: 108 }, { x: 246, y: 165 }, { x: 264, y: 210 }
        ];
        let currentIdx = 0;

        ns.openModal(`
      <div>
        <div class="modal-header">
          <h2 class="modal-title">III. La Costellazione</h2>
          <button class="close-btn" onclick="window.B612.closeModal()">✕</button>
        </div>
        <p id="stars-hint" style="margin:12px 0 0; font-size:0.88rem; color:var(--text-muted); line-height:1.4;">
          Tocca in sequenza le stelle luminose per unire la costellazione.
        </p>
      </div>
      <div style="flex:1; display:flex; align-items:center;">
        <svg class="constellation-svg" id="constellation-svg" viewBox="0 0 360 300">
          <path d="M 35 245 Q 180 185 325 245" fill="none" stroke="rgba(243,198,105,0.35)" stroke-width="2"/>
          <polyline id="constellation-line" points="" fill="none" stroke="#f3c669" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <g id="constellation-stars"></g>
        </svg>
      </div>
      <div id="stars-footer" style="min-height:48px;"></div>
    `);

        const starsGroup = document.getElementById("constellation-stars");
        const polyline = document.getElementById("constellation-line");

        function drawConstellation() {
            const pts = nodes.slice(0, currentIdx).map(n => `${n.x},${n.y}`).join(" ");
            polyline.setAttribute("points", pts);

            starsGroup.innerHTML = nodes.map((n, i) => {
                const isDone = i < currentIdx;
                const isNext = i === currentIdx;
                return `
          <g class="star-node" data-idx="${i}" style="cursor:pointer;">
            <circle cx="${n.x}" cy="${n.y}" r="22" fill="transparent"/>
            ${isNext ? `<circle cx="${n.x}" cy="${n.y}" r="16" fill="rgba(243,198,105,0.25)"/>` : ""}
            <circle cx="${n.x}" cy="${n.y}" r="${isNext ? 7 : 5}" fill="${isDone || isNext ? '#f3c669' : '#6c7a9c'}"/>
          </g>
        `;
            }).join("");

            document.querySelectorAll(".star-node").forEach(el => {
                el.addEventListener("pointerdown", () => {
                    const idx = Number(el.dataset.idx);
                    if (idx === currentIdx) {
                        ns.playChime(440 + currentIdx * 45, 0.25);
                        currentIdx++;
                        drawConstellation();
                        if (currentIdx === nodes.length) {
                            unlockFragment(2);
                            document.getElementById("stars-hint").innerHTML = `<span style="color:var(--gold); font-weight:600;">Costellazione completata!</span>`;
                            document.getElementById("stars-footer").innerHTML = `
                <div style="text-align:center; padding:10px; margin-bottom:10px; background:rgba(243,198,105,0.12); border:1px solid var(--gold); border-radius:12px;">
                  <span style="font-size:0.8rem; color:var(--text-muted);">Frammento #3 sbloccato:</span>
                  <strong style="font-family:var(--font-serif); font-size:1.25rem; color:var(--gold); margin-left:6px;">${ns.CONFIG.codes[2]}</strong>
                </div>
                <button class="btn-primary" onclick="window.B612.closeModal()">Torna all'Asteroide</button>
              `;
                        }
                    }
                });
            });
        }

        drawConstellation();
    };
})(window.B612);