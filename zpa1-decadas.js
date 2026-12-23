(function () {
  if (window.__OPOVO_ZPA1_DECADAS) return;
  window.__OPOVO_ZPA1_DECADAS = true;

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
    if (!document.getElementById('opdc-fnt')) {
      var lk = document.createElement('link');
      lk.id = 'opdc-fnt'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    if (document.getElementById('opdc-css')) return;
    var st = document.createElement('style');
    st.id = 'opdc-css';
    st.textContent = [
      '.opdc-root{position:relative;width:100%;margin:24px 0;background:#FFFFFF;color:#141413;font-family:"Roboto Condensed",Arial,sans-serif;box-sizing:border-box;overflow-x:clip;}',
      '.opdc-root *{box-sizing:border-box;font-family:"Roboto Condensed",Arial,sans-serif;}',
      '[data-opovo-zpa1-decadas] div{width:auto;}',
      '.opdc-track{position:relative;width:100%;height:230vh;min-height:1450px;}',
      '.opdc-sticky{position:sticky;top:0;width:100%;height:100vh;height:100dvh;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;background:#FAF9F5;border-top:1px solid #E5E2D9;border-bottom:1px solid #E5E2D9;}',
      '.opdc-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}',

      '.opdc-top{position:relative;z-index:3;width:100%!important;max-width:1080px;margin:0 auto;padding:84px 32px 0;display:flex;justify-content:space-between;align-items:flex-end;gap:20px;pointer-events:none;}',
      '.opdc-h{font-size:clamp(24px,3vw,36px);font-weight:800;line-height:1.04;color:#141413;max-width:460px;}',
      '.opdc-sub{font-size:clamp(13.5px,1.35vw,15px);color:#5C5B56;margin-top:5px;max-width:420px;line-height:1.36;}',

      '.opdc-clock{width:auto!important;text-align:right;padding-left:18px;border-left:2px solid rgba(20,20,19,0.18);}',
      '.opdc-year{font-size:clamp(42px,5.2vw,64px);font-weight:800;line-height:0.9;color:#141413;font-variant-numeric:tabular-nums;letter-spacing:-0.02em;}',
      '.opdc-year.cut{color:#C84020;}',
      '.opdc-year.grow{color:#15803D;}',
      '.opdc-ylbl{font-size:13px;font-weight:700;color:#45433E;margin-top:5px;white-space:nowrap;}',

      '.opdc-bot{position:relative;z-index:3;width:100%!important;max-width:1080px;margin:0 auto;padding:0 32px 18px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px;pointer-events:none;}',
      '.opdc-cap{width:auto!important;max-width:520px;background:rgba(255,255,255,0.96);border-left:4px solid #15803D;padding:10px 15px 9px;pointer-events:none;}',
      '.opdc-cap.cut{border-left-color:#C84020;}',
      '.opdc-cap-t{font-size:16.5px;font-weight:800;color:#141413;line-height:1.14;margin-bottom:3px;}',
      '.opdc-cap-p{font-size:14px;color:#2D2C29;line-height:1.38;}',
      '.opdc-cap-p strong{color:#141413;font-weight:800;}',
      '.opdc-bar{width:100%!important;height:2px;background:#E5E2D9;border-radius:1px;overflow:hidden;margin-top:9px;}',
      '.opdc-bar-f{height:100%;width:0%;background:#141413;}',
      '.opdc-credit{width:auto!important;font-size:11.5px;font-weight:700;color:#5C5B56;text-align:right;white-space:nowrap;}',

      '@media (max-width:767px){',
      '  .opdc-top{padding:68px 14px 0;flex-direction:column;align-items:flex-start;gap:8px;}',
      '  .opdc-clock{text-align:left;padding-left:10px;display:flex;align-items:baseline;gap:10px;}',
      '  .opdc-year{font-size:36px;}',
      '  .opdc-ylbl{margin-top:0;font-size:12.5px;}',
      '  .opdc-bot{padding:0 14px 12px;flex-direction:column;align-items:stretch;gap:6px;}',
      '  .opdc-cap{max-width:100%;padding:9px 12px;}',
      '  .opdc-credit{text-align:left;font-size:10.5px;}',
      '}'
    ].join('');
    document.head.appendChild(st);
  }

  function boot() {
    injectCSS();
    document.querySelectorAll('[data-opovo-zpa1-decadas]').forEach(function (wrap) {
      wrap.classList.add('opdc-root');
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
        + '<div class="opdc-track">'
        + '  <div class="opdc-sticky">'
        + '    <canvas class="opdc-canvas"></canvas>'
        + '    <div class="opdc-top">'
        + '      <div>'
        + '        <div class="opdc-h">Derrubar leva um dia. Recuperar leva décadas.</div>'
        + '        <div class="opdc-sub">Por que plantar mudas novas não substitui no curto prazo as árvores adultas que já existem nos terrenos de ZPA 1.</div>'
        + '      </div>'
        + '      <div class="opdc-clock">'
        + '        <div class="opdc-year" id="opdcYear">2026</div>'
        + '        <div class="opdc-ylbl" id="opdcYLbl">Árvore adulta preservada</div>'
        + '      </div>'
        + '    </div>'
        + '    <div class="opdc-bot">'
        + '      <div class="opdc-cap" id="opdcCap">'
        + '        <div class="opdc-cap-t" id="opdcCapT">Mata adulta já formada</div>'
        + '        <div class="opdc-cap-p" id="opdcCapP">As árvores adultas dos terrenos de ZPA 1 retêm água da chuva no solo, abrigam fauna e aliviam o calor no entorno.</div>'
        + '        <div class="opdc-bar"><div class="opdc-bar-f" id="opdcBar"></div></div>'
        + '      </div>'
        + '      <div class="opdc-credit">Fonte: Juliana Borges (CRBio-05) e LAI/Seuma · Central de Dados O POVO+</div>'
        + '    </div>'
        + '  </div>'
        + '</div>';

      var cv = wrap.querySelector('.opdc-canvas');
      var ctx = cv.getContext('2d');
      var elYear = wrap.querySelector('#opdcYear');
      var elYLbl = wrap.querySelector('#opdcYLbl');
      var elCap = wrap.querySelector('#opdcCap');
      var elCapT = wrap.querySelector('#opdcCapT');
      var elCapP = wrap.querySelector('#opdcCapP');
      var elBar = wrap.querySelector('#opdcBar');

      function mulberry32(a) {
        return function () {
          var t = a += 0x6D2B79F5;
          t = Math.imul(t ^ t >>> 15, t | 1);
          t ^= t + Math.imul(t ^ t >>> 7, t | 61);
          return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
      }

      // 9 well-spaced realistic botanical trees (desktop) / 7 on narrow mobile
      var GROVE = [
        { xf: 0.12, sc: 0.80, dy: -3, lag: 0.05, dir: -1, seed: 301 },
        { xf: 0.22, sc: 0.94, dy: 2,  lag: 0.01, dir: 1,  seed: 317 },
        { xf: 0.32, sc: 0.76, dy: -6, lag: 0.07, dir: -1, seed: 331 },
        { xf: 0.42, sc: 0.98, dy: 3,  lag: 0.00, dir: 1,  seed: 349 },
        { xf: 0.51, sc: 1.04, dy: 5,  lag: 0.02, dir: -1, seed: 367 },
        { xf: 0.61, sc: 0.82, dy: -4, lag: 0.06, dir: 1,  seed: 383 },
        { xf: 0.70, sc: 0.96, dy: 2,  lag: 0.03, dir: -1, seed: 401 },
        { xf: 0.79, sc: 0.78, dy: -5, lag: 0.08, dir: 1,  seed: 419 },
        { xf: 0.88, sc: 0.88, dy: 1,  lag: 0.04, dir: -1, seed: 439 }
      ];

      // Precompute deterministic soil speckles & grass tufts
      var soilRand = mulberry32(9901);
      var soilSpecks = [];
      for (var ss = 0; ss < 220; ss++) {
        soilSpecks.push([soilRand(), soilRand(), 0.8 + soilRand() * 1.8, soilRand() > 0.5]);
      }
      var grassTufts = [];
      for (var gt = 0; gt < 95; gt++) {
        grassTufts.push([gt / 94, 4 + soilRand() * 8, (soilRand() - 0.5) * 6]);
      }

      var W = 1200, H = 680, dpr = 1, curP = 0;

      function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = cv.clientWidth || window.innerWidth;
        H = cv.clientHeight || window.innerHeight;
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        draw(curP);
      }

      function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
      function lerp(a, b, t) { return a + (b - a) * t; }

      function drawOrganicTree(cx, groundY, scale, fallT, alpha, seed, servicePct) {
        if (alpha <= 0.02 || scale <= 0.04) return;
        var r = mulberry32(seed);
        ctx.save();
        ctx.translate(cx, groundY);
        ctx.rotate(fallT * 1.45);
        ctx.globalAlpha = alpha;

        var h = 152 * scale;
        var w = 15 * scale;

        // Organic branching roots below ground + moisture/infiltration halo when mature
        if (fallT < 0.22) {
          if (servicePct > 35) {
            var mAlpha = ((servicePct - 35) / 65) * 0.22;
            var mg = ctx.createRadialGradient(0, 26 * scale, 4, 0, 26 * scale, 68 * scale);
            mg.addColorStop(0, 'rgba(34, 130, 168, ' + mAlpha.toFixed(3) + ')');
            mg.addColorStop(1, 'rgba(34, 130, 168, 0)');
            ctx.fillStyle = mg;
            ctx.beginPath();
            ctx.ellipse(0, 26 * scale, 68 * scale, 26 * scale, 0, 0, 6.283);
            ctx.fill();
          }
          ctx.lineCap = 'round';
          var rootBranches = [
            [-12, 16, -34, 28, -56, 36, 3.2],
            [11, 18, 32, 30, 54, 39, 3.1],
            [-4, 24, -14, 42, -22, 52, 2.4],
            [6, 22, 16, 38, 28, 49, 2.2],
            [-28, 26, -42, 42, -48, 48, 1.5],
            [28, 28, 44, 43, 52, 48, 1.4]
          ];
          rootBranches.forEach(function (rb) {
            ctx.strokeStyle = 'rgba(84, 56, 34, 0.52)';
            ctx.lineWidth = Math.max(0.9, rb[6] * scale);
            ctx.beginPath();
            ctx.moveTo(0, 2);
            ctx.quadraticCurveTo(rb[0] * scale, rb[1] * scale, rb[2] * scale, rb[3] * scale);
            ctx.quadraticCurveTo(rb[2] * scale, rb[3] * scale, rb[4] * scale, rb[5] * scale);
            ctx.stroke();
          });
        }

        // Flared root collar & shaded curved trunk (sunlit left bark, deep shadow right)
        var curve = (r() - 0.5) * 14 * scale;
        var barkGrad = ctx.createLinearGradient(-w, 0, w, 0);
        barkGrad.addColorStop(0, '#765438');
        barkGrad.addColorStop(0.55, '#593D27');
        barkGrad.addColorStop(1, '#3D2818');
        ctx.fillStyle = barkGrad;
        ctx.beginPath();
        ctx.moveTo(-w * 0.92, 3);
        ctx.quadraticCurveTo(-w * 0.52, -h * 0.14, -w * 0.42 + curve * 0.4, -h * 0.42);
        ctx.quadraticCurveTo(-w * 0.30 + curve * 0.8, -h * 0.62, -w * 0.24 + curve, -h * 0.76);
        ctx.lineTo(w * 0.24 + curve, -h * 0.76);
        ctx.quadraticCurveTo(w * 0.34 + curve * 0.8, -h * 0.60, w * 0.45 + curve * 0.4, -h * 0.40);
        ctx.quadraticCurveTo(w * 0.58, -h * 0.14, w * 0.92, 3);
        ctx.closePath();
        ctx.fill();

        // Secondary & tertiary organic limbs
        var tips = [
          [curve - 46 * scale, -h * 0.94],
          [curve - 28 * scale, -h * 1.12],
          [curve + 2 * scale, -h * 1.18],
          [curve + 30 * scale, -h * 1.09],
          [curve + 48 * scale, -h * 0.91]
        ];
        ctx.strokeStyle = '#4B321F';
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(1.2, 5.2 * scale);
        ctx.beginPath();
        ctx.moveTo(curve * 0.6, -h * 0.56); ctx.quadraticCurveTo(curve - 18 * scale, -h * 0.72, tips[0][0], tips[0][1]);
        ctx.moveTo(curve * 0.7, -h * 0.64); ctx.lineTo(tips[1][0], tips[1][1]);
        ctx.moveTo(curve * 0.8, -h * 0.68); ctx.lineTo(tips[2][0], tips[2][1]);
        ctx.moveTo(curve * 0.7, -h * 0.62); ctx.lineTo(tips[3][0], tips[3][1]);
        ctx.moveTo(curve * 0.6, -h * 0.54); ctx.quadraticCurveTo(curve + 20 * scale, -h * 0.70, tips[4][0], tips[4][1]);
        ctx.stroke();

        // Dappled multi-layered botanical foliage cloud around branch tips
        var layerCols = ['#0E3B20', '#14532D', '#1E753F', '#4EA858', '#7BC46E'];
        tips.forEach(function (tp, ti) {
          // Shadow understory puffs
          ctx.fillStyle = layerCols[0];
          for (var s0 = 0; s0 < 4; s0++) {
            ctx.beginPath();
            ctx.arc(tp[0] + (r() - 0.5) * 28 * scale + 2 * scale, tp[1] + (r() - 0.4) * 20 * scale + 5 * scale, (18 + r() * 11) * scale, 0, 6.283);
            ctx.fill();
          }
          // Dark canopy body
          ctx.fillStyle = layerCols[1];
          for (var s1 = 0; s1 < 4; s1++) {
            ctx.beginPath();
            ctx.arc(tp[0] + (r() - 0.5) * 26 * scale, tp[1] + (r() - 0.5) * 18 * scale, (15 + r() * 10) * scale, 0, 6.283);
            ctx.fill();
          }
          // Mid leaf clusters
          ctx.fillStyle = layerCols[2];
          for (var s2 = 0; s2 < 4; s2++) {
            ctx.beginPath();
            ctx.arc(tp[0] + (r() - 0.5) * 22 * scale - 2 * scale, tp[1] + (r() - 0.5) * 18 * scale - 2 * scale, (12 + r() * 9) * scale, 0, 6.283);
            ctx.fill();
          }
          // Sunlit upper-left tips
          if (ti < 4) {
            ctx.fillStyle = layerCols[3];
            for (var s3 = 0; s3 < 3; s3++) {
              ctx.beginPath();
              ctx.arc(tp[0] - (3 + r() * 12) * scale, tp[1] - (4 + r() * 12) * scale, (8 + r() * 7) * scale, 0, 6.283);
              ctx.fill();
            }
            ctx.fillStyle = 'rgba(123,196,110,0.68)';
            ctx.beginPath();
            ctx.arc(tp[0] - (6 + r() * 7) * scale, tp[1] - (8 + r() * 7) * scale, (5 + r() * 4.5) * scale, 0, 6.283);
            ctx.fill();
          }
        });
        ctx.restore();
      }

      function drawStumpAndStake(tx, ty, sc, showStake, stakeAlpha) {
        // Realistic cut stump with bark bevel and pale wood face
        ctx.save();
        ctx.fillStyle = '#4B321F';
        ctx.beginPath();
        ctx.moveTo(tx - 24 * sc, ty + 2);
        ctx.lineTo(tx - 21 * sc, ty - 11 * sc);
        ctx.lineTo(tx - 9 * sc, ty - 11 * sc);
        ctx.lineTo(tx - 6 * sc, ty + 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D9BC94';
        ctx.beginPath();
        ctx.ellipse(tx - 15 * sc, ty - 11 * sc, 6.2 * sc, 2.2 * sc, 0, 0, 6.283);
        ctx.fill();
        ctx.strokeStyle = '#9E7349';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Nursery support stake + tie band (fades away once sapling matures)
        if (showStake && stakeAlpha > 0.03) {
          ctx.globalAlpha = stakeAlpha;
          var stX = tx + 2 * sc;
          ctx.fillStyle = '#8B6844';
          ctx.fillRect(stX, ty - 38 * sc, 2.6 * sc, 40 * sc);
          ctx.strokeStyle = '#2B2824';
          ctx.lineWidth = Math.max(1, 1.5 * sc);
          ctx.beginPath();
          ctx.moveTo(stX, ty - 26 * sc); ctx.lineTo(tx + 12 * sc, ty - 24 * sc);
          ctx.stroke();
        }
        ctx.restore();
      }

      function draw(p) {
        curP = p;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Phases:
        // 0.00 -> 0.16: Adult grove standing (2026)
        // 0.16 -> 0.28: Cut happens fast (1 day!)
        // 0.30 -> 0.96: New sapling grows slowly from 2027 to 2056 (30 years!)
        var cutT = clamp01((p - 0.16) / 0.12);
        var growT = clamp01((p - 0.30) / 0.66);

        // Environmental recovery curve (slow in first 10 years, accelerates after year 15)
        var servicePct = p < 0.16 ? 100 : (p < 0.30 ? Math.round((1 - cutT) * 100) : Math.round(Math.pow(growT, 1.45) * 100));
        var heatFactor = 1 - servicePct / 100;

        // Atmospheric sky gradient + radial sun glow
        var skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.78);
        skyGrad.addColorStop(0, 'rgb(' + Math.round(lerp(231, 252, heatFactor)) + ',' + Math.round(lerp(241, 239, heatFactor)) + ',' + Math.round(lerp(233, 216, heatFactor)) + ')');
        skyGrad.addColorStop(1, 'rgb(' + Math.round(lerp(249, 243, heatFactor)) + ',' + Math.round(lerp(251, 223, heatFactor)) + ',' + Math.round(lerp(249, 194, heatFactor)) + ')');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        // Subtle radial sun glow shifting warmer during dry midday heat
        var sunGrad = ctx.createRadialGradient(W * 0.26, H * 0.28, 12, W * 0.26, H * 0.28, Math.max(W, H) * 0.42);
        sunGrad.addColorStop(0, heatFactor > 0.4 ? 'rgba(253,224,155,0.42)' : 'rgba(255,255,240,0.52)');
        sunGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, W, H);

        // Measure REAL rendered header & footer bounds so trees and timeline NEVER overlap text!
        var stR = cv.getBoundingClientRect();
        var topEl = wrap.querySelector('.opdc-top');
        var botEl = wrap.querySelector('.opdc-bot');
        var safeTop = (topEl ? (topEl.getBoundingClientRect().bottom - stR.top) : 180) + 18;
        var safeBot = (botEl ? (botEl.getBoundingClientRect().top - stR.top) : (H - 120)) - 14;
        var tlY = safeBot - 22;
        var groundY = tlY - 36;
        var availTreeH = Math.max(85, groundY - safeTop);

        // Faint heat-shimmer curves rising when forest is cleared
        if (heatFactor > 0.45) {
          ctx.strokeStyle = 'rgba(217, 119, 6, ' + ((heatFactor - 0.45) * 0.24).toFixed(3) + ')';
          ctx.lineWidth = 1.4;
          for (var hw = 0; hw < 6; hw++) {
            var hx = W * (0.14 + hw * 0.14);
            var hShift = Math.sin(p * 18 + hw * 1.3) * 8;
            ctx.beginPath();
            ctx.moveTo(hx + hShift, groundY - 8);
            ctx.bezierCurveTo(hx - 10, groundY - 46, hx + 12, groundY - 82, hx - hShift * 0.6, groundY - 126);
            ctx.stroke();
          }
        }

        // Realistic layered soil cutaway: humus topsoil + warm Ceará ochre subsoil
        var soilGrad = ctx.createLinearGradient(0, groundY, 0, H);
        soilGrad.addColorStop(0, heatFactor > 0.55 ? '#D8C3A4' : '#C9B393');
        soilGrad.addColorStop(0.35, heatFactor > 0.55 ? '#C4A882' : '#BFA380');
        soilGrad.addColorStop(1, '#A98B68');
        ctx.fillStyle = soilGrad;
        ctx.fillRect(0, groundY, W, H - groundY);

        // Organic humus band (top 10px)
        ctx.fillStyle = heatFactor > 0.55 ? 'rgba(130, 106, 76, 0.34)' : 'rgba(64, 96, 52, 0.42)';
        ctx.fillRect(0, groundY, W, 10);

        // Fine mineral soil speckles
        for (var si = 0; si < soilSpecks.length; si++) {
          var sp = soilSpecks[si];
          ctx.fillStyle = sp[3] ? 'rgba(78,56,36,0.16)' : 'rgba(255,244,224,0.18)';
          ctx.fillRect(sp[0] * W, groundY + sp[1] * (H - groundY), sp[2], sp[2]);
        }

        // Fine deterministic grass blades along groundY (green when shaded, golden straw when exposed)
        ctx.strokeStyle = heatFactor > 0.5 ? '#B8A064' : '#3C7A42';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (var gti = 0; gti < grassTufts.length; gti++) {
          var gf = grassTufts[gti];
          var gx = gf[0] * W;
          var gh = gf[1] * (heatFactor > 0.5 ? 0.55 : 1.0);
          ctx.moveTo(gx, groundY + 1);
          ctx.lineTo(gx + gf[2] * 0.5, groundY - gh);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(20,20,19,0.22)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();

        // Timeline bar aligned cleanly with the 1080px header/footer frame!
        var tlL = W < 768 ? 16 : Math.max(32, (W - 1016) / 2);
        var tlR = W - tlL;
        ctx.strokeStyle = 'rgba(20,20,19,0.24)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(tlL, tlY); ctx.lineTo(tlR, tlY); ctx.stroke();

        var marks = [2026, 2030, 2036, 2042, 2048, 2056];
        ctx.font = '700 12px "Roboto Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#45433E';
        marks.forEach(function (yr) {
          var mx = tlL + ((yr - 2026) / 30) * (tlR - tlL);
          ctx.beginPath(); ctx.moveTo(mx, tlY - 5); ctx.lineTo(mx, tlY + 5); ctx.stroke();
          ctx.fillText(String(yr), mx, tlY + 17);
        });
        var curYear = p < 0.28 ? 2026 : Math.round(2027 + growT * 29);
        var curMx = tlL + ((curYear - 2026) / 30) * (tlR - tlL);
        ctx.fillStyle = p < 0.16 ? '#15803D' : (p < 0.36 ? '#C84020' : '#15803D');
        ctx.beginPath(); ctx.arc(curMx, tlY, 6, 0, 6.283); ctx.fill();

        // Scale trees strictly to fit inside availTreeH (tallest canopy puff reaches ~225 * sc)
        var narrow = W < 640;
        var baseSc = Math.min(narrow ? 0.72 : (W < 768 ? 0.64 : 0.80), (availTreeH * 0.84) / 225);
        var activeGrove = narrow
          ? [GROVE[0], GROVE[1], GROVE[3], GROVE[4], GROVE[6], GROVE[7], GROVE[8]]
          : GROVE;

        // Draw realistic grove balanced strictly inside [tlL .. tlR]!
        activeGrove.forEach(function (tr) {
          var tx = tlL + ((tr.xf - 0.08) / 0.84) * (tlR - tlL);
          var ty = groundY + tr.dy;
          var sc = tr.sc * baseSc;

          // Ground shade pool
          var shadeR = (88 * sc) * (servicePct / 100);
          if (shadeR > 3) {
            ctx.fillStyle = 'rgba(20, 56, 30, 0.22)';
            ctx.beginPath();
            ctx.ellipse(tx + 8 * sc, ty + 3, shadeR, shadeR * 0.14, 0, 0, 6.283);
            ctx.fill();
          }

          if (p < 0.30) {
            var localCut = clamp01((cutT - tr.lag * 0.5) / 0.85);
            if (localCut > 0.08) {
              drawStumpAndStake(tx + 15 * sc, ty, sc, false, 0);
            }
            drawOrganicTree(tx, ty, sc, localCut * tr.dir, 1 - localCut * 0.96, tr.seed, servicePct);
          } else {
            // Detailed cut stump + wooden nursery stake fading out after ~10 years
            var localGrow = clamp01((growT - tr.lag * 0.6) / (1 - tr.lag * 0.6));
            var stakeFade = 1 - clamp01((localGrow - 0.28) / 0.22);
            drawStumpAndStake(tx, ty, sc, true, stakeFade);
            var sapSc = lerp(0.16, 1.0, Math.pow(localGrow, 1.15)) * sc;
            drawOrganicTree(tx + 12 * sc, ty, sapSc, 0, 1, tr.seed, Math.round(Math.pow(localGrow, 1.45) * 100));
          }
        });

        // Update clock, progress bar and grounded journalistic captions
        elYear.textContent = curYear;
        if (elBar) elBar.style.width = (p * 100).toFixed(1) + '%';

        if (p < 0.16) {
          elYear.className = 'opdc-year grow';
          elYLbl.textContent = 'Mata adulta preservada';
          elCap.className = 'opdc-cap';
          elCapT.textContent = 'Mata adulta já formada';
          elCapP.innerHTML = 'As árvores adultas dos terrenos de ZPA 1 seguram a água da chuva no solo, abrigam fauna e aliviam o calor no entorno.';
        } else if (p < 0.34) {
          elYear.className = 'opdc-year cut';
          elYLbl.textContent = 'Corte em 1 dia · Mudas plantadas';
          elCap.className = 'opdc-cap cut';
          elCapT.textContent = 'O corte é imediato; o verde desaparece na hora';
          elCapP.innerHTML = 'Entre 2022 e 2025, Fortaleza autorizou a derrubada de <strong>6.683 árvores (5 por dia)</strong>. Mudas recém-plantadas levam anos para formar copa.';
        } else if (curYear < 2046) {
          elYear.className = 'opdc-year';
          elYLbl.textContent = (curYear - 2026) + ' anos após o corte';
          elCap.className = 'opdc-cap cut';
          elCapT.textContent = 'Uma geração inteira de espera';
          elCapP.innerHTML = 'Mesmo com metas de plantio como o <strong>Refloresta Fortaleza</strong>, a bióloga Juliana Borges lembra que mudas levam décadas para recuperar o porte de uma mata adulta.';
        } else {
          elYear.className = 'opdc-year grow';
          elYLbl.textContent = (curYear - 2026) + ' anos após o corte';
          elCap.className = 'opdc-cap';
          elCapT.textContent = 'Só em 2056 o bosque volta ao porte original';
          elCapP.innerHTML = 'Como resume a especialista: <strong>“só os filhos das crianças de hoje vão ver algum benefício, porque a geração de hoje só vai ver o malefício.”</strong>';
        }
      }

      resize();
      window.addEventListener('resize', resize);
      unlockStickyAncestors(wrap);
      setTimeout(function () { unlockStickyAncestors(wrap); }, 450);

      bindNativeScroll(wrap.querySelector('.opdc-track'), function (p) { draw(p); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
