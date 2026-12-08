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

    // CONFIGURAZIONE DELLA DIFFICOLTÀ

    const SETTINGS = {
      width: 320,
      height: 260,
      tolerance: 14,
      minCoverage: 0.80,
      minAccuracy: 0.80,
      sampleDistance: 3
    };

    // TRACCE DEI DISEGNI
    // Ogni stringa rappresenta un tracciato SVG.

    const drawings = [
      {
        title: "La pecora malata",
        prompt: "Mi disegni una pecora?",
        reply: "No! Questa pecora è già molto malata. Fanne un'altra.",

        paths: [
          // Dorso e coda
          `M65 72
             Q58 49 69 44
             Q81 43 88 64
             Q100 50 112 57
             Q122 48 132 55
             Q143 45 154 54
             Q166 48 179 60`,

          // Zampa posteriore sinistra
          `M70 73
             Q53 89 54 109
             L44 151
             Q37 179 48 184
             Q60 186 67 162
             L81 119
             Q84 109 88 103`,

          // Contorno inferiore del corpo
          `M88 103
             Q99 112 103 124
             Q119 137 140 130
             Q148 143 162 133
             Q177 145 190 135
             Q210 136 218 110`,

          // Zampa posteriore interna
          `M105 121
             Q93 133 102 145
             Q109 153 115 143
             L119 126`,

          // Prima zampa anteriore
          `M132 133
             Q145 145 138 163
             L125 199
             Q115 221 127 218
             Q145 201 152 184
             Q166 155 152 137`,

          // Seconda zampa anteriore
          `M193 135
             Q184 150 193 166
             Q200 178 195 194
             Q190 211 204 226
             Q217 231 218 217
             Q209 205 216 185
             Q229 154 211 137`,

          // Lana della testa
          `M169 73
             Q155 60 167 49
             Q175 39 186 43
             Q200 31 208 40
             Q222 31 232 44
             Q246 42 248 57
             Q252 68 242 80`,

          // Orecchio sinistro
          `M171 75
             Q150 68 143 83
             Q155 88 173 82`,

          // Orecchio destro
          `M247 57
             Q270 42 278 56
             Q271 69 250 65`,

          // Muso
          `M171 79
             Q175 94 189 105
             Q198 126 211 120
             Q231 119 231 95
             L241 79`,

          // Bocca
          `M204 102 Q211 113 219 101`,

          // Occhi
          `M187 78 a4 4 0 1 0 0.1 0`,
          `M220 78 a4 4 0 1 0 0.1 0`,

          // Dettagli della fronte
          `M204 59 l1 7`,
          `M211 59 l1 7`
        ]
      },

      {
        title: "L'ariete",
        prompt: "Prova a disegnarmene un'altra.",
        reply: "Lo vedi anche tu che non è una pecora. È un ariete. Ha le corna...",

        paths: [
          // Dorso e coda
          `M112 92
             Q119 69 133 80
             Q140 65 152 78
             Q163 66 174 79
             Q188 69 199 84
             Q211 74 223 87
             Q235 76 245 91
             L253 76
             Q241 63 254 56
             Q270 50 273 62
             Q268 77 259 87`,

          // Contorno inferiore del corpo
          `M112 126
             Q103 143 116 153
             Q125 169 143 157
             Q157 171 170 158
             Q183 166 193 149
             Q210 160 219 143
             Q236 151 242 128`,

          // Zampa posteriore
          `M259 87
             Q266 113 258 130
             Q266 150 257 164
             Q262 184 250 187
             Q239 179 243 161
             L235 139`,

          // Zampa anteriore sinistra
          `M120 151
             Q112 163 101 171
             Q102 184 87 189
             Q87 201 74 205
             Q75 218 61 223
             Q55 214 63 204
             Q58 190 72 181
             Q69 169 85 160
             Q83 151 101 143`,

          // Zampa anteriore destra
          `M174 158
             Q162 177 177 188
             Q168 203 181 217
             Q193 232 202 220
             Q207 211 196 201
             Q201 189 191 180
             L194 155`,

          // Zampa posteriore interna
          `M218 147
             Q209 161 215 174
             Q224 183 230 172
             L225 151`,

          // Lana della testa
          `M74 91
             Q62 79 73 65
             Q66 52 82 48
             Q87 35 101 42
             Q110 30 121 41
             Q135 31 143 45
             Q158 45 155 61
             Q169 72 150 85`,

          // Corno sinistro
          `M86 46
             Q85 28 75 22
             Q65 14 67 28
             L73 37`,

          // Corno destro
          `M133 42
             Q132 20 147 16
             Q158 13 154 24
             Q143 24 141 43`,

          // Orecchie
          `M69 79
             Q47 68 31 82
             Q24 92 44 91
             L65 87`,

          `M155 72
             Q180 62 191 76
             Q179 82 158 80`,

          // Muso
          `M69 90
             Q75 107 88 120
             Q96 135 107 126
             Q127 117 141 97
             L149 86`,

          // Occhi
          `M91 83 a4 5 0 1 0 0.1 0`,
          `M128 81 a4 5 0 1 0 0.1 0`,

          // Naso e bocca
          `M101 110 l11 -2 l-5 7 Z`,
          `M107 115 l-1 6`
        ]
      },

      {
        title: "La pecora vecchia",
        prompt: "Forse questa volta sarà quella giusta...",
        reply: "Questa è troppo vecchia. Voglio una pecora che viva a lungo.",

        paths: [
          // Coda
          `M61 94
             Q44 84 47 69
             Q30 72 29 56
             Q30 43 45 44
             Q62 37 71 52
             Q83 68 73 86`,

          // Dorso
          `M71 86
             Q88 67 101 77
             Q114 63 126 76
             Q138 66 150 77
             Q164 65 177 80
             Q190 70 202 84`,

          // Contorno inferiore del corpo
          `M69 91
             Q57 110 67 124
             Q64 137 80 144
             Q86 154 105 145
             Q118 159 132 149
             Q145 162 160 152
             Q175 163 190 149
             Q205 160 219 147
             L222 130`,

          // Zampa posteriore
          `M66 110
             Q53 126 59 141
             Q47 157 55 171
             Q42 185 50 193
             Q63 190 72 174
             Q83 163 77 145`,

          // Zampa posteriore interna
          `M95 147
             Q86 160 92 176
             Q99 191 105 181
             L113 153`,

          // Prima zampa anteriore
          `M126 152
             Q115 166 125 181
             Q117 198 107 208
             Q99 224 112 225
             Q129 218 136 202
             Q152 182 143 157`,

          // Seconda zampa anteriore
          `M192 153
             Q186 169 201 183
             Q205 199 218 203
             Q215 216 232 225
             Q244 229 242 217
             Q230 206 232 194
             Q224 176 211 163
             L212 150`,

          // Lana della testa
          `M194 91
             Q189 78 202 67
             Q199 53 214 51
             Q224 39 237 49
             Q250 40 259 51
             Q277 48 278 65
             Q291 74 280 88`,

          // Orecchio sinistro
          `M199 87
             Q181 71 163 78
             Q171 90 197 94`,

          // Orecchio destro
          `M279 80
             Q303 69 312 78
             Q303 88 279 91`,

          // Muso
          `M200 94
             Q206 116 225 128
             Q242 141 257 126
             Q271 113 279 91`,

          // Occhi
          `M217 88 a4 4 0 1 0 0.1 0`,
          `M253 88 a4 4 0 1 0 0.1 0`,

          // Naso e bocca
          `M232 116 l12 0 l-6 7 Z`,
          `M238 123 l0 6`,
          `M231 129 Q238 133 245 128`,

          // Dettagli della fronte
          `M234 64 l0 7`,
          `M240 64 l0 7`
        ]
      }
    ];

    let step = 0;
    let activePointer = null;

    let referencePoints = [];
    let userPoints = [];
    let strokes = [];

    let currentStroke = null;

    // INTERFACCIA

    ns.openModal(`
        <div class="sheep-game">

            <header class="modal-header">
                <h2 class="modal-title">I. Il Deserto</h2>

                <button class="close-btn"
                    onclick="window.B612.closeModal()">
                    ✕
                </button>
            </header>

            <div class="sheep-intro">
                <span class="sheep-eyebrow">
                    Il piccolo principe
                </span>

                <p id="sheep-prompt"></p>
            </div>

            <div class="sheep-progress">
                <span class="sheep-step active"></span>
                <span class="sheep-step"></span>
                <span class="sheep-step"></span>
            </div>

            <div id="sheep-stage">
                <canvas id="sheep-canvas"></canvas>
            </div>

            <div id="sheep-feedback">
                Segui la traccia con il dito.
            </div>

            <div id="sheep-controls">
                <button class="btn-secondary" id="sheep-clear">
                    Cancella
                </button>

                <button class="btn-primary" id="sheep-submit">
                    Consegna disegno
                </button>
            </div>

        </div>
    `);

    const canvas = document.getElementById("sheep-canvas");
    const ctx = canvas.getContext("2d");

    const prompt = document.getElementById("sheep-prompt");
    const feedback = document.getElementById("sheep-feedback");
    const stage = document.getElementById("sheep-stage");
    const controls = document.getElementById("sheep-controls");

    // RISOLUZIONE DEL CANVAS

    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    canvas.width = SETTINGS.width * dpr;
    canvas.height = SETTINGS.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // CAMPIONAMENTO DELLE TRACCE SVG

    function sampleReference(paths) {

      const svgNS = "http://www.w3.org/2000/svg";

      const svg = document.createElementNS(svgNS, "svg");

      svg.style.cssText = `
            position: absolute;
            width: 0;
            height: 0;
            visibility: hidden;
            pointer-events: none;
        `;

      stage.appendChild(svg);

      const points = [];

      paths.forEach(d => {

        const path = document.createElementNS(svgNS, "path");

        path.setAttribute("d", d);
        svg.appendChild(path);

        const length = path.getTotalLength();

        const samples = Math.max(
          1,
          Math.ceil(length / SETTINGS.sampleDistance)
        );

        for (let i = 0; i <= samples; i++) {

          const p = path.getPointAtLength(
            length * i / samples
          );

          points.push({
            x: p.x,
            y: p.y
          });
        }
      });

      svg.remove();

      return points;
    }

    // DISEGNO DEL CANVAS

    function render() {

      ctx.clearRect(
        0, 0,
        SETTINGS.width,
        SETTINGS.height
      );

      // Traccia da ricalcare

      ctx.save();

      ctx.strokeStyle = "rgba(110, 91, 70, 0.38)";
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.setLineDash([5, 5]);

      drawings[step].paths.forEach(d => {
        ctx.stroke(new Path2D(d));
      });

      ctx.restore();

      // Disegno dell'utente

      ctx.save();

      ctx.strokeStyle = "#342b23";
      ctx.fillStyle = "#342b23";
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      strokes.forEach(stroke => {

        if (stroke.length === 0) return;

        if (stroke.length === 1) {

          ctx.beginPath();

          ctx.arc(
            stroke[0].x,
            stroke[0].y,
            1.75,
            0,
            Math.PI * 2
          );

          ctx.fill();
          return;
        }

        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);

        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x, stroke[i].y);
        }

        ctx.stroke();
      });

      ctx.restore();
    }

    // GESTIONE DELLE COORDINATE

    function getPosition(event) {

      const rect = canvas.getBoundingClientRect();

      return {
        x: (event.clientX - rect.left)
          * SETTINGS.width / rect.width,

        y: (event.clientY - rect.top)
          * SETTINGS.height / rect.height
      };
    }

    function distance(a, b) {
      return Math.hypot(
        a.x - b.x,
        a.y - b.y
      );
    }

    // CAMPIONAMENTO DEL DISEGNO DELL'UTENTE

    function sampleStroke(stroke) {

      if (!stroke.length) return [];

      const points = [stroke[0]];

      for (let i = 1; i < stroke.length; i++) {

        const start = stroke[i - 1];
        const end = stroke[i];

        const length = distance(start, end);

        const samples = Math.max(
          1,
          Math.ceil(length / SETTINGS.sampleDistance)
        );

        for (let j = 1; j <= samples; j++) {

          const t = j / samples;

          points.push({
            x: start.x + (end.x - start.x) * t,
            y: start.y + (end.y - start.y) * t
          });
        }
      }

      return points;
    }

    // INPUT MOUSE E TOUCH

    canvas.addEventListener("pointerdown", event => {

      if (activePointer !== null) return;

      if (event.pointerType === "mouse" && event.button !== 0)
        return;

      event.preventDefault();

      activePointer = event.pointerId;

      canvas.setPointerCapture(event.pointerId);

      currentStroke = [getPosition(event)];

      strokes.push(currentStroke);

      render();
    });

    canvas.addEventListener("pointermove", event => {

      if (event.pointerId !== activePointer) return;
      if (!currentStroke) return;

      const point = getPosition(event);

      const previous =
        currentStroke[currentStroke.length - 1];

      if (distance(previous, point) < 1.5) return;

      currentStroke.push(point);

      render();
    });

    function stopDrawing(event) {

      if (event.pointerId !== activePointer) return;

      activePointer = null;
      currentStroke = null;
    }

    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    canvas.addEventListener("lostpointercapture", stopDrawing);

    // VALUTAZIONE DEL DISEGNO

    function isNearTrace(point, targets) {

      const maxDistanceSquared =
        SETTINGS.tolerance ** 2;

      return targets.some(target => {

        const dx = point.x - target.x;
        const dy = point.y - target.y;

        return dx * dx + dy * dy
          <= maxDistanceSquared;
      });
    }

    function evaluateDrawing() {

      userPoints = strokes.flatMap(sampleStroke);

      if (userPoints.length < 2) {
        return {
          coverage: 0,
          accuracy: 0,
          passed: false
        };
      }

      // Quanta parte della traccia è stata coperta?

      const coveredPoints = referencePoints.filter(point =>
        isNearTrace(point, userPoints)
      ).length;

      const coverage =
        coveredPoints / referencePoints.length;

      // Quanta parte del disegno è vicina alla traccia?

      const accuratePoints = userPoints.filter(point =>
        isNearTrace(point, referencePoints)
      ).length;

      const accuracy =
        accuratePoints / userPoints.length;

      return {
        coverage,
        accuracy,

        passed:
          coverage >= SETTINGS.minCoverage &&
          accuracy >= SETTINGS.minAccuracy
      };
    }

    // GESTIONE DELLE FASI

    function loadStep(message = null) {

      strokes = [];
      userPoints = [];

      activePointer = null;
      currentStroke = null;

      referencePoints = sampleReference(
        drawings[step].paths
      );

      prompt.textContent =
        message || drawings[step].prompt;

      feedback.textContent =
        "Segui la traccia tratteggiata.";

      feedback.className = "";

      document.querySelectorAll(".sheep-step")
        .forEach((element, index) => {

          element.classList.toggle(
            "active", index === step
          );

          element.classList.toggle(
            "completed", index < step
          );
        });

      render();
    }

    // CANCELLA DISEGNO

    document.getElementById("sheep-clear").onclick = () => {

      strokes = [];
      userPoints = [];

      activePointer = null;
      currentStroke = null;

      feedback.textContent =
        "Riprova a seguire la traccia.";

      feedback.className = "";

      render();
    };

    // CONSEGNA DISEGNO

    document.getElementById("sheep-submit").onclick = () => {

      const result = evaluateDrawing();

      if (!result.passed) {

        feedback.className = "sheep-error";

        if (result.coverage < SETTINGS.minCoverage) {

          feedback.textContent =
            "Manca ancora qualche parte del disegno. " +
            "Completa la traccia!";

        } else {

          feedback.textContent =
            "Cerca di seguire meglio le linee " +
            "tratteggiate.";
        }

        ns.playChime(220, 0.15);

        return;
      }

      ns.playChime(440 + step * 110, 0.25);

      const reply = drawings[step].reply;

      step++;

      if (step < drawings.length) {

        loadStep(reply);

      } else {

        showBox();
      }
    };

    // CASSETTA FINALE

    function showBox() {

      prompt.textContent =
        "Questa è soltanto la sua cassetta. " +
        "La pecora che volevi sta dentro.";

      document.querySelectorAll(".sheep-step")
        .forEach(element => {
          element.className = "sheep-step completed";
        });

      feedback.textContent = "";

      stage.innerHTML = `
            <button id="box-tap" class="sheep-box">

              <svg width="100%" viewBox="0 0 320 180"
                style="background:#faf7ed; border-radius:12px;">

                <g fill="#e4d9c2"
                  fill-opacity="0.15"
                  stroke="#514d43"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round">

                    <path d="M37 60 L119 35 L283 34 L255 61 Z"/>

                    <path d="M37 60 L255 61 L254 142
                            Q199 144 150 142
                            Q91 146 40 144 Z"/>

                    <path d="M255 61 L283 34
                            L279 105 L254 142 Z"/>

                    <ellipse cx="93" cy="97" rx="5.5" ry="6.5"/>
                    <ellipse cx="146" cy="96" rx="5" ry="5.8"/>
                    <ellipse cx="201" cy="94" rx="5" ry="6"/>

                </g>

                <g fill="#514d43" opacity="0.45">

                    <ellipse cx="91" cy="97" rx="2.5" ry="5"/>
                    <ellipse cx="144" cy="96" rx="2.5" ry="4"/>
                    <ellipse cx="199" cy="94" rx="2.5" ry="4.5"/>

                </g>
            </svg>

                <span>
                    Tocca la cassetta per guardare dentro
                </span>

            </button>
        `;

      controls.innerHTML = "";

      document.getElementById("box-tap").onclick = () => {

        unlockFragment(0);

        prompt.textContent =
          "È proprio così che la volevo!";

        stage.innerHTML = `
                <div class="sheep-reward">

                    <span>Hai trovato il Frammento #1</span>

                    <strong>${ns.CONFIG.codes[0]}</strong>

                </div>
            `;

        controls.innerHTML = `
                <button class="btn-primary"
                    onclick="window.B612.closeModal()">

                    Raccogli e torna all'Asteroide

                </button>
            `;
      };
    }

    // EASTER EGG - SALTA IL MINIGIOCO

    let secretTaps = 0;
    let secretTimer = null;

    const secretTrigger = document.querySelector(".sheep-eyebrow");

    secretTrigger.addEventListener("click", () => {

      if (step >= drawings.length) return;

      clearTimeout(secretTimer);

      secretTaps++;

      if (secretTaps >= 5) {

        secretTaps = 0;

        activePointer = null;
        currentStroke = null;

        step = drawings.length;

        ns.playChime(880, 0.4);

        showBox();

        return;
      }

      secretTimer = setTimeout(() => {
        secretTaps = 0;
      }, 1000);
    });

    loadStep();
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