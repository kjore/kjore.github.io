(function () {
  if (window.__themeEnhancementsInit) return;
  window.__themeEnhancementsInit = true;

  function isDarkMode() {
    return document.documentElement.classList.contains('dark');
  }

  function syncGiscusTheme() {
    var iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe || !iframe.contentWindow) return;
    var theme = isDarkMode() ? 'transparent_dark' : 'light';
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme } } },
      'https://giscus.app'
    );
  }

  // Sync Giscus as soon as it boots or sends any message from giscus.app
  window.addEventListener('message', function (event) {
    if (event.origin !== 'https://giscus.app') return;
    if (event.data && event.data.giscus) {
      if (!window.__giscusThemeSynced || window.__giscusLastDark !== isDarkMode()) {
        window.__giscusThemeSynced = true;
        window.__giscusLastDark = isDarkMode();
        syncGiscusTheme();
      }
    }
  });

  // Sync Giscus whenever the site's dark/light class toggles
  var themeObserver = new MutationObserver(function () {
    window.__giscusLastDark = isDarkMode();
    syncGiscusTheme();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  function bindCardSpotlight() {
    var cards = document.querySelectorAll('.home-article-item');
    cards.forEach(function (card) {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = 'true';
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', e.clientX - rect.left + 'px');
        card.style.setProperty('--mouse-y', e.clientY - rect.top + 'px');
      });
    });
  }

  function initAll() {
    bindCardSpotlight();
    window.__giscusThemeSynced = false;
    setTimeout(syncGiscusTheme, 400);
    setTimeout(syncGiscusTheme, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  function bindSwup(swupInstance) {
    if (!swupInstance || swupInstance.__enhancementsBound) return;
    swupInstance.__enhancementsBound = true;
    if (swupInstance.hooks && typeof swupInstance.hooks.on === 'function') {
      swupInstance.hooks.on('page:view', initAll);
    }
  }

  if (window.swup) {
    bindSwup(window.swup);
  }
  window.addEventListener('redefine:swup:ready', function (e) {
    bindSwup((e && e.detail && e.detail.swup) || window.swup);
  });
})();
