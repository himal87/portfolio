/* Embedded game host for the mobile interface.
   It invokes Repository A's existing game runtime. The mobile page supplies the
   responsive presentation; the root page continues to own gameplay and results. */
(function () {
  'use strict';
  var params = new URLSearchParams(window.location.search);
  var gameId = params.get('embeddedGame');
  if (!gameId) return;

  function notifyParent(type, message) {
    if (window.parent === window) return;
    try {
      var payload = { type: type };
      if (message) payload.message = message;
      window.parent.postMessage(payload, window.location.origin);
    } catch (_) {}
  }

  if (!/^[a-z0-9_-]{1,64}$/i.test(gameId)) {
    notifyParent('himal-shared-game-error', 'Invalid game identifier.');
    return;
  }

  var mobileStylesheet = document.createElement('link');
  mobileStylesheet.rel = 'stylesheet';
  mobileStylesheet.href = '/mobile/mobile-responsive.css?v=shared-source-20270101';
  document.head.appendChild(mobileStylesheet);

  var embeddedStyles = document.createElement('style');
  embeddedStyles.textContent = [
    'html.shared-game-frame-mode,html.shared-game-frame-mode body{width:100%;height:100%;min-height:100%;margin:0;overflow:hidden!important}',
    'html.shared-game-frame-mode .game-modal{position:fixed!important;inset:0!important;z-index:2147483000!important;padding:0!important;background:rgba(7,13,9,.97)!important}',
    'html.shared-game-frame-mode .game-window{width:min(940px,100vw)!important;max-height:100dvh!important;margin:0!important;box-shadow:none!important}',
    'html.shared-game-frame-mode .game-window .close-game{display:none!important}',
    '@media(max-width:760px),(max-height:500px) and (hover:none) and (pointer:coarse){html.shared-game-frame-mode .game-modal{align-items:stretch!important;justify-content:stretch!important}html.shared-game-frame-mode .game-window{width:100vw!important;height:100dvh!important;max-height:100dvh!important;border:0!important;overflow:auto!important}html.shared-game-frame-mode .game-window-head{padding:10px 54px 10px 12px!important;min-height:52px!important}html.shared-game-frame-mode .game-window-body{grid-template-columns:minmax(0,1fr)!important;gap:8px!important;padding:8px!important}html.shared-game-frame-mode .game-content{min-height:300px!important}html.shared-game-frame-mode .game-help{display:block!important;height:auto!important}}'
  ].join('\n');
  document.head.appendChild(embeddedStyles);
  document.documentElement.classList.add('shared-game-frame-mode');

  var modal = document.getElementById('gameModal');
  if (!modal || typeof window.openGame !== 'function') {
    notifyParent('himal-shared-game-error', 'The root game launcher is unavailable.');
    return;
  }

  var wasOpen = modal.classList.contains('open');
  var opened = wasOpen;
  var observer = new MutationObserver(function () {
    var isOpen = modal.classList.contains('open');
    if (isOpen) opened = true;
    if (wasOpen && !isOpen) notifyParent('himal-shared-game-close');
    wasOpen = isOpen;
  });
  observer.observe(modal, { attributes: true, attributeFilter: ['class'] });

  try {
    window.openGame(gameId);
    if (modal.classList.contains('open')) opened = true;
  } catch (error) {
    notifyParent('himal-shared-game-error', error && error.message ? error.message : 'The game could not be opened.');
    return;
  }

  window.setTimeout(function () {
    if (!opened && !modal.classList.contains('open')) {
      notifyParent('himal-shared-game-error', 'The requested game is not registered in the root launcher.');
    }
  }, 1800);
})();
