/* Shared-source mobile game launcher.
   Repository A's root homepage and game catalogue are authoritative.
   The mobile shell hydrates built-in cards from the root page and opens the
   root game's existing runtime in a responsive iframe. Community uploads retain
   their existing mobile/Supabase playback flow. */
(function () {
  'use strict';
  var GRID_SELECTOR = '#gameGrid';
  var HISTORY_KEY = '__himalMobileSharedGame';
  var overlay = null;
  var frame = null;
  var previousBodyOverflow = '';
  var historyToken = null;
  var overlayOpen = false;
  var builtInGameIds = new Set();

  function ensureOverlay() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.id = 'sharedGameFrameOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Game player');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#08100b;display:none;overflow:hidden;';
    frame = document.createElement('iframe');
    frame.id = 'sharedGameFrame';
    frame.title = 'Online game';
    frame.allow = 'autoplay; fullscreen; gamepad; orientation-lock';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'same-origin';
    frame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#08100b;display:block;';
    var closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'shared-game-frame-close';
    closeButton.setAttribute('aria-label', 'Exit game');
    closeButton.textContent = 'EXIT GAME';
    closeButton.style.cssText = 'position:absolute;z-index:2;top:max(9px,env(safe-area-inset-top));right:max(9px,env(safe-area-inset-right));min-height:34px;padding:0 11px;border:1px solid rgba(255,255,255,.35);border-radius:3px;background:rgba(10,20,14,.88);color:#fff;font:700 9px/1.2 "IBM Plex Mono",monospace;letter-spacing:.09em;cursor:pointer;';
    closeButton.addEventListener('click', function () { closeOverlay(false); });
    overlay.appendChild(frame);
    overlay.appendChild(closeButton);
    document.body.appendChild(overlay);
  }

  function closeOverlay(fromHistory) {
    if (!overlayOpen) return;
    overlayOpen = false;
    overlay.style.display = 'none';
    overlay.setAttribute('aria-hidden', 'true');
    if (frame) frame.src = 'about:blank';
    document.body.style.overflow = previousBodyOverflow;
    var shouldReturn = !fromHistory && historyToken &&
      history.state && history.state[HISTORY_KEY] === historyToken;
    historyToken = null;
    if (shouldReturn) {
      try { window.history.back(); } catch (_) {}
    }
  }

  function openSharedGame(id) {
    if (!/^[a-z0-9_-]{1,64}$/i.test(String(id || ''))) return;
    ensureOverlay();
    if (overlayOpen) {
      frame.src = 'about:blank';
    } else {
      previousBodyOverflow = document.body.style.overflow;
      overlayOpen = true;
      overlay.style.display = 'block';
      overlay.setAttribute('aria-hidden', 'false');
      try {
        historyToken = 'game-' + Date.now();
        var state = history.state && typeof history.state === 'object' ? Object.assign({}, history.state) : {};
        state[HISTORY_KEY] = historyToken;
        window.history.pushState(state, '', window.location.href);
      } catch (_) { historyToken = null; }
    }
    var url = new URL('/index.html', window.location.origin);
    url.searchParams.set('embeddedGame', id);
    frame.src = url.toString();
  }

  function gameIdFromTarget(target) {
    if (!target || !target.closest) return '';
    var card = target.closest(GRID_SELECTOR + ' .game-card[data-id]');
    if (card) {
      if (card.classList.contains('community-game-card') || card.dataset.communityPath || card.dataset.communityGameId) return '';
      if (target.closest('button,a,input,textarea,select')) return '';
      var cardId = card.dataset.id || '';
      return builtInGameIds.has(cardId) ? cardId : '';
    }
    var shortcut = target.closest('[data-launch],[data-popular-game],[data-friend-game]');
    if (!shortcut) return '';
    if (target.closest('button,a,input,textarea,select') && !target.closest('[data-launch]')) return '';
    var launchId = shortcut.dataset.launch || shortcut.dataset.popularGame || shortcut.dataset.friendGame || '';
    return builtInGameIds.has(launchId) ? launchId : '';
  }

  window.addEventListener('click', function (event) {
    var id = gameIdFromTarget(event.target);
    if (!id) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    openSharedGame(id);
  }, true);

  window.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    var id = gameIdFromTarget(event.target);
    if (!id) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    openSharedGame(id);
  }, true);

  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin || !frame || event.source !== frame.contentWindow) return;
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'himal-shared-game-close' || data.type === 'himal-shared-game-error') {
      if (data.type === 'himal-shared-game-error') console.error(data.message || 'The shared game could not be opened.');
      closeOverlay(false);
    }
  });

  window.addEventListener('popstate', function () {
    if (overlayOpen) closeOverlay(true);
  });

  async function hydrateBuiltInGameCards() {
    var grid = document.querySelector(GRID_SELECTOR);
    // Keep the copied mobile catalogue playable even if the desktop-source fetch fails.
    var fallbackIds = [];
    if (grid) {
      Array.from(grid.querySelectorAll('.game-card[data-id]')).forEach(function (card) {
        if (!card.classList.contains('community-game-card') && !card.dataset.communityPath && !card.dataset.communityGameId) fallbackIds.push(card.dataset.id);
      });
    }
    Array.from(document.querySelectorAll('[data-launch],[data-popular-game],[data-friend-game]')).forEach(function (item) {
      fallbackIds.push(item.dataset.launch || item.dataset.popularGame || item.dataset.friendGame || '');
    });
    builtInGameIds = new Set(fallbackIds.filter(function (id) { return /^[a-z0-9_-]{1,64}$/i.test(id); }));
    try {
      var sourceUrl = new URL('/index.html', window.location.origin);
      sourceUrl.searchParams.set('_mobile_game_source', String(Date.now()));
      var response = await fetch(sourceUrl.toString(), { cache: 'no-store', credentials: 'same-origin' });
      if (!response.ok) throw new Error('Root game list returned HTTP ' + response.status);
      var html = await response.text();
      var sourceDocument = new DOMParser().parseFromString(html, 'text/html');
      var sourceGrid = sourceDocument.querySelector(GRID_SELECTOR);
      if (!sourceGrid) throw new Error('The root homepage has no game grid.');
      var sourceCards = Array.from(sourceGrid.querySelectorAll('.game-card[data-id]')).filter(function (card) {
        return !card.classList.contains('community-game-card') && !card.dataset.communityPath && !card.dataset.communityGameId;
      });
      if (!sourceCards.length) throw new Error('The root homepage contains no built-in game cards.');
      builtInGameIds = new Set(sourceCards.map(function (card) { return card.dataset.id; }).filter(Boolean));
      if (!grid) return;

      // Preserve community uploads and remove only the duplicated built-in snapshot.
      Array.from(grid.querySelectorAll('.game-card[data-id]')).forEach(function (card) {
        if (!card.classList.contains('community-game-card') && !card.dataset.communityPath && !card.dataset.communityGameId) card.remove();
      });
      var insertionPoint = grid.querySelector('.community-divider') ||
        grid.querySelector('#gamePagination') || grid.querySelector('.game-pagination') || null;
      sourceCards.forEach(function (card) {
        var clone = document.importNode(card, true);
        clone.dataset.sharedSource = 'root';
        grid.insertBefore(clone, insertionPoint);
      });

      // Mirror new root categories into the mobile filter row.
      var mobileFilters = document.getElementById('filterRow');
      var rootFilters = sourceDocument.querySelectorAll('#filterRow [data-filter]');
      if (mobileFilters) {
        var existing = new Set(Array.from(mobileFilters.querySelectorAll('[data-filter]')).map(function (button) {
          return button.dataset.filter;
        }));
        rootFilters.forEach(function (button) {
          if (button.dataset.filter && !existing.has(button.dataset.filter)) {
            mobileFilters.appendChild(document.importNode(button, true));
            existing.add(button.dataset.filter);
          }
        });
      }

      ['heroGameCount', 'headerGameCount'].forEach(function (id) {
        var counter = document.getElementById(id);
        if (counter) counter.textContent = String(sourceCards.length);
      });
      var search = document.getElementById('searchInput');
      if (search) search.dispatchEvent(new Event('input', { bubbles: true }));
      else {
        var all = mobileFilters && mobileFilters.querySelector('[data-filter="All"]');
        if (all) all.click();
      }
    } catch (error) {
      // Leave the existing mobile cards usable if the root source is unavailable.
      console.warn('The mobile game list could not refresh from the desktop source:', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateBuiltInGameCards, { once: true });
  } else {
    hydrateBuiltInGameCards();
  }
})();
