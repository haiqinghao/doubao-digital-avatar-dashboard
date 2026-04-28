let dashboardTabId = null;
let currentMode = 'default';

console.log('[DAO Background] Service worker loaded.');

// 点击扩展图标打开看板页面
chrome.action.onClicked.addListener(() => {
  console.log('[DAO Background] Action clicked. Opening dashboard...');
  chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') }, (tab) => {
    console.log('[DAO Background] Dashboard opened, tabId:', tab.id);
  });
});

// 统一消息处理
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log('[DAO Background] Received message:', JSON.stringify(msg), 'from:', sender.url || 'extension');

  // content.js 发来模式变化
  if (msg.source === 'dao-check') {
    console.log('[DAO Background] Mode:', msg.mode);
    currentMode = msg.mode;

    // 转发给看板页面（使用 runtime.sendMessage 广播，兼容 iframe 和独立标签页）
    chrome.runtime.sendMessage(msg);
    return;
  }

  // dashboard 页面注册自己
  if (msg.source === 'dashboard-register') {
    dashboardTabId = sender.tab.id;
    console.log('[DAO Background] Dashboard registered, tabId:', dashboardTabId, '| current mode:', currentMode);

    chrome.tabs.sendMessage(dashboardTabId, { source: 'dao-check', mode: currentMode });
    return;
  }
});

// 看板页面关闭时清除记录
chrome.tabs.onRemoved.addListener((tabId) => {
  if (tabId === dashboardTabId) {
    dashboardTabId = null;
    console.log('[DAO Background] Dashboard tab closed');
  }
});
