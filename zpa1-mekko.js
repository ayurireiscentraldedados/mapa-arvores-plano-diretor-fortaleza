(function () {
  if (window.__OPOVO_ZPA1_MEKKO) return;
  window.__OPOVO_ZPA1_MEKKO = true;

  function injectCSS() {
    if (!document.getElementById('opm-fnt')) {
      var lk = document.createElement('link');
      lk.id = 'opm-fnt'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    if (document.getElementById('opm-css')) return;
    var st = document.createElement('style');
    st.id = 'opm-css';
    st.textContent = [
      '.opm-root{position:relative;width:100%;max-width:960px;margin:36px auto;padding:20px 0 16px;border-top:1px solid #DFDDD5;border-bottom:1px solid #DFDDD5;background:#FFFFFF;color:#141413;font-family:"Roboto Condensed",Arial,sans-serif;box-sizing:border-box;}',
      '.opm-root *{box-sizing:border-box;font-family:"Roboto Condensed",Arial,sans-serif;}',
      '[data-opovo-zpa1-mekko] div{width:auto;}',
      '.opm-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:16px;}',
      '.opm-kicker{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.09em;color:#15803D;margin-bottom:4px;}',
      '.opm-h{font-size:clamp(22px,2.8vw,30px);font-weight:800;line-height:1.06;color:#141413;margin:0;}',
      '.opm-sub{font-size:14.5px;color:#5C5B56;margin-top:4px;max-width:600px;line-height:1.38;}',

      '.opm-veto{display:inline-flex;align-items:center;gap:9px;border:1.5px solid #141413;background:#FFFFFF;color:#141413;padding:8px 14px;border-radius:3px;font-size:13px;font-weight:800;cursor:pointer;transition:all .16s;flex-shrink:0;}',
      '.opm-veto:hover{background:#F0FDF4;border-color:#15803D;}',
      '.opm-veto.on{background:#15803D;border-color:#15803D;color:#FFFFFF;}',
      '.opm-sw{width:28px;height:15px;border-radius:99px;background:#D5D2C8;position:relative;transition:background .16s;}',
      '.opm-sw::after{content:"";position:absolute;top:2px;left:2px;width:11px;height:11px;border-radius:50%;background:#FFFFFF;transition:transform .16s;}',
      '.opm-veto.on .opm-sw{background:rgba(255,255,255,0.35);}',
      '.opm-veto.on .opm-sw::after{transform:translateX(13px);}',

      '.opm-leg{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;font-size:12.5px;color:#45433E;}',
      '.opm-leg-items{display:flex;align-items:center;gap:14px;flex-wrap:wrap;}',
      '.opm-leg-items span{display:inline-flex;align-items:center;gap:5px;font-weight:700;}',
      '.opm-box{width:11px;height:11px;display:inline-block;border-radius:2px;}',
      '.opm-live{font-size:14px;font-weight:800;color:#C84020;font-variant-numeric:tabular-nums;}',
      '.opm-live.ok{color:#15803D;}',

      '.opm-svg-wrap{position:relative;width:100%;overflow:visible;}',
      '.opm-svg{width:100%;height:auto;display:block;overflow:visible;}',
      '.opm-col{cursor:pointer;transition:opacity .25s ease;}',
      '.opm-col.saved{opacity:0.42;}',
      '.opm-col.saved:hover{opacity:0.78;}',
      '.opm-tip{position:absolute;pointer-events:none;z-index:20;background:#141413;color:#FFFFFF;padding:8px 11px;border-radius:3px;font-size:12.5px;line-height:1.38;opacity:0;transition:opacity .12s;max-width:250px;}',
      '.opm-tip b{color:#4ADE80;}',

      '.opm-note{margin-top:14px;padding:8px 0 8px 12px;border-left:3px solid #141413;font-size:13.5px;line-height:1.4;color:#2D2C29;}',
      '.opm-note.veto{border-left-color:#15803D;}',
      '.opm-foot{margin-top:10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:11.5px;color:#6B6860;}',
      '.opm-foot strong{color:#141413;}',

      '@media (max-width:680px){',
      '  .opm-root{padding:16px 0 14px;}',
      '  .opm-h{font-size:21px;}.opm-sub{font-size:13.5px;}',
      '  .opm-veto{width:100%;justify-content:center;}',
      '}'
    ].join('');
    document.head.appendChild(st);
  }

  var LOTS = [
    { id: 0, name: 'Cajazeiras', short: 'Cajazeiras', loc: 'BR-116 / Santuário', trans: 'ZPA 1 → ZOQ 2', tot: 24169, veg: 9608, pct: 39.8, n: 106, veto: true },
    { id: 1, name: 'Mondubim (Osmani)', short: 'Mondubim (OM)', loc: 'Açude Osmani Machado', trans: 'ZPA 1 → ZUS 2', tot: 11145, veg: 292, pct: 2.6, n: 6, veto: false },
    { id: 2, name: 'Mondubim (Benjamim)', short: 'Mondubim (BB)', loc: 'Av. Benjamim Brasil', trans: 'ZPA 1 → ZCE 2', tot: 8875, veg: 4325, pct: 48.7, n: 35, veto: false },
    { id: 3, name: 'Itaperi / Passaré', short: 'Itaperi', loc: 'Av. Silas Munguba', trans: 'ZPA 1 → ZCE 2', tot: 2010, veg: 349, pct: 17.4, n: 6, veto: false }
  ];

  function buildMekkoSVG(vetoOn, narrow) {
    var W = narrow ? 520 : 920;
    var H = narrow ? 350 : 370;
    var padL = 36, padR = 8, padT = 48, padB = 56;
    var chartW = W - padL - padR;
    var chartH = H - padT - padB;
    var gap = narrow ? 6 : 8;

    // Exact area proportions with a tiny readable floor (8%) for Itaperi (4.4% real) so label & 6 trees stay legible
    var rawShares = [24169 / 46199, 11145 / 46199, 8875 / 46199, 2010 / 46199];
    var minShare = narrow ? 0.11 : 0.085;
    var adj = rawShares.slice();
    if (adj[3] < minShare) {
      var diff = minShare - adj[3];
      adj[3] = minShare;
      adj[0] -= diff;
    }
    var usableW = chartW - gap * 3;

    var yAxis = [0, 25, 50, 75, 100].map(function (v) {
      var yy = padT + chartH * (1 - v / 100);
      return '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="#ECEAE3" stroke-width="1"/>'
        + '<text x="' + (padL - 6) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" fill="#6B6860" font-size="11" font-weight="700">' + v + '%</text>';
    }).join('');

    var cx = padL;
    var colsHtml = LOTS.map(function (lot, i) {
      var bw = usableW * adj[i];
      var vegH = Math.max(10, chartH * (lot.pct / 100));
      var occH = chartH - vegH;
      var vegY = padT + occH;
      var isSaved = vetoOn && lot.veto;
      var vegFill = isSaved ? '#15803D' : (lot.pct >= 30 ? '#16A34A' : '#C84020');
      var dotFill = isSaved ? '#BBF7D0' : '#FACC15';

      // Plot exact real tree dots inside the green band!
      var dots = '';
      var colsD = Math.max(2, Math.round(Math.sqrt(lot.n * (bw / Math.max(16, vegH)))));
      var rowsD = Math.ceil(lot.n / colsD);
      var sx = (bw - 12) / colsD;
      var sy = Math.max(4, (vegH - 8) / rowsD);
      var r = Math.min(4.2, Math.max(2.1, Math.min(sx, sy) * 0.34));
      for (var k = 0; k < lot.n; k++) {
        var dx = cx + 6 + ((k % colsD) + 0.5) * sx;
        var dy = vegY + 4 + (Math.floor(k / colsD) + 0.5) * sy;
        if (dy <= padT + chartH - 3) {
          dots += '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + dotFill + '" stroke="#141413" stroke-width="0.6" opacity="0.95"/>';
        }
      }

      var midX = cx + bw / 2;
      var labelName = narrow ? lot.short : lot.name;
      var pctLbl = String(lot.pct).replace('.', ',') + '% verde';
      var out = '<g class="opm-col' + (isSaved ? ' saved' : '') + '" data-i="' + i + '">'
        // Top occupied / non-vegetated portion
        + '<rect x="' + cx.toFixed(1) + '" y="' + padT + '" width="' + bw.toFixed(1) + '" height="' + occH.toFixed(1) + '" fill="#ECEAE3" stroke="#FFFFFF" stroke-width="1"/>'
        // Bottom vegetated portion
        + '<rect x="' + cx.toFixed(1) + '" y="' + vegY.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + vegH.toFixed(1) + '" fill="' + vegFill + '" stroke="#FFFFFF" stroke-width="1"/>'
        + dots
        // Top header above column
        + '<text x="' + midX.toFixed(1) + '" y="' + (padT - 24) + '" text-anchor="middle" fill="#141413" font-size="' + (narrow ? 12 : 14) + '" font-weight="800">' + labelName + '</text>'
        + '<text x="' + midX.toFixed(1) + '" y="' + (padT - 9) + '" text-anchor="middle" fill="' + (isSaved ? '#15803D' : '#C84020') + '" font-size="' + (narrow ? 11.5 : 13) + '" font-weight="800">' + lot.n + ' árv. · ' + pctLbl + '</text>'
        // Bottom area dimension (width = total area!)
        + '<line x1="' + cx.toFixed(1) + '" y1="' + (padT + chartH + 8) + '" x2="' + (cx + bw).toFixed(1) + '" y2="' + (padT + chartH + 8) + '" stroke="#141413" stroke-width="1.5"/>'
        + '<text x="' + midX.toFixed(1) + '" y="' + (padT + chartH + 24) + '" text-anchor="middle" fill="#141413" font-size="' + (narrow ? 11 : 12.5) + '" font-weight="800">' + lot.tot.toLocaleString('pt-BR') + ' m²</text>'
        + '<text x="' + midX.toFixed(1) + '" y="' + (padT + chartH + 40) + '" text-anchor="middle" fill="#6B6860" font-size="11" font-weight="700">' + (isSaved ? 'Veto anunciado' : lot.trans) + '</text>'
        + '</g>';
      cx += bw + gap;
      return out;
    }).join('');

    return '<svg class="opm-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico Marimekko comparando área total e cobertura vegetal das 4 ZPAs 1">'
      + yAxis + colsHtml + '</svg>';
  }

  function boot() {
    injectCSS();
    document.querySelectorAll('[data-opovo-zpa1-mekko]').forEach(function (wrap) {
      wrap.classList.add('opm-root');
      var vetoOn = false;

      wrap.innerHTML = ''
        + '<div class="opm-head">'
        + '  <div>'
        + '    <div class="opm-kicker">Área total × vegetação real (gráfico proporcional)</div>'
        + '    <div class="opm-h">Quanto de cada terreno é mata viva e quanto já está ocupado</div>'
        + '    <div class="opm-sub">A <strong>largura</strong> de cada bloco equivale à área total do terreno (46.199 m²). A <strong>altura preenchida</strong> mostra a fatia real de cobertura verde, com cada uma das 153 árvores dentro.</div>'
        + '  </div>'
        + '  <button class="opm-veto" type="button" aria-pressed="false"><span class="opm-sw"></span><span class="opm-vlbl">Simular veto em Cajazeiras</span></button>'
        + '</div>'
        + '<div class="opm-leg">'
        + '  <div class="opm-leg-items">'
        + '    <span><i class="opm-box" style="background:#16A34A"></i>Vegetação densa</span>'
        + '    <span><i class="opm-box" style="background:#C84020"></i>Vegetação esparsa</span>'
        + '    <span><i class="opm-box" style="background:#ECEAE3;border:1px solid #C8C5BC"></i>Trecho ocupado / concreto</span>'
        + '    <span><i class="opm-box" style="background:#FACC15;border-radius:50%;border:1px solid #141413"></i>1 ponto = 1 árvore real</span>'
        + '  </div>'
        + '  <div class="opm-live">153 árvores · 14.574 m² verdes sem ZPA 1</div>'
        + '</div>'
        + '<div class="opm-svg-wrap"><div class="opm-svg-slot"></div><div class="opm-tip"></div></div>'
        + '<div class="opm-note"><strong>Contraste revelado pelo satélite:</strong> enquanto o terreno do açude Osmani Machado (Mondubim) tem só <strong>2,6% de verde</strong>, o da Av. Benjamim Brasil tem <strong>48,7% coberto por vegetação</strong> e Cajazeiras concentra <strong>69,3% de todas as árvores</strong>.</div>'
        + '<div class="opm-foot"><span>Fonte: Mensagem nº 56/2026 (PLC nº 0035/2026) e auditoria por satélite (Detectree2 / DeepForest)</span><span><strong>Gráfico: Ayuri Reis · Central de Dados O POVO+</strong></span></div>';

      var slot = wrap.querySelector('.opm-svg-slot');
      var tip = wrap.querySelector('.opm-tip');
      var btn = wrap.querySelector('.opm-veto');
      var vlbl = wrap.querySelector('.opm-vlbl');
      var live = wrap.querySelector('.opm-live');
      var note = wrap.querySelector('.opm-note');

      function render() {
        var narrow = wrap.clientWidth < 660;
        slot.innerHTML = buildMekkoSVG(vetoOn, narrow);
        slot.querySelectorAll('.opm-col').forEach(function (g) {
          g.addEventListener('mousemove', function (e) {
            var lot = LOTS[parseInt(g.getAttribute('data-i'), 10)];
            var r = wrap.querySelector('.opm-svg-wrap').getBoundingClientRect();
            tip.innerHTML = '<b>' + lot.name + '</b> (' + lot.loc + ')<br>'
              + '<strong>' + lot.n + ' árvores</strong> · ' + lot.veg.toLocaleString('pt-BR') + ' m² verdes (' + String(lot.pct).replace('.', ',') + '%)<br>'
              + 'Área total: ' + lot.tot.toLocaleString('pt-BR') + ' m² · ' + lot.trans;
            tip.style.left = Math.min(r.width - 255, Math.max(6, e.clientX - r.left + 12)) + 'px';
            tip.style.top = Math.max(6, e.clientY - r.top - 52) + 'px';
            tip.style.opacity = 1;
          });
          g.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
        });
      }

      btn.addEventListener('click', function () {
        vetoOn = !vetoOn;
        btn.classList.toggle('on', vetoOn);
        btn.setAttribute('aria-pressed', String(vetoOn));
        vlbl.textContent = vetoOn ? 'Veto simulado (voltar ao original)' : 'Simular veto em Cajazeiras';
        live.textContent = vetoOn ? '47 árvores · 4.966 m² verdes seguem sem ZPA 1' : '153 árvores · 14.574 m² verdes sem ZPA 1';
        live.classList.toggle('ok', vetoOn);
        note.classList.toggle('veto', vetoOn);
        note.innerHTML = vetoOn
          ? '<strong>Com o veto em Cajazeiras:</strong> as <strong>106 árvores</strong> (9.608 m² verdes) voltam à ZPA 1, mas os outros 3 terrenos mantêm <strong>47 árvores</strong> e <strong>4.966 m² de vegetação</strong> sem proteção ambiental.'
          : '<strong>Contraste revelado pelo satélite:</strong> enquanto o terreno do açude Osmani Machado (Mondubim) tem só <strong>2,6% de verde</strong>, o da Av. Benjamim Brasil tem <strong>48,7% coberto por vegetação</strong> e Cajazeiras concentra <strong>69,3% de todas as árvores</strong>.';
        render();
      });

      render();
      window.addEventListener('resize', render);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
