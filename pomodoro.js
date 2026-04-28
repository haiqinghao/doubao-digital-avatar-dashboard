// 番茄钟逻辑
const FOCUS_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

let pomoIsFocus = true;
let pomoRemaining = FOCUS_DURATION;
let pomoRunning = false;
let pomoInterval = null;

const pomoStatus = document.getElementById('pomoStatus');
const pomoTimer = document.getElementById('pomoTimer');
const pomoButtons = document.getElementById('pomoButtons');

function updateDisplay() {
  const mins = Math.floor(pomoRemaining / 60);
  const secs = pomoRemaining % 60;
  pomoTimer.textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  pomoStatus.textContent = pomoIsFocus ? '专注中' : '休息中';
  pomoStatus.className = pomoIsFocus ? 'focus' : 'break';
}

function tick() {
  pomoRemaining--;
  if (pomoRemaining < 0) {
    pomoIsFocus = !pomoIsFocus;
    pomoRemaining = pomoIsFocus ? FOCUS_DURATION : BREAK_DURATION;
    alert(pomoIsFocus ? '休息结束，开始专注！' : '专注结束，休息一下吧！');
  }
  updateDisplay();
}

function pomoStart() {
  if (pomoRunning) return;
  pomoRunning = true;
  pomoInterval = setInterval(tick, 1000);
}

function pomoPause() {
  if (!pomoRunning) return;
  pomoRunning = false;
  clearInterval(pomoInterval);
}

function pomoReset() {
  pomoPause();
  pomoRemaining = pomoIsFocus ? FOCUS_DURATION : BREAK_DURATION;
  updateDisplay();
}

function pomoToggle() {
  pomoPause();
  pomoIsFocus = !pomoIsFocus;
  pomoRemaining = pomoIsFocus ? FOCUS_DURATION : BREAK_DURATION;
  updateDisplay();
}

const actions = [pomoStart, pomoPause, pomoReset, pomoToggle];
pomoButtons.querySelectorAll('button').forEach((btn, i) => {
  btn.addEventListener('click', actions[i]);
});

updateDisplay();

// 日期时间显示
var dateDisplay = document.getElementById('dateDisplay');
var timeDisplay = document.getElementById('timeDisplay');

function updateDateTime() {
  var now = new Date();
  var year = now.getFullYear();
  var month = String(now.getMonth() + 1).padStart(2, '0');
  var day = String(now.getDate()).padStart(2, '0');
  var weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  var weekDay = weekDays[now.getDay()];
  dateDisplay.textContent = year + '年' + month + '月' + day + '日 星期' + weekDay;

  var hours = String(now.getHours()).padStart(2, '0');
  var minutes = String(now.getMinutes()).padStart(2, '0');
  var seconds = String(now.getSeconds()).padStart(2, '0');
  timeDisplay.textContent = hours + ':' + minutes + ':' + seconds;
}

updateDateTime();
setInterval(updateDateTime, 1000);
