const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");

const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const resultEl = document.getElementById("result");
const gameArea = document.getElementById("gameArea");

const targetCountSelect = document.getElementById("targetCount");
const lifeCountSelect = document.getElementById("lifeCount");

let time = 30;
let score = 0;
let lives = 5;
let timerInterval;

let isPaused = false;
let targets = [];

function randomPosition(max) {
  return Math.floor(Math.random() * (max - 25));
}

function spawnDot() {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  dot.style.left = randomPosition(350) + "px";
  dot.style.top = randomPosition(350) + "px";

  dot.addEventListener("click", (e) => {
    if (isPaused) return; // клики отключены

    e.stopPropagation();
    score++;
    scoreEl.textContent = score;
    dot.remove();
    spawnDot();
  });

  gameArea.appendChild(dot);
  targets.push(dot);
}

function startGame() {
  time = 30;
  score = 0;
  lives = Number(lifeCountSelect.value);
  isPaused = false;

  timeEl.textContent = time;
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  resultEl.textContent = "";
  gameArea.innerHTML = "";
  targets = [];

  const count = Number(targetCountSelect.value);
  for (let i = 0; i < count; i++) spawnDot();

  timerInterval = setInterval(() => {
    if (!isPaused) {
      time--;
      timeEl.textContent = time;
      if (time <= 0) endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timerInterval);
  gameArea.innerHTML = "";
  resultEl.textContent = "Result: " + score;
}

gameArea.addEventListener("click", () => {
  if (isPaused) return;

  lives--;
  livesEl.textContent = lives;
  if (lives <= 0) {
    clearInterval(timerInterval);
    gameArea.innerHTML = "";
    resultEl.textContent = "Game Over";
  }
});

startBtn.addEventListener("click", startGame);

// -------------------- ПАУЗА --------------------
pauseBtn.addEventListener("click", () => {
  isPaused = !isPaused;

  if (isPaused) {
    resultEl.textContent = "Пауза";
    pauseBtn.textContent = "Resume";
  } else {
    resultEl.textContent = "";
    pauseBtn.textContent = "Pause";
  }
});
