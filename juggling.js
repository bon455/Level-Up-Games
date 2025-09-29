const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let ball = {x: 200, y: 350, vy: 0, r: 25};
let gravity = 0.4;
let score = 0;
let running = true;

function draw() {
  ctx.clearRect(0,0,400,400);
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, 2*Math.PI);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.stroke();
}

function update() {
  if(!running) return;
  ball.y += ball.vy;
  ball.vy += gravity;
  if(ball.y + ball.r > 400) {
    running = false;
    setTimeout(()=>alert("Raté ! Score : "+score),200);
    score = 0;
    reset();
    return;
  }
  draw();
  requestAnimationFrame(update);
}

canvas.addEventListener('mousedown', e=>{
  if(!running) return;
  let rect = canvas.getBoundingClientRect();
  let mx = e.clientX-rect.left;
  let my = e.clientY-rect.top;
  if(
    mx > ball.x-ball.r && mx < ball.x+ball.r &&
    my > ball.y-ball.r && my < ball.y+ball.r &&
    my > ball.y
  ) {
    ball.vy = -8 - Math.random()*2;
    score++;
    document.getElementById('score').textContent = "Jongles : "+score;
  }
});

function reset() {
  ball.x = 200; ball.y = 350; ball.vy = 0; running = true;
  document.getElementById('score').textContent = "Jongles : 0";
  draw();
  update();
}

reset();