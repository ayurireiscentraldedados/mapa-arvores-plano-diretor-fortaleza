(function () {
  if (window.__OPOVO_COLUNA_INIT) return;
  window.__OPOVO_COLUNA_INIT = true;

  function inject() {
    if (!document.getElementById('opc-font')) {
      var lk = document.createElement('link');
      lk.id = 'opc-font'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    if (document.getElementById('opc-css')) return;
    var st = document.createElement('style');
    st.id = 'opc-css';
    st.textContent = [
      '.opc-root{position:relative;width:100%;max-width:100%;margin:28px 0;box-sizing:border-box;color:#141413;}',
      '.opc-root *{box-sizing:border-box;}',
      '.opc-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px;align-items:start;}',
      '.opc-map{position:sticky;top:68px;height:calc(100vh - 92px);height:calc(100dvh - 92px);min-height:360px;border:1px solid #E2E0D8;border-radius:6px;overflow:hidden;background:#161E1B;box-shadow:0 6px 20px rgba(20,20,19,.18);}',
      '.opc-map iframe{width:100%!important;height:100%!important;max-width:100%!important;border:0!important;display:block!important;}',
      '.opc-text{display:flex;flex-direction:column;}',
      '.opc-step{min-height:78vh;min-height:78dvh;display:flex;flex-direction:column;justify-content:center;padding:18px 0 18px 16px;border-left:3px solid #E2E0D8;opacity:.4;transition:opacity .3s ease-out,border-color .3s ease-out;}',
      '.opc-step.opc-active{opacity:1;border-left-color:#141413;}',
      '.opc-step.opc-intro{min-height:60vh;min-height:60dvh;}',
      '.opc-tag{font-family:"Roboto Condensed",Arial,sans-serif;font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#5C5B56;margin-bottom:6px;}',
      '.opc-tag.amb{color:#15803D;}.opc-tag.soc{color:#B5391B;}.opc-tag.b26{color:#1D4ED8;}',
      '.opc-h{font-family:"Roboto Condensed",Arial,sans-serif;font-size:26px;font-weight:800;line-height:1.12;margin-bottom:10px;color:#141413;}',
      '.opc-p{font-family:"Noto Serif",Georgia,serif;font-size:17px;line-height:1.55;color:#2D2C29;margin-bottom:12px;}',
      '.opc-p strong{color:#141413;font-weight:700;}',
      '.opc-kpis{display:flex;gap:8px;flex-wrap:wrap;}',
      '.opc-kpi{font-family:"Roboto Condensed",Arial,sans-serif;background:#F6F5F1;border:1px solid #E2E0D8;border-radius:4px;padding:6px 10px;min-width:92px;}',
      '.opc-kpi b{display:block;font-size:20px;font-weight:800;line-height:1.05;color:#141413;font-variant-numeric:tabular-nums;}',
      '.opc-kpi span{font-size:10.5px;font-weight:700;text-transform:uppercase;color:#5C5B56;}',
      '.opc-kpi.amb{background:#F0FDF4;border-color:#16A34A;}.opc-kpi.amb b{color:#15803D;}',
      '.opc-kpi.soc{background:#FDF3EF;border-color:#D94826;}.opc-kpi.soc b{color:#B5391B;}',
      '.opc-kpi.b26{background:#EFF6FF;border-color:#1D4ED8;}.opc-kpi.b26 b{color:#1D4ED8;}',
      '@media (max-width:820px){',
      '  .opc-grid{grid-template-columns:1fr;gap:0;}',
      '  .opc-map{top:56px;height:42vh;height:42dvh;min-height:240px;z-index:5;}',
      '  .opc-step{min-height:62vh;min-height:62dvh;padding:14px 0 14px 12px;background:transparent;}',
      '  .opc-step.opc-intro{min-height:40vh;min-height:40dvh;}',
      '  .opc-h{font-size:21px;}.opc-p{font-size:16px;}',
      '}'
    ].join('');
    document.head.appendChild(st);
  }

  function K(cls, v, l) { return '<div class="opc-kpi ' + cls + '"><b>' + v + '</b><span>' + l + '</span></div>'; }
  var STEPS = [
    { scene: 'hero', tag: 'Especial de dados · Plano Diretor de Fortaleza', cls: 'amb',
      h: 'Onde estão as 5.773 árvores nas áreas excluídas da proteção',
      p: 'Um mapeamento por imagens de satélite identificou cada copa de árvore dentro das <strong>95 áreas únicas</strong> alteradas pelas emendas da Câmara (2025) e pelo projeto da Prefeitura (2026). Role a matéria: o mapa ao lado acompanha o texto.' },
    { step: 0, tag: '1 de 10 · Panorama geral', cls: '',
      h: '5.773 árvores em 95 áreas que mudaram de regra',
      p: 'O cruzamento por satélite identificou <strong>5.773 copas individuais</strong> e <strong>93,7 hectares de cobertura vegetal</strong> (43,8% do solo alterado), espalhados por <strong>44 dos 121 bairros</strong> e 11 das 12 regionais de Fortaleza. Do total, 3.049 árvores estão em áreas de proteção ambiental (52,8%) e 2.724 em áreas de interesse social e outras (47,2%).',
      k: K('amb', '5.773', 'Árvores') + K('', '93,7 ha', 'Área verde') + K('', '44', 'Bairros') },
    { step: 1, tag: '2 de 10 · Emendas da Câmara (2025)', cls: '',
      h: '95,7% das árvores saíram nas emendas de 2025',
      p: 'As duas rodadas de emendas aprovadas pela Câmara Municipal em novembro de 2025 responderam por <strong>5.526 árvores únicas</strong> em <strong>205,77 hectares</strong>, distribuídos por <strong>41 bairros</strong>. Lagoa Redonda (1.452), Edson Queiroz (805), Cajazeiras (307), José de Alencar (297) e Manuel Dias Branco (279) lideram o ranking.',
      k: K('', '5.526', 'Árvores (2025)') + K('', '90,8 ha', 'Área verde') + K('', '41', 'Bairros') },
    { step: 2, tag: '3 de 10 · 1º do ranking · Ambiental', cls: 'amb',
      h: 'Lagoa Redonda concentra 1 em cada 4 árvores',
      p: 'O bairro da Regional 6 reúne <strong>1.452 árvores</strong> em <strong>52,35 hectares únicos</strong> (25,15% de toda a cidade), com <strong>73,9% do solo</strong> coberto por vegetação. Fragmentos de ZPA 4 e ZPA 1, que protegem parques e recursos hídricos, passaram para a ZUS 4, de ocupação de baixa densidade.',
      k: K('amb', '1.452', 'Árvores') + K('', '73,9%', 'Solo verde') + K('', '52,35 ha', 'Área única') },
    { step: 3, tag: '4 de 10 · Contornos reais', cls: 'amb',
      h: 'Glebas com até 90% de mata deixaram a ZPA 4',
      p: 'Apenas três terrenos vizinhos na Lagoa Redonda somam <strong>745 árvores</strong> (277, 240 e 228 copas), com cobertura verde entre <strong>79,5% e 90,0%</strong>. O mapa exibe agora o contorno real de cada copa detectada.',
      k: K('amb', '745', 'Árvores (3 lotes)') + K('', '90,0%', 'Pico verde') + K('', '26,29 ha', 'Área somada') },
    { step: 4, tag: '5 de 10 · Maior lote individual', cls: 'soc',
      h: 'Edson Queiroz: 565 árvores em uma reserva social',
      p: 'Quase metade das árvores (47,2%) estava fora de zonas ambientais. O maior terreno individual da Capital fica no <strong>Edson Queiroz</strong>: <strong>565 copas</strong> em <strong>13,69 hectares</strong> que deixaram de ser reserva para moradia popular (ZIS 3 / ZEIS 3) e viraram zona de ocupação urbana regular (ZOQ 2).',
      k: K('soc', '565', 'Árvores no lote') + K('', '805', 'Total no bairro') + K('', '13,69 ha', 'Área total') },
    { step: 5, tag: '6 de 10 · Raio-X · Arraste a divisória', cls: 'amb',
      h: 'José de Alencar: compare o satélite com as 262 copas',
      p: 'Neste corredor de <strong>4,65 hectares</strong> (60,3% verde), alterado de ZUS 1 para ZUS 2, arraste o controle <strong>↔</strong> no mapa para ver a imagem pura de satélite de um lado e as árvores detectadas do outro.',
      k: K('amb', '262', 'Árvores') + K('', '60,3%', 'Área verde') + K('', '4,65 ha', 'Área total') },
    { step: 6, tag: '7 de 10 · Malha consolidada', cls: 'amb',
      h: 'Tauape e Vila Velha: manchas verdes urbanas',
      p: 'No <strong>Tauape</strong> (Regional 2), um terreno de <strong>6,74 hectares com 214 árvores</strong> passou de ZUS 2 para ZOQ 1. Na Vila Velha (Regional 1), foram <strong>249 árvores</strong> em áreas alteradas.',
      k: K('amb', '214', 'Árvores (Tauape)') + K('', '29,7%', 'Área verde') + K('', '6,74 ha', 'Área total') },
    { step: 7, tag: '8 de 10 · Projeto da Prefeitura (2026)', cls: 'b26',
      h: 'Novo projeto do Executivo atinge 443 árvores em 10 áreas',
      p: 'Enviado em dezembro de 2026, o <strong>PLC nº 0035/2026</strong> altera mais <strong>10 terrenos (11,89 ha)</strong> em <strong>9 bairros</strong>. O satélite contabilizou <strong>443 árvores</strong> nesses perímetros: <strong>247 inéditas</strong> e 196 sobrepostas a áreas de 2025. Novo Mondubim (181), Cajazeiras (106) e Mondubim (41) lideram.',
      k: K('b26', '443', 'Árvores (2026)') + K('', '247', 'Inéditas') + K('', '9', 'Bairros') },
    { step: 8, tag: '9 de 10 · Proteção hídrica · 2026', cls: 'amb',
      h: 'Cajazeiras: 106 árvores inéditas em ZPA 1',
      p: 'Em <strong>Cajazeiras</strong> (Regional 9), <strong>2,42 hectares de ZPA 1</strong> passam para ZOQ 2. O interior do polígono guarda <strong>106 árvores inéditas</strong> (39,8% verde), o que leva o bairro ao <strong>3º lugar geral, com 307 árvores</strong>.',
      k: K('amb', '106', 'Árvores (2026)') + K('', '307', 'Total no bairro') + K('', '39,8%', 'Área verde') },
    { step: 9, tag: '10 de 10 · Destaque de 2026', cls: 'soc',
      h: 'Novo Mondubim lidera 2026 com 181 árvores',
      p: 'O terreno mais arborizado do projeto da Prefeitura fica no <strong>Novo Mondubim</strong> (Regional 10): <strong>181 árvores</strong> em <strong>3,59 hectares</strong> (59,5% verde), reclassificado de ZCO 7 para ZOE 1. Use <strong>"Explorar mapa"</strong> no canto do mapa para navegar livremente por todas as áreas.',
      k: K('soc', '181', 'Árvores no lote') + K('', '59,5%', 'Área verde') + K('', '3,59 ha', 'Área total') }
  ];

  function boot() {
    inject();
    document.querySelectorAll('[data-opovo-coluna]').forEach(function (wrap) {
      var iframe = wrap.querySelector('iframe');
      if (!iframe) return;
      wrap.classList.add('opc-root');
      var par = wrap.parentElement;
      if (par && par.classList.contains('c-embed')) {
        par.style.setProperty('display', 'block', 'important');
        par.style.setProperty('width', '100%', 'important');
        par.style.setProperty('max-width', '100%', 'important');
      }

      var grid = document.createElement('div'); grid.className = 'opc-grid';
      var mapBox = document.createElement('div'); mapBox.className = 'opc-map';
      var text = document.createElement('div'); text.className = 'opc-text';
      wrap.insertBefore(grid, wrap.firstChild);
      mapBox.appendChild(iframe);
      grid.appendChild(mapBox);
      grid.appendChild(text);

      STEPS.forEach(function (s) {
        var d = document.createElement('div');
        d.className = 'opc-step' + (s.scene ? ' opc-intro' : '');
        if (s.scene) d.setAttribute('data-scene', s.scene); else d.setAttribute('data-step', String(s.step));
        d.innerHTML = '<div class="opc-tag ' + s.cls + '">' + s.tag + '</div>'
          + '<div class="opc-h">' + s.h + '</div>'
          + '<div class="opc-p">' + s.p + '</div>'
          + (s.k ? '<div class="opc-kpis">' + s.k + '</div>' : '');
        text.appendChild(d);
      });

      var steps = text.querySelectorAll('.opc-step');
      var last = null;
      function send(m) { try { iframe.contentWindow.postMessage(m, '*'); } catch (e) {} }
      var obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          var key = el.getAttribute('data-scene') || el.getAttribute('data-step');
          if (key === last) return;
          last = key;
          steps.forEach(function (x) { x.classList.toggle('opc-active', x === el); });
          if (el.getAttribute('data-scene') === 'hero') send({ scene: 'hero' });
          else send({ step: parseInt(el.getAttribute('data-step'), 10) });
        });
      }, { rootMargin: '-40% 0px -40% 0px', threshold: 0.01 });
      steps.forEach(function (s) { obs.observe(s); });

      window.addEventListener('scroll', function () {
        var r = text.getBoundingClientRect();
        var total = Math.max(1, text.offsetHeight - window.innerHeight);
        send({ progress: Math.min(100, Math.max(0, (-r.top / total) * 100)) });
      }, { passive: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
