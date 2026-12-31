(function () {
  'use strict';
  var path = window.location.pathname || '/';
  // Embedded game frames must not alter the parent tab's saved device preference.
  if (new URLSearchParams(window.location.search).has('embeddedGame')) return;
  if (path === '/mobile' || path.indexOf('/mobile/') === 0) return;
  var view = null;
  try {
    view = new URLSearchParams(window.location.search).get('view');
    if (view === 'desktop' || view === 'mobile') {
      window.sessionStorage.setItem('himalkoirala-site-view', view);
    } else {
      view = window.sessionStorage.getItem('himalkoirala-site-view');
    }
  } catch (_) {}
  if (view === 'desktop') return;
  var ua = window.navigator.userAgent || '';
  var isMobile =
    (window.navigator.userAgentData && window.navigator.userAgentData.mobile === true) ||
    /Android|iPhone|iPad|iPod|IEMobile|Windows Phone|BlackBerry|Opera Mini|Mobile/i.test(ua) ||
    (/Macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1);
  if (view === 'mobile') isMobile = true;
  if (!isMobile) return;
  var target = '/mobile' + (path === '/' ? '/' : path) +
    window.location.search + window.location.hash;
  if (target !== window.location.pathname + window.location.search + window.location.hash) {
    window.location.replace(target);
  }
})();