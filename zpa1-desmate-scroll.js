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
      '.opdm-caption{width:auto!important;max-width:540px;background:rgba(255,255,255,0.96);border-left:4px solid #15803D;padding:12px 16px 10px;pointer-events:auto;}',
      '.opdm-caption.danger{border-left-color:#C84020;}',
      '.opdm-caption.veto{border-left-color:#D97706;}',
      '.opdm-cap-t{font-size:17px;font-weight:800;color:#141413;line-height:1.15;margin-bottom:3px;}',
      '.opdm-cap-p{font-size:14.5px;color:#2D2C29;line-height:1.4;}',
      '.opdm-cap-p strong{color:#141413;font-weight:800;}',
      '.opdm-nav{width:100%!important;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:9px;padding-top:7px;border-top:1px solid #E5E2D9;flex-wrap:wrap;}',
      '.opdm-steps{width:auto!important;display:flex;gap:5px;flex-wrap:wrap;}',
      '.opdm-step{border:1px solid #D5D2C8;background:#F6F5F1;color:#45433E;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:3px;cursor:pointer;line-height:1.2;transition:all .15s;}',
      '.opdm-step.on{background:#141413;border-color:#141413;color:#FFFFFF;}',
      '.opdm-skip{border:0;background:transparent;color:#5C5B56;font-size:11.5px;font-weight:700;padding:3px 4px;cursor:pointer;text-decoration:underline;text-underline-offset:2px;}',
      '.opdm-skip:hover{color:#141413;}',
      '.opdm-bar{width:100%!important;height:3px;background:rgba(20,20,19,0.12);border-radius:2px;overflow:hidden;margin-top:8px;}',
      '.opdm-bar-f{height:100%;width:0%;background:#141413;}',

      '@media (max-width:767px){',
      '  .opdm-top{padding:68px 14px 0;flex-direction:column;gap:10px;}',
      '  .opdm-h{font-size:23px;}.opdm-sub{font-size:13px;}',
      '  .opdm-metrics{width:100%!important;justify-content:space-between;padding:8px 12px;}',
      '  .opdm-m{text-align:left;padding-left:10px;}',
      '  .opdm-m b{font-size:22px;}',
      '  .opdm-bottom{padding:0 14px 14px;flex-direction:column;align-items:stretch;gap:8px;}',
      '  .opdm-caption{max-width:100%;padding:10px 12px 9px;}',
      '  .opdm-cap-t{font-size:14.5px;}.opdm-cap-p{font-size:13px;}',
      '  .opdm-step{font-size:11px;padding:3px 7px;}',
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
        + '        <div class="opdm-h">153 árvores que podem perder proteção em Fortaleza</div>'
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
        + '        <div class="opdm-cap-p" id="opdmCapP">Imagens de satélite identificaram 153 árvores nos quatro terrenos: <strong>106 em Cajazeiras</strong>, <strong>41 no Mondubim</strong> e <strong>6 no Itaperi/Passaré</strong>.</div>'
        + '        <div class="opdm-nav">'
        + '          <div class="opdm-steps">'
        + '            <button type="button" class="opdm-step on" data-p="0.04">1. Hoje</button>'
        + '            <button type="button" class="opdm-step" data-p="0.52">2. Sem ZPA 1</button>'
        + '            <button type="button" class="opdm-step" data-p="0.94">3. Veto</button>'
        + '          </div>'
        + '          <button type="button" class="opdm-skip">Pular ↓</button>'
        + '        </div>'
        + '        <div class="opdm-bar"><div class="opdm-bar-f" id="opdmBar"></div></div>'
        + '      </div>'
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
      var stepBtns = wrap.querySelectorAll('.opdm-step');
      var trackEl = wrap.querySelector('.opdm-track');

      stepBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetP = parseFloat(btn.getAttribute('data-p')) || 0;
          var topY = trackEl.getBoundingClientRect().top + window.scrollY;
          var maxScroll = Math.max(1, trackEl.offsetHeight - window.innerHeight);
          window.scrollTo({ top: topY + targetP * maxScroll, behavior: 'smooth' });
        });
      });
      var skipBtn = wrap.querySelector('.opdm-skip');
      if (skipBtn) {
        skipBtn.addEventListener('click', function () {
          var endY = trackEl.getBoundingClientRect().top + window.scrollY + trackEl.offsetHeight - 50;
          window.scrollTo({ top: endY, behavior: 'smooth' });
        });
      }

      // Build 153 trees with organic natural jitter (no mechanical grid rows!)
      var rand = mulberry32(202612);
      var trees = [];
      for (var i = 0; i < 153; i++) {
        var isCaj = i < 106;
        var baseX = 0.02 + rand() * 0.96;
        var depth = rand();
        var baseY = 0.54 + depth * 0.25;
        var scale = 0.72 + depth * 0.44 + (rand() - 0.5) * 0.12;
        var fallOrder = baseX * 0.85 + (1 - depth) * 0.15;
        var fallDir = rand() > 0.5 ? 1 : -1;
        var tones = ['#14532D', '#166534', '#15803D', '#1E7A45', '#236B40'];
        var tone = tones[Math.floor(rand() * tones.length)];
        trees.push({
          x: baseX, y: baseY, s: scale, isCaj: isCaj,
          order: fallOrder, dir: fallDir, tone: tone,
          kind: i % 3
        });
      }
      // Sort back-to-front by Y for natural depth overlapping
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

      function drawTree(tx, ty, sc, fallT, relightT, tone, dir, kind) {
        var trunkH = 26 * sc;
        var r = 16 * sc;

        // Ground shadow
        ctx.fillStyle = fallT > 0.5 ? 'rgba(60,58,54,0.12)' : 'rgba(20,50,28,0.16)';
        ctx.beginPath();
        ctx.ellipse(tx, ty + 2, r * 0.85, r * 0.24, 0, 0, 6.283);
        ctx.fill();

        // Stump always stays when tree falls
        if (fallT > 0.08) {
          ctx.fillStyle = '#6B4F35';
          ctx.fillRect(tx - 2.4 * sc, ty - 5 * sc, 4.8 * sc, 6 * sc);
        }

        // Fallen/standing body (fades cleanly into ground when cut, no ghostly floating blobs!)
        var activeFall = fallT * (1 - relightT);
        var alpha = 1 - Math.min(1, activeFall * 1.15);
        if (alpha <= 0.03) return;

        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(activeFall * dir * 1.48);
        ctx.globalAlpha = alpha;

        // Trunk
        ctx.fillStyle = '#5C4028';
        ctx.fillRect(-2.2 * sc, -trunkH, 4.4 * sc, trunkH);

        // Canopy color shifts to warm amber-green if relit by veto
        var fillCol = relightT > 0.15 ? '#15803D' : tone;
        ctx.fillStyle = fillCol;

        if (kind === 0) {
          ctx.beginPath();
          ctx.arc(0, -trunkH - r * 0.45, r, 0, 6.283);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.14)';
          ctx.beginPath();
          ctx.arc(-r * 0.3, -trunkH - r * 0.7, r * 0.45, 0, 6.283);
          ctx.fill();
        } else if (kind === 1) {
          ctx.beginPath();
          ctx.arc(-r * 0.42, -trunkH - r * 0.35, r * 0.78, 0, 6.283);
          ctx.arc(r * 0.42, -trunkH - r * 0.4, r * 0.74, 0, 6.283);
          ctx.arc(0, -trunkH - r * 0.85, r * 0.78, 0, 6.283);
          ctx.fill();
        } else {
          // Slender northeastern native canopy
          ctx.beginPath();
          ctx.ellipse(0, -trunkH - r * 0.65, r * 0.72, r * 1.05, 0, 0, 6.283);
          ctx.fill();
        }

        // Subtle gold halo ring when relit by Cajazeiras veto
        if (relightT > 0.25) {
          ctx.strokeStyle = 'rgba(217,119,6,' + (relightT * 0.85).toFixed(2) + ')';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, -trunkH - r * 0.5, r * 1.18, 0, 6.283);
          ctx.stroke();
        }

        ctx.restore();
      }

      function draw(p) {
        curP = p;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Phase 1 (0 -> 0.74): Deforestation wave sweeps across 153 trees
        var cutP = clamp01((p - 0.06) / 0.66);
        // Phase 2 (0.78 -> 0.96): Mayor's veto restores the 106 Cajazeiras trees!
        var vetoP = clamp01((p - 0.78) / 0.16);

        // Sky / heat background shifts from fresh green-white to hot concrete sand
        var heat = cutP * (1 - vetoP * 0.45);
        var bgR = Math.round(lerp(235, 238, heat));
        var bgG = Math.round(lerp(244, 231, heat));
        var bgB = Math.round(lerp(236, 221, heat));
        ctx.fillStyle = 'rgb(' + bgR + ',' + bgG + ',' + bgB + ')';
        ctx.fillRect(0, 0, W, H);
        sticky.style.backgroundColor = 'rgb(' + bgR + ',' + bgG + ',' + bgB + ')';

        // Ground plane: lush green soil vs advancing concrete slab
        var stR = canvas.getBoundingClientRect();
        var topEl = wrap.querySelector('.opdm-top');
        var botEl = wrap.querySelector('.opdm-bottom');
        var mob = W < 768;
        var safeTop = (topEl ? (topEl.getBoundingClientRect().bottom - stR.top) : 180) + 14;
        var safeBot = (botEl ? (botEl.getBoundingClientRect().top - stR.top) : (H - 120)) - 12;
        var groundY = mob ? (safeTop + Math.min(34, Math.max(12, (safeBot - safeTop) * 0.08))) : (H * 0.45);
        ctx.fillStyle = '#D6E8D8';
        ctx.fillRect(0, groundY, W, H - groundY);

        // Advancing concrete wave (left to right)
        var concW = W * cutP;
        if (concW > 2) {
          ctx.fillStyle = '#D5D1C8';
          ctx.fillRect(0, groundY, concW, H - groundY);
          // Subtle architectural concrete grid lines
          ctx.strokeStyle = 'rgba(120,115,105,0.22)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (var gx = 0; gx < concW; gx += 48) {
            ctx.moveTo(gx, groundY);
            ctx.lineTo(gx, H);
          }
          for (var gy = groundY; gy < H; gy += 36) {
            ctx.moveTo(0, gy);
            ctx.lineTo(concW, gy);
          }
          ctx.stroke();

          // Red/terracotta demarcation frontier line
          if (cutP < 0.99) {
            ctx.strokeStyle = '#D94826';
            ctx.lineWidth = 2.5;
            ctx.setLineDash([7, 5]);
            ctx.beginPath();
            ctx.moveTo(concW, groundY - 12);
            ctx.lineTo(concW, H);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // Draw all 153 trees
        var padX = mob ? 18 : 48;
        var spanX = W - padX * 2;
        var mobMinY = groundY + 28;
        var mobMaxY = Math.max(mobMinY + 60, safeBot - 10);
        var standingCount = 0;
        for (var i = 0; i < trees.length; i++) {
          var tr = trees[i];
          var tx = padX + tr.x * spanX;
          var ty = mob ? (mobMinY + ((tr.y - 0.54) / 0.25) * (mobMaxY - mobMinY)) : (tr.y * H);
          var localFall = clamp01((cutP * 1.18 - tr.order) / 0.16);
          var relight = tr.isCaj ? vetoP : 0;
          if (localFall < 0.5 || relight > 0.5) standingCount++;
          drawTree(tx, ty, tr.s * (mob ? 0.78 : 1.0), localFall, relight, tr.tone, tr.dir, tr.kind);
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
          var activeIdx = p < 0.14 ? 0 : (p < 0.76 ? 1 : 2);
          stepBtns.forEach(function (b, bi) { b.classList.toggle('on', bi === activeIdx); });
          if (p < 0.14) {
            elCap.className = 'opdm-caption';
            elCapT.textContent = 'O que está de pé hoje';
            elCapP.innerHTML = 'Imagens de satélite identificaram 153 árvores nos quatro terrenos: <strong>106 em Cajazeiras</strong>, <strong>41 no Mondubim</strong> e <strong>6 no Itaperi/Passaré</strong>.';
          } else if (p < 0.76) {
            elCap.className = 'opdm-caption danger';
            elCapT.textContent = 'Sem a ZPA 1, o concreto avança';
            elCapP.innerHTML = 'A mudança abre <strong>46.199 m²</strong> para construções e deixa <strong>14.574 m² de vegetação</strong> sem proteção contra o corte.';
          } else {
            elCap.className = 'opdm-caption veto';
            elCapT.textContent = 'Mesmo com o veto, 47 árvores seguem ameaçadas';
            elCapP.innerHTML = 'Após a aprovação na Câmara, a Prefeitura disse que vai vetar o trecho de <strong>Cajazeiras (106 árvores)</strong>. Os outros três terrenos continuam fora da ZPA 1.';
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
