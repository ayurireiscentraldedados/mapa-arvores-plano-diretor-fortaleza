(function () {
  if (window.__OPOVO_SCROLLY_INIT) return;
  window.__OPOVO_SCROLLY_INIT = true;

  function boot() {
    var wraps = document.querySelectorAll('[data-opovo-scrolly]');
    wraps.forEach(function (wrap) {
      var iframe = wrap.querySelector('iframe');
      if (!iframe) return;
      var steps = wrap.querySelectorAll('[data-step], [data-scene]');
      if (!steps.length) return;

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
          steps.forEach(function (s) {
            s.style.opacity = (s === el) ? '1' : '0.45';
          });
          if (el.getAttribute('data-scene') === 'hero') {
            send({ scene: 'hero' });
          } else {
            send({ step: parseInt(el.getAttribute('data-step'), 10) });
          }
        });
      }, { rootMargin: '-42% 0px -42% 0px', threshold: 0.01 });

      steps.forEach(function (s) {
        s.style.transition = 'opacity 0.28s ease-out';
        obs.observe(s);
      });

      window.addEventListener('scroll', function () {
        var r = wrap.getBoundingClientRect();
        var total = Math.max(1, wrap.offsetHeight - window.innerHeight);
        var passed = Math.min(total, Math.max(0, -r.top));
        send({ progress: (passed / total) * 100 });
      }, { passive: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
