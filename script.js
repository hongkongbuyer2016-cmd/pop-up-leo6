const holes = document.querySelectorAll('.hole');
const scoreBoard = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const hammer = document.getElementById('hammer');
const bonkSound = document.getElementById('bonkSound');
const bgm = document.getElementById('bgm');

let lastHole;
let timeUp = false;
let score = 0;

function randomTime(min, max) {
  // 修正時間為 0.3 到 0.8 秒 (300ms 到 800ms)
  return Math.round(Math.random() * (max - min) + min);
}

function randomHole(holes) {
  const idx = Math.floor(Math.random() * holes.length);
  const hole = holes[idx];
  if (hole === lastHole) {
    return randomHole(holes);
  }
  lastHole = hole;
  return hole;
}

function peep() {
  const time = randomTime(300, 800); // 隨機出現時間
  const hole = randomHole(holes);
  const mole = hole.querySelector('.mole');
  mole.classList.add('up');
  setTimeout(() => {
    mole.classList.remove('up');
    if (!timeUp) peep();
  }, time);
}

function startGame() {
  scoreBoard.textContent = "分數: 0";
  timeUp = false;
  score = 0;
  startBtn.disabled = true; // 遊戲開始時禁用按鈕
  peep();
  setTimeout(() => {
    timeUp = true;
    startBtn.disabled = false; // 遊戲結束時啟用按鈕
    alert(`遊戲結束！你的分數是：${score}`);
  }, 30000); // 遊戲時間設定為 30 秒
  bgm.play();
}

function bonk(e) {
  // 判斷是否擊中地鼠
  const mole = e.target.closest('.mole');
  if (!mole || !mole.classList.contains('up')) return;

  // 擊中後變哭臉
  const moleImg = mole.querySelector('img');
  moleImg.src = "pet_head_bonked.png";
  
  score++;
  scoreBoard.textContent = `分數: ${score}`;
  bonkSound.currentTime = 0;
  bonkSound.play();

  // 移除 `up` 類別，讓地鼠立即縮回
  mole.classList.remove('up');
  
  // 設置延遲，讓哭臉圖片顯示一小段時間後再恢復
  setTimeout(() => {
    moleImg.src = "pet_head_normal.png";
  }, 1000); // 調整哭臉圖片停留時間 (1000ms = 1秒)
}

// 觸控事件監聽
document.addEventListener('touchstart', e => {
  // 更新錘子位置
  const touch = e.touches[0];
  hammer.style.left = (touch.pageX - 40) + "px";
  hammer.style.top = (touch.pageY - 40) + "px";

  // 顯示錘子並播放動畫
  hammer.style.display = "block";
  hammer.classList.add('active');

  // 觸發擊打邏輯
  bonk(e);

  // 延遲移除動畫類別，讓動畫完整播放
  setTimeout(() => hammer.classList.remove('active'), 200);
});

document.addEventListener('touchend', e => {
  // 隱藏錘子
  hammer.style.display = "none";
});

startBtn.addEventListener('click', startGame);
