const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let paddleW = 10, paddleH = 60, ballR = 8;
let leftY = 120, rightY = 120, leftScore = 0, rightScore = 0;
let ball = {x: 250, y: 150, vx: 4, vy: 2};
let upPressed = false, downPressed = false;

function draw() {
  ctx.clearRect(0, 0, 500, 300);

  // Draw paddles
  ctx.fillStyle = '#fff';
  ctx.fillRect(10, leftY, paddleW, paddleH);
  ctx.fillRect(480, rightY, paddleW, paddleH);

  // Draw ball
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ballR, 0, 2 * Math.PI);
  ctx.fill();

  // Move ball
  ball.x += ball.vx;
  ball.y += ball.vy;

  // Collisions haut/bas
  if (ball.y < ballR || ball.y > 300 - ballR) ball.vy *= -1;

  // Collisions paddles
  if (
    ball.x - ballR < 20 && ball.y > leftY && ball.y < leftY + paddleH
  ) ball.vx *= -1;
  if (
    ball.x + ballR > 480 && ball.y > rightY && ball.y < rightY + paddleH
  ) ball.vx *= -1;

  // Score
  if (ball.x < 0) { rightScore++; reset(); }
  if (ball.x > 500) { leftScore++; reset(); }

  // AI right paddle
  if (rightY + paddleH / 2 < ball.y) rightY += 3;
  else rightY -= 3;

  // Human left paddle
  if (upPressed && leftY > 0) leftY -= 5;
  if (downPressed && leftY < 240) leftY += 5;

  document.getElementById('scoreL').textContent = leftScore;
  document.getElementById('scoreR').textContent = rightScore;
}

function reset() {
  ball.x = 250;
  ball.y = 150;
  ball.vx = 4 * (Math.random() > 0.5 ? 1 : -1);
  ball.vy = 2 * (Math.random() > 0.5 ? 1 : -1);
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowUp') upPressed = true;
  if (e.key === 'ArrowDown') downPressed = true;
});
document.addEventListener('keyup', function(e) {
  if (e.key === 'ArrowUp') upPressed = false;
  if (e.key === 'ArrowDown') downPressed = false;
});

setInterval(draw, 1000/60);