(function () {
  if (window.__OPOVO_ZPA1_DESMATE) return;
  window.__OPOVO_ZPA1_DESMATE = true;

  function loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src; s.async = false; s.onload = cb; s.onerror = cb;
    document.head.appendChild(s);
  }

  function ensureGSAP(cb) {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      return cb();
    }
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', function () {
      loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', function () {
        if (window.gsap && window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
        cb();
      });
    });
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
      '  .opdm-top{padding:68px 14px 0;flex-direction:column;gap:10px;}',
      '  .opdm-h{font-size:23px;}.opdm-sub{font-size:13px;}',
      '  .opdm-metrics{width:100%!important;justify-content:space-between;padding:8px 12px;}',
      '  .opdm-m{text-align:left;padding-left:10px;}',
      '  .opdm-m b{font-size:22px;}',
      '  .opdm-bottom{padding:0 14px 14px;flex-direction:column;align-items:stretch;gap:8px;}',
      '  .opdm-caption{max-width:100%;padding:10px 12px 9px;}',
      '  .opdm-cap-t{font-size:14.5px;}.opdm-cap-p{font-size:13px;}',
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

      // Pre-render realistic terrain floor, concrete texture & 6 aerial botanical canopy sprites (60 fps!)
      function makeNoisePattern(base, w, h, seed, isConcrete) {
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var g = c.getContext('2d');
        var r = mulberry32(seed);
        g.fillStyle = base;
        g.fillRect(0, 0, w, h);

        if (!isConcrete) {
          // Dappled moss & Fortaleza grass/soil variation
          for (var m = 0; m < 26; m++) {
            g.fillStyle = r() > 0.5 ? 'rgba(84,126,76,0.12)' : 'rgba(155,148,112,0.10)';
            g.beginPath();
            g.arc(r() * w, r() * h, 10 + r() * 24, 0, 6.283);
            g.fill();
          }
          for (var s = 0; s < 520; s++) {
            g.fillStyle = r() > 0.45 ? 'rgba(42,84,48,0.18)' : 'rgba(218,228,198,0.22)';
            g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
          }
        } else {
          // Mineral concrete aggregate & faint architectural slab joints
          for (var p = 0; p < 18; p++) {
            g.fillStyle = r() > 0.5 ? 'rgba(110,106,98,0.08)' : 'rgba(242,240,235,0.12)';
            g.beginPath();
            g.arc(r() * w, r() * h, 8 + r() * 20, 0, 6.283);
            g.fill();
          }
          for (var a = 0; a < 620; a++) {
            g.fillStyle = r() > 0.5 ? 'rgba(88,84,78,0.16)' : 'rgba(255,255,255,0.18)';
            g.fillRect(r() * w, r() * h, 1.2, 1.2);
          }
          g.strokeStyle = 'rgba(92,88,80,0.18)';
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(0, 0); g.lineTo(w, 0);
          g.moveTo(0, 0); g.lineTo(0, h);
          g.moveTo(w / 2, 0); g.lineTo(w / 2, h);
          g.moveTo(0, h / 2); g.lineTo(w, h / 2);
          g.stroke();
        }
        return ctx.createPattern(c, 'repeat');
      }

      function makeCrownSprite(seed) {
        var c = document.createElement('canvas');
        c.width = 64; c.height = 64;
        var g = c.getContext('2d');
        var r = mulberry32(seed);
        var cx = 32, cy = 32;

        // Soft directional ground shadow (bottom-right, matching sunlight from upper-left)
        g.fillStyle = 'rgba(16,36,20,0.28)';
        g.beginPath();
        g.ellipse(cx + 4.5, cy + 5.5, 20, 17, 0.25, 0, 6.283);
        g.fill();

        // Deep irregular understory silhouette (16 overlapping scalloped puffs)
        var baseAng = r() * 6.283;
        g.fillStyle = '#0F3D22';
        for (var k = 0; k < 14; k++) {
          var ang = baseAng + (k / 14) * 6.283 + (r() - 0.5) * 0.28;
          var dist = 7 + r() * 7;
          var pr = 7 + r() * 4.5;
          g.beginPath();
          g.arc(cx + Math.cos(ang) * dist + 0.8, cy + Math.sin(ang) * dist + 1.2, pr, 0, 6.283);
          g.fill();
        }
        // Rich dark mid-canopy
        var darkTones = ['#14532D', '#166033', '#195E36'];
        for (var d = 0; d < 12; d++) {
          var ang2 = r() * 6.283;
          var dist2 = r() * 11;
          g.fillStyle = darkTones[d % darkTones.length];
          g.beginPath();
          g.arc(cx + Math.cos(ang2) * dist2, cy + Math.sin(ang2) * dist2, 6 + r() * 5, 0, 6.283);
          g.fill();
        }
        // Mid-bright foliage clusters
        var midTones = ['#1E6B38', '#2B7A43', '#388A4B'];
        for (var m = 0; m < 10; m++) {
          var ang3 = r() * 6.283;
          var dist3 = r() * 9.5;
          g.fillStyle = midTones[m % midTones.length];
          g.beginPath();
          g.arc(cx + Math.cos(ang3) * dist3 - 1.5, cy + Math.sin(ang3) * dist3 - 1.8, 5 + r() * 4.5, 0, 6.283);
          g.fill();
        }
        // Upper-left sunlit Fortaleza leaf highlights + bright flecks
        for (var h = 0; h < 7; h++) {
          g.fillStyle = h < 4 ? 'rgba(101,168,90,0.88)' : 'rgba(134,196,112,0.75)';
          g.beginPath();
          g.arc(cx - 2 - r() * 9, cy - 2.5 - r() * 9, 2.8 + r() * 3.8, 0, 6.283);
          g.fill();
        }
        for (var f = 0; f < 16; f++) {
          g.fillStyle = 'rgba(187,232,162,0.48)';
          g.beginPath();
          g.arc(cx - 10 + r() * 18, cy - 11 + r() * 18, 0.9 + r() * 1.1, 0, 6.283);
          g.fill();
        }
        return c;
      }

      var grassPat = makeNoisePattern('#C5D6BE', 160, 160, 44101, false);
      var concPat = makeNoisePattern('#CBC7BD', 160, 160, 88203, true);
      var crownSprites = [
        makeCrownSprite(101), makeCrownSprite(207), makeCrownSprite(313),
        makeCrownSprite(419), makeCrownSprite(523), makeCrownSprite(631)
      ];

      // Build 153 trees with organic aerial distribution (no mechanical grid rows!)
      var rand = mulberry32(202612);
      var trees = [];
      for (var i = 0; i < 153; i++) {
        var isCaj = i < 106;
        var baseX = 0.03 + rand() * 0.94;
        var depth = rand();
        var baseY = 0.54 + depth * 0.25;
        var scale = 0.72 + depth * 0.44 + (rand() - 0.5) * 0.14;
        var fallOrder = baseX * 0.86 + (1 - depth) * 0.14;
        var rot = rand() * 6.283;
        trees.push({
          x: baseX, y: baseY, s: scale, isCaj: isCaj,
          order: fallOrder, rot: rot, spr: i % crownSprites.length,
          chipA: rand() * 6.283
        });
      }
      // Subtle dust motes along the active clearing frontier
      var dustMotes = [];
      for (var dm = 0; dm < 24; dm++) {
        dustMotes.push({ yf: rand(), dx: (rand() - 0.5) * 24, r: 2 + rand() * 4.5, ph: rand() * 6.283 });
      }
      trees.sort(function (a, b) { return a.y - b.y; });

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

      function drawAerialStump(tx, ty, sc, chipA) {
        var sr = 4.2 * sc;
        // Faint shadow on raw concrete
        ctx.fillStyle = 'rgba(42,38,34,0.22)';
        ctx.beginPath();
        ctx.ellipse(tx + 1.4, ty + 1.6, sr * 1.15, sr * 0.92, 0, 0, 6.283);
        ctx.fill();
        // Dark bark outer ring
        ctx.fillStyle = '#4E3622';
        ctx.beginPath();
        ctx.arc(tx, ty, sr * 1.05, 0, 6.283);
        ctx.fill();
        // Pale sapwood face
        ctx.fillStyle = '#D9BC94';
        ctx.beginPath();
        ctx.arc(tx, ty, sr * 0.80, 0, 6.283);
        ctx.fill();
        // Heartwood ring
        ctx.fillStyle = '#A87B4F';
        ctx.beginPath();
        ctx.arc(tx, ty, sr * 0.44, 0, 6.283);
        ctx.fill();
        ctx.strokeStyle = 'rgba(78,54,34,0.45)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(tx, ty, sr * 0.62, 0, 6.283);
        ctx.stroke();
        // 2 tiny woodchips near cut stump
        ctx.fillStyle = '#CFB086';
        ctx.fillRect(tx + Math.cos(chipA) * (sr + 3), ty + Math.sin(chipA) * (sr + 3), 2.6 * sc, 1.3 * sc);
        ctx.fillRect(tx + Math.cos(chipA + 2.1) * (sr + 4.5), ty + Math.sin(chipA + 2.1) * (sr + 4.5), 1.9 * sc, 1.2 * sc);
      }

      function drawTree(tx, ty, sc, fallT, relightT, sprIdx, rot, chipA) {
        var activeFall = fallT * (1 - relightT);

        // Realistic aerial stump appears once frontier hits
        if (fallT > 0.12) {
          drawAerialStump(tx, ty, sc, chipA);
        }

        // Brief ochre dust puff during the cut transition
        if (activeFall > 0.12 && activeFall < 0.85) {
          var puffA = Math.sin(((activeFall - 0.12) / 0.73) * Math.PI) * 0.34;
          ctx.fillStyle = 'rgba(182,150,114,' + puffA.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(tx, ty, (14 + activeFall * 14) * sc, 0, 6.283);
          ctx.fill();
        }

        var alpha = 1 - Math.min(1, activeFall * 1.18);
        if (alpha <= 0.03) return;

        var sprSize = (46 * sc) * (relightT > 0 ? lerp(0.55, 1.0, relightT) : lerp(1.0, 0.58, activeFall));
        ctx.save();
        ctx.translate(tx, ty);
        ctx.globalAlpha = alpha;

        // Warm sunlit gold halo ring when relit by Cajazeiras veto
        if (relightT > 0.2) {
          ctx.strokeStyle = 'rgba(217,119,6,' + (relightT * 0.72).toFixed(2) + ')';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(0, 0, sprSize * 0.44, 0, 6.283);
          ctx.stroke();
        }

        ctx.rotate(rot + activeFall * 0.35);
        ctx.drawImage(crownSprites[sprIdx], -sprSize / 2, -sprSize / 2, sprSize, sprSize);
        ctx.restore();
      }

      function draw(p) {
        curP = p;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (elHint) elHint.style.opacity = String(Math.max(0, 1 - p * 14).toFixed(2));

        // Phase 1 (0 -> 0.74): Concrete clearing sweeps across 153 aerial crowns
        var cutP = clamp01((p - 0.06) / 0.66);
        // Phase 2 (0.78 -> 0.96): Mayor's veto restores the 106 Cajazeiras trees!
        var vetoP = clamp01((p - 0.78) / 0.16);

        // Soft upper atmosphere blending smoothly with article #FFFFFF top fade
        var heat = cutP * (1 - vetoP * 0.45);
        var bgR = Math.round(lerp(236, 239, heat));
        var bgG = Math.round(lerp(243, 232, heat));
        var bgB = Math.round(lerp(236, 222, heat));
        ctx.fillStyle = 'rgb(' + bgR + ',' + bgG + ',' + bgB + ')';
        ctx.fillRect(0, 0, W, H);
        sticky.style.backgroundColor = 'rgb(' + bgR + ',' + bgG + ',' + bgB + ')';

        // Ground plane with realistic moss/grass texture
        var stR = canvas.getBoundingClientRect();
        var topEl = wrap.querySelector('.opdm-top');
        var botEl = wrap.querySelector('.opdm-bottom');
        var mob = W < 768;
        var safeTop = (topEl ? (topEl.getBoundingClientRect().bottom - stR.top) : 180) + 14;
        var safeBot = (botEl ? (botEl.getBoundingClientRect().top - stR.top) : (H - 120)) - 12;
        var groundY = mob ? (safeTop + Math.min(28, Math.max(10, (safeBot - safeTop) * 0.06))) : Math.min(H * 0.36, safeTop + 20);
        ctx.fillStyle = grassPat || '#C5D6BE';
        ctx.fillRect(0, groundY, W, H - groundY);

        // Subtle horizon edge fade into upper background
        var hg = ctx.createLinearGradient(0, groundY, 0, groundY + 38);
        hg.addColorStop(0, 'rgb(' + bgR + ',' + bgG + ',' + bgB + ')');
        hg.addColorStop(1, 'rgba(' + bgR + ',' + bgG + ',' + bgB + ',0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, groundY, W, 38);

        // Advancing mineral concrete slab with scraped-earth frontier dust!
        var concW = W * cutP;
        if (concW > 2) {
          ctx.fillStyle = concPat || '#CBC7BD';
          ctx.fillRect(0, groundY, concW, H - groundY);

          // Top edge fade on concrete too so no hard seam
          ctx.fillStyle = hg;
          ctx.fillRect(0, groundY, concW, 38);

          // Realistic scraped-earth / ochre dust band along the clearing edge
          if (cutP < 0.99) {
            var band = ctx.createLinearGradient(concW - 18, 0, concW + 14, 0);
            band.addColorStop(0, 'rgba(168,125,86,0)');
            band.addColorStop(0.55, 'rgba(168,125,86,0.44)');
            band.addColorStop(1, 'rgba(168,125,86,0)');
            ctx.fillStyle = band;
            ctx.fillRect(concW - 18, groundY, 32, H - groundY);

            // Subtle drifting dust motes along active frontier
            for (var d = 0; d < dustMotes.length; d++) {
              var m = dustMotes[d];
              var my = groundY + m.yf * (H - groundY);
              var mx = concW + m.dx + Math.sin(cutP * 14 + m.ph) * 6;
              ctx.fillStyle = 'rgba(196,170,136,0.28)';
              ctx.beginPath();
              ctx.arc(mx, my, m.r, 0, 6.283);
              ctx.fill();
            }
          }
        }

        // Draw all 153 realistic aerial trees
        var padX = mob ? 22 : Math.max(48, (W - 1080) / 2);
        var spanX = W - padX * 2;
        var minY = groundY + 34;
        var maxY = Math.max(minY + 60, safeBot - 16);
        var standingCount = 0;
        for (var i = 0; i < trees.length; i++) {
          var tr = trees[i];
          var tx = padX + tr.x * spanX;
          var ty = minY + ((tr.y - 0.54) / 0.25) * (maxY - minY);
          var localFall = clamp01((cutP * 1.18 - tr.order) / 0.16);
          var relight = tr.isCaj ? vetoP : 0;
          if (localFall < 0.5 || relight > 0.5) standingCount++;
          drawTree(tx, ty, tr.s * (mob ? 0.88 : 1.08), localFall, relight, tr.spr, tr.rot, tr.chipA);
        }

        // Update live counters & editorial caption (exact 9.608 m² for Cajazeiras veto!)
        if (elBar) elBar.style.width = (p * 100).toFixed(1) + '%';
        var greenArea = vetoP > 0.05
          ? Math.round(lerp(Math.round((standingCount / 153) * 14574), 9608, vetoP))
          : Math.round((standingCount / 153) * 14574);
        if (elTrees) {
          elTrees.textContent = standingCount;
          elTrees.className = standingCount < 110 ? 'warn' : '';
        }
        if (elArea) {
          elArea.textContent = greenArea.toLocaleString('pt-BR') + ' m²';
          elArea.className = standingCount < 110 ? 'warn' : '';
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

      ensureGSAP(function () {
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || !window.ScrollTrigger) {
          draw(0.5);
          return;
        }
        window.ScrollTrigger.create({
          trigger: wrap.querySelector('.opdm-track'),
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: function (self) { draw(self.progress); }
        });
        setTimeout(function () { window.ScrollTrigger.refresh(); }, 450);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
