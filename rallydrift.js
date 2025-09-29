const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let car = {x:250, y:230, w:38, h:22, angle:0, speed:0, drift:0};
let keys = {};
const trackCenter = 250;
const trackRadius = 90;
let driftTxt = document.getElementById('drift');

function drawTrack() {
  ctx.strokeStyle = "#fff";
  ctx.beginPath();
  ctx.arc(trackCenter, 150, trackRadius+25, Math.PI*0.7, Math.PI*2.3, false);
  ctx.arc(trackCenter, 150, trackRadius-25, Math.PI*2.3, Math.PI*0.7, true);
  ctx.closePath();
  ctx.stroke();
}

function drawCar() {
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);
  ctx.fillStyle = "#2196f3";
  ctx.fillRect(-car.w/2, -car.h/2, car.w, car.h);
  ctx.restore();
}

function update() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawTrack();
  // Contrôle du drift
  if(keys['ArrowUp']) car.speed += 0.2;
  else car.speed *= 0.98;
  if(keys['ArrowLeft']) car.angle -= 0.04*car.speed;
  if(keys['ArrowRight']) car.angle += 0.04*car.speed;
  // Simule le drift
  let dx = Math.cos(car.angle)*car.speed;
  let dy = Math.sin(car.angle)*car.speed;
  car.x += dx; car.y += dy;
  car.speed *= 0.98;
  // Bordures
  let dist = Math.sqrt((car.x-trackCenter)**2 + (car.y-150)**2);
  if(dist > trackRadius+18 || dist < trackRadius-18) {
    ctx.fillStyle = "#e53935";
    ctx.font = "24px Arial";
    ctx.fillText("Hors piste !", 180, 150);
    car.speed *= 0.7;
    driftTxt.textContent = "";
  } else {
    if(Math.abs(dx-dy)>2.5) {
      driftTxt.textContent = "🔥 Drift !";
    } else {
      driftTxt.textContent = "";
    }
  }
  drawCar();
  requestAnimationFrame(update);
}

document.addEventListener('keydown',e=>{keys[e.key]=true});
document.addEventListener('keyup',e=>{keys[e.key]=false});

update();