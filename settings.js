var currentConfig = {};
var videoList = [];
var mp3List = [];

function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'show';
  setTimeout(function() { t.className = ''; }, 2000);
}

function renderAll(config) {
  var container = document.getElementById('modeRows');
  container.innerHTML = '';
  var modes = Object.keys(MODE_LABELS);

  modes.forEach(function(key) {
    var modeVideos = Array.isArray(config.modes[key]) ? config.modes[key] : (config.modes[key] ? [config.modes[key]] : []);

    // 模式行
    var row = document.createElement('div');
    row.className = 'modeRow';
    row.style.flexWrap = 'wrap';

    var label = document.createElement('div');
    label.className = 'modeLabel';
    label.textContent = MODE_LABELS[key];

    row.appendChild(label);
    container.appendChild(row);

    // 已分配的视频列表
    var listDiv = document.createElement('div');
    listDiv.className = 'modeVideoList';
    listDiv.id = 'modeVideos_' + key;
    modeVideos.forEach(function(path, idx) {
      var item = document.createElement('div');
      item.className = 'modeVideoItem';

      var idxSpan = document.createElement('span');
      idxSpan.className = 'mvIndex';
      idxSpan.textContent = (idx + 1);

      var pathSpan = document.createElement('span');
      pathSpan.className = 'mvPath';
      pathSpan.textContent = path;

      var upBtn = document.createElement('button');
      upBtn.className = 'mvBtn';
      upBtn.textContent = '↑';
      if (idx === 0) upBtn.style.visibility = 'hidden';
      (function(k, i) {
        upBtn.addEventListener('click', function() { moveModeVideo(k, i, -1); });
      })(key, idx);

      var downBtn = document.createElement('button');
      downBtn.className = 'mvBtn';
      downBtn.textContent = '↓';
      if (idx === modeVideos.length - 1) downBtn.style.visibility = 'hidden';
      (function(k, i) {
        downBtn.addEventListener('click', function() { moveModeVideo(k, i, 1); });
      })(key, idx);

      var delBtn = document.createElement('button');
      delBtn.className = 'mvBtn del';
      delBtn.textContent = '×';
      (function(k, i) {
        delBtn.addEventListener('click', function() { removeModeVideo(k, i); });
      })(key, idx);

      item.appendChild(idxSpan);
      item.appendChild(pathSpan);
      item.appendChild(upBtn);
      item.appendChild(downBtn);
      item.appendChild(delBtn);
      listDiv.appendChild(item);
    });
    container.appendChild(listDiv);

    // 添加视频行
    var addRow = document.createElement('div');
    addRow.className = 'modeAddRow';

    var sel = document.createElement('select');
    sel.id = 'modeSelect_' + key;
    videoList.forEach(function(path) {
      var opt = document.createElement('option');
      opt.value = path;
      opt.textContent = path;
      sel.appendChild(opt);
    });

    var addBtn = document.createElement('button');
    addBtn.textContent = '+ 添加';
    (function(k, s) {
      addBtn.addEventListener('click', function() { addModeVideo(k, document.getElementById(s).value); });
    })(key, 'modeSelect_' + key);

    addRow.appendChild(sel);
    addRow.appendChild(addBtn);
    container.appendChild(addRow);
  });

  updateJsonPreview();
  renderVideoPaths();
}

function getModeVideos(key) {
  var list = currentConfig.modes[key];
  if (!list) return [];
  return Array.isArray(list) ? list.slice() : [list];
}

function setModeVideos(key, list) {
  currentConfig.modes[key] = list.slice();
  renderAll(currentConfig);
}

function addModeVideo(key, path) {
  var list = getModeVideos(key);
  if (list.indexOf(path) >= 0) {
    showToast('该视频已在此模式中');
    return;
  }
  list.push(path);
  setModeVideos(key, list);
  showToast('已添加');
}

function removeModeVideo(key, idx) {
  var list = getModeVideos(key);
  if (list.length <= 1) {
    showToast('至少保留一个视频');
    return;
  }
  list.splice(idx, 1);
  setModeVideos(key, list);
  showToast('已移除');
}

function moveModeVideo(key, idx, dir) {
  var list = getModeVideos(key);
  var newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= list.length) return;
  var tmp = list[idx];
  list[idx] = list[newIdx];
  list[newIdx] = tmp;
  setModeVideos(key, list);
}

function renderVideoPaths() {
  var container = document.getElementById('videoPaths');
  container.innerHTML = '';
  videoList.forEach(function(path) {
    var item = document.createElement('div');
    item.className = 'videoPathItem';
    var text = document.createElement('span');
    text.className = 'pathText';
    text.textContent = path;
    var remove = document.createElement('button');
    remove.className = 'removePath';
    remove.textContent = '删除';
    (function(p) {
      remove.addEventListener('click', function() { removePath(p); });
    })(path);
    item.appendChild(text);
    item.appendChild(remove);
    container.appendChild(item);
  });
}

