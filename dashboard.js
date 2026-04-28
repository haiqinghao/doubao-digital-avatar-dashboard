const video = document.getElementById('avatarVideo');
const stateLabel = document.getElementById('state');

let currentMode = 'default';
let modeAssets = {};
let videoIndex = 0;

console.log('[DAO Dashboard] Loaded.');

function setModeAssets(config) {
  modeAssets = config.modes || {};
}

function getVideoSrc(mode, index) {
  var list = modeAssets[mode];
  if (!list || list.length === 0) {
    list = modeAssets['default'] || DEFAULT_CONFIG.modes['default'];
  }
  if (!Array.isArray(list)) list = [list];
  return list[index % list.length];
}

function setMode(mode) {
  if (mode === currentMode) return;
  currentMode = mode;
  videoIndex = 0;
  var videoSrc = getVideoSrc(mode, 0);
  console.log('[DAO Dashboard] Switching to:', mode, videoSrc);
  video.src = videoSrc;
  video.play();
  stateLabel.textContent = MODE_LABELS[mode] || MODE_LABELS.default;
}

function onVideoEnded() {
  if (!modeAssets[currentMode]) return;
  var list = Array.isArray(modeAssets[currentMode]) ? modeAssets[currentMode] : [modeAssets[currentMode]];
  if (list.length <= 1) return;
  videoIndex = (videoIndex + 1) % list.length;
  var videoSrc = list[videoIndex];
  console.log('[DAO Dashboard] Next video:', videoSrc);
  video.src = videoSrc;
  video.play();
}

// 注册自己给 background
if (chrome.runtime) {
  chrome.runtime.sendMessage({ source: 'dashboard-register' });
}

// 加载配置后再接收消息
loadConfig(function(config) {
  setModeAssets(config);
  console.log('[DAO Dashboard] Config loaded:', config);

  // 视频播完自动下一首
  video.addEventListener('ended', onVideoEnded);

  // 接收 background 转发的状态消息
  if (chrome.runtime) {
    chrome.runtime.onMessage.addListener(function(msg, sender, sendResponse) {
      if (msg.source !== 'dao-check') return;
      if (msg.mode) setMode(msg.mode);
    });
  }
});

// 设置按钮
var settingsBtn = document.getElementById('settingsBtn');
if (settingsBtn) {
  settingsBtn.addEventListener('click', function() {
    window.location.href = 'settings.html';
  });
}
