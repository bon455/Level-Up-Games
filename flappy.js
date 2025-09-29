const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const GRAVITY = 0.45;
const FLAP = -7;
let birdY = 200, birdV = 0, birdX = 70;
let pipes = [], frame = 0, score = 0, gameOver = false, started = false;

function reset() {
  birdY = 200; birdV = 0;
  pipes = [];
  frame = 0;
  score = 0;
  started = false;
  gameOver = false;
  document.getElementById('score').textContent = 'Score : 0';
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bird
  ctx.fillStyle = "#ffd600";
  ctx.beginPath();
  ctx.arc(birdX, birdY, 16, 0, 2*Math.PI);
  ctx.fill();

  // Pipes
  ctx.fillStyle = "#388e3c";
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, 50, pipe.top);
    ctx.fillRect(pipe.x, pipe.top+110, 50, canvas.height - (pipe.top+110));
  });

  // Gravity
  if (started && !gameOver) {
    birdV += GRAVITY;
    birdY += birdV;
    // Pipes
    if(frame % 75 === 0) {
      let top = Math.floor(Math.random() * 220 + 50);
      pipes.push({x:canvas.width, top:top});
    }
    pipes.forEach(pipe => pipe.x -= 2);
    if (pipes.length && pipes[0].x < -50) pipes.shift();

    // Collisions
    pipes.forEach(pipe => {
      if (
        birdX+16>pipe.x && birdX-16<pipe.x+50 &&
        (birdY-16<pipe.top || birdY+16>pipe.top+110)
      ) gameOver = true;
    });
    // Sol/plafond
    if(birdY+16>canvas.height || birdY-16<0) gameOver = true;

    // Score
    pipes.forEach(pipe => {
      if(!pipe.scored && pipe.x+50<birdX) {
        score++;
        pipe.scored = true;
        document.getElementById('score').textContent = 'Score : '+score;
      }
    });
  }

  if(gameOver) {
    ctx.fillStyle = "#d32f2f";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over!", 70, 240);
    ctx.font = "20px Arial";
    ctx.fillText("Score : " + score, 105, 270);
  }
}

function flap() {
  if (!started) started = true;
  if (!gameOver) birdV = FLAP;
  else reset();
}

document.addEventListener('keydown', e => {
  if (e.code === "Space") flap();
});
canvas.addEventListener('mousedown', flap);

setInterval(draw, 1000/60);