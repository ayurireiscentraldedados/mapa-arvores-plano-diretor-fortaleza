(function () {
  if (window.__OPOVO_ZPA1_DESMATE) return;
  window.__OPOVO_ZPA1_DESMATE = true;

  function unlockStickyAncestors(el) {
    var anc = el.parentElement;
    while (anc && anc !== document.body && anc !== document.documentElement) {
      var cs = window.getComputedStyle(anc);
      if (cs.overflow === 'hidden' || cs.overflowY === 'hidden' || cs.overflowX === 'hidden') {
        anc.style.setProperty('overflow-x', 'clip', 'important');
        anc.style.setProperty('overflow-y', 'visible', 'important');
      }
      anc = anc.parentElement;
    }
  }

  function bindNativeScroll(trackEl, onProgress) {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var curP = -1, tgtP = 0, rafId = 0;

    function measure() {
      var rect = trackEl.getBoundingClientRect();
      var maxS = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      var p = -rect.top / maxS;
      tgtP = p < 0 ? 0 : (p > 1 ? 1 : p);
    }

    function tick() {
      rafId = 0;
      measure();
      if (curP < 0 || reduced) {
        curP = tgtP;
      } else {
        curP += (tgtP - curP) * 0.22;
        if (Math.abs(tgtP - curP) < 0.0008) curP = tgtP;
      }
      onProgress(curP);
      if (!reduced && Math.abs(tgtP - curP) >= 0.0008) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('orientationchange', schedule, { passive: true });
    tick();
    setTimeout(schedule, 300);
    setTimeout(schedule, 1200);
  }

  function injectCSS() {
    if (!document.getElementById('opd-fnt')) {
      var lk = document.createElement('link');
      lk.id = 'opd-fnt'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    if (document.getElementById('opdm-css')) return;
    var st = document.createElement('style');
    st.id = 'opdm-css';
    st.textContent = [
      '.opdm-root{position:relative;width:100%;margin:0;font-family:"Roboto Condensed",Arial,sans-serif;color:#141413;box-sizing:border-box;overflow-x:clip;background:#FFFFFF;}',
      '.opdm-root *{box-sizing:border-box;font-family:"Roboto Condensed",Arial,sans-serif;}',
      '[data-opovo-zpa1-desmate] div{width:auto;}',
      '.opdm-fade-t{position:absolute;top:0;left:0;right:0;height:72px;background:linear-gradient(180deg,#FFFFFF 0%,rgba(255,255,255,0) 100%);z-index:2;pointer-events:none;}',
      '.opdm-fade-b{position:absolute;bottom:0;left:0;right:0;height:72px;background:linear-gradient(0deg,#FFFFFF 0%,rgba(255,255,255,0) 100%);z-index:2;pointer-events:none;}',
      '.opdm-track{position:relative;width:100%;height:240vh;min-height:1500px;}',
      '.opdm-sticky{position:sticky;top:0;width:100%;height:100vh;height:100dvh;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;background:#F4F7F4;transition:background-color .25s linear;}',
      '.opdm-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}',

      '.opdm-top{position:relative;z-index:3;width:100%!important;max-width:1080px;margin:0 auto;padding:86px 32px 0;display:flex;justify-content:space-between;align-items:flex-end;gap:20px;pointer-events:none;}',
      '.opdm-h{font-size:clamp(26px,3.2vw,38px);font-weight:800;line-height:1.04;color:#141413;max-width:540px;}',
      '.opdm-sub{font-size:clamp(14px,1.4vw,16px);color:#45433E;max-width:500px;margin-top:5px;line-height:1.35;}',

      '.opdm-metrics{width:auto!important;display:flex;gap:22px;padding-bottom:2px;}',
      '.opdm-m{text-align:right;padding-left:18px;border-left:1px solid rgba(20,20,19,0.2);}',
      '.opdm-m:first-child{padding-left:0;border-left:0;}',
      '.opdm-m b{display:block;font-size:clamp(28px,3.2vw,40px);font-weight:800;line-height:0.95;font-variant-numeric:tabular-nums;color:#15803D;}',
      '.opdm-m b.warn{color:#C84020;}',
      '.opdm-m span{display:block;font-size:12px;font-weight:700;color:#5C5B56;margin-top:3px;}',

      '.opdm-bottom{position:relative;z-index:3;width:100%!important;max-width:1080px;margin:0 auto;padding:0 32px 24px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;pointer-events:none;}',
      '.opdm-caption{width:auto!important;max-width:540px;background:rgba(255,255,255,0.96);border-left:4px solid #15803D;padding:12px 16px 10px;pointer-events:none;}',
      '.opdm-caption.danger{border-left-color:#C84020;}',
      '.opdm-caption.veto{border-left-color:#D97706;}',
      '.opdm-cap-t{font-size:17px;font-weight:800;color:#141413;line-height:1.15;margin-bottom:3px;}',
      '.opdm-cap-p{font-size:14.5px;color:#2D2C29;line-height:1.4;}',
      '.opdm-cap-p strong{color:#141413;font-weight:800;}',
      '.opdm-bar{width:100%!important;height:2px;background:rgba(20,20,19,0.12);border-radius:1px;overflow:hidden;margin-top:10px;}',
      '.opdm-bar-f{height:100%;width:0%;background:#141413;}',
      '.opdm-hint{width:auto!important;font-size:12px;font-weight:700;color:#2D2C29;background:rgba(255,255,255,0.88);padding:5px 10px;border-radius:2px;letter-spacing:0.01em;transition:opacity .25s ease;}',

      '@media (max-width:767px){',
      '  .opdm-top{padding:66px 16px 0;flex-direction:column;align-items:center;text-align:center;gap:8px;}',
      '  .opdm-h{font-size:22px;line-height:1.06;max-width:340px;margin:0 auto;}',
      '  .opdm-sub{font-size:13px;max-width:330px;margin:4px auto 0;line-height:1.32;}',
      '  .opdm-metrics{width:auto!important;justify-content:center;gap:22px;padding:2px 0 0;}',
      '  .opdm-m{text-align:center;padding-left:22px;border-left:1px solid rgba(20,20,19,0.2);}',
      '  .opdm-m:first-child{padding-left:0;border-left:0;}',
      '  .opdm-m b{font-size:24px;}',
      '  .opdm-bottom{padding:0 14px 14px;flex-direction:column;align-items:stretch;gap:6px;}',
      '  .opdm-caption{max-width:100%;padding:10px 13px 9px;}',
      '  .opdm-cap-t{font-size:15px;}.opdm-cap-p{font-size:13px;}',
      '  .opdm-hint{display:none;}',
      '}'
    ].join('');
    document.head.appendChild(st);
  }

  // Deterministic pseudo-random for organic forest layout of exactly 153 trees
  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function boot() {
    injectCSS();
    document.querySelectorAll('[data-opovo-zpa1-desmate]').forEach(function (wrap) {
      wrap.classList.add('opdm-root');
      var par = wrap.parentElement;
      if (par && par.classList.contains('c-embed')) {
        par.style.setProperty('display', 'block', 'important');
        par.style.setProperty('width', '100%', 'important');
        par.style.setProperty('max-width', '100%', 'important');
      }
      function alignFullBleed() {
        wrap.style.setProperty('margin-left', '0px', 'important');
        wrap.style.setProperty('width', '100%', 'important');
        wrap.style.setProperty('max-width', 'none', 'important');
        var cw = document.documentElement.clientWidth;
        var rect = wrap.getBoundingClientRect();
        wrap.style.setProperty('width', cw + 'px', 'important');
        wrap.style.setProperty('flex', '0 0 ' + cw + 'px', 'important');
        wrap.style.setProperty('margin-left', (-rect.left) + 'px', 'important');
      }
      alignFullBleed();
      window.addEventListener('resize', alignFullBleed);
      setTimeout(alignFullBleed, 300);

      wrap.innerHTML = ''
        + '<div class="opdm-track">'
        + '  <div class="opdm-fade-t"></div>'
        + '  <div class="opdm-fade-b"></div>'
        + '  <div class="opdm-sticky">'
        + '    <canvas class="opdm-canvas"></canvas>'
        + '    <div class="opdm-top">'
        + '      <div>'
        + '        <div class="opdm-h">153 árvores na mira do concreto em Fortaleza</div>'
        + '        <div class="opdm-sub">As quatro áreas que a Prefeitura propôs retirar da Zona de Preservação Ambiental 1 (ZPA 1).</div>'
        + '      </div>'
        + '      <div class="opdm-metrics">'
        + '        <div class="opdm-m"><b id="opdmTrees">153</b><span>Árvores protegidas</span></div>'
        + '        <div class="opdm-m"><b id="opdmArea">14.574 m²</b><span>Cobertura verde</span></div>'
        + '      </div>'
        + '    </div>'
        + '    <div class="opdm-bottom">'
        + '      <div class="opdm-caption" id="opdmCap">'
        + '        <div class="opdm-cap-t" id="opdmCapT">O que está de pé hoje</div>'
        + '        <div class="opdm-cap-p" id="opdmCapP">Imagens de satélite mapearam 153 copas nos quatro terrenos: <strong>106 em Cajazeiras</strong>, <strong>41 no Mondubim</strong> e <strong>6 no Itaperi/Passaré</strong>.</div>'
        + '        <div class="opdm-bar"><div class="opdm-bar-f" id="opdmBar"></div></div>'
        + '      </div>'
        + '      <div class="opdm-hint" id="opdmHint">Role para ver o avanço ↓</div>'
        + '    </div>'
        + '  </div>'
        + '</div>';

      var canvas = wrap.querySelector('.opdm-canvas');
      var ctx = canvas.getContext('2d');
      var sticky = wrap.querySelector('.opdm-sticky');
      var elTrees = wrap.querySelector('#opdmTrees');
      var elArea = wrap.querySelector('#opdmArea');
      var elCap = wrap.querySelector('#opdmCap');
      var elCapT = wrap.querySelector('#opdmCapT');
      var elCapP = wrap.querySelector('#opdmCapP');
      var elBar = wrap.querySelector('#opdmBar');
      var elHint = wrap.querySelector('#opdmHint');

      // Pre-render 5 unmistakable 3/4-elevation realistic botanical tree sprites (96x116, base at 48,104)
      function makeBotanicalTreeSprite(seed, variant) {
        var c = document.createElement('canvas');
        c.width = 96; c.height = 116;
        var g = c.getContext('2d');
        var r = mulberry32(seed);
        var bx = 48, by = 104;

        // Soft directional ground shadow
        g.fillStyle = 'rgba(16,40,22,0.22)';
        g.beginPath();
        g.ellipse(bx + 4, by + 2, variant === 0 ? 25 : 21, 5.5, 0, 0, 6.283);
        g.fill();

        // Tapered, slightly curved realistic trunk + flared root base
        var lean = (r() - 0.5) * 5;
        var topY = variant === 1 ? 56 : (variant === 2 ? 60 : 62);
        var bw = variant === 0 ? 5.6 : 4.8;
        var bark = g.createLinearGradient(bx - bw - 2, 0, bx + bw + 2, 0);
        bark.addColorStop(0, '#7A583B');
        bark.addColorStop(0.55, '#5A3E27');
        bark.addColorStop(1, '#3B2616');
        g.fillStyle = bark;
        g.beginPath();
        g.moveTo(bx - bw * 1.35, by + 1);
        g.quadraticCurveTo(bx - bw * 0.72, by - 10, bx - bw * 0.58 + lean * 0.4, (by + topY) * 0.55);
        g.quadraticCurveTo(bx - bw * 0.42 + lean, topY + 6, bx - bw * 0.34 + lean, topY);
        g.lineTo(bx + bw * 0.34 + lean, topY);
        g.quadraticCurveTo(bx + bw * 0.46 + lean, topY + 6, bx + bw * 0.62 + lean * 0.4, (by + topY) * 0.55);
        g.quadraticCurveTo(bx + bw * 0.80, by - 10, bx + bw * 1.35, by + 1);
        g.closePath();
        g.fill();

        // Visible Y-shaped main limbs rising into the canopy
        var tx = bx + lean;
        g.strokeStyle = '#4B321F';
        g.lineCap = 'round';
        g.lineWidth = 3.2;
        g.beginPath();
        g.moveTo(tx, topY + 6); g.lineTo(tx - 15, topY - 12);
        g.moveTo(tx, topY + 5); g.lineTo(tx + 15, topY - 11);
        g.moveTo(tx, topY + 2); g.lineTo(tx + lean * 0.3, topY - 22);
        g.stroke();

        // 3 distinct Brazilian urban tree silhouettes
        var clusters;
        if (variant === 0) {
          // Wide lush shade crown (castanhola / mangueira style)
          clusters = [
            [tx - 21, topY - 8, 15], [tx + 20, topY - 9, 14.5],
            [tx - 13, topY - 22, 16], [tx + 13, topY - 21, 15.5],
            [tx, topY - 29, 17], [tx - 1, topY - 11, 16]
          ];
        } else if (variant === 1) {
          // Tall organic rounded crown (ipê / cajueiro style)
          clusters = [
            [tx - 15, topY - 8, 13.5], [tx + 15, topY - 9, 13.5],
            [tx - 11, topY - 25, 14.5], [tx + 11, topY - 24, 14],
            [tx, topY - 37, 15.5], [tx, topY - 17, 15]
          ];
        } else {
          // Layered double-tier native crown
          clusters = [
            [tx - 20, topY - 5, 13], [tx + 20, topY - 5, 13],
            [tx, topY - 8, 14.5], [tx - 12, topY - 24, 13.5],
            [tx + 12, topY - 23, 13.5], [tx, topY - 34, 14]
          ];
        }

        // Layer 1: Deep shaded underside
        g.fillStyle = '#0E3B20';
        clusters.forEach(function (cl) {
          g.beginPath();
          g.arc(cl[0] + 1.5, cl[1] + 3.2, cl[2], 0, 6.283);
          g.fill();
        });
        // Layer 2: Rich dark forest body
        g.fillStyle = '#14532D';
        clusters.forEach(function (cl) {
          g.beginPath();
          g.arc(cl[0], cl[1], cl[2] * 0.94, 0, 6.283);
          g.fill();
        });
        // Layer 3: Mid foliage tufts
        g.fillStyle = '#1E753F';
        clusters.forEach(function (cl) {
          for (var p = 0; p < 2; p++) {
            g.beginPath();
            g.arc(cl[0] - 1.5 + (r() - 0.5) * 9, cl[1] - 2.2 + (r() - 0.5) * 8, cl[2] * (0.58 + r() * 0.16), 0, 6.283);
            g.fill();
          }
        });
        // Layer 4: Sunlit upper-left highlights
        clusters.forEach(function (cl, idx) {
          if (idx === 1 && variant !== 0) return;
          g.fillStyle = '#4EA858';
          g.beginPath();
          g.arc(cl[0] - cl[2] * 0.28, cl[1] - cl[2] * 0.30, cl[2] * 0.44, 0, 6.283);
          g.fill();
          if (idx >= 2) {
            g.fillStyle = 'rgba(123,196,110,0.75)';
            g.beginPath();
            g.arc(cl[0] - cl[2] * 0.36, cl[1] - cl[2] * 0.40, cl[2] * 0.26, 0, 6.283);
            g.fill();
          }
        });
        return c;
      }

      var treeSprites = [
        makeBotanicalTreeSprite(101, 0),
        makeBotanicalTreeSprite(211, 1),
        makeBotanicalTreeSprite(307, 2),
        makeBotanicalTreeSprite(409, 0),
        makeBotanicalTreeSprite(521, 1)
      ];

      // Build EXACTLY 153 trees using stratified 9×17 rows with organic jitter (even edge-to-edge balance!)
      var rand = mulberry32(202612);
      var ROWS = 9, COLS = 17;
      var trees = [];
      for (var row = 0; row < ROWS; row++) {
        for (var col = 0; col < COLS; col++) {
          var xf = (col + 0.5) / COLS + (rand() - 0.5) * (0.72 / COLS);
          xf = Math.max(0.03, Math.min(0.97, xf));
          var yf = (row + 0.5) / ROWS + (rand() - 0.5) * (0.68 / ROWS);
          yf = Math.max(0.02, Math.min(0.98, yf));
          var depthSc = 0.76 + yf * 0.38 + (rand() - 0.5) * 0.08;
          var fallOrder = xf * 0.88 + (1 - yf) * 0.12;
          trees.push({
            x: xf,
            y: yf,
            s: depthSc,
            order: fallOrder,
            dir: rand() > 0.5 ? 1 : -1,
            spr: Math.floor(rand() * treeSprites.length),
            isCaj: false,
            sortKey: 0
          });
        }
      }
      // Mark exactly 106 trees as Cajazeiras (distributed naturally across the full grove, 47 left as bare stumps)
      var idxs = trees.map(function (_, idx) { return idx; });
      idxs.sort(function (a, b) {
        var ka = Math.sin(a * 12.9898 + 78.233) * 43758.5453;
        var kb = Math.sin(b * 12.9898 + 78.233) * 43758.5453;
        return (ka - Math.floor(ka)) - (kb - Math.floor(kb));
      });
      for (var ci = 0; ci < 106; ci++) trees[idxs[ci]].isCaj = true;
      // Sort back-to-front by Y so foreground canopies overlap background trunks naturally
      trees.sort(function (a, b) { return a.y - b.y; });

      // Deterministic non-repeating grass tufts across the meadow
      var grassTufts = [];
      for (var gt = 0; gt < 120; gt++) {
        grassTufts.push({ xf: rand(), yf: rand(), h: 4 + rand() * 5.5, lean: (rand() - 0.5) * 5 });
      }
      // Subtle dust motes along the active clearing frontier
      var dustMotes = [];
      for (var dm = 0; dm < 22; dm++) {
        dustMotes.push({ yf: rand(), dx: (rand() - 0.5) * 20, r: 2 + rand() * 4.2, ph: rand() * 6.283 });
      }

      var W = 1200, H = 680, dpr = 1, curP = 0;

      function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = canvas.clientWidth || window.innerWidth;
        H = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        draw(curP);
      }

      function lerp(a, b, t) { return a + (b - a) * t; }
      function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

      function drawStump34(tx, ty, sc) {
        var bw = 4.6 * sc;
        var sh = 6.2 * sc;
        // Soft ground shadow
        ctx.fillStyle = 'rgba(38,34,30,0.22)';
        ctx.beginPath();
        ctx.ellipse(tx + 1.5 * sc, ty + 1.2 * sc, bw * 1.45, 2.2 * sc, 0, 0, 6.283);
        ctx.fill();
        // Dark tapered bark base
        ctx.fillStyle = '#4B321F';
        ctx.beginPath();
        ctx.moveTo(tx - bw * 1.25, ty + 1);
        ctx.lineTo(tx - bw * 0.92, ty - sh);
        ctx.lineTo(tx + bw * 0.92, ty - sh);
        ctx.lineTo(tx + bw * 1.25, ty + 1);
        ctx.closePath();
        ctx.fill();
        // Pale oval cut wood face with subtle ring
        ctx.fillStyle = '#D9BC94';
        ctx.beginPath();
        ctx.ellipse(tx, ty - sh, bw * 0.92, 2.4 * sc, 0, 0, 6.283);
        ctx.fill();
        ctx.strokeStyle = '#9E7349';
        ctx.lineWidth = Math.max(0.7, 0.9 * sc);
        ctx.stroke();
      }

      function drawTree(tx, ty, sc, fallT, relightT, sprIdx, dir) {
        var activeFall = fallT * (1 - relightT);

        // Unmistakable 3/4 cut stump left behind when a tree falls
        if (fallT > 0.10) {
          drawStump34(tx, ty, sc);
        }

        // Brief ochre dust puff during the felling transition
        if (activeFall > 0.16 && activeFall < 0.84) {
          var puffA = Math.sin(((activeFall - 0.16) / 0.68) * Math.PI) * 0.28;
          ctx.fillStyle = 'rgba(182,150,114,' + puffA.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(tx, ty - 6 * sc, (10 + activeFall * 12) * sc, 0, 6.283);
          ctx.fill();
        }

        var alpha = 1 - Math.min(1, activeFall * 1.18);
        if (alpha <= 0.03) return;

        var drawW = 46 * sc;
        var drawH = 56 * sc;
        var anchorX = drawW * 0.5;
        var anchorY = drawH * (104 / 116);

        ctx.save();
        ctx.translate(tx, ty);
        ctx.globalAlpha = alpha;

        // Warm golden halo behind Cajazeiras trees relit by veto
        if (relightT > 0.15) {
          var hg = ctx.createRadialGradient(0, -drawH * 0.48, 2, 0, -drawH * 0.48, drawW * 0.62);
          hg.addColorStop(0, 'rgba(217,119,6,' + (relightT * 0.30).toFixed(2) + ')');
          hg.addColorStop(1, 'rgba(217,119,6,0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(0, -drawH * 0.48, drawW * 0.62, 0, 6.283);
          ctx.fill();

          ctx.strokeStyle = 'rgba(217,119,6,' + (relightT * 0.55).toFixed(2) + ')';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, -drawH * 0.50, drawW * 0.44, 0, 6.283);
          ctx.stroke();
        }

        ctx.rotate(activeFall * dir * 1.42);
        var popSc = relightT > 0 ? lerp(0.58, 1.0, relightT) : 1.0;
        ctx.scale(popSc, popSc);
        ctx.drawImage(treeSprites[sprIdx], -anchorX, -anchorY, drawW, drawH);
        ctx.restore();
      }

      function draw(p) {
        curP = p;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (elHint) elHint.style.opacity = String(Math.max(0, 1 - p * 14).toFixed(2));

        // Phase 1 (0 -> 0.74): Concrete clearing sweeps across 153 botanical trees
        var cutP = clamp01((p - 0.06) / 0.66);
        // Phase 2 (0.78 -> 0.92): Mayor's veto restores the 106 Cajazeiras trees (exact 9.608 m² at p>=0.92!)
        var vetoP = clamp01((p - 0.78) / 0.14);

        // Smooth upper sky atmosphere (morning mist -> warm dry heat)
        var heat = cutP * (1 - vetoP * 0.45);
        var skyTop = 'rgb(' + Math.round(lerp(234, 249, heat)) + ',' + Math.round(lerp(242, 239, heat)) + ',' + Math.round(lerp(235, 224, heat)) + ')';
        var skyBot = 'rgb(' + Math.round(lerp(246, 241, heat)) + ',' + Math.round(lerp(249, 222, heat)) + ',' + Math.round(lerp(246, 194, heat)) + ')';
        var skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.55);
        skyGrad.addColorStop(0, skyTop);
        skyGrad.addColorStop(1, skyBot);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);
        sticky.style.backgroundColor = skyTop;

        // Live DOM bounds for exact spacing between header metrics and bottom caption
        var stR = canvas.getBoundingClientRect();
        var topEl = wrap.querySelector('.opdm-top');
        var botEl = wrap.querySelector('.opdm-bottom');
        var mob = W < 768;
        var safeTop = (topEl ? (topEl.getBoundingClientRect().bottom - stR.top) : 180) + 12;
        var safeBot = (botEl ? (botEl.getBoundingClientRect().top - stR.top) : (H - 120)) - 10;
        var groundY = mob ? (safeTop + Math.min(26, Math.max(12, (safeBot - safeTop) * 0.06))) : Math.min(H * 0.38, safeTop + 26);

        // Clean natural meadow gradient (ZERO repeating polka-dots!)
        var meadowGrad = ctx.createLinearGradient(0, groundY, 0, H);
        meadowGrad.addColorStop(0, '#CFE1CC');
        meadowGrad.addColorStop(1, '#B6CEB4');
        ctx.fillStyle = meadowGrad;
        ctx.fillRect(0, groundY, W, H - groundY);

        // Non-repeating deterministic fine grass tufts across the meadow
        ctx.strokeStyle = 'rgba(56, 108, 62, 0.34)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (var gti = 0; gti < grassTufts.length; gti++) {
          var gf = grassTufts[gti];
          var gx = gf.xf * W;
          var gy = groundY + gf.yf * (H - groundY);
          if (gx < W * cutP) continue;
          ctx.moveTo(gx, gy); ctx.lineTo(gx + gf.lean, gy - gf.h);
          ctx.moveTo(gx, gy); ctx.lineTo(gx - gf.lean * 0.7, gy - gf.h * 0.75);
        }
        ctx.stroke();

        // Soft horizon blend line
        ctx.strokeStyle = 'rgba(72, 104, 74, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();

        // Advancing clean mineral concrete slab with scraped-earth frontier dust
        var concW = W * cutP;
        if (concW > 2) {
          var concGrad = ctx.createLinearGradient(0, groundY, 0, H);
          concGrad.addColorStop(0, '#D8D4CB');
          concGrad.addColorStop(1, '#C7C2B7');
          ctx.fillStyle = concGrad;
          ctx.fillRect(0, groundY, concW, H - groundY);

          // Subtle architectural concrete slab joints
          ctx.strokeStyle = 'rgba(92, 88, 80, 0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (var sx = 80; sx < concW; sx += 80) {
            ctx.moveTo(sx, groundY); ctx.lineTo(sx, H);
          }
          for (var sy = groundY + 64; sy < H; sy += 64) {
            ctx.moveTo(0, sy); ctx.lineTo(concW, sy);
          }
          ctx.stroke();

          // Soft ochre dust clearing band along frontier
          if (cutP < 0.99) {
            var band = ctx.createLinearGradient(concW - 18, 0, concW + 14, 0);
            band.addColorStop(0, 'rgba(168,125,86,0)');
            band.addColorStop(0.55, 'rgba(168,125,86,0.42)');
            band.addColorStop(1, 'rgba(168,125,86,0)');
            ctx.fillStyle = band;
            ctx.fillRect(concW - 18, groundY, 32, H - groundY);

            for (var d = 0; d < dustMotes.length; d++) {
              var m = dustMotes[d];
              var my = groundY + m.yf * (H - groundY);
              var mx = concW + m.dx + Math.sin(cutP * 14 + m.ph) * 5;
              ctx.fillStyle = 'rgba(196,170,136,0.28)';
              ctx.beginPath();
              ctx.arc(mx, my, m.r, 0, 6.283);
              ctx.fill();
            }
          }
        }

        // Draw all 153 unmistakable 3/4-elevation botanical trees, balanced edge-to-edge!
        var padX = mob ? 16 : Math.max(40, (W - 1080) / 2);
        var spanX = W - padX * 2;
        var minY = groundY + (mob ? 34 : 38);
        var maxY = Math.max(minY + 60, safeBot - (mob ? 12 : 16));
        var scaleMult = mob ? 0.86 : 1.05;
        var standingCount = 0;
        for (var i = 0; i < trees.length; i++) {
          var tr = trees[i];
          var tx = padX + tr.x * spanX;
          var ty = minY + tr.y * (maxY - minY);
          var localFall = clamp01((cutP * 1.18 - tr.order) / 0.16);
          var relight = tr.isCaj ? vetoP : 0;
          if (localFall < 0.5 || relight > 0.5) standingCount++;
          drawTree(tx, ty, tr.s * scaleMult, localFall, relight, tr.spr, tr.dir);
        }

        // Update live counters & editorial caption (locks cleanly onto 106 trees & 9.608 m² at p>=0.92!)
        if (elBar) elBar.style.width = (p * 100).toFixed(1) + '%';
        var displayTrees = vetoP >= 0.99 ? 106 : standingCount;
        var greenArea = vetoP >= 0.99
          ? 9608
          : (vetoP > 0.02
            ? Math.round(lerp(Math.round((standingCount / 153) * 14574), 9608, vetoP))
            : Math.round((standingCount / 153) * 14574));
        if (elTrees) {
          elTrees.textContent = displayTrees;
          elTrees.className = displayTrees < 110 ? 'warn' : '';
        }
        if (elArea) {
          elArea.textContent = greenArea.toLocaleString('pt-BR') + ' m²';
          elArea.className = displayTrees < 110 ? 'warn' : '';
        }

        if (elCap) {
          if (p < 0.14) {
            elCap.className = 'opdm-caption';
            elCapT.textContent = 'O que está de pé hoje';
            elCapP.innerHTML = 'Imagens de satélite mapearam 153 copas nos quatro terrenos: <strong>106 em Cajazeiras</strong>, <strong>41 no Mondubim</strong> e <strong>6 no Itaperi/Passaré</strong>.';
          } else if (p < 0.76) {
            elCap.className = 'opdm-caption danger';
            elCapT.textContent = 'Sem a ZPA 1, o concreto avança';
            elCapP.innerHTML = 'A mudança libera <strong>46.199 m²</strong> para construções e retira a proteção de <strong>14.574 m² de vegetação viva</strong>.';
          } else {
            elCap.className = 'opdm-caption veto';
            elCapT.textContent = 'Mesmo com o veto, 47 árvores seguem ameaçadas';
            elCapP.innerHTML = 'Após a votação, a Prefeitura anunciou veto ao trecho de <strong>Cajazeiras (106 árvores)</strong>. Os outros três terrenos continuam fora da ZPA 1.';
          }
        }
      }

      resize();
      window.addEventListener('resize', resize);
      unlockStickyAncestors(wrap);
      setTimeout(function () { unlockStickyAncestors(wrap); }, 450);

      bindNativeScroll(wrap.querySelector('.opdm-track'), function (p) { draw(p); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
