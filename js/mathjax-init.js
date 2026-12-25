(function () {
  if (window.__mathjaxInitialized) return;
  window.__mathjaxInitialized = true;

  window.MathJax = {
    tex: {
      inlineMath: [
        ['$', '$'],
        ['\\(', '\\)'],
      ],
      displayMath: [
        ['$$', '$$'],
        ['\\[', '\\]'],
      ],
      processEscapes: true,
      processEnvironments: true,
    },
    options: {
      skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
    },
  };

  function typesetPage() {
    if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
      if (typeof window.MathJax.typesetClear === 'function') {
        window.MathJax.typesetClear();
      }
      window.MathJax.typesetPromise().catch(function (err) {
        console.warn('[MathJax] typeset error:', err);
      });
    }
  }

  function bindSwup(swupInstance) {
    if (!swupInstance || swupInstance.__mathjaxBound) return;
    swupInstance.__mathjaxBound = true;
    if (swupInstance.hooks && typeof swupInstance.hooks.on === 'function') {
      swupInstance.hooks.on('page:view', typesetPage);
    }
  }

  if (window.swup) {
    bindSwup(window.swup);
  }
  window.addEventListener('redefine:swup:ready', function (e) {
    bindSwup((e && e.detail && e.detail.swup) || window.swup);
  });

  var script = document.createElement('script');
  script.id = 'MathJax-script';
  script.async = true;
  script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
  script.onload = typesetPage;
  document.head.appendChild(script);
})();
