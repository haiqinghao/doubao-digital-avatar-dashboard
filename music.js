(function() {
  var player = document.getElementById('musicPlayer');
  var btn = document.getElementById('musicBtn');
  var playIcon = document.getElementById('playIcon');
  var pauseIcon = document.getElementById('pauseIcon');
  var audio = document.getElementById('musicAudio');

  var playlist = [];
  var currentIndex = 0;

  function getSrc(index) {
    if (chrome.runtime && chrome.runtime.getURL) return chrome.runtime.getURL(playlist[index]);
    return playlist[index];
  }

  function loadSong(index) {
    audio.src = getSrc(index);
  }

  function playSong(index) {
    currentIndex = index;
    loadSong(index);
    audio.play();
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    player.classList.add('playing');
  }

  function togglePlay() {
    if (audio.paused) {
      if (!audio.src || playlist.length === 0) return;
      if (!audio.src) {
        playSong(currentIndex);
      } else {
        audio.play();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
        player.classList.add('playing');
      }
    } else {
      audio.pause();
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
      player.classList.remove('playing');
    }
  }

  audio.addEventListener('ended', function() {
    currentIndex = (currentIndex + 1) % playlist.length;
    playSong(currentIndex);
  });

  btn.addEventListener('click', togglePlay);

  // 从 storage 读取 MP3 列表
  if (typeof loadMp3List === 'function') {
    loadMp3List(function(list) {
      playlist = list;
      if (playlist.length > 0) loadSong(0);
    });
  }
})();
