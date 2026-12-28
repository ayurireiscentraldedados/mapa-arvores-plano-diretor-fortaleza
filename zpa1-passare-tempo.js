(function () {
  if (window.__OPOVO_ZPA1_PASSARE_TEMPO) return;
  window.__OPOVO_ZPA1_PASSARE_TEMPO = true;

  var DATA = {"w":1280,"h":630,"fullZpaD":"M385.5,338.5L412.4,344.8L447.7,341.9L492.6,360.7L526.7,383.6L556.5,423.0L575.2,422.7L598.4,429.0L621.9,423.6L664.8,435.6L715.0,433.5L750.0,420.1L797.1,414.5L850.6,423.4L921.9,423.9L993.3,433.7L1050.1,484.9L1059.6,487.0L1104.7,604.1L1071.8,627.4L1027.6,629.9L980.0,616.2L965.4,596.1L939.7,597.6L916.9,607.1L913.4,629.0L919.1,670.6L907.2,702.6L914.3,765.2L904.5,813.0L904.6,861.1L873.4,861.3L876.7,943.4L872.4,948.2L855.0,946.8L845.7,940.8L845.3,912.2L813.7,910.3L808.8,853.7L809.1,799.4L817.4,624.0L800.2,593.9L797.1,562.5L783.3,557.3L749.9,578.8L730.0,584.4L706.5,581.0L679.3,562.6L617.5,601.1L572.5,612.9L539.3,603.7L499.0,604.3L463.1,595.1L436.0,566.4L426.8,561.8L383.0,559.0L349.1,562.3L331.7,558.4L308.1,541.3L271.0,530.7L257.1,519.9L250.4,508.1L211.0,513.2L137.2,508.6L93.6,485.0L73.8,465.5L43.4,417.8L28.5,414.4L4.0,424.7L-11.0,435.7L-80.9,457.0L-108.4,471.8L-208.1,494.9L-222.1,521.8L-222.3,549.1L-197.1,554.8L-227.5,585.3L-249.9,626.7L-303.3,686.3L-327.6,707.0L-347.2,700.9L-405.1,658.0L-423.5,653.2L-415.4,624.3L-371.1,599.5L-336.7,555.2L-324.6,521.8L-309.2,448.1L-276.2,375.0L-265.7,330.2L-328.9,299.7L-324.1,259.6L-290.7,107.6L-113.7,169.5L153.8,357.6L184.0,374.3L281.3,363.3L339.0,364.0L351.3,349.8L366.3,341.8L385.5,338.5Z","polyD":"M780.2,418.3L721.9,497.0L629.0,425.6L664.8,435.7L686.6,432.7L714.9,433.4L749.9,420.1L773.4,419.6Z","polyCx":715.1,"polyCy":435.3,"frames":[{"year":2003,"date":"28 de julho de 2003","shortDate":"jul. 2003","img":"img/passare_2003.jpg","tone":"green","title":"Mata contínua à margem do rio Passaré","body":"O recorte de 2.010 m² hoje retirado da ZPA 1 aparecia inteiramente coberto por vegetação ribeirinha, sem edificações no interior do perímetro."},{"year":2009,"date":"5 de outubro de 2009","shortDate":"out. 2009","img":"img/passare_2009.jpg","tone":"green","title":"Abertura de acesso e solo exposto junto à mata","body":"Seis anos depois, o entorno da faixa verde registra desgaste de vegetação e abertura de uma via de acesso encostada na borda do terreno."},{"year":2011,"date":"19 de julho de 2011","shortDate":"jul. 2011","img":"img/passare_2011.jpg","tone":"amber","title":"Primeira estrutura avança junto à avenida","body":"Uma nova edificação surge próxima à Av. Dr. Silas Munguba, aproximando a ocupação construída da faixa de proteção do rio Passaré."},{"year":2012,"date":"5 de dezembro de 2012","shortDate":"dez. 2012","img":"img/passare_2012.jpg","tone":"red","title":"Grande cobertura alcança o recorte de ZPA 1","body":"Em dezembro de 2012, uma estrutura de grande porte passa a ocupar a área antes arborizada e estende seu pátio sobre o trecho ribeirinho."},{"year":2013,"date":"27 de agosto de 2013","shortDate":"ago. 2013","img":"img/passare_2013.jpg","tone":"red","title":"Piso impermeabilizado se consolida à beira do rio","body":"No ano seguinte, o muro e o pátio ao redor aparecem concluídos, substituindo o trecho de vegetação a poucos metros do curso d'água."},{"year":2025,"date":"4 de outubro de 2025","shortDate":"out. 2025","img":"img/passare_2025.jpg","tone":"red","title":"Área construída amplia e terreno vizinho é terraplanado","body":"Doze anos depois, a cobertura aparece ampliada enquanto o lote ao lado, na margem norte do rio Passaré, passa por movimentação de terra."},{"year":2026,"date":"2 de agosto de 2026","shortDate":"ago. 2026","img":"img/passare_2026.jpg","tone":"red","title":"Reclassificação retira proteção da área já concretada","body":"Em dezembro de 2026, o PLC nº 0035/2026 alterou este recorte de 2.010 m² — hoje ocupado por concreto e com apenas 6 árvores nas bordas — de ZPA 1 para ZCE 2."}]};
  var REMOTE_BASE = "https://ayurireiscentraldedados.github.io/mapa-arvores-plano-diretor-fortaleza/";
  var IS_LOCAL = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  var ASSET_BASE = IS_LOCAL ? "./" : REMOTE_BASE;

  function unlockStickyAncestors(el) {
    var cur = el ? el.parentElement : null;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      var cs = window.getComputedStyle(cur);
      if (cs.overflow === 'hidden' || cs.overflowY === 'hidden' || cs.overflowY === 'auto' || cs.overflowY === 'scroll') {
        cur.style.setProperty('overflow', 'visible', 'important');
      } else if (cs.overflowX === 'hidden') {
        cur.style.setProperty('overflow-x', 'clip', 'important');
      }
      cur = cur.parentElement;
    }
  }

  function injectCSS() {
    if (!document.getElementById('opt-fnt')) {
      var lk = document.createElement('link');
      lk.id = 'opt-fnt'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;700&family=Roboto+Condensed:wght@400;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    if (document.getElementById('opt-css')) return;
    var st = document.createElement('style');
    st.id = 'opt-css';
    st.textContent = [
      '.opt-root{position:relative;font-family:"Roboto Condensed",Arial,sans-serif;color:#FFFFFF;box-sizing:border-box;background:#0B0F0C;margin:34px 0;}',
      '.opt-root *{box-sizing:border-box;font-family:"Roboto Condensed",Arial,sans-serif;}',
      '[data-opovo-zpa1-passare-tempo] div{width:auto;}',

      /* SEAMLESS WHITE-TO-SCENE ENTRY/EXIT FADES (ANTI-WIDGET) */
      '.opt-fade-top{position:absolute;top:0;left:0;right:0;height:68px;background:linear-gradient(180deg,#FFFFFF 0%,rgba(255,255,255,0) 100%);z-index:12;pointer-events:none;}',
      '.opt-fade-bot{position:absolute;bottom:0;left:0;right:0;height:68px;background:linear-gradient(0deg,#FFFFFF 0%,rgba(255,255,255,0) 100%);z-index:12;pointer-events:none;}',

      /* FULL SCROLL TRACK (7 CHAPTERS + INTERACTIVE 2003x2026 FINALE) */
      '.opt-track{position:relative;width:100%!important;height:560vh;}',
      '.opt-sticky{position:sticky;top:0;width:100%!important;height:100vh;height:100dvh;overflow:hidden;background:#0B0F0C;}',

      /* CINEMATIC SATELLITE CAMERA CONTAINER */
      '.opt-media-wrap{position:absolute;inset:0;width:100%!important;height:100%!important;overflow:hidden;background:#0B0F0C;}',
      '.opt-cam{position:absolute;inset:0;width:100%!important;height:100%!important;transform-origin:56% 64%;will-change:transform;}',
      '.opt-svg{position:absolute;inset:0;width:100%;height:100%;display:block;}',

      /* DIRECTIONAL EDITORIAL VIGNETTE FOR CRISP TYPOGRAPHY */
      '.opt-vig{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(8,12,10,0.68) 0%,rgba(8,12,10,0.08) 28%,rgba(8,12,10,0.06) 66%,rgba(8,12,10,0.72) 100%);}',

      /* MONUMENTAL TOP-LEFT YEAR + 23-YEAR RULER (CLEAR OF 69px O POVO+ NAVBAR) */
      '.opt-hud{position:absolute;top:84px;left:clamp(18px,4vw,48px);right:clamp(18px,4vw,48px);z-index:8;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;pointer-events:none;}',
      '.opt-yr-blk{width:auto!important;display:flex;flex-direction:column;}',
      '.opt-kicker{font-size:12px;font-weight:700;letter-spacing:0.06em;color:rgba(255,255,255,0.84);text-shadow:0 1px 6px rgba(0,0,0,0.75);}',
      '.opt-yr-row{width:auto!important;display:flex;align-items:baseline;gap:12px;margin-top:2px;}',
      '.opt-yr{font-size:clamp(46px,6.2vw,76px);font-weight:800;line-height:0.92;color:#FFFFFF;font-variant-numeric:tabular-nums;text-shadow:0 3px 16px rgba(0,0,0,0.65);}',
      '.opt-date{font-size:clamp(13px,1.5vw,16px);font-weight:700;color:rgba(255,255,255,0.92);text-shadow:0 1px 8px rgba(0,0,0,0.75);}',

      /* ARCHITECTURAL 23-YEAR SCRUB RULER */
      '.opt-rail{width:min(360px,62vw)!important;margin-top:10px;}',
      '.opt-rail-bar{position:relative;width:100%!important;height:3px;background:rgba(255,255,255,0.28);border-radius:2px;overflow:hidden;}',
      '.opt-rail-fill{position:absolute;inset:0;width:100%;background:#FFFFFF;border-radius:2px;transform-origin:left center;transform:scaleX(0);will-change:transform;transition:background .25s;}',
      '.opt-rail-ticks{width:100%!important;display:flex;justify-content:space-between;margin-top:5px;font-size:11px;font-weight:700;color:rgba(255,255,255,0.62);font-variant-numeric:tabular-nums;text-shadow:0 1px 4px rgba(0,0,0,0.8);}',
      '.opt-tick.on{color:#FFFFFF;font-weight:800;}',

      '.opt-badge-loc{width:auto!important;background:rgba(15,18,16,0.76);color:#FFFFFF;font-size:12px;font-weight:700;padding:5px 10px;border-radius:3px;text-align:right;line-height:1.25;}',
      '.opt-badge-loc span{display:block;font-size:10.5px;color:rgba(255,255,255,0.74);font-weight:600;}',

      /* SOLID HIGH-CONTRAST EDITORIAL CARD (O POVO+ NOTO SERIF SCALE) */
      '.opt-card{position:absolute;left:clamp(18px,4vw,48px);bottom:clamp(22px,4vh,42px);z-index:9;width:min(475px,calc(100% - 36px))!important;background:#FFFFFF;color:#141413;padding:19px 22px 16px;border-left:5px solid #15803D;box-shadow:0 16px 40px rgba(0,0,0,0.38);transition:border-color .25s;}',
      '.opt-card.amber{border-left-color:#D97706;}',
      '.opt-card.red{border-left-color:#C84020;}',
      '.opt-card-meta{width:100%!important;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:800;color:#15803D;margin-bottom:5px;font-variant-numeric:tabular-nums;}',
      '.opt-card.amber .opt-card-meta{color:#B45309;}',
      '.opt-card.red .opt-card-meta{color:#C84020;}',
      '.opt-card-step{color:#5C5B56;font-weight:700;}',
      '.opt-card-h{font-size:clamp(19px,2.2vw,23px);font-weight:800;line-height:1.10;color:#141413;margin:0 0 8px;}',
      '.opt-card-p{font-family:"Noto Serif",Georgia,serif!important;font-size:17.5px;line-height:1.48;color:#333333;margin:0;}',
      '.opt-card-src{margin-top:9px;padding-top:7px;border-top:1px solid #ECEAE2;font-size:11px;font-weight:700;color:#5C5B56;display:flex;justify-content:space-between;gap:8px;}',

      /* FINALE INTERACTIVE 2003 x 2026 SPLIT CURTAIN */
      '.opt-split-line{position:absolute;top:0;bottom:0;left:50%;width:2px!important;background:#FFFFFF;z-index:7;box-shadow:0 0 14px rgba(0,0,0,0.65);opacity:0;pointer-events:none;transition:opacity .28s ease;}',
      '.opt-sticky.compare .opt-split-line{opacity:1;}',
      '.opt-split-knob{position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);width:44px!important;height:44px!important;border-radius:50%;background:#FFFFFF;color:#141413;font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(0,0,0,0.42);cursor:ew-resize;touch-action:none;pointer-events:auto;user-select:none;}',
      '.opt-split-knob:focus-visible{outline:3px solid #FACC15;outline-offset:3px;}',
      '.opt-split-lbl{position:absolute;top:42%;transform:translateY(-50%);background:rgba(15,18,16,0.84);color:#FFFFFF;font-size:12px;font-weight:800;padding:4px 9px;border-radius:3px;white-space:nowrap;pointer-events:none;letter-spacing:0.04em;}',
      '.opt-split-lbl.l{right:30px;}',
      '.opt-split-lbl.r{left:30px;}',

      /* SVG CARTOGRAPHIC OVERLAYS */
      '.opt-map-lbl{font-weight:800;fill:#FFFFFF;paint-order:stroke;stroke:rgba(10,14,12,0.82);stroke-width:4px;pointer-events:none;letter-spacing:0.04em;}',
      '.opt-map-sub{font-weight:700;font-style:italic;fill:#E0F2FE;paint-order:stroke;stroke:rgba(10,14,12,0.85);stroke-width:3.5px;pointer-events:none;}',
      '.opt-poly-tag-bg{fill:rgba(15,18,16,0.86);}',
      '.opt-poly-tag-txt{font-weight:800;fill:#FFFFFF;}',

      /* BOTTOM PROGRESS FILAMENT (GPU-ONLY SCALEX) */
      '.opt-prog{position:absolute;bottom:0;left:0;right:0;height:3px;background:rgba(255,255,255,0.16);z-index:11;pointer-events:none;}',
      '.opt-prog-bar{height:100%;width:100%;background:#FFFFFF;transform-origin:left center;transform:scaleX(0);will-change:transform;}',

      /* MOBILE (< 640px): 3-BAND PORTRAIT LAYOUT SO FULL CONSTRUCTION SITE IS VISIBLE! */
      '@media (max-width:639px){',
      '  .opt-fade-top,.opt-fade-bot{display:none;}',
      '  .opt-sticky{display:flex;flex-direction:column;padding-top:58px;}',
      '  .opt-hud{position:relative;top:auto;left:auto;right:auto;flex-shrink:0;width:100%!important;padding:9px 14px 8px;background:#0B0F0C;flex-direction:column;gap:3px;z-index:8;}',
      '  .opt-kicker{font-size:10.5px;}',
      '  .opt-yr-row{flex-wrap:wrap;gap:4px 10px;}',
      '  .opt-yr{font-size:34px;white-space:nowrap;}',
      '  .opt-sticky.compare .opt-yr{font-size:30px;}',
      '  .opt-date{font-size:12px;}',
      '  .opt-rail{width:100%!important;margin-top:5px;}',
      '  .opt-rail-ticks{font-size:10px;margin-top:4px;}',
      '  .opt-badge-loc{display:none;}',
      '  .opt-media-wrap{position:relative;inset:auto;flex:1 1 auto;min-height:270px;width:100%!important;height:auto!important;}',
      '  .opt-vig{background:linear-gradient(180deg,rgba(8,12,10,0.22) 0%,rgba(8,12,10,0) 22%,rgba(8,12,10,0) 78%,rgba(8,12,10,0.28) 100%);}',
      '  .opt-card{position:relative;left:auto;right:auto;bottom:auto;flex-shrink:0;width:100%!important;max-width:none;padding:12px 14px 12px;border-left:5px solid #15803D;box-shadow:none;}',
      '  .opt-card-meta{font-size:11.5px;margin-bottom:3px;}',
      '  .opt-card-h{font-size:18px;margin:0 0 5px;}',
      '  .opt-card-p{font-size:15px;line-height:1.42;}',
      '  .opt-card-src{margin-top:7px;padding-top:6px;font-size:10px;}',
      '  .opt-split-knob{top:50%;width:40px!important;height:40px!important;font-size:12px;}',
      '  .opt-split-lbl{top:50%;}',
      '  .opt-map-lbl{display:none;}',
      '}'
    ].join('');
    document.head.appendChild(st);
  }

  function boot() {
    injectCSS();
    // Preload all 7 historical frames so crossfading 2003->2026 has zero flicker
    DATA.frames.forEach(function (f) { var im = new Image(); im.decoding = 'async'; im.src = ASSET_BASE + f.img; });

    document.querySelectorAll('[data-opovo-zpa1-passare-tempo]').forEach(function (wrap) {
      wrap.classList.add('opt-root');
      var par = wrap.parentElement;
      if (par && par.classList.contains('c-embed')) {
        par.style.setProperty('display', 'block', 'important');
        par.style.setProperty('width', '100%', 'important');
        par.style.setProperty('max-width', '100%', 'important');
      }
      unlockStickyAncestors(wrap);

      function alignFullBleed() {
        var cw = document.documentElement.clientWidth || window.innerWidth;
        wrap.style.marginLeft = '0px';
        wrap.style.width = cw + 'px';
        var r = wrap.getBoundingClientRect();
        wrap.style.marginLeft = (-r.left) + 'px';
      }
      alignFullBleed();

      var frames = DATA.frames;
      var imgsSvg = frames.map(function (f, i) {
        return '<image class="opt-frame" data-idx="' + i + '" href="' + ASSET_BASE + f.img + '" x="0" y="0" width="' + DATA.w + '" height="' + DATA.h + '" preserveAspectRatio="none" opacity="' + (i === 0 ? '1' : '0') + '"/>';
      }).join('');

      var ticksHtml = frames.map(function (f, i) {
        return '<span class="opt-tick' + (i === 0 ? ' on' : '') + '" data-ti="' + i + '">' + f.year + '</span>';
      }).join('');

      var tagX = DATA.polyCx - 76;
      var tagY = DATA.polyCy - 60;

      wrap.innerHTML = ''
        + '<div class="opt-fade-top"></div>'
        + '<div class="opt-track" id="optTrack">'
        + '  <div class="opt-sticky" id="optSticky">'
        + '    <div class="opt-hud">'
        + '      <div class="opt-yr-blk">'
        + '        <div class="opt-kicker">ITAPERI/PASSARÉ · 23 ANOS EM IMAGENS DE SATÉLITE</div>'
        + '        <div class="opt-yr-row">'
        + '          <div class="opt-yr" id="optYr">2003</div>'
        + '          <div class="opt-date" id="optDate">28 de julho de 2003</div>'
        + '        </div>'
        + '        <div class="opt-rail">'
        + '          <div class="opt-rail-bar"><div class="opt-rail-fill" id="optRailFill"></div></div>'
        + '          <div class="opt-rail-ticks">' + ticksHtml + '</div>'
        + '        </div>'
        + '      </div>'
        + '      <div class="opt-badge-loc">Av. Dr. Silas Munguba, alt. 4820<span>Poligonal de ZPA 1 · PLC nº 0035/2026</span></div>'
        + '    </div>'
        + '    <div class="opt-media-wrap" id="optMediaWrap">'
        + '      <div class="opt-cam" id="optCam">'
        + '        <svg class="opt-svg" id="optSvg" viewBox="0 0 ' + DATA.w + ' ' + DATA.h + '" preserveAspectRatio="xMidYMid slice">'
        + '          <defs>'
        + '            <clipPath id="optClip2003"><rect id="optClipRect" x="0" y="0" width="0" height="' + DATA.h + '"/></clipPath>'
        + '          </defs>'
        +            imgsSvg
        + '          <image id="optImgCompare03" href="' + ASSET_BASE + frames[0].img + '" x="0" y="0" width="' + DATA.w + '" height="' + DATA.h + '" preserveAspectRatio="none" clip-path="url(#optClip2003)" opacity="0"/>'
        + '          <g id="optOverlay">'
        + '            <path id="optFullZpaFill" d="' + DATA.fullZpaD + '" fill="#22C55E" fill-opacity="0.16" stroke="none"/>'
        + '            <path id="optFullZpaHalo" d="' + DATA.fullZpaD + '" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3.2" stroke-linejoin="round"/>'
        + '            <path id="optFullZpaStroke" d="' + DATA.fullZpaD + '" fill="none" stroke="#4ADE80" stroke-width="1.7" stroke-dasharray="7,4" stroke-linejoin="round"/>'
        + '            <path id="optPolyFill" d="' + DATA.polyD + '" fill="#15803D" fill-opacity="0.22" stroke="none"/>'
        + '            <path id="optPolyHalo" d="' + DATA.polyD + '" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linejoin="round"/>'
        + '            <path id="optPolyStroke" d="' + DATA.polyD + '" fill="none" stroke="#22C55E" stroke-width="2.4" stroke-linejoin="round"/>'
        + '            <line id="optCallLine" x1="' + DATA.polyCx + '" y1="' + (DATA.polyCy - 14) + '" x2="' + (tagX + 76) + '" y2="' + (tagY + 23) + '" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3,2"/>'
        + '            <rect id="optPolyTagBg" class="opt-poly-tag-bg" x="' + tagX.toFixed(1) + '" y="' + tagY.toFixed(1) + '" width="152" height="23" rx="3"/>'
        + '            <text id="optPolyTagTxt" class="opt-poly-tag-txt" x="' + (tagX + 76).toFixed(1) + '" y="' + (tagY + 15.5).toFixed(1) + '" text-anchor="middle" font-size="12.5">Ex-ZPA 1 · 2.010 m²</text>'
        + '            <text id="optRiverLbl" class="opt-map-sub" x="920" y="512" text-anchor="middle" font-size="14.5">Faixa da ZPA 1 · Rio Passaré (14,37 ha)</text>'
        + '            <text class="opt-map-lbl" x="935" y="210" text-anchor="middle" font-size="14" transform="rotate(38 935 210)">Av. Dr. Silas Munguba</text>'
        + '          </g>'
        + '        </svg>'
        + '      </div>'
        + '      <div class="opt-vig"></div>'
        + '      <div class="opt-split-line" id="optSplitLine">'
        + '        <div class="opt-split-knob" id="optSplitKnob" role="slider" aria-label="Comparar 2003 e 2026" aria-valuemin="8" aria-valuemax="92" aria-valuenow="50" tabindex="0">◀ ▶</div>'
        + '        <div class="opt-split-lbl l">2003</div>'
        + '        <div class="opt-split-lbl r">2026</div>'
        + '      </div>'
        + '    </div>'
        + '    <div class="opt-card" id="optCard">'
        + '      <div class="opt-card-meta"><span id="optCardTag">28 de julho de 2003</span><span class="opt-card-step" id="optCardStep">1 de 7 · Continue rolando ↓</span></div>'
        + '      <h3 class="opt-card-h" id="optCardH"></h3>'
        + '      <p class="opt-card-p" id="optCardP"></p>'
        + '      <div class="opt-card-src"><span>Imagens históricas: Google Earth (2003–2026)</span><span>Central de Dados O POVO+</span></div>'
        + '    </div>'
        + '    <div class="opt-prog"><div class="opt-prog-bar" id="optProgBar"></div></div>'
        + '  </div>'
        + '</div>'
        + '<div class="opt-fade-bot"></div>';

      var track = wrap.querySelector('#optTrack');
      var sticky = wrap.querySelector('#optSticky');
      var mediaWrap = wrap.querySelector('#optMediaWrap');
      var cam = wrap.querySelector('#optCam');
      var svg = wrap.querySelector('#optSvg');
      var imgEls = wrap.querySelectorAll('.opt-frame');
      var cmpImg03 = wrap.querySelector('#optImgCompare03');
      var clipRect = wrap.querySelector('#optClipRect');
      var polyFill = wrap.querySelector('#optPolyFill');
      var polyHalo = wrap.querySelector('#optPolyHalo');
      var polyStroke = wrap.querySelector('#optPolyStroke');
      var yrEl = wrap.querySelector('#optYr');
      var dateEl = wrap.querySelector('#optDate');
      var railFill = wrap.querySelector('#optRailFill');
      var tickEls = wrap.querySelectorAll('.opt-tick');
      var cardEl = wrap.querySelector('#optCard');
      var cardTag = wrap.querySelector('#optCardTag');
      var cardStep = wrap.querySelector('#optCardStep');
      var cardH = wrap.querySelector('#optCardH');
      var cardP = wrap.querySelector('#optCardP');
      var splitLine = wrap.querySelector('#optSplitLine');
      var splitKnob = wrap.querySelector('#optSplitKnob');
      var progBar = wrap.querySelector('#optProgBar');

      var polyLen = 600;
      try { polyLen = polyStroke.getTotalLength() || 600; } catch (e) {}
      polyHalo.style.strokeDasharray = polyLen;
      polyStroke.style.strokeDasharray = polyLen;

      function applyResponsiveViewBox() {
        var mob = (window.innerWidth || 1000) < 640;
        var riverLbl = wrap.querySelector('#optRiverLbl');
        var tagBg = wrap.querySelector('#optPolyTagBg');
        var tagTxt = wrap.querySelector('#optPolyTagTxt');
        var callLine = wrap.querySelector('#optCallLine');
        if (mob) {
          // Wide mobile viewBox showing ENTIRE warehouse construction (2003->2026) + Passaré River + ZPA 1 corridor + 2.010 m² cutout!
          svg.setAttribute('viewBox', '380 0 560 630');
          if (tagBg && tagTxt && callLine) {
            var mw = 178;
            var mx = DATA.polyCx - mw / 2;
            var my = DATA.polyCy - 66;
            tagBg.setAttribute('x', mx.toFixed(1));
            tagBg.setAttribute('y', my.toFixed(1));
            tagBg.setAttribute('width', String(mw));
            tagBg.setAttribute('height', '26');
            tagTxt.setAttribute('x', DATA.polyCx.toFixed(1));
            tagTxt.setAttribute('y', (my + 17.5).toFixed(1));
            tagTxt.textContent = 'Ex-ZPA 1 · 2.010 m²';
            tagTxt.setAttribute('font-size', '15');
            callLine.setAttribute('x2', DATA.polyCx.toFixed(1));
            callLine.setAttribute('y2', (my + 26).toFixed(1));
          }
          if (riverLbl) {
            riverLbl.setAttribute('x', '670');
            riverLbl.setAttribute('y', '532');
            riverLbl.textContent = 'Faixa da ZPA 1 · Rio Passaré (14,37 ha)';
            riverLbl.setAttribute('font-size', '15.5');
          }
        } else {
          svg.setAttribute('viewBox', '0 0 ' + DATA.w + ' ' + DATA.h);
          if (tagBg && tagTxt && callLine) {
            var dw = 216;
            var dx = DATA.polyCx - dw / 2;
            var dy = DATA.polyCy - 68;
            tagBg.setAttribute('x', dx.toFixed(1));
            tagBg.setAttribute('y', dy.toFixed(1));
            tagBg.setAttribute('width', String(dw));
            tagBg.setAttribute('height', '24');
            tagTxt.setAttribute('x', DATA.polyCx.toFixed(1));
            tagTxt.setAttribute('y', (dy + 16).toFixed(1));
            tagTxt.textContent = 'Recorte retirado da ZPA 1 · 2.010 m²';
            tagTxt.setAttribute('font-size', '13');
            callLine.setAttribute('x2', DATA.polyCx.toFixed(1));
            callLine.setAttribute('y2', (dy + 24).toFixed(1));
          }
          if (riverLbl) {
            riverLbl.setAttribute('x', '920');
            riverLbl.setAttribute('y', '512');
            riverLbl.textContent = 'Faixa da ZPA 1 · Rio Passaré (14,37 ha)';
            riverLbl.setAttribute('font-size', '14');
          }
        }
      }
      applyResponsiveViewBox();

      var userSplitPct = null;
      var curSplitPct = 50;
      var dragging = false;
      var lastStepKey = '';

      function setSplitPosition(pct) {
        curSplitPct = Math.max(8, Math.min(92, pct));
        splitLine.style.left = curSplitPct + '%';
        splitKnob.setAttribute('aria-valuenow', String(Math.round(curSplitPct)));
        var vb = svg.getAttribute('viewBox').split(' ').map(Number);
        var sr = svg.getBoundingClientRect();
        var stageR = (mediaWrap || sticky).getBoundingClientRect();
        var screenX = stageR.left + (curSplitPct / 100) * stageR.width;
        var scaleX = sr.width / vb[2];
        var scaleY = sr.height / vb[3];
        var scale = Math.max(scaleX, scaleY);
        var renderedW = vb[2] * scale;
        var offsetX = sr.left - (renderedW - sr.width) / 2;
        var svgX = vb[0] + (screenX - offsetX) / scale;
        clipRect.setAttribute('x', String(vb[0] - 50));
        clipRect.setAttribute('width', String(Math.max(0, svgX - (vb[0] - 50))));
      }

      function onDragMove(clientX) {
        var r = (mediaWrap || sticky).getBoundingClientRect();
        if (!r.width) return;
        var pct = ((clientX - r.left) / r.width) * 100;
        userSplitPct = Math.max(8, Math.min(92, pct));
        setSplitPosition(userSplitPct);
      }

      splitKnob.addEventListener('pointerdown', function (ev) {
        dragging = true;
        try { splitKnob.setPointerCapture(ev.pointerId); } catch (e) {}
        onDragMove(ev.clientX);
      });
      window.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        onDragMove(ev.clientX);
      });
      window.addEventListener('pointerup', function () { dragging = false; });
      splitKnob.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowLeft') { ev.preventDefault(); userSplitPct = (userSplitPct === null ? curSplitPct : userSplitPct) - 5; setSplitPosition(userSplitPct); }
        else if (ev.key === 'ArrowRight') { ev.preventDefault(); userSplitPct = (userSplitPct === null ? curSplitPct : userSplitPct) + 5; setSplitPosition(userSplitPct); }
        else if (ev.key === 'Home') { ev.preventDefault(); userSplitPct = 8; setSplitPosition(userSplitPct); }
        else if (ev.key === 'End') { ev.preventDefault(); userSplitPct = 92; setSplitPosition(userSplitPct); }
      });

      var N = frames.length;

      function renderProgress(p) {
        p = Math.max(0, Math.min(1, p));
        progBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';

        var inCompare = p >= 0.82;
        var evoP = Math.min(1, p / 0.82);

        var drawT = Math.min(1, p / 0.08);
        var dashOff = polyLen * (1 - drawT);
        polyHalo.style.strokeDashoffset = dashOff.toFixed(1);
        polyStroke.style.strokeDashoffset = dashOff.toFixed(1);
        polyFill.setAttribute('fill-opacity', (0.20 * drawT).toFixed(3));

        var isMobCam = (window.innerWidth || 1000) < 640;
        var maxZoom = isMobCam ? 0.03 : 0.08;
        var camScale = inCompare ? (1.00 + maxZoom) : (1.00 + evoP * maxZoom);
        cam.style.transform = 'scale(' + camScale.toFixed(4) + ')';

        var fPos = evoP * (N - 1);
        var idxA = Math.min(N - 1, Math.floor(fPos));
        var idxB = Math.min(N - 1, idxA + 1);
        var frac = fPos - idxA;

        for (var i = 0; i < N; i++) {
          var op = 0;
          if (inCompare) {
            op = (i === N - 1) ? 1 : 0;
          } else if (i === idxA) {
            op = 1;
          } else if (i === idxB) {
            op = frac;
          }
          imgEls[i].setAttribute('opacity', op.toFixed(3));
        }

        var activeIdx = Math.min(N - 1, Math.round(fPos));
        var f = frames[activeIdx];
        var isRed = f.tone === 'red' || inCompare;
        var isAmber = f.tone === 'amber' && !inCompare;

        var strokeCol = isRed ? '#F97316' : (isAmber ? '#F59E0B' : '#22C55E');
        var fillCol = isRed ? '#C84020' : (isAmber ? '#D97706' : '#15803D');
        polyStroke.setAttribute('stroke', strokeCol);
        polyFill.setAttribute('fill', fillCol);
        railFill.style.transform = 'scaleX(' + evoP.toFixed(4) + ')';
        railFill.style.background = isRed ? '#F97316' : '#4ADE80';

        tickEls.forEach(function (t, ti) {
          t.classList.toggle('on', inCompare ? (ti === 0 || ti === N - 1) : (ti === activeIdx));
        });

        if (inCompare) {
          sticky.classList.add('compare');
          cmpImg03.setAttribute('opacity', '1');
          var cmpT = (p - 0.82) / 0.18;
          var targetPct = userSplitPct !== null ? userSplitPct : (26 + cmpT * 28);
          setSplitPosition(targetPct);

          if (lastStepKey !== 'compare') {
            lastStepKey = 'compare';
            yrEl.textContent = '2003 × 2026';
            dateEl.textContent = '23 anos no mesmo perímetro';
            cardEl.className = 'opt-card red';
            cardTag.textContent = 'COMPARAÇÃO INTERATIVA · 2003 × 2026';
            cardStep.textContent = 'Arraste ◀ ▶';
            cardH.textContent = 'Da mata ciliar ao piso concretado';
            cardP.textContent = 'Arraste a linha branca para comparar julho de 2003 (esquerda) e agosto de 2026 (direita) no mesmo recorte de 2.010 m² às margens do rio Passaré.';
          }
        } else {
          sticky.classList.remove('compare');
          cmpImg03.setAttribute('opacity', '0');
          var key = 'f' + activeIdx;
          if (lastStepKey !== key) {
            lastStepKey = key;
            yrEl.textContent = String(f.year);
            dateEl.textContent = f.date;
            cardEl.className = 'opt-card' + (f.tone === 'red' ? ' red' : (f.tone === 'amber' ? ' amber' : ''));
            cardTag.textContent = f.date;
            cardStep.textContent = (activeIdx + 1) + ' de ' + N + ' · Continue rolando ↓';
            cardH.textContent = f.title;
            cardP.textContent = f.body;
          }
        }
      }

      var rafPending = false;
      function updateFromScroll() {
        rafPending = false;
        var r = track.getBoundingClientRect();
        var vh = window.innerHeight || 700;
        var span = r.height - vh;
        var p = span > 0 ? (-r.top / span) : 0;
        renderProgress(p);
      }

      function scheduleScroll() {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(updateFromScroll);
      }

      window.addEventListener('scroll', scheduleScroll, { passive: true });
      window.addEventListener('resize', function () {
        alignFullBleed();
        applyResponsiveViewBox();
        updateFromScroll();
      });

      updateFromScroll();
      setTimeout(function () { alignFullBleed(); updateFromScroll(); }, 350);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
