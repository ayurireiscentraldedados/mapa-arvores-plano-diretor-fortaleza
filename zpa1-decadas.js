(function () {
  if (window.__OPOVO_ZPA1_DECADAS) return;
  window.__OPOVO_ZPA1_DECADAS = true;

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
      '.opdc-cap{width:auto!important;max-width:520px;background:rgba(255,255,255,0.96);border-left:4px solid #15803D;padding:10px 15px 9px;pointer-events:auto;}',
      '.opdc-cap.cut{border-left-color:#C84020;}',
      '.opdc-cap-t{font-size:16.5px;font-weight:800;color:#141413;line-height:1.14;margin-bottom:3px;}',
      '.opdc-cap-p{font-size:14px;color:#2D2C29;line-height:1.38;}',
      '.opdc-cap-p strong{color:#141413;font-weight:800;}',
      '.opdc-nav{width:100%!important;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding-top:6px;border-top:1px solid #E5E2D9;flex-wrap:wrap;}',
      '.opdc-steps{width:auto!important;display:flex;gap:5px;flex-wrap:wrap;}',
      '.opdc-step{border:1px solid #D5D2C8;background:#F6F5F1;color:#45433E;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:3px;cursor:pointer;line-height:1.2;}',
      '.opdc-step.on{background:#141413;border-color:#141413;color:#FFFFFF;}',
      '.opdc-skip{border:0;background:transparent;color:#5C5B56;font-size:11.5px;font-weight:700;padding:2px 4px;cursor:pointer;text-decoration:underline;text-underline-offset:2px;}',
      '.opdc-skip:hover{color:#141413;}',
      '.opdc-bar{width:100%!important;height:3px;background:#E5E2D9;border-radius:2px;overflow:hidden;margin-top:7px;}',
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
        + '        <div class="opdc-nav">'
        + '          <div class="opdc-steps">'
        + '            <button type="button" class="opdc-step on" data-p="0.06">2026</button>'
        + '            <button type="button" class="opdc-step" data-p="0.26">Corte (1 dia)</button>'
        + '            <button type="button" class="opdc-step" data-p="0.92">2056 (30 anos)</button>'
        + '          </div>'
        + '          <button type="button" class="opdc-skip">Pular ↓</button>'
        + '        </div>'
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
      var stepBtns = wrap.querySelectorAll('.opdc-step');
      var trackEl = wrap.querySelector('.opdc-track');

      stepBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetP = parseFloat(btn.getAttribute('data-p')) || 0;
          var topY = trackEl.getBoundingClientRect().top + window.scrollY;
          var maxS = Math.max(1, trackEl.offsetHeight - window.innerHeight);
          window.scrollTo({ top: topY + targetP * maxS, behavior: 'smooth' });
        });
      });
      var skipBtn = wrap.querySelector('.opdc-skip');
      if (skipBtn) {
        skipBtn.addEventListener('click', function () {
          var endY = trackEl.getBoundingClientRect().top + window.scrollY + trackEl.offsetHeight - 40;
          window.scrollTo({ top: endY, behavior: 'smooth' });
        });
      }

      // 11 organic grove trees across the horizon (varied size, position, and subtle growth timing!)
      var GROVE = [
        { xf: 0.11, sc: 0.72, dy: -6, lag: 0.06, dir: -1 },
        { xf: 0.19, sc: 0.88, dy: 2, lag: 0.02, dir: 1 },
        { xf: 0.27, sc: 0.68, dy: -10, lag: 0.08, dir: -1 },
        { xf: 0.35, sc: 0.96, dy: 4, lag: 0.00, dir: 1 },
        { xf: 0.43, sc: 0.80, dy: -4, lag: 0.05, dir: -1 },
        { xf: 0.50, sc: 1.04, dy: 6, lag: 0.01, dir: 1 },
        { xf: 0.58, sc: 0.78, dy: -7, lag: 0.07, dir: -1 },
        { xf: 0.66, sc: 0.94, dy: 3, lag: 0.02, dir: 1 },
        { xf: 0.74, sc: 0.72, dy: -9, lag: 0.06, dir: -1 },
        { xf: 0.82, sc: 0.86, dy: 2, lag: 0.03, dir: 1 },
        { xf: 0.89, sc: 0.70, dy: -5, lag: 0.08, dir: -1 }
      ];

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

      function drawOrganicTree(cx, groundY, scale, fallT, alpha) {
        if (alpha <= 0.02 || scale <= 0.04) return;
        ctx.save();
        ctx.translate(cx, groundY);
        ctx.rotate(fallT * 1.45);
        ctx.globalAlpha = alpha;

        var h = 155 * scale;
        var w = 16 * scale;

        // Roots below ground (only when standing)
        if (fallT < 0.2) {
          ctx.strokeStyle = 'rgba(92, 64, 40, 0.32)';
          ctx.lineWidth = Math.max(1.2, 3 * scale);
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.quadraticCurveTo(-28 * scale, 22 * scale, -64 * scale, 34 * scale);
          ctx.moveTo(0, 0); ctx.quadraticCurveTo(24 * scale, 24 * scale, 60 * scale, 36 * scale);
          ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6 * scale, 28 * scale, -18 * scale, 48 * scale);
          ctx.moveTo(0, 0); ctx.quadraticCurveTo(10 * scale, 26 * scale, 24 * scale, 46 * scale);
          ctx.stroke();
        }

        // Tapered trunk + 3 main branches
        ctx.fillStyle = '#5C4028';
        ctx.beginPath();
        ctx.moveTo(-w * 0.65, 2);
        ctx.lineTo(-w * 0.34, -h * 0.72);
        ctx.lineTo(w * 0.34, -h * 0.72);
        ctx.lineTo(w * 0.65, 2);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#5C4028';
        ctx.lineWidth = Math.max(1.5, 6 * scale);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.56); ctx.lineTo(-42 * scale, -h * 0.90);
        ctx.moveTo(0, -h * 0.60); ctx.lineTo(40 * scale, -h * 0.88);
        ctx.moveTo(0, -h * 0.65); ctx.lineTo(0, -h * 0.98);
        ctx.stroke();

        // Multi-lobed botanical canopy (rich natural layers)
        var lobes = [
          [-46, -0.92, 42, '#14532D'],
          [44, -0.90, 40, '#14532D'],
          [0, -1.16, 48, '#166534'],
          [-26, -1.08, 44, '#15803D'],
          [28, -1.06, 42, '#15803D'],
          [0, -0.96, 46, '#16A34A']
        ];
        lobes.forEach(function (lb) {
          ctx.fillStyle = lb[3];
          ctx.beginPath();
          ctx.arc(lb[0] * scale, lb[1] * h, lb[2] * scale, 0, 6.283);
          ctx.fill();
        });
        ctx.restore();
      }

      function draw(p) {
        curP = p;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Phases:
        // 0.00 -> 0.16: Adult tree standing (2026)
        // 0.16 -> 0.28: Cut happens fast (1 day!)
        // 0.30 -> 0.96: New sapling grows slowly from 2027 to 2056 (30 years!)
        var cutT = clamp01((p - 0.16) / 0.12);
        var growT = clamp01((p - 0.30) / 0.66);

        // Environmental recovery curve (slow in first 10 years, accelerates after year 15)
        var servicePct = p < 0.16 ? 100 : (p < 0.30 ? Math.round((1 - cutT) * 100) : Math.round(Math.pow(growT, 1.45) * 100));
        var heatFactor = 1 - servicePct / 100;

        // Sky & ground warmth reflect shade loss
        var skyR = Math.round(lerp(245, 246, heatFactor));
        var skyG = Math.round(lerp(249, 237, heatFactor));
        var skyB = Math.round(lerp(245, 224, heatFactor));
        ctx.fillStyle = 'rgb(' + skyR + ',' + skyG + ',' + skyB + ')';
        ctx.fillRect(0, 0, W, H);

        // Measure REAL rendered header & footer bounds so trees and timeline NEVER overlap text!
        var stR = cv.getBoundingClientRect();
        var topEl = wrap.querySelector('.opdc-top');
        var botEl = wrap.querySelector('.opdc-bot');
        var safeTop = (topEl ? (topEl.getBoundingClientRect().bottom - stR.top) : 180) + 18;
        var safeBot = (botEl ? (botEl.getBoundingClientRect().top - stR.top) : (H - 120)) - 14;
        var tlY = safeBot - 22;
        var groundY = tlY - 30;
        var availTreeH = Math.max(85, groundY - safeTop);

        ctx.fillStyle = heatFactor > 0.55 ? '#E6DEC8' : '#DCEAD9';
        ctx.fillRect(0, groundY, W, H - groundY);
        ctx.strokeStyle = 'rgba(20,20,19,0.16)';
        ctx.lineWidth = 1.5;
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

        // Scale trees strictly to fit inside availTreeH (tallest lobe reaches ~235 * sc)
        var narrow = W < 640;
        var baseSc = Math.min(narrow ? 0.72 : (W < 768 ? 0.62 : 0.78), (availTreeH * 0.86) / 235);
        var activeGrove = narrow
          ? [GROVE[0], GROVE[1], GROVE[3], GROVE[5], GROVE[7], GROVE[9], GROVE[10]]
          : GROVE;

        // Draw grove balanced strictly inside [tlL .. tlR]!
        activeGrove.forEach(function (tr) {
          var tx = tlL + ((tr.xf - 0.08) / 0.84) * (tlR - tlL);
          var ty = groundY + tr.dy;
          var sc = tr.sc * baseSc;

          // Ground shade pool
          var shadeR = (96 * sc) * (servicePct / 100);
          if (shadeR > 3) {
            ctx.fillStyle = 'rgba(21, 128, 61, 0.14)';
            ctx.beginPath();
            ctx.ellipse(tx, ty + 4, shadeR, shadeR * 0.16, 0, 0, 6.283);
            ctx.fill();
          }

          if (p < 0.30) {
            var localCut = clamp01((cutT - tr.lag * 0.5) / 0.85);
            if (localCut > 0.05) {
              ctx.fillStyle = '#5C4028';
              ctx.fillRect(tx - 8 * sc, ty - 10 * sc, 16 * sc, 12 * sc);
            }
            drawOrganicTree(tx, ty, sc, localCut * tr.dir, 1 - localCut * 0.96);
          } else {
            // Cut stump beside each growing 2027 sapling
            ctx.fillStyle = '#6B4F35';
            ctx.fillRect(tx - 24 * sc, ty - 8 * sc, 12 * sc, 10 * sc);
            var localGrow = clamp01((growT - tr.lag * 0.6) / (1 - tr.lag * 0.6));
            var sapSc = lerp(0.14, 1.0, Math.pow(localGrow, 1.15)) * sc;
            drawOrganicTree(tx + 10 * sc, ty, sapSc, 0, 1);
          }
        });

        // Update clock, progress bar and grounded journalistic captions
        elYear.textContent = curYear;
        if (elBar) elBar.style.width = (p * 100).toFixed(1) + '%';
        var dcStage = p < 0.16 ? 0 : (curYear < 2046 ? 1 : 2);
        stepBtns.forEach(function (b, bi) { b.classList.toggle('on', bi === dcStage); });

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

      ensureGSAP(function () {
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || !window.ScrollTrigger) { draw(0.5); return; }
        window.ScrollTrigger.create({
          trigger: wrap.querySelector('.opdc-track'),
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
