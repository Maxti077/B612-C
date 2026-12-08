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
        title: ns.TEXTS.sheepGame.sheep1Title,
        prompt: ns.TEXTS.sheepGame.sheep1Prompt,
        reply: ns.TEXTS.sheepGame.sheep1Reply,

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
        title: ns.TEXTS.sheepGame.sheep2Title,
        prompt: ns.TEXTS.sheepGame.sheep2Prompt,
        reply: ns.TEXTS.sheepGame.sheep2Reply,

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
        title: ns.TEXTS.sheepGame.sheep3Title,
        prompt: ns.TEXTS.sheepGame.sheep3Prompt,
        reply: ns.TEXTS.sheepGame.sheep3Reply,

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
                <h2 class="modal-title">${ns.escapeText(ns.TEXTS.sheepGame.title)}</h2>

                <button class="close-btn"
                    onclick="window.B612.closeModal()">
                    ✕
                </button>
            </header>

            <div class="sheep-intro">
                <span class="sheep-eyebrow">
                    ${ns.escapeText(ns.TEXTS.sheepGame.eyebrow)}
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
                ${ns.escapeText(ns.TEXTS.sheepGame.initialInstruction)}
            </div>

            <div id="sheep-controls">
                <button class="btn-secondary" id="sheep-clear">
                    ${ns.escapeText(ns.TEXTS.sheepGame.clear)}
                </button>

                <button class="btn-primary" id="sheep-submit">
                    ${ns.escapeText(ns.TEXTS.sheepGame.submit)}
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
        ns.TEXTS.sheepGame.instruction;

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
        ns.TEXTS.sheepGame.retry;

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
            ns.TEXTS.sheepGame.missing;

        } else {

          feedback.textContent =
            ns.TEXTS.sheepGame.accuracy;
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
        ns.TEXTS.sheepGame.boxDialogue;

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
                    ${ns.escapeText(ns.TEXTS.sheepGame.boxInstruction)}
                </span>

            </button>
        `;

      controls.innerHTML = "";

      document.getElementById("box-tap").onclick = () => {

        unlockFragment(0);

        prompt.textContent =
          ns.TEXTS.sheepGame.completed;

        stage.innerHTML = `
                <div class="sheep-reward">

                    <span>${ns.escapeText(ns.TEXTS.sheepGame.reward)}</span>

                    <strong>${ns.CONFIG.codes[0]}</strong>

                </div>
            `;

        controls.innerHTML = `
                <button class="btn-primary"
                    onclick="window.B612.closeModal()">

                    ${ns.escapeText(ns.TEXTS.sheepGame.collect)}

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

    // ==================================================
    // CONFIGURAZIONE
    // ==================================================

    const SETTINGS = {
      target: 0.50,
      orbitCenterX: 180,
      orbitCenterY: 195,
      orbitRadiusX: 155,
      orbitRadiusY: 155,
      sunRadius: 23
    };

    const difficulty = [
      { duration: 10000, targetWidth: 0.13 },
      { duration: 8500, targetWidth: 0.10 },
      { duration: 7000, targetWidth: 0.07 },
      { duration: 5500, targetWidth: 0.05 },
      { duration: 4500, targetWidth: 0.035 }
    ];

    const skyPalettes = [
      { time: 0.00, colors: ["#3b355e", "#cf8481", "#ffcc8b"] },
      { time: 0.10, colors: ["#5688bf", "#b3cde5", "#ffe4b2"] },
      { time: 0.25, colors: ["#337fc1", "#7cbbe5", "#e3edf4"] },
      { time: 0.38, colors: ["#496caa", "#a6b0ce", "#ffe0a0"] },
      { time: 0.50, colors: ["#49305f", "#cb6d72", "#ffbc70"] },
      { time: 0.60, colors: ["#242343", "#694067", "#c66d72"] },
      { time: 0.75, colors: ["#060918", "#101935", "#1b264b"] },
      { time: 0.90, colors: ["#1c2040", "#443653", "#826070"] },
      { time: 1.00, colors: ["#3b355e", "#cf8481", "#ffcc8b"] }
    ];

    const sunsets = ns.CONFIG.sunsets;

    // ==================================================
    // AMBIENTAZIONI DELLE CINQUE FASI
    // ==================================================

    const phaseScenes = [

      // FASE 1 - La piccola collina

      {
        hills: `
                M0 195
                Q80 151 170 183
                T360 175
                V245 H0 Z
            `,

        ground: `
                M0 238
                Q85 186 360 222
                V245 H0 Z
            `,

        elements: () => `

                ${getRockSVG(28, 232, 0.8)}
                ${getRockSVG(270, 222, 1.1)}
                ${getRockSVG(315, 239, 0.5)}

                ${getGrassSVG(53, 223, 0.8)}
                ${getFlowerSVG(266, 218, 1)}
                ${getFlowerSVG(278, 221, 0.65)}

                ${getChairSVG(151, 194, 1)}

            `
      },

      // FASE 2 - Il vulcano spento

      {
        hills: `
                M0 156
                Q100 190 190 176
                T360 202
                V245 H0 Z
            `,

        ground: `
                M0 205
                Q155 169 360 244
                V245 H0 Z
            `,

        elements: () => `

                ${getVolcanoSVG(237, 217, 1.3, false)}

                ${getRockSVG(30, 212, 0.7)}
                ${getRockSVG(167, 226, 1.2)}
                ${getRockSVG(289, 232, 0.65)}
                ${getRockSVG(266, 220, 0.4)}

                ${getGrassSVG(141, 206, 0.6)}
                ${getGrassSVG(317, 235, 0.7)}

                ${getChairSVG(43, 191, 1.05)}

            `
      },

      // FASE 3 - I tre vulcani

      {
        hills: `
                M0 202
                Q75 193 145 155
                T360 192
                V245 H0 Z
            `,

        ground: `
                M0 242
                Q180 173 360 205
                V245 H0 Z
            `,

        elements: () => `

                ${getVolcanoSVG(62, 218, 0.95, false)}
                ${getVolcanoSVG(146, 210, 1.35, true)}
                ${getVolcanoSVG(286, 198, 0.8, true)}

                ${getRockSVG(218, 221, 0.65)}
                ${getRockSVG(330, 228, 0.9)}
                ${getRockSVG(20, 239, 0.5)}

                ${getBroomSVG(109, 217, 0.8)}

                ${getChairSVG(207, 187, 1.05)}

            `
      },

      // FASE 4 - Il giardino della rosa

      {
        hills: `
                M0 185
                Q100 175 190 193
                T360 163
                V245 H0 Z
            `,

        ground: `
                M0 220
                Q150 222 360 187
                V245 H0 Z
            `,

        elements: () => `

                ${getRoseSVG(83, 221, 1.15)}
                ${getWateringCanSVG(132, 226, 0.85)}

                ${getFlowerSVG(36, 229, 0.75)}
                ${getFlowerSVG(49, 225, 0.95)}
                ${getFlowerSVG(179, 225, 1)}
                ${getFlowerSVG(190, 228, 0.65)}

                ${getGrassSVG(21, 222, 0.7)}
                ${getGrassSVG(108, 236, 0.6)}

                ${getRockSVG(142, 230, 0.8)}
                ${getRockSVG(322, 207, 0.7)}

                ${getChairSVG(298, 172, 0.9)}

            `
      },

      // FASE 5 - L'ultimo tramonto

      {
        hills: `
                M0 210
                Q180 136 360 197
                V245 H0 Z
            `,

        ground: `
                M0 231
                Q190 169 360 231
                V245 H0 Z
            `,

        elements: () => `

                ${getVolcanoSVG(43, 217, 0.85, false)}
                ${getVolcanoSVG(96, 208, 0.65, true)}
                ${getVolcanoSVG(310, 221, 0.7, true)}

                ${getRoseSVG(271, 215, 0.9)}

                ${getBaobabSVG(125, 225, 0.7)}
                ${getBaobabSVG(140, 231, 0.5)}

                ${getFlowerSVG(237, 225, 0.8)}
                ${getFlowerSVG(247, 229, 0.6)}

                ${getRockSVG(180, 229, 1)}
                ${getRockSVG(321, 236, 0.7)}

                ${getGrassSVG(218, 214, 0.75)}

                ${getChairSVG(163, 196, 1.1)}

            `
      }
    ];

    // ==================================================
    // STATO DEL MINIGIOCO
    // ==================================================

    let step = 0;
    let progress = 0;

    let status = "ready";
    let animationFrame = null;
    let feedbackTimer = null;
    let startTime = 0;

    let secretTaps = 0;
    let secretTimer = null;

    // ==================================================
    // INTERFACCIA
    // ==================================================

    ns.openModal(`
        <div class="sunset-game">

            <header class="modal-header">

                <h2 class="modal-title">
                    ${ns.escapeText(ns.TEXTS.sunsetGame.title)}
                </h2>

                <button class="close-btn" id="sunset-close">
                    ✕
                </button>

            </header>

            <div class="sunset-intro">

                <span class="sunset-eyebrow">
                    ${ns.escapeText(ns.TEXTS.sunsetGame.eyebrow)}
                </span>

                <p id="sunset-prompt"></p>

            </div>

            <div class="sunset-progress">

                ${sunsets.map(() => `
                    <span class="sunset-step"></span>
                `).join("")}

            </div>

            <div id="sunset-stage">

                <div class="sunset-scene">

                    <svg viewBox="0 0 360 245"
                         xmlns="http://www.w3.org/2000/svg">

                        <defs>

                            <!-- Cielo dinamico -->

                            <linearGradient id="sunset-sky"
                                x1="0%" y1="0%"
                                x2="0%" y2="100%">

                                <stop id="sunset-sky-top"
                                    offset="0%"/>

                                <stop id="sunset-sky-mid"
                                    offset="55%"/>

                                <stop id="sunset-sky-bottom"
                                    offset="100%"/>

                            </linearGradient>

                            <!-- Alone solare -->

                            <radialGradient id="sunset-glow">

                                <stop offset="0%"
                                    stop-color="#ffdf92"
                                    stop-opacity=".55"/>

                                <stop offset="100%"
                                    stop-color="#ffdf92"
                                    stop-opacity="0"/>

                            </radialGradient>

                            <!-- Materiale dei vulcani -->

                            <linearGradient id="volcano-body"
                                x1="0%" y1="0%"
                                x2="100%" y2="30%">

                                <stop offset="0%"
                                    stop-color="#a17a70"/>

                                <stop offset="45%"
                                    stop-color="#79585a"/>

                                <stop offset="100%"
                                    stop-color="#503c4b"/>

                            </linearGradient>

                            <!-- Vetro della campana -->

                            <linearGradient id="rose-glass"
                                x1="0%" y1="0%"
                                x2="100%" y2="0%">

                                <stop offset="0%"
                                    stop-color="#d9f3ff"
                                    stop-opacity=".2"/>

                                <stop offset="35%"
                                    stop-color="#d9f3ff"
                                    stop-opacity=".015"/>

                                <stop offset="80%"
                                    stop-color="#d9f3ff"
                                    stop-opacity=".035"/>

                                <stop offset="100%"
                                    stop-color="#d9f3ff"
                                    stop-opacity=".18"/>

                            </linearGradient>

                        </defs>

                        <!-- Cielo -->

                        <rect width="360" height="245"
                            fill="url(#sunset-sky)"/>

                        <!-- Stelle -->

                        <g id="sunset-stars"
                            fill="#fff5da"
                            opacity="0">
                        </g>

                        <!-- Sole -->

                        <g id="sunset-sun">

                            <circle
                                r="58"
                                fill="url(#sunset-glow)"/>

                            <circle
                                id="sunset-sun-disc"
                                r="${SETTINGS.sunRadius}"
                                fill="#ffe5a0"/>

                        </g>

                        <!-- Colline sullo sfondo -->

                        <path id="sunset-hills"
                            fill="#62465c"/>

                        <!-- Superficie dell'asteroide -->

                        <path id="sunset-ground"
                            fill="#302b40"/>

                        <!-- Texture del terreno -->

                        <g id="sunset-terrain-details"></g>

                        <!-- Elementi variabili -->

                        <g id="sunset-phase-elements"></g>

                    </svg>

                </div>

                <!-- BARRA DEL MINIGIOCO -->

                <div class="sunset-timing">

                    <div class="sunset-timing-header">

                        <span>${ns.escapeText(ns.TEXTS.sunsetGame.cycle)}</span>

                        <span id="sunset-phase-label">
                            ${ns.escapeText(ns.TEXTS.sunsetGame.dawn)}
                        </span>

                    </div>

                    <div id="sunset-track">

                        <div id="sunset-target-zone"></div>

                        <div id="sunset-indicator"></div>

                    </div>

                    <div class="sunset-timing-labels">

                        <span>${ns.escapeText(ns.TEXTS.sunsetGame.dawn)}</span>
                        <span>${ns.escapeText(ns.TEXTS.sunsetGame.day)}</span>
                        <span>${ns.escapeText(ns.TEXTS.sunsetGame.sunset)}</span>
                        <span>${ns.escapeText(ns.TEXTS.sunsetGame.night)}</span>
                        <span>${ns.escapeText(ns.TEXTS.sunsetGame.dawn)}</span>

                    </div>

                </div>

            </div>

            <div id="sunset-feedback"
                aria-live="polite">
            </div>

            <div id="sunset-controls">

                <button class="btn-primary"
                    id="sunset-action">
                    ${ns.escapeText(ns.TEXTS.sunsetGame.start)}
                </button>

            </div>

        </div>
    `);

    // ==================================================
    // ELEMENTI DOM
    // ==================================================

    const game = document.querySelector(".sunset-game");

    const stage = document.getElementById("sunset-stage");
    const prompt = document.getElementById("sunset-prompt");
    const feedback = document.getElementById("sunset-feedback");
    const controls = document.getElementById("sunset-controls");

    const action = document.getElementById("sunset-action");

    const sun = document.getElementById("sunset-sun");
    const sunDisc = document.getElementById("sunset-sun-disc");

    const skyTop = document.getElementById("sunset-sky-top");
    const skyMid = document.getElementById("sunset-sky-mid");
    const skyBottom = document.getElementById("sunset-sky-bottom");

    const hills = document.getElementById("sunset-hills");
    const ground = document.getElementById("sunset-ground");

    const stars = document.getElementById("sunset-stars");

    const terrainDetails =
      document.getElementById("sunset-terrain-details");

    const phaseElements =
      document.getElementById("sunset-phase-elements");

    const track = document.getElementById("sunset-track");

    const indicator =
      document.getElementById("sunset-indicator");

    const targetZone =
      document.getElementById("sunset-target-zone");

    const phaseLabel =
      document.getElementById("sunset-phase-label");

    const indicators =
      game.querySelectorAll(".sunset-step");

    // ==================================================
    // SVG - SEDIA
    // ==================================================

    function getChairSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <!-- Ombra -->

                <ellipse cx="12" cy="21"
                    rx="24" ry="4"
                    fill="#101321"
                    opacity=".45"/>

                <!-- Gambe posteriori -->

                <path d="M2 -2 L-1 18"
                    fill="none"
                    stroke="#6f4c35"
                    stroke-width="3"
                    stroke-linecap="round"/>

                <path d="M24 -2 L27 18"
                    fill="none"
                    stroke="#6f4c35"
                    stroke-width="3"
                    stroke-linecap="round"/>

                <!-- Seduta -->

                <rect x="0" y="-5"
                    width="24" height="6"
                    rx="1.5"
                    fill="#b9895d"
                    stroke="#6f4c35"
                    stroke-width="1.2"/>

                <path d="M0 1 H24"
                    fill="none"
                    stroke="#8b6243"
                    stroke-width="1"/>

                <!-- Gambe anteriori -->

                <path d="M3 1 L2 20
                         M21 1 L22 20"
                    fill="none"
                    stroke="#8a5d3e"
                    stroke-width="3"
                    stroke-linecap="round"/>

                <!-- Montanti -->

                <path d="M2 -5 V-34
                         M22 -5 V-34"
                    fill="none"
                    stroke="#8a5d3e"
                    stroke-width="3"
                    stroke-linecap="round"/>

                <!-- Schienale -->

                <rect x="2" y="-32"
                    width="20" height="5"
                    rx="1.2"
                    fill="#b9895d"
                    stroke="#6f4c35"
                    stroke-width="1"/>

                <rect x="2" y="-22"
                    width="20" height="5"
                    rx="1.2"
                    fill="#b9895d"
                    stroke="#6f4c35"
                    stroke-width="1"/>

                <!-- Rinforzo -->

                <path d="M4 10 H20"
                    fill="none"
                    stroke="#6f4c35"
                    stroke-width="2.4"
                    stroke-linecap="round"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - VULCANI
    // ==================================================

    function getVolcanoSVG(x, y, scale = 1, active = false) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <!-- Ombra sul terreno -->

                <ellipse cy="1"
                    rx="34" ry="6"
                    fill="#151727"
                    opacity=".35"/>

                <!-- Corpo principale -->

                <path
                    d="M-32 0
                       Q-24 -9 -18 -22
                       L-11 -40
                       Q-8 -45 0 -44
                       Q10 -45 14 -38
                       Q20 -12 33 0
                       Q0 9 -32 0 Z"

                    fill="url(#volcano-body)"
                    stroke="#44313c"
                    stroke-width="1"
                    stroke-linejoin="round"/>

                <!-- Pendice in ombra -->

                <path
                    d="M0 -41
                       Q6 -15 33 0
                       Q13 5 0 3
                       L-5 -21 Z"

                    fill="#503c4b"
                    opacity=".65"/>

                <!-- Pendice illuminata -->

                <path
                    d="M-11 -33
                       Q-13 -17 -24 -5
                       L-15 -8
                       Q-7 -26 -7 -35 Z"

                    fill="#b58a78"
                    opacity=".3"/>

                <!-- Irregolarità della roccia -->

                <path
                    d="M-11 -33
                       Q-13 -17 -24 -5

                       M-4 -29
                       L-8 -10

                       M10 -31
                       Q11 -16 21 -7"

                    fill="none"
                    stroke="#bc8876"
                    stroke-width="1.3"
                    stroke-linecap="round"
                    opacity=".45"/>

                <!-- Bordo del cratere -->

                <ellipse cy="-41"
                    rx="12" ry="4.5"
                    fill="#ac7c70"
                    stroke="#64474a"
                    stroke-width=".8"/>

                <!-- Interno del cratere -->

                <ellipse cy="-41"
                    rx="8.5" ry="2.6"
                    fill="${active ? "#713b39" : "#392934"}"/>

                ${active ? `

                    <!-- Piccolo bagliore della lava -->

                    <ellipse cy="-40.5"
                        rx="5.5" ry="1.2"
                        fill="#e59b63"
                        opacity=".65"/>

                    <!-- Fumo -->

                    <g class="sunset-volcano-smoke">

                        <path
                            d="M0 -45
                               C-10 -51 7 -57 0 -64
                               C-7 -72 8 -77 3 -85"

                            fill="none"
                            stroke="#e0c3c4"
                            stroke-width="5"
                            stroke-linecap="round"
                            opacity=".22"/>

                        <path
                            d="M1 -47
                               C8 -54 -2 -58 5 -66
                               C12 -75 3 -79 8 -88"

                            fill="none"
                            stroke="#e8d1d1"
                            stroke-width="3.5"
                            stroke-linecap="round"
                            opacity=".15"/>

                    </g>

                ` : ""}

                <!-- Rocce alla base -->

                <path
                    d="M-24 0 L-21 -4 L-16 -3 L-13 1 Z"
                    fill="#68505b"/>

                <path
                    d="M17 1 L21 -3 L26 -1 L29 2 Z"
                    fill="#624754"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - ROSA SOTTO LA CAMPANA
    // ==================================================

    function getRoseSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <!-- Ombra -->

                <ellipse
                    rx="23" ry="5"
                    fill="#151727"
                    opacity=".4"/>

                <!-- Base della campana -->

                <ellipse cy="-2"
                    rx="18" ry="4"
                    fill="#90716a"
                    stroke="#503c41"
                    stroke-width=".8"/>

                <!-- Terriccio -->

                <ellipse cy="-3"
                    rx="13" ry="2.5"
                    fill="#50423c"/>

                <!-- Stelo -->

                <path
                    d="M0 -4
                       Q-3 -18 1 -28"

                    fill="none"
                    stroke="#83a16a"
                    stroke-width="2"
                    stroke-linecap="round"/>

                <!-- Foglia sinistra -->

                <path
                    d="M-1 -12
                       Q-15 -23 -12 -13
                       Q-7 -8 -1 -12 Z"

                    fill="#76925c"/>

                <!-- Foglia destra -->

                <path
                    d="M0 -18
                       Q12 -27 11 -20
                       Q7 -14 0 -18 Z"

                    fill="#8ca16b"/>

                <!-- Spine -->

                <path
                    d="M-1 -9 L-5 -11
                       M-1 -21 L3 -23"

                    fill="none"
                    stroke="#65794f"
                    stroke-width=".8"/>

                <!-- Sepali -->

                <path
                    d="M-5 -29
                       L0 -24
                       L6 -29
                       L2 -33 Z"

                    fill="#647f50"/>

                <!-- Petali esterni -->

                <path
                    d="M-8 -33
                       Q-9 -41 -2 -39
                       Q3 -44 7 -39
                       Q14 -38 9 -31
                       Q5 -24 0 -25
                       Q-8 -25 -8 -33 Z"

                    fill="#b94358"
                    stroke="#853347"
                    stroke-width=".7"/>

                <!-- Petali illuminati -->

                <path
                    d="M-7 -36
                       Q-2 -41 2 -37
                       Q5 -40 9 -35
                       Q5 -29 0 -30
                       Q-6 -29 -7 -36 Z"

                    fill="#d55c70"/>

                <!-- Centro della rosa -->

                <path
                    d="M-5 -35
                       Q0 -42 6 -34
                       Q2 -27 -3 -32
                       Q-6 -36 1 -36"

                    fill="none"
                    stroke="#f08c98"
                    stroke-width="1.4"
                    stroke-linecap="round"/>

                <!-- Campana di vetro -->

                <path
                    d="M-17 -2
                       V-28
                       A17 17 0 0 1 17 -28
                       V-2
                       Q0 5 -17 -2 Z"

                    fill="url(#rose-glass)"
                    stroke="#d9e8ec"
                    stroke-opacity=".65"
                    stroke-width="1"/>

                <!-- Riflessi -->

                <path
                    d="M-12 -13
                       V-28
                       Q-12 -36 -5 -40"

                    fill="none"
                    stroke="#ffffff"
                    stroke-width="2"
                    stroke-opacity=".4"
                    stroke-linecap="round"/>

                <path
                    d="M13 -25 V-12"

                    fill="none"
                    stroke="#ffffff"
                    stroke-width="1"
                    stroke-opacity=".2"
                    stroke-linecap="round"/>

                <!-- Pomello della campana -->

                <ellipse cy="-46"
                    rx="3.5" ry="2"
                    fill="#d9f3ff"
                    fill-opacity=".25"
                    stroke="#d9e8ec"
                    stroke-opacity=".5"
                    stroke-width=".8"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - ROCCE
    // ==================================================

    function getRockSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <ellipse
                    rx="11" ry="2.5"
                    fill="#151321"
                    opacity=".3"/>

                <path
                    d="M-10 0
                       L-6 -5
                       L2 -7
                       L10 -2
                       L8 1 Z"

                    fill="#706078"
                    stroke="#45394d"
                    stroke-width=".7"/>

                <path
                    d="M2 -7
                       L10 -2
                       L8 1
                       L0 0 Z"

                    fill="#493b53"/>

                <path
                    d="M-6 -5 L2 -7 L0 -2 Z"
                    fill="#9a8591"
                    opacity=".5"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - ERBA
    // ==================================================

    function getGrassSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <path
                    d="M0 0 Q-4 -9 -10 -11
                       M0 0 Q-2 -10 -3 -15
                       M0 0 Q3 -10 8 -14
                       M0 0 Q6 -5 12 -6"

                    fill="none"
                    stroke="#829477"
                    stroke-width="1.5"
                    stroke-linecap="round"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - PICCOLI FIORI
    // ==================================================

    function getFlowerSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <!-- Stelo -->

                <path d="M0 0 Q-2 -8 0 -16"
                    fill="none"
                    stroke="#81936b"
                    stroke-width="1.4"/>

                <!-- Foglie -->

                <path
                    d="M-1 -5 Q-8 -12 -8 -6
                       Q-5 -2 -1 -5 Z"

                    fill="#75885f"/>

                <path
                    d="M0 -9 Q7 -15 7 -9
                       Q3 -6 0 -9 Z"

                    fill="#8b9b70"/>

                <!-- Petali -->

                <g transform="translate(0 -17)"
                    fill="#e3c3b0">

                    <ellipse cy="-3" rx="2.1" ry="3"/>
                    <ellipse cx="3" rx="3" ry="2.1"/>
                    <ellipse cy="3" rx="2.1" ry="3"/>
                    <ellipse cx="-3" rx="3" ry="2.1"/>

                    <circle r="2" fill="#d9ad67"/>

                </g>

            </g>
        `;
    }

    // ==================================================
    // SVG - GERMOGLI DI BAOBAB
    // ==================================================

    function getBaobabSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <ellipse
                    rx="9" ry="2.5"
                    fill="#181624"
                    opacity=".3"/>

                <!-- Piccolo tronco -->

                <path
                    d="M-2 0
                       Q0 -9 -1 -20
                       L2 -20
                       Q2 -8 3 0 Z"

                    fill="#8e755b"/>

                <!-- Foglie -->

                <path
                    d="M0 -17
                       C-12 -16 -18 -28 -9 -28
                       Q0 -28 0 -17 Z"

                    fill="#748a60"/>

                <path
                    d="M1 -15
                       C13 -12 18 -25 9 -25
                       Q3 -25 1 -15 Z"

                    fill="#90a674"/>

                <path
                    d="M0 -20
                       Q-6 -34 1 -34
                       Q9 -33 0 -20 Z"

                    fill="#819a69"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - ANNAFFIATOIO
    // ==================================================

    function getWateringCanSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <ellipse
                    rx="16" ry="3"
                    fill="#151321"
                    opacity=".35"/>

                <!-- Manico -->

                <path
                    d="M8 -19
                       C25 -23 26 -6 10 -6"

                    fill="none"
                    stroke="#7e9699"
                    stroke-width="3"
                    stroke-linecap="round"/>

                <!-- Beccuccio -->

                <path
                    d="M-10 -10
                       L-25 -22
                       L-29 -19
                       L-13 -4 Z"

                    fill="#829a9c"
                    stroke="#4b6269"
                    stroke-width="1"/>

                <!-- Estremità -->

                <ellipse
                    cx="-27" cy="-21"
                    rx="3" ry="5"
                    transform="rotate(-45 -27 -21)"
                    fill="#a5b6b3"
                    stroke="#637b80"
                    stroke-width=".8"/>

                <!-- Corpo -->

                <path
                    d="M-12 -20
                       L12 -20
                       L10 -2
                       Q0 3 -10 -2 Z"

                    fill="#829a9c"
                    stroke="#4b6269"
                    stroke-width="1"/>

                <!-- Apertura superiore -->

                <ellipse cy="-20"
                    rx="12" ry="3.4"
                    fill="#b6c4be"
                    stroke="#637b80"
                    stroke-width=".8"/>

                <ellipse cy="-20"
                    rx="8" ry="1.6"
                    fill="#46595d"/>

                <!-- Riflesso -->

                <path
                    d="M-8 -16 L-7 -5"

                    fill="none"
                    stroke="#d5ddcf"
                    stroke-width="1.5"
                    stroke-opacity=".55"
                    stroke-linecap="round"/>

            </g>
        `;
    }

    // ==================================================
    // SVG - SCOPA PER PULIRE I VULCANI
    // ==================================================

    function getBroomSVG(x, y, scale = 1) {

      return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <ellipse cx="1" cy="1"
                    rx="12" ry="3"
                    fill="#171522"
                    opacity=".3"/>

                <!-- Manico -->

                <path
                    d="M0 -12 L15 -60"
                    fill="none"
                    stroke="#ad805a"
                    stroke-width="3"
                    stroke-linecap="round"/>

                <path
                    d="M1 -13 L15 -59"
                    fill="none"
                    stroke="#d5ac7c"
                    stroke-width=".8"
                    stroke-linecap="round"/>

                <!-- Setole -->

                <path
                    d="M-4 -17
                       L4 -15
                       L9 0
                       Q-1 5 -12 -2 Z"

                    fill="#b99b63"
                    stroke="#806a49"
                    stroke-width=".8"/>

                <path
                    d="M-4 -12 L-8 -1
                       M0 -12 L-3 1
                       M3 -12 L3 1"

                    fill="none"
                    stroke="#806a49"
                    stroke-width=".8"/>

                <!-- Legatura -->

                <path
                    d="M-5 -15 L5 -12"
                    stroke="#75634c"
                    stroke-width="2.5"
                    stroke-linecap="round"/>

            </g>
        `;
    }

    // ==================================================
    // FUNZIONI MATEMATICHE
    // ==================================================

    function clamp(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function hexToRgb(hex) {

      const value = parseInt(hex.replace("#", ""), 16);

      return {
        r: (value >> 16) & 255,
        g: (value >> 8) & 255,
        b: value & 255
      };
    }

    function mixColors(colorA, colorB, t) {

      const a = hexToRgb(colorA);
      const b = hexToRgb(colorB);

      const r = Math.round(lerp(a.r, b.r, t));
      const g = Math.round(lerp(a.g, b.g, t));
      const blue = Math.round(lerp(a.b, b.b, t));

      return `rgb(${r}, ${g}, ${blue})`;
    }

    function getDifficulty() {

      return difficulty[
        Math.min(step, difficulty.length - 1)
      ];
    }

    // ==================================================
    // GENERAZIONE STELLE
    // ==================================================

    function generateStars() {

      let html = "";

      for (let i = 0; i < 65; i++) {

        const x = Math.random() * 360;
        const y = Math.random() * 175;

        const radius =
          0.35 + Math.random() * 0.95;

        const opacity =
          0.25 + Math.random() * 0.65;

        html += `
                <circle
                    cx="${x}"
                    cy="${y}"
                    r="${radius}"
                    opacity="${opacity}"/>
            `;
      }

      stars.innerHTML = html;
    }

    // ==================================================
    // DETTAGLI PROCEDURALI DEL TERRENO
    // ==================================================

    function generateTerrainDetails() {

      let html = "";

      // Piccole irregolarità superficiali.
      // Limitate alla parte bassa della scena.

      for (let i = 0; i < 24; i++) {

        const x = Math.random() * 360;

        const y =
          239 + Math.random() * 4;

        const rx =
          1 + Math.random() * 5;

        const ry =
          0.3 + Math.random();

        html += `
                <ellipse
                    cx="${x}"
                    cy="${y}"
                    rx="${rx}"
                    ry="${ry}"
                    fill="#d3bbc5"
                    opacity="${0.025 + Math.random() * 0.06}"/>
            `;
      }

      terrainDetails.innerHTML = html;
    }

    // ==================================================
    // CARICAMENTO AMBIENTAZIONE
    // ==================================================

    function renderPhaseElements() {

      const scene = phaseScenes[
        Math.min(step, phaseScenes.length - 1)
      ];

      hills.setAttribute("d", scene.hills);
      ground.setAttribute("d", scene.ground);

      phaseElements.innerHTML = scene.elements();

      generateTerrainDetails();
    }

    // ==================================================
    // COLORI DINAMICI DEL CIELO
    // ==================================================

    function getSkyColors(time) {

      let index = 0;

      for (let i = 0; i < skyPalettes.length - 1; i++) {

        if (time >= skyPalettes[i].time) {
          index = i;
        }
      }

      const from = skyPalettes[index];
      const to = skyPalettes[index + 1];

      const localTime = clamp(
        (time - from.time) / (to.time - from.time),
        0,
        1
      );

      return from.colors.map((color, i) =>

        mixColors(
          color,
          to.colors[i],
          localTime
        )
      );
    }

    function updateSky() {

      const colors = getSkyColors(progress);

      skyTop.setAttribute("stop-color", colors[0]);
      skyMid.setAttribute("stop-color", colors[1]);
      skyBottom.setAttribute("stop-color", colors[2]);

      const solarHeight = Math.sin(
        progress * Math.PI * 2
      );

      const night = clamp(
        -solarHeight * 1.8,
        0,
        1
      );

      const daylight = clamp(
        solarHeight,
        0,
        1
      );

      // Colline più luminose durante il giorno

      const hillColor = mixColors(
        "#62465c",
        "#8c8190",
        daylight
      );

      // La funzione mixColors accetta colori esadecimali,
      // quindi per il passaggio notturno usiamo due palette.

      hills.setAttribute(
        "fill",
        night > 0
          ? mixColors("#62465c", "#101528", night)
          : hillColor
      );

      ground.setAttribute(
        "fill",
        night > 0
          ? mixColors("#302b40", "#080d19", night)
          : mixColors("#302b40", "#81736e", daylight)
      );

      // Illuminazione delle decorazioni

      const brightness =
        0.85 + daylight * 0.15 - night * 0.58;

      phaseElements.style.filter =
        `brightness(${brightness})`;

      terrainDetails.setAttribute(
        "opacity",
        1 - night * 0.7
      );

      // Stelle

      stars.setAttribute("opacity", night);

      // Sole più arancione vicino all'orizzonte

      const warmth =
        1 - clamp(solarHeight, 0, 1);

      sunDisc.setAttribute(
        "fill",
        mixColors("#fff4d0", "#ff9b55", warmth)
      );
    }

    // ==================================================
    // MOVIMENTO DEL SOLE
    // ==================================================

    function updateSun() {

      const angle =
        progress * Math.PI * 2;

      const x =
        SETTINGS.orbitCenterX -
        SETTINGS.orbitRadiusX * Math.cos(angle);

      const y =
        SETTINGS.orbitCenterY -
        SETTINGS.orbitRadiusY * Math.sin(angle);

      sun.setAttribute(
        "transform",
        `translate(${x} ${y})`
      );
    }

    // ==================================================
    // ANIMAZIONE DEL FUMO
    // ==================================================

    function updateSmoke() {

      const smokeGroups =
        phaseElements.querySelectorAll(
          ".sunset-volcano-smoke"
        );

      smokeGroups.forEach((smoke, index) => {

        const angle =
          progress * Math.PI * 4 +
          index * 1.7;

        const offsetX =
          Math.sin(angle) * 2.5;

        const offsetY =
          Math.cos(angle) * 1.5;

        smoke.setAttribute(
          "transform",
          `translate(${offsetX} ${offsetY})`
        );
      });
    }

    // ==================================================
    // BARRA DEL MINIGIOCO
    // ==================================================

    function updateBar() {

      indicator.style.left =
        `${progress * 100}%`;

      if (progress < 0.10 || progress >= 0.90) {

        phaseLabel.textContent = ns.TEXTS.sunsetGame.dawn;

      } else if (progress < 0.40) {

        phaseLabel.textContent = ns.TEXTS.sunsetGame.day;

      } else if (progress < 0.60) {

        phaseLabel.textContent = ns.TEXTS.sunsetGame.sunset;

      } else {

        phaseLabel.textContent = ns.TEXTS.sunsetGame.night;
      }
    }

    function updateScene() {

      updateSun();
      updateSky();
      updateSmoke();
      updateBar();
    }

    // ==================================================
    // CARICAMENTO DELLA FASE
    // ==================================================

    function loadStep() {

      stopAnimation();
      clearTimeout(feedbackTimer);

      status = "ready";
      progress = 0;

      const { targetWidth } = getDifficulty();

      const targetStart =
        SETTINGS.target - targetWidth / 2;

      targetZone.style.left =
        `${targetStart * 100}%`;

      targetZone.style.width =
        `${targetWidth * 100}%`;

      track.classList.remove(
        "sunset-track-success",
        "sunset-track-error"
      );

      prompt.textContent =
        ns.TEXTS.sunsetGame.progress.replace("{current}", step + 1).replace("{total}", sunsets.length);

      feedback.textContent =
        ns.TEXTS.sunsetGame.instruction;

      feedback.className = "";

      action.textContent = ns.TEXTS.sunsetGame.startSunset;

      indicators.forEach((element, index) => {

        element.classList.toggle(
          "active",
          index === step
        );

        element.classList.toggle(
          "completed",
          index < step
        );
      });

      // Nuova conformazione dell'asteroide

      renderPhaseElements();

      updateScene();
    }

    // ==================================================
    // ANIMAZIONE DEL CICLO SOLARE
    // ==================================================

    function stopAnimation() {

      if (animationFrame !== null) {

        cancelAnimationFrame(animationFrame);

        animationFrame = null;
      }
    }

    function getProgressAt(timestamp) {

      const { duration } = getDifficulty();

      const elapsed = Math.max(
        0,
        timestamp - startTime
      );

      return (elapsed / duration) % 1;
    }

    function animate(timestamp) {

      if (status !== "running") return;

      const overlay =
        document.getElementById("modal-overlay");

      if (
        !game.isConnected ||
        !overlay?.classList.contains("open")
      ) {

        stopAnimation();

        status = "closed";

        return;
      }

      progress = getProgressAt(timestamp);

      updateScene();

      animationFrame =
        requestAnimationFrame(animate);
    }

    function startSunset() {

      stopAnimation();
      clearTimeout(feedbackTimer);

      status = "running";
      progress = 0;

      startTime = performance.now();

      track.classList.remove(
        "sunset-track-success",
        "sunset-track-error"
      );

      action.textContent = ns.TEXTS.sunsetGame.stop;

      feedback.textContent =
        ns.TEXTS.sunsetGame.waiting;

      feedback.className = "";

      updateScene();

      animationFrame =
        requestAnimationFrame(animate);
    }

    // ==================================================
    // VERIFICA DEL TEMPISMO
    // ==================================================

    function captureSunset() {

      if (status !== "running") return;

      progress = getProgressAt(performance.now());

      updateScene();

      const { targetWidth } = getDifficulty();

      const distance = Math.abs(
        progress - SETTINGS.target
      );

      const correct =
        distance <= targetWidth / 2;

      if (correct) {

        success();

      } else {

        fail();
      }
    }

    // ==================================================
    // TENTATIVO FALLITO
    // ==================================================

    function fail() {

      clearTimeout(feedbackTimer);

      track.classList.remove("sunset-track-error");

      void track.offsetWidth;

      track.classList.add("sunset-track-error");

      feedback.className = "sunset-error";

      feedback.textContent =
        progress < SETTINGS.target
          ? ns.TEXTS.sunsetGame.early
          : ns.TEXTS.sunsetGame.late;

      ns.playChime(220, 0.12);

      feedbackTimer = setTimeout(() => {

        if (status !== "running") return;

        track.classList.remove("sunset-track-error");

        feedback.className = "";

        feedback.textContent =
          ns.TEXTS.sunsetGame.waiting;

      }, 1200);

      // Il sole continua la sua orbita.
    }

    // ==================================================
    // TENTATIVO RIUSCITO
    // ==================================================

    function success() {

      stopAnimation();
      clearTimeout(feedbackTimer);

      status = "success";

      track.classList.remove("sunset-track-error");
      track.classList.add("sunset-track-success");

      feedback.className = "sunset-success";

      feedback.textContent =
        ns.TEXTS.sunsetGame.success;

      prompt.textContent =
        sunsets[step].quote;

      indicators[step].classList.remove("active");
      indicators[step].classList.add("completed");

      ns.playChime(440 + step * 100, 0.4);

      const isLast =
        step === sunsets.length - 1;

      action.textContent = isLast
        ? ns.TEXTS.sunsetGame.reveal
        : ns.TEXTS.sunsetGame.next;
    }

    // ==================================================
    // RICOMPENSA FINALE
    // ==================================================

    function showReward() {

      if (status === "finished") return;

      stopAnimation();

      clearTimeout(secretTimer);
      clearTimeout(feedbackTimer);

      status = "finished";

      prompt.textContent =
        ns.TEXTS.sunsetGame.completed;

      feedback.textContent = "";
      feedback.className = "";

      indicators.forEach(element => {

        element.className =
          "sunset-step completed";
      });

      stage.innerHTML = `
            <div class="sunset-reward">

                <span class="sunset-reward-icon">
                    ✦
                </span>

                <span>
                    ${ns.escapeText(ns.TEXTS.sunsetGame.reward)}
                </span>

                <strong>
                    ${ns.CONFIG.codes[1]}
                </strong>

            </div>
        `;

      controls.innerHTML = `
            <button class="btn-primary"
                id="sunset-finish">

                ${ns.escapeText(ns.TEXTS.sunsetGame.collect)}

            </button>
        `;

      document.getElementById("sunset-finish")
        .onclick = () => {

          ns.closeModal();
        };

      unlockFragment(1);
    }

    // ==================================================
    // PULSANTE PRINCIPALE
    // ==================================================

    action.onclick = () => {

      switch (status) {

        case "ready":

          startSunset();

          break;

        case "running":

          captureSunset();

          break;

        case "success":

          if (step === sunsets.length - 1) {

            showReward();

          } else {

            step++;

            loadStep();
          }

          break;
      }
    };

    // ==================================================
    // CHIUSURA
    // ==================================================

    document.getElementById("sunset-close")
      .onclick = () => {

        stopAnimation();

        clearTimeout(secretTimer);
        clearTimeout(feedbackTimer);

        status = "closed";

        ns.closeModal();
      };

    // ==================================================
    // EASTER EGG
    // ==================================================

    game.querySelector(".sunset-eyebrow")
      .addEventListener("click", () => {

        if (
          status === "finished" ||
          status === "closed"
        ) return;

        clearTimeout(secretTimer);

        secretTaps++;

        if (secretTaps >= 5) {

          secretTaps = 0;

          showReward();

          return;
        }

        secretTimer = setTimeout(() => {

          secretTaps = 0;

        }, 1000);
      });

    // ==================================================
    // INIZIALIZZAZIONE
    // ==================================================

    generateStars();

    loadStep();
  };

  /* MINIGIOCO III: LA COSTELLAZIONE */
  ns.openStarsGame = function () {

    // ==================================================
    // CONFIGURAZIONE
    // ==================================================

    const SETTINGS = {
      width: 370,
      height: 350,

      starRadius: 3.5,
      hitRadius: 12,

      backgroundStars: 130,

      transitionDuration: 650,
      errorDuration: 300
    };

    const COLORS = {
      gold: "#f5d28a",
      green: "#b9c99b",
      orange: "#efad83",
      cream: "#efd6bd",
      pink: "#e99aab",
      blue: "#a4b9e8",
      white: "#e9efff"
    };

    // ==================================================
    // DEFINIZIONE DELLE COSTELLAZIONI
    // ==================================================

    const blocks = [

      // 1 - TESTA E CAPELLI DEL PRINCIPE

      {
        color: COLORS.gold,
        closed: true,

        points: [
          [124, 162],
          [112, 155],
          [101, 143],
          [114, 145],
          [101, 130],
          [89, 125],
          [109, 126],
          [98, 114],
          [84, 109],
          [110, 110],
          [99, 96],
          [128, 101],
          [119, 87],
          [145, 96],
          [158, 92],
          [174, 100],
          [185, 114],
          [188, 130],
          [197, 121],
          [193, 144],
          [184, 158],
          [170, 168],
          [148, 170]
        ]
      },

      // 2 - CORPO DEL PRINCIPE

      {
        color: COLORS.green,

        points: [
          [121, 181],
          [112, 193],
          [111, 225],
          [98, 222],
          [91, 229],
          [95, 240],
          [112, 253],
          [130, 257],
          [150, 252],
          [172, 256],
          [193, 249],
          [205, 235],
          [203, 225],
          [194, 222],
          [181, 227],
          [180, 195],
          [175, 184],
          [164, 179]
        ]
      },

      // 3 - SCIARPA

      {
        color: COLORS.gold,
        closed: true,

        points: [
          [118, 161],
          [140, 171],
          [168, 174],
          [181, 180],
          [181, 188],
          [169, 193],
          [148, 190],
          [126, 182],
          [104, 176],
          [82, 173],
          [61, 178],
          [42, 184],
          [24, 178],
          [12, 166],
          [4, 149],
          [22, 164],
          [9, 140],
          [29, 157],
          [48, 161],
          [70, 153],
          [92, 153]
        ]
      },

      // 4 - SECONDA ESTREMITÀ DELLA SCIARPA

      {
        color: COLORS.gold,

        points: [
          [161, 191],
          [145, 203],
          [126, 211],
          [103, 215],
          [83, 212],
          [67, 206],
          [83, 205],
          [66, 196],
          [93, 202],
          [115, 198],
          [134, 188]
        ]
      },

      // 5 - SILHOUETTE DELLA VOLPE

      {
        color: COLORS.orange,

        points: [
          [221, 244],
          [215, 230],
          [220, 223],
          [222, 198],
          [229, 181],
          [218, 176],
          [225, 165],
          [217, 157],
          [228, 156],
          [224, 137],
          [228, 125],
          [245, 146],
          [255, 141],
          [264, 126],
          [274, 139],
          [277, 157],
          [287, 169],
          [278, 173],
          [269, 174],
          [274, 195],
          [277, 219],
          [276, 233]
        ].map(([x, y]) => [x - 5, y + 3])
      },

      // 6 - CODA DELLA VOLPE

      {
        color: COLORS.orange,

        points: [
          [245, 232],
          [260, 230],
          [276, 233],
          [295, 239],
          [311, 252],
          [327, 269],
          [306, 274],
          [289, 268],
          [274, 255],
          [260, 248],
          [241, 244],
          [221, 244]
        ].map(([x, y]) => [x - 5, y + 3])
      },

      // 7 - FIORE DELLA ROSA

      {
        color: COLORS.pink,
        closed: true,

        points: [
          [334, 210],
          [324, 204],
          [320, 193],
          [327, 187],
          [338, 187],
          [346, 193],
          [341, 204]
        ]
      },

      // 8 - STELO E FOGLIE DELLA ROSA

      {
        color: COLORS.green,

        points: [
          [328, 279],
          [322, 244],
          [326, 228],
          [334, 210]
        ]
      },

      // 9 - SUPERFICIE SINISTRA DELL'ASTEROIDE

      {
        color: COLORS.blue,
        arc: true,

        points: getArcPoints(12, 105, 7)
      },

      // 10 - SUPERFICIE CENTRALE

      {
        color: COLORS.blue,
        arc: true,

        points: getArcPoints(200, 216, 2)
      },

      // 11 - SUPERFICIE DESTRA

      {
        color: COLORS.blue,
        arc: true,

        points: getArcPoints(322, 358, 4)
      }
    ];

    // ==================================================
    // STATO DEL MINIGIOCO
    // ==================================================

    let blockIndex = 0;
    let currentIndex = 0;

    let status = "playing";

    let activePointer = null;
    let previousPointerPosition = null;
    let lastTouchedIndex = -1;

    let transitionTimer = null;
    let feedbackTimer = null;

    let secretTaps = 0;
    let secretTimer = null;

    let starElements = [];

    // ==================================================
    // INTERFACCIA
    // ==================================================

    ns.openModal(`
        <div class="stars-game">

            <header class="modal-header">

                <h2 class="modal-title">
                    ${ns.escapeText(ns.TEXTS.starsGame.title)}
                </h2>

                <button class="close-btn"
                    id="stars-close"
                    aria-label="${ns.escapeText(ns.TEXTS.starsGame.close)}">
                    ✕
                </button>

            </header>

            <div class="stars-intro">

                <span class="stars-eyebrow">
                    ${ns.escapeText(ns.TEXTS.starsGame.eyebrow)}
                </span>

                <p id="stars-prompt">
                    ${ns.escapeText(ns.TEXTS.starsGame.introduction)}
                </p>

            </div>

            <div class="stars-progress">

                <div class="stars-progress-track">

                    <div id="stars-progress-fill"></div>

                </div>

                <span id="stars-progress-label"></span>

            </div>

            <div id="stars-stage">

                <svg id="stars-canvas"
                    viewBox="0 35 370 280"
                    xmlns="http://www.w3.org/2000/svg">

                    <defs>

                        <radialGradient id="constellation-sky">

                            <stop offset="0%"
                                stop-color="#17233e"/>

                            <stop offset="65%"
                                stop-color="#0c142a"/>

                            <stop offset="100%"
                                stop-color="#060b17"/>

                        </radialGradient>

                        <radialGradient id="constellation-halo">

                            <stop offset="0%"
                                stop-color="#e0e9ff"
                                stop-opacity=".85"/>

                            <stop offset="100%"
                                stop-color="#e0e9ff"
                                stop-opacity="0"/>

                        </radialGradient>

                    </defs>

                    <!-- Cielo -->

                    <rect
                        x="0" y="0"
                        width="370" height="350"
                        fill="url(#constellation-sky)"/>

                    <!-- Stelle decorative -->

                    <g id="stars-background"></g>

                    <!-- Costellazioni completate -->

                    <g id="stars-completed"></g>

                    <!-- Collegamento in corso -->

                    <g id="stars-current-lines"></g>

                    <!-- Stelle numerate interattive -->

                    <g id="stars-current-nodes"></g>

                    <!-- Decorazioni finali -->

                    <g id="stars-final-details"></g>

                </svg>

            </div>

            <div id="stars-feedback"
                aria-live="polite">

                ${ns.escapeText(ns.TEXTS.starsGame.instruction)}

            </div>

            <div id="stars-controls">

                <span class="stars-instruction">

                    ${ns.escapeText(ns.TEXTS.starsGame.gesture)}

                </span>

            </div>

        </div>
    `);

    // ==================================================
    // ELEMENTI DOM
    // ==================================================

    const game =
      document.querySelector(".stars-game");

    const svg =
      document.getElementById("stars-canvas");

    const background =
      document.getElementById("stars-background");

    const completed =
      document.getElementById("stars-completed");

    const currentLines =
      document.getElementById("stars-current-lines");

    const currentNodes =
      document.getElementById("stars-current-nodes");

    const finalDetails =
      document.getElementById("stars-final-details");

    const prompt =
      document.getElementById("stars-prompt");

    const feedback =
      document.getElementById("stars-feedback");

    const controls =
      document.getElementById("stars-controls");

    const progressFill =
      document.getElementById("stars-progress-fill");

    const progressLabel =
      document.getElementById("stars-progress-label");

    const SVG_NS = "http://www.w3.org/2000/svg";

    const totalStars = blocks.reduce(
      (total, block) => total + block.points.length,
      0
    );

    // ==================================================
    // GEOMETRIA DELL'ASTEROIDE
    // ==================================================

    function arcY(x) {

      const centerX = 185;
      const centerY = 481;
      const radius = 245;

      return centerY - Math.sqrt(
        radius ** 2 - (x - centerX) ** 2
      );
    }

    function getArcPoints(startX, endX, count) {

      return Array.from({ length: count }, (_, i) => {

        const t = i / (count - 1);

        const x =
          startX + (endX - startX) * t;

        return [x, arcY(x)];
      });
    }

    // ==================================================
    // FUNZIONI SVG
    // ==================================================

    function createSVG(tag, attributes = {}) {

      const element =
        document.createElementNS(SVG_NS, tag);

      Object.entries(attributes).forEach(
        ([key, value]) => {

          element.setAttribute(key, value);
        }
      );

      return element;
    }

    function distance(a, b) {

      return Math.hypot(
        a[0] - b[0],
        a[1] - b[1]
      );
    }

    function getPath(block, points, complete = false) {

      if (points.length < 2) return "";

      // L'asteroide utilizza un arco circolare
      // anziché segmenti rettilinei.

      if (block.arc) {

        const first = points[0];
        const last = points[points.length - 1];

        return `
                M${first[0]} ${first[1]}
                A245 245 0 0 1 ${last[0]} ${last[1]}
            `;
      }

      let path = points.map(([x, y], i) =>

        `${i === 0 ? "M" : "L"}${x} ${y}`

      ).join(" ");

      if (complete && block.closed) {

        path += " Z";
      }

      return path;
    }

    // ==================================================
    // GENERAZIONE DEL CIELO STELLATO
    // ==================================================

    function generateBackgroundStars() {

      background.innerHTML = "";

      for (let i = 0; i < SETTINGS.backgroundStars; i++) {

        const x = Math.random() * SETTINGS.width;
        const y = 35 + Math.random() * 280;

        const radius =
          0.25 + Math.random() * 0.7;

        const opacity =
          0.12 + Math.random() * 0.25;

        const star = createSVG("circle", {
          cx: x,
          cy: y,
          r: radius,
          fill: "#b9c9ed",
          opacity: opacity
        });

        background.appendChild(star);
      }
    }

    // ==================================================
    // DISEGNO DELLE LINEE DELLA COSTELLAZIONE
    // ==================================================

    function drawLines(container, block, points, isComplete) {

      container.innerHTML = "";

      const path = getPath(
        block,
        points,
        isComplete
      );

      if (!path) return;

      // Alone esterno

      container.appendChild(
        createSVG("path", {
          d: path,
          fill: "none",
          stroke: block.color,
          "stroke-width": 7,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          opacity: 0.045
        })
      );

      // Alone intermedio

      container.appendChild(
        createSVG("path", {
          d: path,
          fill: "none",
          stroke: block.color,
          "stroke-width": 3,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          opacity: 0.12
        })
      );

      // Linea principale

      container.appendChild(
        createSVG("path", {
          d: path,
          fill: "none",
          stroke: block.color,
          "stroke-width": 1.3,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          opacity: 0.95
        })
      );
    }

    function drawCompletedBlock(block) {

      const group = createSVG("g", {
        class: "stars-completed-block"
      });

      drawLines(
        group,
        block,
        block.points,
        true
      );

      block.points.forEach(([x, y]) => {

        group.appendChild(
          createSVG("circle", {
            cx: x,
            cy: y,
            r: 5.5,
            fill: block.color,
            opacity: 0.06
          })
        );

        group.appendChild(
          createSVG("circle", {
            cx: x,
            cy: y,
            r: 1.7,
            fill: block.color
          })
        );
      });

      completed.appendChild(group);
    }

    // ==================================================
    // POSIZIONAMENTO DEI NUMERETTI
    // ==================================================

    function getLabelPosition(points, index, placedLabels) {

      const [x, y] = points[index];

      const labelWidth =
        String(index + 1).length * 6 + 2;

      const labelHeight = 11;

      const offsets = [
        [8, -8],
        [-8, -8],
        [9, 8],
        [-9, 8],
        [0, -13],
        [0, 15],
        [15, 0],
        [-15, 0],
        [16, -13],
        [-16, -13],
        [16, 13],
        [-16, 13]
      ];

      let best = null;
      let bestScore = Infinity;

      offsets.forEach(([dx, dy], candidateIndex) => {

        const candidate = {
          x: x + dx,
          y: y + dy,
          width: labelWidth,
          height: labelHeight
        };

        let score = candidateIndex * 0.15;

        // Evita di uscire dai bordi.

        if (
          candidate.x - labelWidth / 2 < 2 ||
          candidate.x + labelWidth / 2 > 368 ||
          candidate.y - labelHeight / 2 < 38 ||
          candidate.y + labelHeight / 2 > 312
        ) {
          score += 1000;
        }

        // Evita di coprire altre stelle.

        points.forEach(([px, py]) => {

          if (
            Math.abs(px - candidate.x)
            < labelWidth / 2 + 3 &&
            Math.abs(py - candidate.y)
            < labelHeight / 2 + 3
          ) {

            score += 35;
          }
        });

        // Evita sovrapposizioni tra numeretti.

        placedLabels.forEach(label => {

          if (
            Math.abs(label.x - candidate.x)
            < (label.width + labelWidth) / 2 + 2 &&
            Math.abs(label.y - candidate.y)
            < (label.height + labelHeight) / 2 + 2
          ) {

            score += 70;
          }
        });

        if (score < bestScore) {

          best = candidate;
          bestScore = score;
        }
      });

      placedLabels.push(best);

      return best;
    }

    // ==================================================
    // GENERAZIONE DELLE STELLE DEL BLOCCO CORRENTE
    // ==================================================

    function drawCurrentStars() {

      currentNodes.innerHTML = "";

      starElements = [];

      const block = blocks[blockIndex];
      const placedLabels = [];

      block.points.forEach(([x, y], index) => {

        const group = createSVG("g", {
          class: "constellation-node",
          "data-index": index
        });

        // Alone luminoso

        const halo = createSVG("circle", {
          cx: x,
          cy: y,
          r: 8,
          fill: "url(#constellation-halo)",
          opacity: 0.15
        });

        // Stella vera e propria

        const star = createSVG("circle", {
          cx: x,
          cy: y,
          r: SETTINGS.starRadius,
          fill: COLORS.white,
          class: "constellation-node-core"
        });

        // Posizione del numero

        const labelPosition = getLabelPosition(
          block.points,
          index,
          placedLabels
        );

        const number = createSVG("text", {
          x: labelPosition.x,
          y: labelPosition.y,

          "text-anchor": "middle",
          "dominant-baseline": "central",

          class: "constellation-number"
        });

        number.textContent = index + 1;

        group.appendChild(halo);
        group.appendChild(star);
        group.appendChild(number);

        currentNodes.appendChild(group);

        starElements.push({
          group,
          star,
          halo,
          number
        });
      });
    }

    // ==================================================
    // AVANZAMENTO COMPLESSIVO
    // ==================================================

    function updateProgress() {

      let connected = 0;

      for (let i = 0; i < blockIndex; i++) {

        connected += blocks[i].points.length;
      }

      connected += currentIndex;

      connected = Math.min(connected, totalStars);

      const percentage =
        connected / totalStars * 100;

      progressFill.style.width =
        `${percentage}%`;

      progressLabel.textContent =
        `${connected} / ${totalStars}`;
    }

    // ==================================================
    // CARICAMENTO DEL BLOCCO
    // ==================================================

    function loadBlock() {

      if (!game.isConnected) return;

      currentIndex = 0;
      lastTouchedIndex = -1;

      status = "playing";

      currentLines.innerHTML = "";

      feedback.textContent =
        ns.TEXTS.starsGame.instruction;

      feedback.className = "";

      drawCurrentStars();

      // Animazione di comparsa delle nuove stelle.

      currentNodes.classList.remove("stars-appear");

      void currentNodes.getBoundingClientRect();

      currentNodes.classList.add("stars-appear");

      updateProgress();
    }

    // ==================================================
    // AGGIORNAMENTO DEL DISEGNO
    // ==================================================

    function updateCurrentDrawing() {

      const block = blocks[blockIndex];

      const connectedPoints =
        block.points.slice(0, currentIndex);

      drawLines(
        currentLines,
        block,
        connectedPoints,
        false
      );

      starElements.forEach((element, index) => {

        const connected = index < currentIndex;

        element.star.setAttribute(
          "fill",
          connected ? block.color : COLORS.white
        );

        element.star.setAttribute(
          "r",
          connected ? 1.8 : SETTINGS.starRadius
        );

        element.halo.setAttribute(
          "opacity",
          connected ? 0.45 : 0.15
        );

        element.number.style.opacity =
          connected ? "0" : "1";
      });

      updateProgress();
    }

    // ==================================================
    // ERRORE
    // ==================================================

    function showError(index) {

      const element = starElements[index];

      if (!element) return;

      element.group.classList.remove(
        "constellation-error"
      );

      void element.group.getBoundingClientRect();

      element.group.classList.add(
        "constellation-error"
      );

      feedback.className = "stars-error";

      feedback.textContent =
        ns.TEXTS.starsGame.error;

      ns.playChime(220, 0.1);

      clearTimeout(feedbackTimer);

      feedbackTimer = setTimeout(() => {

        if (status !== "playing") return;

        feedback.className = "";

        feedback.textContent =
          ns.TEXTS.starsGame.instruction;

      }, 850);
    }

    // ==================================================
    // SELEZIONE DI UNA STELLA
    // ==================================================

    function selectStar(index) {

      if (status !== "playing") return;

      const block = blocks[blockIndex];

      // Le stelle già collegate vengono ignorate.

      if (index < currentIndex) return;

      // Stella sbagliata.

      if (index !== currentIndex) {

        showError(index);

        return;
      }

      // Stella corretta.

      currentIndex++;

      clearTimeout(feedbackTimer);

      feedback.className = "";

      feedback.textContent =
        ns.TEXTS.starsGame.instruction;

      updateCurrentDrawing();

      // Piccola melodia durante il collegamento.

      const notes = [
        392,
        440,
        493.88,
        587.33,
        659.25,
        783.99,
        880
      ];

      ns.playChime(
        notes[(currentIndex - 1) % notes.length],
        0.12
      );

      // Blocco completato.

      if (currentIndex === block.points.length) {

        completeBlock();
      }
    }

    // ==================================================
    // COMPLETAMENTO DEL BLOCCO
    // ==================================================

    function completeBlock() {

      status = "transition";

      activePointer = null;
      previousPointerPosition = null;

      const block = blocks[blockIndex];

      drawCompletedBlock(block);

      currentNodes.innerHTML = "";
      currentLines.innerHTML = "";

      starElements = [];

      feedback.className = "stars-success";

      feedback.textContent =
        ns.TEXTS.starsGame.blockCompleted;

      ns.playChime(880, 0.3);

      transitionTimer = setTimeout(() => {

        if (!game.isConnected) return;

        const overlay =
          document.getElementById("modal-overlay");

        if (!overlay?.classList.contains("open")) {

          status = "closed";

          return;
        }

        blockIndex++;
        currentIndex = 0;

        if (blockIndex >= blocks.length) {

          finishConstellation();

        } else {

          loadBlock();
        }

      }, SETTINGS.transitionDuration);
    }

    // ==================================================
    // GESTIONE DELLE COORDINATE
    // ==================================================

    function getPointerPosition(event) {

      const matrix = svg.getScreenCTM();

      if (!matrix) return null;

      const point = svg.createSVGPoint();

      point.x = event.clientX;
      point.y = event.clientY;

      const transformed = point.matrixTransform(
        matrix.inverse()
      );

      return [transformed.x, transformed.y];
    }

    // ==================================================
    // RICERCA DELLA STELLA TOCCATA
    // ==================================================

    function findStarAt(position) {

      if (status !== "playing") return -1;

      const points =
        blocks[blockIndex].points;

      let nearestIndex = -1;

      let nearestDistance =
        SETTINGS.hitRadius;

      points.forEach((point, index) => {

        const d = distance(point, position);

        if (d < nearestDistance) {

          nearestIndex = index;
          nearestDistance = d;
        }
      });

      return nearestIndex;
    }

    function processPointerPosition(position) {

      if (!position || status !== "playing") return;

      const index = findStarAt(position);

      if (index === -1) {

        lastTouchedIndex = -1;

        return;
      }

      if (index === lastTouchedIndex) return;

      lastTouchedIndex = index;

      selectStar(index);
    }

    // ==================================================
    // INPUT - TOCCO E MOUSE
    // ==================================================

    svg.addEventListener("pointerdown", event => {

      if (status !== "playing") return;

      if (activePointer !== null) return;

      if (
        event.pointerType === "mouse" &&
        event.button !== 0
      ) return;

      event.preventDefault();

      activePointer = event.pointerId;

      svg.setPointerCapture(event.pointerId);

      previousPointerPosition =
        getPointerPosition(event);

      lastTouchedIndex = -1;

      processPointerPosition(
        previousPointerPosition
      );
    });

    // ==================================================
    // INPUT - TRASCINAMENTO
    // ==================================================

    svg.addEventListener("pointermove", event => {

      if (status !== "playing") return;

      if (event.pointerId !== activePointer) return;

      event.preventDefault();

      const position = getPointerPosition(event);

      if (!position) return;

      if (!previousPointerPosition) {

        previousPointerPosition = position;
      }

      // Campiona il percorso del dito, così le stelle
      // vengono rilevate anche con movimenti rapidi.

      const start = previousPointerPosition;

      const length = distance(start, position);

      const samples = Math.max(
        1,
        Math.ceil(length / 3)
      );

      for (let i = 1; i <= samples; i++) {

        if (status !== "playing") break;

        const t = i / samples;

        const sample = [
          start[0] + (position[0] - start[0]) * t,
          start[1] + (position[1] - start[1]) * t
        ];

        processPointerPosition(sample);
      }

      if (status === "playing") {

        previousPointerPosition = position;
      }
    });

    function stopPointer(event) {

      if (event.pointerId !== activePointer) return;

      activePointer = null;

      previousPointerPosition = null;

      lastTouchedIndex = -1;
    }

    svg.addEventListener("pointerup", stopPointer);

    svg.addEventListener("pointercancel", stopPointer);

    svg.addEventListener(
      "lostpointercapture",
      stopPointer
    );

    // ==================================================
    // DETTAGLI FINALI DELL'ILLUSTRAZIONE
    // ==================================================

    function drawFinalDetails() {

      finalDetails.innerHTML = `

            <!-- Dettagli del vestito -->

            <g fill="none"
                stroke="${COLORS.green}"
                stroke-width="1.2"
                stroke-linejoin="round"
                stroke-linecap="round">

                <path d="
                    M125 198
                    L126 220
                    L133 235
                    L169 235
                    L175 220
                    L176 198
                "/>

                <path d="
                    M112 253
                    L125 244
                    L137 239
                    L163 239
                    L181 245
                    L193 249
                "/>

            </g>

            <!-- Ciocche dei capelli e pieghe della sciarpa -->

            <g fill="none"
                stroke="${COLORS.gold}"
                stroke-width="1.1"
                stroke-linecap="round"
                stroke-linejoin="round"
                opacity=".8">

                <path d="
                    M137 111
                    L150 116
                    L145 106
                    L159 112
                    L168 121
                "/>

                <path d="
                    M119 135
                    L135 141
                    L129 130
                    L141 135
                "/>

                <path d="
                    M67 165 L79 161
                    M65 170 L80 166
                    M146 180 L160 183
                    M145 184 L159 188
                "/>

            </g>

            <!-- Punta della coda della volpe -->

            <g transform="translate(-5 3)">

                <path
                    d="M303 272
                       L300 266
                       L308 265
                       L305 259
                       L314 256"

                    fill="none"
                    stroke="${COLORS.cream}"
                    stroke-width="1.2"
                    stroke-linejoin="round"/>

            </g>

            <!-- Foglie della rosa -->

            <g fill="none"
                stroke="${COLORS.green}"
                stroke-width="1.2"
                stroke-linejoin="round">

                <path d="
                    M326 228
                    L312 216
                    L309 222
                    L316 231
                    Z
                "/>

                <path d="
                    M326 228
                    L342 220
                    L353 221
                    L345 228
                    Z
                "/>

            </g>

            <!-- Corona del Piccolo Principe -->

            <g fill="none"
                stroke="${COLORS.gold}"
                stroke-width="1.2"
                stroke-linejoin="round">

                <path d="
                    M142 76
                    L136 58
                    L148 65
                    L156 50
                    L165 65
                    L180 57
                    L173 76
                    Z
                "/>

            </g>

            <!-- Stella grande -->

            <path
                d="M58 67
                   L62 79
                   L71 83
                   L62 88
                   L58 100
                   L54 88
                   L45 83
                   L54 79 Z"

                fill="none"
                stroke="${COLORS.gold}"
                stroke-width="1.2"/>

            <!-- Stella piccola -->

            <path
                d="M218 80
                   L221 86
                   L226 89
                   L221 92
                   L218 98
                   L215 92
                   L210 89
                   L215 86 Z"

                fill="none"
                stroke="${COLORS.gold}"
                stroke-width="1.1"/>

            <!-- Pianeta con gli anelli -->

            <g fill="none"
                stroke="${COLORS.gold}"
                stroke-width="1.2">

                <ellipse cx="288" cy="70"
                    rx="14" ry="12"/>

                <ellipse cx="288" cy="70"
                    rx="24" ry="5"
                    transform="rotate(35 288 70)"/>

            </g>

        `;

      finalDetails.classList.add(
        "stars-final-appear"
      );
    }

    // ==================================================
    // COMPLETAMENTO DEL MINIGIOCO
    // ==================================================

    function finishConstellation() {

      if (
        status === "finished" ||
        status === "closed"
      ) return;

      clearTimeout(transitionTimer);
      clearTimeout(feedbackTimer);
      clearTimeout(secretTimer);

      status = "finished";

      activePointer = null;

      currentLines.innerHTML = "";
      currentNodes.innerHTML = "";

      progressFill.style.width = "100%";

      progressLabel.textContent =
        `${totalStars} / ${totalStars}`;

      game.classList.add(
        "constellation-finished"
      );

      drawFinalDetails();

      prompt.textContent =
        ns.TEXTS.starsGame.completed;

      feedback.className =
        "stars-final-quote";

      feedback.textContent =
        ns.TEXTS.starsGame.finalQuote;

      controls.innerHTML = `
            <button class="btn-primary"
                id="stars-reveal">

                ${ns.escapeText(ns.TEXTS.starsGame.reveal)}

            </button>
        `;

      document.getElementById("stars-reveal")
        .onclick = showReward;

      ns.playChime(783.99, 0.6);
    }

    // ==================================================
    // RICOMPENSA FINALE
    // ==================================================

    function showReward() {

      if (status !== "finished") return;

      status = "reward";

      prompt.textContent =
        ns.TEXTS.starsGame.rewardDialogue;

      feedback.className = "";
      feedback.textContent = "";

      controls.innerHTML = `

            <div class="stars-reward">

                <span class="stars-reward-icon">
                    ✦
                </span>

                <span class="stars-reward-label">

                    ${ns.escapeText(ns.TEXTS.starsGame.reward)}

                </span>

                <strong>

                    ${ns.CONFIG.codes[2]}

                </strong>

            </div>

            <button class="btn-primary"
                id="stars-finish">

                ${ns.escapeText(ns.TEXTS.starsGame.collect)}

            </button>

        `;

      document.getElementById("stars-finish")
        .onclick = closeGame;

      // Sblocca il frammento dopo aver aggiornato
      // correttamente tutta l'interfaccia.

      unlockFragment(2);
    }

    // ==================================================
    // EASTER EGG
    // ==================================================

    game.querySelector(".stars-eyebrow")
      .addEventListener("click", () => {

        if (
          status === "finished" ||
          status === "reward" ||
          status === "closed"
        ) return;

        clearTimeout(secretTimer);

        secretTaps++;

        if (secretTaps >= 5) {

          secretTaps = 0;

          clearTimeout(transitionTimer);
          clearTimeout(feedbackTimer);

          completed.innerHTML = "";

          // Disegna tutte le costellazioni
          // senza dover collegare le stelle.

          blocks.forEach(block => {

            drawCompletedBlock(block);
          });

          blockIndex = blocks.length;
          currentIndex = 0;

          finishConstellation();

          return;
        }

        secretTimer = setTimeout(() => {

          secretTaps = 0;

        }, 1000);
      });

    // ==================================================
    // CHIUSURA
    // ==================================================

    function closeGame() {

      status = "closed";

      activePointer = null;

      clearTimeout(transitionTimer);
      clearTimeout(feedbackTimer);
      clearTimeout(secretTimer);

      ns.closeModal();
    }

    document.getElementById("stars-close")
      .onclick = closeGame;

    // ==================================================
    // INIZIALIZZAZIONE
    // ==================================================

    generateBackgroundStars();

    loadBlock();
  };
})(window.B612);