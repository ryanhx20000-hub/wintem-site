/* 单独打开作品页时补一个返回按钮；在汇总壳里不显示（壳自己有返回键） */
(function () {
  'use strict';

  var hosted = false;
  try {
    hosted = window.parent !== window && window.parent.__WINTEAM_HOST__ === true;
  } catch (err) {
    hosted = false;
  }
  if (hosted) return;

  var file = location.pathname.slice(location.pathname.lastIndexOf('/') + 1);
  var dir = location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);
  var inToolbox = /\/toolbox-pro\/index\.html$/.test(location.pathname);

  var CONF = {
    'song-1.html': { href: dir + 'music.html', label: '返回音乐', pos: 'tr' },
    'song-2.html': { href: dir + 'music.html', label: '返回音乐', pos: 'tr' },
    'game.html':   { href: dir + 'games.html', label: '返回领域', pos: 'bl' },
    'dusk.html':   { href: dir + 'games.html', label: '返回领域', pos: 'tl' },
    'ranch.html':  { href: dir + 'games.html', label: '返回领域', pos: 'lm' },
    'race.html':   { href: dir + 'games.html', label: '返回领域', pos: 'lm' }
  };

  var conf = inToolbox
    ? { href: dir + '../tools.html', label: '退出', pos: 'br' }
    : CONF[file];

  if (!conf) return;

  if (conf.pos === 'lm' && window.innerWidth <= 640) conf.pos = 'tl';

  var style = document.createElement('style');
  style.textContent = [
    '.wt-back{position:fixed;z-index:9998;display:inline-flex;align-items:center;gap:7px;height:38px;',
    'padding:0 15px 0 12px;border-radius:999px;text-decoration:none;cursor:pointer;',
    'font:600 12.5px/1 "PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.06em;color:#F4FBF7;',
    'background:linear-gradient(135deg,rgba(16,13,26,.86),rgba(14,12,20,.62));',
    'border:1px solid rgba(190,160,255,.5);',
    '-webkit-backdrop-filter:blur(14px) saturate(150%);backdrop-filter:blur(14px) saturate(150%);',
    'box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 14px 34px -22px rgba(0,0,0,.85)}',
    '.wt-back svg{width:14px;height:14px;flex:none}',
    '.wt-back:hover{border-color:rgba(190,160,255,.8)}',
    '.wt-back:active{transform:scale(.96)}',
    '@media (max-width:640px){.wt-back{height:42px;font-size:12px}}'
  ].join('');
  document.head.appendChild(style);

  var a = document.createElement('a');
  a.className = 'wt-back';
  a.href = conf.href;
  a.setAttribute('aria-label', conf.label);
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>' +
    '<span>' + conf.label + '</span>';

  var pos = {
    tr: 'top:calc(14px + env(safe-area-inset-top));right:calc(14px + env(safe-area-inset-right));',
    tl: 'top:calc(14px + env(safe-area-inset-top));left:calc(14px + env(safe-area-inset-left));',
    lm: 'left:calc(14px + env(safe-area-inset-left));top:96px;',
    bl: 'left:calc(14px + env(safe-area-inset-left));bottom:calc(14px + env(safe-area-inset-bottom));',
    br: 'right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));'
  };
  a.setAttribute('style', pos[conf.pos]);
  document.body.appendChild(a);
})();
