// 共享配置模块：从 chrome.storage.local 读取/保存视频模式配置
var DEFAULT_CONFIG = {
  modes: {
    default:  ['videos/xingxiang1/moren1.mp4'],
    shipin:   ['videos/xingxiang1/shipin-1.mp4'],
    tuxiang:  ['videos/xingxiang1/tuxiang1.mp4'],
    ppt:      ['videos/xingxiang1/ppt1.mp4'],
    chaoneng: ['videos/xingxiang1/chaoneng1.mp4']
  }
};

// 兼容旧格式：字符串转数组
function normalizeConfig(config) {
  var modes = config.modes || {};
  Object.keys(modes).forEach(function(key) {
    if (typeof modes[key] === 'string') {
      modes[key] = [modes[key]];
    }
  });
  return config;
}

var DEFAULT_VIDEO_LIST = [
  'videos/xingxiang1/moren1.mp4',
  'videos/xingxiang1/shipin-1.mp4',
  'videos/xingxiang1/shipin.mp4',
  'videos/xingxiang1/tuxiang1.mp4',
  'videos/xingxiang1/tuxiang.mp4',
  'videos/xingxiang1/ppt1.mp4',
  'videos/xingxiang1/ppt.mp4',
  'videos/xingxiang1/chaoneng1.mp4',
  'videos/xingxiang1/chaoneng.mp4'
];

var MODE_LABELS = {
  default:  '默认模式',
  shipin:   '视频生成',
  tuxiang:  '图像生成',
  ppt:      'PPT 生成',
  chaoneng: '超能模式'
};

var DEFAULT_MP3_LIST = [
  'MP3/Ambient · Atmospheric · Calm by Johny Grimes ｜ No Copyright Music ｜ ＂Dreamy Cat＂.mp3'
];

function loadConfig(callback) {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get('videoConfig', function(result) {
        var config = normalizeConfig(result.videoConfig || DEFAULT_CONFIG);
        if (callback) callback(config);
      });
    } else {
      if (callback) callback(normalizeConfig(DEFAULT_CONFIG));
    }
  } catch(e) {
    console.warn('[config.js] loadConfig fallback:', e);
    if (callback) callback(normalizeConfig(DEFAULT_CONFIG));
  }
}

function saveConfig(config, callback) {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.set({ videoConfig: config }, function() {
      if (callback) callback();
    });
  } else {
    if (callback) callback();
  }
}

function loadVideoList(callback) {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.get('videoList', function(result) {
      var list = result.videoList || DEFAULT_VIDEO_LIST.slice();
      if (callback) callback(list);
    });
  } else {
    if (callback) callback(DEFAULT_VIDEO_LIST.slice());
  }
}

function saveVideoList(list, callback) {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.set({ videoList: list }, function() {
      if (callback) callback();
    });
  } else {
    if (callback) callback();
  }
}

function loadMp3List(callback) {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.get('mp3List', function(result) {
      var list = result.mp3List || DEFAULT_MP3_LIST.slice();
      if (callback) callback(list);
    });
  } else {
    if (callback) callback(DEFAULT_MP3_LIST.slice());
  }
}

function saveMp3List(list, callback) {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.set({ mp3List: list }, function() {
      if (callback) callback();
    });
  } else {
    if (callback) callback();
  }
}
