// 注入到豆包页面的检测脚本（同源运行，无 CSP 限制）
(function () {
  if (window.__daoInject) return;
  window.__daoInject = true;

  console.log('[DAO Content] Script injected on:', window.location.href);

  let lastMode = 'default';

  const MODE_PATTERNS = [
    { text: '视频生成', mode: 'shipin' },
    { text: '图像生成', mode: 'tuxiang' },
    { text: 'PPT 生成', mode: 'ppt' },
    { text: '超能模式', mode: 'chaoneng' },
  ];

  function detectMode() {
    const elements = document.querySelectorAll('.select-none.undefined');
    for (const el of elements) {
      const txt = el.textContent.trim();
      for (const p of MODE_PATTERNS) {
        if (txt === p.text) return p.mode;
      }
    }
    return 'default';
  }

  function checkChatState() {
    try {
      const newMode = detectMode();
      if (newMode !== lastMode) {
        console.log('[DAO Content] Mode changed:', lastMode, '->', newMode);
        lastMode = newMode;
        // 广播给所有扩展上下文（包括 combined.html 中的 dashboard iframe）
        chrome.runtime.sendMessage({ source: 'dao-check', mode: newMode });
      }
    } catch (e) {
      console.error('[DAO Content] checkChatState error:', e);
    }
  }

  function init() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // 初始化时先记录当前模式，不发消息（避免历史消息干扰）
    lastMode = detectMode();
    console.log('[DAO Content] Initialized. DOM ready. Initial mode:', lastMode);

    const observer = new MutationObserver(checkChatState);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
    });

    setInterval(checkChatState, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
