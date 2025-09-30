const colors = ["RED", "BLUE", "GREEN", "YELLOW", "PURPLE", "ORANGE"];
const buttonsContainer = document.getElementById("buttons");
const wordElement = document.getElementById("word");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");

let score = 0;
let timeLeft = 30;
let timerInterval;
let isFrozen = false;
let doubleScoreActive = false;

function newRound() {
  const textColor = colors[Math.floor(Math.random() * colors.length)];
  const wordText = colors[Math.floor(Math.random() * colors.length)];

  wordElement.textContent = wordText;
  wordElement.style.color = textColor;

  buttonsContainer.innerHTML = "";
  colors.forEach(color => {
    const btn = document.createElement("button");
    btn.textContent = color;
    btn.style.border = "2px solid " + color.toLowerCase();
    btn.onclick = () => checkAnswer(color, textColor);
    buttonsContainer.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    score += doubleScoreActive ? 2 : 1;
    correctSound.play();
    document.body.style.animation = "flashGreen 0.5s";
  } else {
    score = Math.max(0, score - 1);
    wrongSound.play();
    document.body.style.animation = "flashRed 0.5s";
  }
  scoreElement.textContent = "Điểm: " + score;

  setTimeout(() => {
    document.body.style.animation = "";
    newRound();
  }, 400);
}

function startTimer() {
  timerInterval = setInterval(() => {
    if (!isFrozen) timeLeft--;
    timerElement.textContent = "⏳ Thời gian: " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endGame();
    }
  }, 1000);
}

function endGame() {
  buttonsContainer.innerHTML = "";
  wordElement.textContent = "Hết giờ!";
  alert("🎉 Trò chơi kết thúc!\nĐiểm của bạn: " + score);
}

// Kỹ năng: Freeze Time
document.getElementById("freeze").onclick = () => {
  if (isFrozen) return;
  isFrozen = true;
  document.getElementById("freeze").disabled = true;
  setTimeout(() => {
    isFrozen = false;
  }, 5000);
};

// Kỹ năng: Double Score
document.getElementById("double").onclick = () => {
  if (doubleScoreActive) return;
  doubleScoreActive = true;
  document.getElementById("double").disabled = true;
  setTimeout(() => {
    doubleScoreActive = false;
  }, 5000);
};

// Hiệu ứng nền khi đúng/sai
const style = document.createElement("style");
style.innerHTML = `
@keyframes flashGreen {
  from { background-color: #00ff00; }
  to { background: linear-gradient(270deg, #ff6ec4, #7873f5); }
}
@keyframes flashRed {
  from { background-color: #ff0000; }
  to { background: linear-gradient(270deg, #ff6ec4, #7873f5); }
}`;
document.head.appendChild(style);

// Khởi động game
newRound();
startTimer();
