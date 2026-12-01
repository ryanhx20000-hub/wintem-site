/* 页面与汇总壳之间的桥：
   1) 在壳里：把站内链接翻译成换页消息，避免 iframe 自己乱跳；
   2) 单独打开：完全使用浏览器原生跳转，页面之间照样能走。 */
(function () {
  'use strict';

  var FILE_KEY = {
    'index.html': 'cover',
    'cover.html': 'cover',
    'portal.html': 'portal',
    'music.html': 'music',
    'song-1.html': 'song-1',
    'song-2.html': 'song-2',
    'games.html': 'games',
    'game.html': 'game',
    'dusk.html': 'dusk',
    'ranch.html': 'ranch',
    'race.html': 'race',
    'tools.html': 'tools'
  };

  var host = false;
  try {
    host = window.parent !== window && window.parent.__WINTEAM_HOST__ === true;
  } catch (err) {
    host = false;
  }

  function toParent(msg) {
    try {
      msg.__wt = 1;
      window.parent.postMessage(msg, '*');
    } catch (err) {}
  }

  // 从 /xxx/pages/... 反推站点根，兼容 GitHub Pages 的 /仓库名/ 子路径
  function siteRoot() {
    var p = location.pathname;
    var i = p.indexOf('/pages/');
    if (i >= 0) return p.slice(0, i + 1);
    return p.slice(0, p.lastIndexOf('/') + 1);
  }

  function targetFor(key) {
    if (key === 'cover') return siteRoot() + 'index.html';
    if (key === 'toolbox') return siteRoot() + 'pages/toolbox-pro/index.html';
    return siteRoot() + 'pages/' + key + '.html';
  }

  function keyFor(url) {
    var p = url.pathname;
    var file = p.slice(p.lastIndexOf('/') + 1);
    if (/\/toolbox-pro\/index\.html$/.test(p)) return 'toolbox';
    if (/\/sector07\/index\.html$/.test(p)) return '';       // 独立游戏，交给新标签页
    if (FILE_KEY[file]) return FILE_KEY[file];
    return '';
  }

  window.__wgo = function (key, hash) {
    hash = hash || '';
    if (!host) {
      location.href = targetFor(key) + hash;
      return;
    }
    toParent({ go: key, hash: hash });
  };

  document.addEventListener('click', function (e) {
    if (!host) return;                                        // 单开：原生跳转
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.hasAttribute('download')) return;
    if (a.target && a.target !== '_self') return;

    var raw = a.getAttribute('href') || '';
    if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:|blob:|data:)/i.test(raw)) return;

    var url;
    try { url = new URL(raw, location.href); } catch (err) { return; }

    if (url.origin !== location.origin) {
      e.preventDefault();
      toParent({ open: url.href });
      return;
    }

    var key = keyFor(url);
    if (key) {
      e.preventDefault();
      toParent({ go: key, hash: url.hash || '' });
      return;
    }

    // 站内其他页面（例如 Sector 07）用新标签页打开，避免指针锁定被困在 iframe 里
    e.preventDefault();
    toParent({ open: url.href });
  }, true);

  // 壳可以在不重载的情况下改 hash（工具箱内部路由会用到）
  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || !d.__wt || typeof d.hash !== 'string') return;
    try {
      if (d.hash) location.hash = d.hash;
      else if (location.hash) location.hash = '';
    } catch (err) {}
  });
})();
