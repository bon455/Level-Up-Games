const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let players = [
  {x:100, y:180, vy:0, color:'#ffd600', score:0},
  {x:400, y:180, vy:0, color:'#2196f3', score:0}
];
let ball = {x:250, y:120, vx:2, vy:0, r:13};
let keys = {};
let running = true;
let winner = null;

function resetBall() {
  ball.x=250; ball.y=120; ball.vx=(Math.random()<0.5?2:-2); ball.vy=0;
}

function draw() {
  ctx.clearRect(0,0,500,250);
  // Terrain
  ctx.fillStyle="#fff";
  ctx.fillRect(0,200,500,10);
  ctx.fillRect(0,0,10,250);
  ctx.fillRect(490,0,10,250);
  // Buts
  ctx.fillStyle="#fffde7";
  ctx.fillRect(0,100,10,60);
  ctx.fillRect(490,100,10,60);
  // Ballon
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, 2*Math.PI);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.stroke();
  // Joueurs
  players.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x, p.y, 20, 0, 2*Math.PI);
    ctx.fillStyle=p.color; ctx.fill();
    ctx.stroke();
  });
}

function update() {
  if(!running) return;
  // Mouvements joueurs
  // J1
  if(keys['q'] && players[0].y>=180) players[0].vy=-8;
  // J2
  if(keys['m'] && players[1].y>=180) players[1].vy=-8;
  players.forEach(p=>{
    p.y += p.vy;
    if(p.y<20) p.y=20;
    if(p.y<180) p.vy+=0.45;
    else { p.y=180; p.vy=0; }
  });
  // Ballon
  ball.x += ball.vx; ball.y += ball.vy;
  ball.vy += 0.35;
  // Collisions joueurs/ballon
  players.forEach(p=>{
    let dx=ball.x-p.x, dy=ball.y-p.y, dist=Math.sqrt(dx*dx+dy*dy);
    if(dist<33) {
      let angle = Math.atan2(dy,dx);
      ball.vx += Math.cos(angle)*1.6;
      ball.vy += Math.sin(angle)*1.6;
    }
  });
  // Collisions sol/bord
  if(ball.x-ball.r<10) { // But J2
    players[1].score++; resetBall();
  }
  if(ball.x+ball.r>490) { // But J1
    players[0].score++; resetBall();
  }
  if(ball.y+ball.r>200) { ball.y=200-ball.r; ball.vy*=-0.8; }
  if(ball.y<ball.r) { ball.y=ball.r; ball.vy*=-0.7; }
  // Limites
  if(ball.x<ball.r+10) ball.x=ball.r+10;
  if(ball.x>490-ball.r) ball.x=490-ball.r;
  // Score
  document.getElementById('score').textContent = players[0].score + " - " + players[1].score;
  if(players[0].score>=3 || players[1].score>=3) {
    winner = players[0].score>=3 ? "Joueur 1" : "Joueur 2";
    running = false;
    setTimeout(()=>alert(winner+" gagne !"),200);
    players[0].score = players[1].score = 0;
    running = true; resetBall();
  }
  draw();
  requestAnimationFrame(update);
}

document.addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true});
document.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});

resetBall();
update();