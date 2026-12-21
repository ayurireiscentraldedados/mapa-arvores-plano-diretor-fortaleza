(function () {
  if (window.__OPOVO_BOX_INIT) return;
  window.__OPOVO_BOX_INIT = true;

  function injectAssets() {
    if (!document.getElementById('opovo-scrolly-font')) {
      var lk = document.createElement('link');
      lk.id = 'opovo-scrolly-font';
      lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    if (!document.getElementById('opovo-box-css')) {
      var st = document.createElement('style');
      st.id = 'opovo-box-css';
      st.textContent = [
        '.opb-root{position:relative;width:100%;max-width:100%;margin:28px 0;font-family:"Roboto Condensed",Arial,sans-serif;box-sizing:border-box;color:#141413;}',
        '.opb-root *{box-sizing:border-box;font-family:"Roboto Condensed",Arial,sans-serif;}',
        '.opb-sticky{position:sticky;top:68px;width:100%;height:calc(100vh - 88px);height:calc(100dvh - 88px);min-height:480px;z-index:1;overflow:hidden;background:#161E1B;border:1px solid #E2E0D8;border-radius:8px;box-shadow:0 8px 26px rgba(20,20,19,0.20);}',
        '.opb-sticky iframe{width:100%!important;height:100%!important;max-width:100%!important;border:0!important;display:block!important;}',
        '.opb-nar{position:relative;z-index:2;margin-top:calc(-100vh + 88px);margin-top:calc(-100dvh + 88px);pointer-events:none;padding:0 20px 14vh;}',
        '.opb-step{min-height:84vh;min-height:84dvh;display:flex;align-items:center;}',
        '.opb-step.opb-hero{min-height:86vh;min-height:86dvh;justify-content:center;}',
        '.opb-card{pointer-events:auto;width:100%;max-width:368px;background:#FFFFFF;border:1.5px solid #E2E0D8;border-radius:6px;padding:17px 19px;box-shadow:0 14px 36px rgba(20,20,19,0.28);opacity:0.42;transform:translateY(8px);transition:opacity 0.28s ease-out,transform 0.28s cubic-bezier(0.22,1,0.36,1),border-color 0.24s ease-out;}',
        '.opb-step.opb-hero .opb-card{max-width:500px;padding:22px 24px;opacity:1;transform:none;border-color:#141413;}',
        '.opb-step.opb-active .opb-card{opacity:1;transform:translateY(0);border-color:#141413;}',
        '.opb-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;}',
        '.opb-badge{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.03em;padding:3px 8px;border-radius:3px;background:#F6F5F1;color:#141413;}',
        '.opb-badge.amb{background:#F0FDF4;color:#15803D;}',
        '.opb-badge.soc{background:#FDF3EF;color:#B5391B;}',
        '.opb-badge.b26{background:#EFF6FF;color:#1D4ED8;}',
        '.opb-badge i{width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block;}',
        '.opb-num{font-size:11.5px;font-weight:700;color:#8F8D86;font-variant-numeric:tabular-nums;}',
        '.opb-title{font-size:21px;font-weight:800;line-height:1.13;color:#141413;margin-bottom:8px;}',
        '.opb-step.opb-hero .opb-title{font-size:29px;line-height:1.08;margin-bottom:10px;}',
        '.opb-text{font-size:14px;line-height:1.46;color:#2D2C29;margin-bottom:11px;}',
        '.opb-text strong{color:#141413;font-weight:700;}',
        '.opb-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;}',
        '.opb-kpi{background:#F6F5F1;border:1px solid #E2E0D8;border-radius:4px;padding:7px 6px;text-align:center;}',
        '.opb-kpi b{display:block;font-size:18px;font-weight:800;line-height:1.05;font-variant-numeric:tabular-nums;color:#141413;}',
        '.opb-kpi.amb{background:#F0FDF4;border-color:#16A34A;}.opb-kpi.amb b{color:#15803D;}',
        '.opb-kpi.soc{background:#FDF3EF;border-color:#D94826;}.opb-kpi.soc b{color:#B5391B;}',
        '.opb-kpi.b26{background:#EFF6FF;border-color:#1D4ED8;}.opb-kpi.b26 b{color:#1D4ED8;}',
        '.opb-kpi span{font-size:10px;font-weight:700;text-transform:uppercase;color:#5C5B56;}',
        '.opb-split-lbls{display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;margin-bottom:4px;gap:6px;flex-wrap:wrap;}',
        '.opb-split-track{display:flex;height:8px;border-radius:4px;overflow:hidden;background:#ECEAE3;gap:2px;margin-bottom:4px;}',
        '.opb-mc{display:flex;flex-direction:column;gap:5px;background:#F6F5F1;border:1px solid #E2E0D8;border-radius:4px;padding:8px 10px;margin-bottom:4px;}',
        '.opb-mc-t{font-size:10.5px;font-weight:800;text-transform:uppercase;color:#5C5B56;margin-bottom:2px;}',
        '.opb-mc-r{display:grid;grid-template-columns:104px 1fr 40px;align-items:center;gap:7px;font-size:12px;}',
        '.opb-mc-n{font-weight:700;color:#141413;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
        '.opb-mc-b{height:6px;background:#E5E2D9;border-radius:3px;overflow:hidden;}',
        '.opb-mc-b i{display:block;height:100%;background:#16A34A;border-radius:3px;}',
        '.opb-mc-b i.soc{background:#D94826;}',
        '.opb-mc-v{font-weight:800;text-align:right;font-variant-numeric:tabular-nums;color:#141413;}',
        '.opb-zbox{background:#F6F5F1;border:1px solid #E2E0D8;border-left:3px solid #141413;border-radius:3px;padding:8px 10px;font-size:12px;line-height:1.4;color:#5C5B56;}',
        '.opb-zbox.amb{border-left-color:#16A34A;}.opb-zbox.soc{border-left-color:#D94826;}',
        '.opb-zbox strong{color:#141413;display:block;font-size:12.5px;margin-bottom:2px;}',
        '.opb-hero-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid #E2E0D8;font-size:12.5px;color:#5C5B56;flex-wrap:wrap;}',
        '.opb-hero-foot strong{color:#141413;}',
        '.opb-cue{font-size:12px;font-weight:800;color:#141413;background:#F6F5F1;border:1px solid #141413;border-radius:4px;padding:4px 10px;}',
        '@media (max-width:767px){',
        '  .opb-sticky{top:56px;height:calc(100vh - 68px);height:calc(100dvh - 68px);min-height:420px;border-radius:6px;}',
        '  .opb-nar{margin-top:calc(-100vh + 68px);margin-top:calc(-100dvh + 68px);padding:0 10px 12vh;}',
        '  .opb-step{min-height:86dvh;align-items:flex-end;justify-content:center;padding-bottom:18px;}',
        '  .opb-step.opb-hero{align-items:center;padding-bottom:0;}',
        '  .opb-card{max-width:100%;padding:14px 15px;}',
        '  .opb-step.opb-hero .opb-title{font-size:23px;}',
        '  .opb-title{font-size:18px;}',
        '  .opb-text{font-size:13px;}',
        '}'
      ].join('');
      document.head.appendChild(st);
    }
  }

  var CARDS = [
    {
      scene: 'hero',
      html: '<div class="opb-badge amb"><i></i>Especial de Dados · Plano Diretor de Fortaleza</div>'
        + '<div class="opb-title" style="margin-top:10px">Onde estão as 5.773 árvores nas áreas excluídas da proteção</div>'
        + '<div class="opb-text">Um mapeamento por imagens de satélite identificou cada copa de árvore dentro das <strong>95 áreas únicas</strong> alteradas pelas emendas da Câmara (2025) e pelo projeto da Prefeitura (2026). Continue rolando a matéria para sobrevoar os pontos mais atingidos da Capital.</div>'
        + '<div class="opb-hero-foot"><span>Por <strong>Ayuri Reis</strong> · Central de Dados O POVO+</span><span class="opb-cue">Role a página ↓</span></div>'
    },
    {
      step: 0, badge: 'Panorama geral', cls: '', num: '1 de 10',
      title: '5.773 árvores em 95 áreas que mudaram de regra',
      text: 'O cruzamento por satélite identificou <strong>5.773 copas individuais</strong> e <strong>93,7 hectares de cobertura vegetal</strong> (43,8% de todo o solo alterado) distribuídos por <strong>44 dos 121 bairros</strong> e 11 das 12 regionais de Fortaleza.',
      widget: '<div class="opb-kpis"><div class="opb-kpi amb"><b>5.773</b><span>Árvores</span></div><div class="opb-kpi"><b>93,7 ha</b><span>Área verde</span></div><div class="opb-kpi"><b>44</b><span>Bairros</span></div></div>'
        + '<div class="opb-split-lbls"><span style="color:#15803D">● Ambiental: 3.049 (52,8%)</span><span style="color:#B5391B">● Social e outras: 2.724 (47,2%)</span></div>'
        + '<div class="opb-split-track"><div style="width:52.8%;background:#16A34A"></div><div style="width:47.2%;background:#D94826"></div></div>'
    },
    {
      step: 1, badge: 'Emendas da Câmara (2025)', cls: '', num: '2 de 10',
      title: '95,7% das árvores saíram nas emendas parlamentares de 2025',
      text: 'As duas rodadas de emendas aprovadas pela Câmara Municipal em novembro de 2025 responderam por <strong>5.526 árvores únicas</strong> em <strong>205,77 hectares</strong> espalhados por <strong>41 bairros</strong>.',
      widget: '<div class="opb-mc"><div class="opb-mc-t">Bairros com mais árvores mapeadas no acumulado</div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">1. Lagoa Redonda</span><div class="opb-mc-b"><i style="width:100%"></i></div><span class="opb-mc-v">1.452</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">2. Edson Queiroz</span><div class="opb-mc-b"><i class="soc" style="width:55.4%"></i></div><span class="opb-mc-v">805</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">3. Cajazeiras</span><div class="opb-mc-b"><i style="width:21.1%"></i></div><span class="opb-mc-v">307</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">4. José de Alencar</span><div class="opb-mc-b"><i style="width:20.5%"></i></div><span class="opb-mc-v">297</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">5. M. Dias Branco</span><div class="opb-mc-b"><i style="width:19.2%"></i></div><span class="opb-mc-v">279</span></div></div>'
    },
    {
      step: 2, badge: '1º do ranking · Ambiental', cls: 'amb', num: '3 de 10',
      title: 'Lagoa Redonda concentra 1 em cada 4 árvores mapeadas',
      text: 'O bairro da Regional 6 reúne <strong>1.452 árvores</strong> em <strong>52,35 hectares únicos</strong> (25,15% de toda a cidade), com <strong>73,9% do solo</strong> coberto por vegetação.',
      widget: '<div class="opb-kpis"><div class="opb-kpi amb"><b>1.452</b><span>Árvores</span></div><div class="opb-kpi"><b>73,9%</b><span>Solo verde</span></div><div class="opb-kpi"><b>52,35 ha</b><span>Área única</span></div></div>'
        + '<div class="opb-zbox amb"><strong>ZPA 4 e ZPA 1 → ZUS 4</strong>Fragmentos de proteção ambiental de parques e recursos hídricos migraram para ocupação de baixa densidade.</div>'
    },
    {
      step: 3, badge: 'Contornos reais · Mata fechada', cls: 'amb', num: '4 de 10',
      title: 'Glebas com até 90% de cobertura arbórea deixaram a ZPA 4',
      text: 'Apenas três terrenos vizinhos na <strong>Lagoa Redonda</strong> somam <strong>745 árvores</strong> (277, 240 e 228 copas), com cobertura verde entre <strong>79,5% e 90,0%</strong>. O mapa exibe agora o contorno real de cada copa detectada.',
      widget: '<div class="opb-kpis"><div class="opb-kpi amb"><b>745</b><span>Árvores (3 lotes)</span></div><div class="opb-kpi"><b>90,0%</b><span>Pico verde</span></div><div class="opb-kpi"><b>26,29 ha</b><span>Área somada</span></div></div>'
    },
    {
      step: 4, badge: 'Maior lote individual · Social', cls: 'soc', num: '5 de 10',
      title: 'Edson Queiroz: 565 árvores em uma única reserva social',
      text: 'Quase metade das árvores (47,2%) estava fora de zonas ambientais. O maior terreno individual da Capital fica no <strong>Edson Queiroz</strong>: <strong>565 copas</strong> em <strong>13,69 hectares</strong> que deixaram de ser reserva para moradia popular (ZIS 3 / ZEIS 3) e viraram ZOQ 2.',
      widget: '<div class="opb-kpis"><div class="opb-kpi soc"><b>565</b><span>Árvores no lote</span></div><div class="opb-kpi"><b>805</b><span>Total no bairro</span></div><div class="opb-kpi"><b>13,69 ha</b><span>Área total</span></div></div>'
    },
    {
      step: 5, badge: 'Raio-X · Arraste a divisória', cls: 'amb', num: '6 de 10',
      title: 'José de Alencar: compare o satélite puro com as 262 copas',
      text: 'Neste corredor de <strong>4,65 hectares</strong> (60,3% verde) alterado de ZUS 1 para ZUS 2, <strong>arraste o controle ↔ no mapa</strong> para ver a imagem pura de satélite de um lado e os contornos das 262 árvores do outro.',
      widget: '<div class="opb-kpis"><div class="opb-kpi amb"><b>262</b><span>Árvores</span></div><div class="opb-kpi"><b>60,3%</b><span>Área verde</span></div><div class="opb-kpi"><b>4,65 ha</b><span>Área total</span></div></div>'
    },
    {
      step: 6, badge: 'Malha consolidada', cls: 'amb', num: '7 de 10',
      title: 'Tauape e Vila Velha: pressão sobre manchas verdes urbanas',
      text: 'No <strong>Tauape</strong> (Regional 2), um terreno de <strong>6,74 hectares com 214 árvores</strong> passou de ZUS 2 para ZOQ 1. Na zona oeste, a <strong>Vila Velha</strong> (Regional 1) somou <strong>249 árvores</strong> em áreas alteradas.',
      widget: '<div class="opb-kpis"><div class="opb-kpi amb"><b>214</b><span>Árvores (Tauape)</span></div><div class="opb-kpi"><b>29,7%</b><span>Área verde</span></div><div class="opb-kpi"><b>6,74 ha</b><span>Área total</span></div></div>'
    },
    {
      step: 7, badge: 'Projeto da Prefeitura (2026)', cls: 'b26', num: '8 de 10',
      title: 'Novo projeto do Executivo atinge 443 árvores em 10 áreas',
      text: 'Enviado em dezembro de 2026, o <strong>PLC nº 0035/2026</strong> altera mais <strong>10 terrenos (11,89 ha)</strong> em <strong>9 bairros</strong>. O satélite contabilizou <strong>443 árvores</strong> nesses perímetros: <strong>247 inéditas</strong> e 196 sobrepostas a 2025.',
      widget: '<div class="opb-kpis"><div class="opb-kpi b26"><b>443</b><span>Árvores (2026)</span></div><div class="opb-kpi"><b>247</b><span>Inéditas</span></div><div class="opb-kpi"><b>9</b><span>Bairros</span></div></div>'
        + '<div class="opb-mc"><div class="opb-mc-t">Bairros com mais árvores no projeto de 2026</div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">1. Novo Mondubim</span><div class="opb-mc-b"><i class="soc" style="width:100%"></i></div><span class="opb-mc-v">181</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">2. Cajazeiras</span><div class="opb-mc-b"><i style="width:58.6%"></i></div><span class="opb-mc-v">106</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">3. Mondubim</span><div class="opb-mc-b"><i style="width:22.7%"></i></div><span class="opb-mc-v">41</span></div>'
        + '<div class="opb-mc-r"><span class="opb-mc-n">4. Pq. Santa Maria</span><div class="opb-mc-b"><i class="soc" style="width:19.9%"></i></div><span class="opb-mc-v">36</span></div></div>'
    },
    {
      step: 8, badge: 'Proteção hídrica · 2026', cls: 'amb', num: '9 de 10',
      title: 'Cajazeiras: recuo em ZPA 1 hídrica alcança 106 árvores inéditas',
      text: 'Em <strong>Cajazeiras</strong> (Regional 9), <strong>2,42 hectares de ZPA 1</strong> passam para ZOQ 2 no projeto de 2026. O interior do polígono guarda <strong>106 árvores inéditas</strong> (39,8% verde), elevando o bairro ao <strong>3º lugar geral (307 árvores)</strong>.',
      widget: '<div class="opb-kpis"><div class="opb-kpi amb"><b>106</b><span>Árvores (2026)</span></div><div class="opb-kpi"><b>307</b><span>Total no bairro</span></div><div class="opb-kpi"><b>39,8%</b><span>Área verde</span></div></div>'
    },
    {
      step: 9, badge: 'Destaque 2026 + Mapa livre', cls: 'soc', num: '10 de 10',
      title: 'Novo Mondubim lidera 2026 com 181 árvores; explore livremente',
      text: 'O terreno mais arborizado do projeto de 2026 fica no <strong>Novo Mondubim</strong> (Regional 10): <strong>181 árvores</strong> em <strong>3,59 hectares</strong> (59,5% verde), reclassificado de ZCO 7 para ZOE 1. Clique em <strong>"Explorar mapa"</strong> no canto superior direito para navegar livremente.',
      widget: '<div class="opb-kpis"><div class="opb-kpi soc"><b>181</b><span>Árvores no lote</span></div><div class="opb-kpi"><b>59,5%</b><span>Área verde</span></div><div class="opb-kpi"><b>3,59 ha</b><span>Área total</span></div></div>'
    }
  ];

  function boot() {
    injectAssets();
    document.querySelectorAll('[data-opovo-box]').forEach(function (wrap) {
      var iframe = wrap.querySelector('iframe');
      if (!iframe) return;
      wrap.classList.add('opb-root');
      var par = wrap.parentElement;
      if (par && par.classList.contains('c-embed')) {
        par.style.setProperty('display', 'block', 'important');
        par.style.setProperty('width', '100%', 'important');
        par.style.setProperty('max-width', '100%', 'important');
      }

      if (iframe.dataset && iframe.dataset.src && (!iframe.src || iframe.src === 'about:blank')) {
        iframe.src = iframe.dataset.src;
      }

      var stickyBox = document.createElement('div');
      stickyBox.className = 'opb-sticky';
      wrap.insertBefore(stickyBox, iframe);
      stickyBox.appendChild(iframe);

      var nar = document.createElement('div');
      nar.className = 'opb-nar';
      CARDS.forEach(function (c) {
        var stepEl = document.createElement('div');
        stepEl.className = 'opb-step' + (c.scene === 'hero' ? ' opb-hero' : '');
        if (c.scene) stepEl.setAttribute('data-scene', c.scene);
        else stepEl.setAttribute('data-step', String(c.step));

        var card = document.createElement('div');
        card.className = 'opb-card';
        if (c.html) {
          card.innerHTML = c.html;
        } else {
          card.innerHTML = '<div class="opb-head"><span class="opb-badge ' + c.cls + '"><i></i>' + c.badge + '</span><span class="opb-num">' + c.num + '</span></div>'
            + '<div class="opb-title">' + c.title + '</div>'
            + '<div class="opb-text">' + c.text + '</div>'
            + (c.widget || '');
        }
        stepEl.appendChild(card);
        nar.appendChild(stepEl);
      });
      wrap.appendChild(nar);

      var steps = nar.querySelectorAll('.opb-step');
      var lastKey = null;
      function send(payload) {
        try { iframe.contentWindow.postMessage(payload, '*'); } catch (e) {}
      }

      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var key = el.getAttribute('data-scene') || el.getAttribute('data-step');
          if (key === lastKey) return;
          lastKey = key;
          steps.forEach(function (s) { s.classList.toggle('opb-active', s === el); });
          if (el.getAttribute('data-scene') === 'hero') send({ scene: 'hero' });
          else send({ step: parseInt(el.getAttribute('data-step'), 10) });
        });
      }, { rootMargin: '-42% 0px -42% 0px', threshold: 0.01 });
      steps.forEach(function (s) { obs.observe(s); });

      window.addEventListener('scroll', function () {
        var r = wrap.getBoundingClientRect();
        var total = Math.max(1, wrap.offsetHeight - window.innerHeight);
        var passed = Math.min(total, Math.max(0, -r.top));
        send({ progress: (passed / total) * 100 });
      }, { passive: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