function renderMp3Paths() {
  var container = document.getElementById('mp3Paths');
  container.innerHTML = '';
  mp3List.forEach(function(path) {
    var item = document.createElement('div');
    item.className = 'videoPathItem';
    var text = document.createElement('span');
    text.className = 'pathText';
    text.textContent = path;
    var remove = document.createElement('button');
    remove.className = 'removePath';
    remove.textContent = '删除';
    (function(p) {
      remove.addEventListener('click', function() { removeMp3Path(p); });
    })(path);
    item.appendChild(text);
    item.appendChild(remove);
    container.appendChild(item);
  });
}

function removePath(path) {
  // 检查是否有模式正在使用该路径
  var inUse = false;
  Object.keys(currentConfig.modes || {}).forEach(function(key) {
    var list = Array.isArray(currentConfig.modes[key]) ? currentConfig.modes[key] : [currentConfig.modes[key]];
    if (list.indexOf(path) >= 0) inUse = true;
  });
  if (inUse) {
    alert('该视频正在被某个模式使用，请先移除该模式中的引用再删除。');
    return;
  }
  var idx = videoList.indexOf(path);
  if (idx < 0) return;
  videoList.splice(idx, 1);
  saveVideoList(videoList);
  renderVideoPaths();
  renderAll(currentConfig);
  showToast('已删除路径：' + path);
}

function removeMp3Path(path) {
  var idx = mp3List.indexOf(path);
  if (idx < 0) return;
  mp3List.splice(idx, 1);
  saveMp3List(mp3List);
  renderMp3Paths();
  showToast('已删除：' + path);
}

function previewVideo(src) {
  var container = document.getElementById('videoPreview');
  var video = document.getElementById('previewVideo');
  container.style.display = 'block';
  video.src = chrome.runtime.getURL(src);
  video.play();
}

function updateJsonPreview() {
  document.getElementById('configJson').value = JSON.stringify(currentConfig, null, 2);
}

function saveAndApply() {
  saveConfig(currentConfig, function() {
    showToast('已保存，刷新看板页面即可生效');
  });
}

function exportConfig() {
  var config = JSON.parse(JSON.stringify(currentConfig));
  config.mp3List = mp3List;
  var blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'video-config.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('配置已导出');
}

function importConfig() {
  var fileInput = document.getElementById('fileInput');
  var file = fileInput.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    try {
      var data = JSON.parse(e.target.result);
      if (!data.modes) throw new Error('无效格式');
      data = normalizeConfig(data);
      currentConfig = data;
      Object.keys(data.modes).forEach(function(key) {
        var list = Array.isArray(data.modes[key]) ? data.modes[key] : [data.modes[key]];
        list.forEach(function(path) {
          if (videoList.indexOf(path) < 0) {
            videoList.push(path);
          }
        });
      });
      saveVideoList(videoList);
      if (data.mp3List) {
        data.mp3List.forEach(function(path) {
          if (mp3List.indexOf(path) < 0) mp3List.push(path);
        });
        saveMp3List(mp3List);
      }
      renderAll(currentConfig);
      renderMp3Paths();
      showToast('配置已导入，点击"保存并应用"生效');
    } catch(err) {
      alert('JSON 解析失败：' + err.message);
    }
  };
  reader.readAsText(file);
  fileInput.value = '';
}

function resetConfig() {
  if (!confirm('确定要重置为默认配置吗？')) return;
  videoList = DEFAULT_VIDEO_LIST.slice();
  saveVideoList(videoList);
  mp3List = DEFAULT_MP3_LIST.slice();
  saveMp3List(mp3List);
  currentConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  renderAll(currentConfig);
  renderMp3Paths();
  showToast('已重置为默认配置');
}

function addCustomPath() {
  var input = document.getElementById('newPathInput');
  var path = input.value.trim();
  if (!path) return;
  if (videoList.indexOf(path) >= 0) {
    showToast('该路径已存在');
    return;
  }
  videoList.push(path);
  input.value = '';
  saveVideoList(videoList);
  renderAll(currentConfig);
  showToast('已添加路径：' + path);
}

function addCustomMp3Path() {
  var input = document.getElementById('newMp3Input');
  var path = input.value.trim();
  if (!path) return;
  if (mp3List.indexOf(path) >= 0) {
    showToast('该路径已存在');
    return;
  }
  mp3List.push(path);
  input.value = '';
  saveMp3List(mp3List);
  renderMp3Paths();
  showToast('已添加：' + path);
}

function backToDashboard() {
  window.location.href = 'dashboard.html';
}

// 绑定按钮事件
document.getElementById('btnSave').addEventListener('click', saveAndApply);
document.getElementById('btnExport').addEventListener('click', exportConfig);
document.getElementById('btnImport').addEventListener('click', function() {
  document.getElementById('fileInput').click();
});
document.getElementById('btnReset').addEventListener('click', resetConfig);
document.getElementById('btnBack').addEventListener('click', backToDashboard);
document.getElementById('btnAddPath').addEventListener('click', addCustomPath);
document.getElementById('btnAddMp3').addEventListener('click', addCustomMp3Path);
document.getElementById('fileInput').addEventListener('change', importConfig);

// 页面加载
loadConfig(function(config) {
  currentConfig = config;
  loadVideoList(function(vList) {
    videoList = vList;
    loadMp3List(function(mList) {
      mp3List = mList;
      renderAll(config);
      renderMp3Paths();
    });
  });
});
