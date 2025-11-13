const board = document.querySelector('.board');
const startBtn = document.querySelector('.start-btn');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start');
const gameOverModal = document.querySelector('.game-over');
const restartBtn = document.querySelector('.restart-btn');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('time');
const highScoreDisplay = document.getElementById('high-score');
const blockHeight = 30;
const blockWidth = 30;
let time = "00-00";
let highScore = localStorage.getItem('highScore') || 0;
highScoreDisplay.textContent = `High Score: ${highScore}`;

const cols = Math.floor(board.clientWidth / blockWidth);

const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
let timerId = null;
const blocks = [];
let score = 0;
food = {
  x: Math.floor(Math.random() * cols),
  y: Math.floor(Math.random() * rows)
};
const snake = [{
  x: 1,
  y: 3
}, {
  x: 1,
  y: 4
}, {
  x: 1,
  y: 5
}];
let direction = 'down';
/* for (let i = 0; i < rows * cols; i++) {
  const block = document.createElement('div');
  block.classList.add('block');
  board.appendChild(block);
} */
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement('div');
    block.classList.add('block');
    board.appendChild(block);
    blocks[`${col},${row}`] = block;
  }
}

/* Why did i change loop
ans: simple ans is that easily  get the coordinates of each block and at end of snake array object coordinates as well */


function drawSnake() {
  let head = null
  blocks[`${food.x},${food.y}`].classList.add('food');
  if (direction === 'down') {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1
    }
  }

  else if (direction === 'up') {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1
    }

  }
  else if (direction === 'left') {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y
    }

  }
  else {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y
    }

  }
  if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows) {
    clearInterval(intervalId);
    modal.style.display = 'flex';
    gameOverModal.style.display = 'flex';
    startGameModal.style.display = 'none';

  }
  if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x},${food.y}`].classList.remove('food');
    food = {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows)
    };

    snake.unshift(head);
    blocks[`${food.x},${food.y}`].classList.add('food');
    score += 1;
    if (score > highScore) {
      highScore = score;
      highScoreDisplay.textContent = `High Score: ${highScore}`;
      localStorage.setItem('highScore', highScore);
    }
    scoreDisplay.textContent = `Score: ${score}`;
  }
  snake.forEach(segment => {
    blocks[`${segment.x},${segment.y}`].classList.remove('fill');

  })
  snake.unshift(head);
  snake.pop();
  snake.forEach(segment => {
    blocks[`${segment.x},${segment.y}`].classList.add('fill');

  })
}







addEventListener('keydown', event => {
  if (event.key === 'ArrowUp') {
    direction = 'up';

  }
  if (event.key === 'ArrowDown') {
    direction = 'down';
  }
  if (event.key === 'ArrowLeft') {
    direction = 'left';
  }
  if (event.key === 'ArrowRight') {
    direction = 'right';
  }
})


startBtn.addEventListener('click', () => {
  modal.style.display = 'none';
 
  intervalId = setInterval(() => {


    drawSnake();
  }, 300);
  timerId = setInterval(() => {
    let [mins, secs] = time.split('-').map(Number);
    if (secs === 59) {
      mins += 1;
      secs = 0;
    } else {
      secs += 1;
    }
    time = `${String(mins).padStart(2, '0')}-${String(secs).padStart(2, '0')}`;
    timerDisplay.textContent = `${time}`;
   }, 1000);
   
})

function restartGame() {
  modal.style.display = 'none';
  gameOverModal.style.display = 'none';
  startGameModal.style.display = 'flex';
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  direction = 'down';
  snake.length = 0;
  snake.push({ x: 1, y: 3 }, { x: 1, y: 4 }, { x: 1, y: 5 });
  food = {
    x: Math.floor(Math.random() * cols),
    y: Math.floor(Math.random() * rows)
  };

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      blocks[`${col},${row}`].classList.remove('fill', 'food');
    }
  }

  intervalId = setInterval(() => {
    drawSnake();
  }, 300);
}

restartBtn.addEventListener('click', restartGame);



