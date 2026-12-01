/* WINTEAM 汇总入口：只负责 iframe 换页、加载遮罩与返回按钮 */
(function () {
  'use strict';

  // 给 iframe 里的页面一个明确的“我在汇总壳里”信号
  window.__WINTEAM_HOST__ = true;

  var ROUTES = {
    cover: 'pages/cover.html',
    portal: 'pages/portal.html',
    music: 'pages/music.html',
    'song-1': 'pages/song-1.html',
    'song-2': 'pages/song-2.html',
    games: 'pages/games.html',
    game: 'pages/game.html',
    dusk: 'pages/dusk.html',
    ranch: 'pages/ranch.html',
    race: 'pages/race.html',
    tools: 'pages/tools.html',
    toolbox: 'pages/toolbox-pro/index.html'
  };

  var BACK = {
    music: 'portal',
    'song-1': 'music',
    'song-2': 'music',
    games: 'portal',
    game: 'games',
    dusk: 'games',
    ranch: 'games',
    race: 'games',
    tools: 'portal',
    toolbox: 'tools'
  };

  var NAME = {
    cover: '封面',
    portal: '创意领域',
    music: '音乐',
    'song-1': '四月的谎',
    'song-2': '温水',
    games: '游戏领域',
    game: '四季微缩世界',
    dusk: '暮色巡航',
    ranch: '绵绵牧场',
    race: '山道赛车',
    tools: '工具',
    toolbox: '工具箱'
  };

  var view = document.getElementById('view');
  var exitBtn = document.getElementById('exitBtn');
  var boot = document.getElementById('boot');
  var bootText = document.getElementById('bootText');
  var navToken = 0;
  var lastKey = 'cover';
  var lastTime = 0;
  var bootTimer = 0;

  function positionFor(key) {
    if (key === 'game') return 'bl';
    if (key === 'ranch') return 'lm';
    if (key === 'toolbox') return 'br';
    if (key === 'dusk') return 'tl';
    if (key === 'race') return window.innerWidth <= 640 ? 'tl' : 'lm';
    return 'tr';
  }

  function labelFor(key) {
    if (key === 'toolbox') return '退出';
    if (key === 'song-1' || key === 'song-2') return '返回音乐';
    return '返回领域';
  }

  function paintChrome(key) {
    var showExit = key === 'song-1' || key === 'song-2' || key === 'game' ||
      key === 'dusk' || key === 'ranch' || key === 'race' || key === 'toolbox';

    exitBtn.setAttribute('data-show', showExit ? '1' : '0');
    exitBtn.setAttribute('data-back', BACK[key] || '');
    exitBtn.setAttribute('data-pos', positionFor(key));
    exitBtn.querySelector('span').textContent = labelFor(key);
    view.title = 'WINTEAM · ' + (NAME[key] || '');
    document.title = (NAME[key] ? NAME[key] + ' · ' : '') + 'WINTEAM 创意域';
  }

  function hideBoot() {
    clearTimeout(bootTimer);
    boot.removeAttribute('data-on');
  }

  function showBoot(key) {
    bootText.textContent = '正在展开 · ' + (NAME[key] || '');
    boot.setAttribute('data-on', '1');
  }

  function mountView(src, token) {
    var next = document.createElement('iframe');
    next.id = 'view';
    next.title = 'WINTEAM';
    next.setAttribute('allow', 'autoplay; fullscreen; clipboard-write');
    next.setAttribute('referrerpolicy', 'no-referrer');
    next.addEventListener('load', function () {
      if (token !== navToken) return;
      // 页面内资源（图片/音频/WebGL）开始跑起来后再收起遮罩
      setTimeout(hideBoot, 220);
    });

    // 换掉整个 iframe：上一页的 WebGL 上下文、定时器、音频会随文档一起释放
    if (view && view.parentNode) view.parentNode.replaceChild(next, view);
    view = next;
    view.src = src;

    clearTimeout(bootTimer);
    bootTimer = setTimeout(hideBoot, 12000);
  }

  function samePageHash(key, hash) {
    if (key !== lastKey || !hash) return false;
    try {
      view.contentWindow.location.hash = hash.indexOf('#') === 0 ? hash.slice(1) : hash;
      return true;
    } catch (err) {
      return false;
    }
  }

  function go(rawKey, hash) {
    var key = rawKey === 'index' ? 'cover' : rawKey;
    var src = ROUTES[key];
    if (!src) return;

    hash = hash || '';
    var now = Date.now();
    if (key === lastKey && now - lastTime < 500) return;
    if (samePageHash(key, hash)) return;

    lastKey = key;
    lastTime = now;
    navToken++;
    var token = navToken;

    paintChrome(key);

    // 先停掉上一页正在播放的音频，避免切页后还有声音
    try {
      var ow = view.contentWindow;
      if (ow) {
        var audios = ow.document.querySelectorAll('audio');
        for (var i = 0; i < audios.length; i++) audios[i].pause();
      }
    } catch (err) {}

    if (key === 'cover') hideBoot();
    else showBoot(key);

    if (token !== navToken) return;
    mountView(src + hash, token);
  }

  exitBtn.addEventListener('click', function () {
    go(exitBtn.getAttribute('data-back') || 'portal', '');
  });

  // 子页面通过 postMessage 请求换页或开新标签
  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || !d.__wt) return;
    if (d.go) {
      go(d.go, d.hash || '');
      return;
    }
    if (d.open) {
      var win = null;
      try { win = window.open(d.open, '_blank', 'noopener'); } catch (err) {}
      if (!win) location.href = d.open;
    }
  });

  window.__wgo = go;
  paintChrome('cover');

  // 允许用 ?p=music 这类地址直接打开某一页，方便分享
  try {
    var wanted = new URLSearchParams(location.search).get('p');
    if (wanted && ROUTES[wanted] && wanted !== 'cover') go(wanted, '');
  } catch (err) {}
})();
