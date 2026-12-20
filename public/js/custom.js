// 这里编写自定义js脚本；将被静态引入到页面中

// 注册按钮：按链接文字匹配「官方注册 / 邀请码注册 / 备用链接」，加按钮 class。
// 文章中第一组按钮用方形（reg-btn-square），后续用圆角（reg-btn-round）。
// 邀请码注册为强调主按钮，官方注册为描边次按钮，备用链接为弱描边。只改样式，不改 href。
(function () {
  function applyRegButtons() {
    var links = document.querySelectorAll('a');
    var pair = 0;
    var seenInPair = 0;
    links.forEach(function (a) {
      var text = (a.textContent || '').trim();
      var kind = null;
      if (text === '邀请码注册') kind = 'invite';
      else if (text === '官方注册') kind = 'official';
      else if (text === '备用链接') kind = 'backup';
      if (!kind || a.classList.contains('reg-btn')) return;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.classList.add('reg-btn', 'reg-btn-' + kind);
      a.classList.add(pair === 0 ? 'reg-btn-square' : 'reg-btn-round');
      seenInPair++;
      if (seenInPair >= 3) { pair++; seenInPair = 0; }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyRegButtons);
  } else {
    applyRegButtons();
  }
  // SPA 路由切换后重新匹配
  var lastPath = location.pathname;
  setInterval(function () {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      setTimeout(applyRegButtons, 600);
    }
  }, 800);
})();
