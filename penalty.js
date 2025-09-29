const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let ball = {x: 200, y: 250, r: 15, moving: false, dx: 0, dy: 0};
let target = {x: 200, y: 50};
let result = document.getElementById('result');

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // But
  ctx.fillStyle = "#fffde7";
  ctx.fillRect(100, 30, 200, 20);
  ctx.strokeStyle = "#fff";
  ctx.strokeRect(100, 30, 200, 20);
  // Ballon
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, 2*Math.PI);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.stroke();
  // Cible (si pas tiré)
  if(!ball.moving) {
    ctx.beginPath();
    ctx.arc(target.x, target.y, 8, 0, 2*Math.PI);
    ctx.strokeStyle = "#e53935";
    ctx.stroke();
  }
}

canvas.addEventListener('mousemove', e=>{
  if(ball.moving) return;
  let rect = canvas.getBoundingClientRect();
  let x = e.clientX-rect.left;
  let y = e.clientY-rect.top;
  if(y < 30+20) y = 30+20;
  if(y > 250) y = 250;
  if(x < 100) x = 100;
  if(x > 300) x = 300;
  target.x = x; target.y = y;
  draw();
});
canvas.addEventListener('click', e=>{
  if(ball.moving) return;
  // Déterminer direction
  let dx = (target.x - ball.x)/20;
  let dy = (target.y - ball.y)/20;
  ball.dx = dx; ball.dy = dy;
  ball.moving = true;
  result.textContent = "";
  shoot();
});
function shoot() {
  if(!ball.moving) return;
  ball.x += ball.dx;
  ball.y += ball.dy;
  draw();
  // Arrêt du gardien (aléatoire)
  if(ball.y < 60) {
    ball.moving = false;
    setTimeout(()=>{
      if(Math.abs(target.x-200)<40 && Math.random()<0.5) {
        result.textContent = "Arrêté par le gardien ! 😬";
      } else {
        result.textContent = "But ! ⚽";
      }
      ball.x = 200; ball.y = 250; draw();
    }, 400);
    return;
  }
  requestAnimationFrame(shoot);
}
draw();