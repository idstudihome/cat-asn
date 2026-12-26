(function () {
  var COOLDOWN_MS = 60000;
  var STORAGE_KEY = 'cat_asset_reload_ts';

  function shouldReloadOnce() {
    try {
      var now = Date.now();
      var prev = Number(window.sessionStorage.getItem(STORAGE_KEY) || '0');
      if (prev && now - prev < COOLDOWN_MS) return false;
      window.sessionStorage.setItem(STORAGE_KEY, String(now));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearStaleAppCaches(done) {
    try {
      if (!('caches' in window)) {
        done();
        return;
      }
      window.caches
        .keys()
        .then(function (keys) {
          var stale = keys.filter(function (k) {
            return k.indexOf('cat-app-shell-') === 0 || k.indexOf('cat-app-assets-') === 0 || k.indexOf('cat-shell-') === 0;
          });
          return Promise.all(
            stale.map(function (k) {
              return window.caches.delete(k);
            })
          );
        })
        .then(done, done);
    } catch (e) {
      done();
    }
  }

  window.addEventListener(
    'error',
    function (event) {
      var target = event && event.target;
      if (!target || target === window) return;
      var tag = target.tagName;
      var url = '';
      if (tag === 'SCRIPT' && target.src) {
        url = String(target.src);
      } else if (tag === 'LINK' && target.rel === 'stylesheet' && target.href) {
        url = String(target.href);
      }
      if (!url || url.indexOf('/assets/') === -1) return;
      if (!shouldReloadOnce()) return;
      clearStaleAppCaches(function () {
        window.location.reload();
      });
    },
    true
  );
})();
