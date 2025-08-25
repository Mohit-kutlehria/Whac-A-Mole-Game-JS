const squares = document.querySelectorAll('.square');
const mole = document.querySelector('.mole');
const timeLeft = document.querySelector('#time-left');
const score = document.querySelector('#score');
const startButton = document.querySelector('#start-button');

let result = 0;
let hitPosition;
let currentTime = 60;
let timerId;
let countDownTimerId;

// Set random mole position
function randomSquare() {
  squares.forEach(square => square.classList.remove('mole'));

  const randomIndex = Math.floor(Math.random() * squares.length);
  const chosenSquare = squares[randomIndex];
  chosenSquare.classList.add('mole');
  hitPosition = chosenSquare.id;
}

// Handle user click
squares.forEach(square => {
  square.addEventListener('mousedown', () => {
    if (square.id === hitPosition) {
      result++;
      score.textContent = result;
      hitPosition = null;
    }
  });
});

// Start game
function startGame() {
  clearInterval(timerId);
  clearInterval(countDownTimerId);

  result = 0;
  currentTime = 60;
  score.textContent = result;
  timeLeft.textContent = currentTime;

  moveMole();
  countDownTimerId = setInterval(countDown, 1000);
}

// Move mole repeatedly
function moveMole() {
  timerId = setInterval(randomSquare, 600); 
}

// Countdown function
function countDown() {
  currentTime--;
  timeLeft.textContent = currentTime;

  if (currentTime === 0) {
    clearInterval(timerId);
    clearInterval(countDownTimerId);
    document.getElementById('final-score').textContent = result;
    document.getElementById('game-modal').style.display = 'flex';
  }
}

// Start button click
startButton.addEventListener('click', startGame);

// Close modal
document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('game-modal').style.display = 'none';
});

