const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const COLS = 10, ROWS = 20, BLOCK = 24;
const COLORS = [
  null,
  '#ff0d72',
  '#0dc2ff',
  '#0dff72',
  '#f538ff',
  '#ff8e0d',
  '#ffe138',
  '#3877ff'
];
const SHAPES = [
  [],
  [[1,1,1,1]],
  [[2,0,0],[2,2,2]],
  [[0,0,3],[3,3,3]],
  [[4,4],[4,4]],
  [[0,5,5],[5,5,0]],
  [[6,6,0],[0,6,6]],
  [[0,7,0],[7,7,7]]
];

let board = Array.from({length: ROWS}, () => Array(COLS).fill(0));
let piece = null, nextPiece = null, score = 0, dropCounter = 0, dropInterval = 600, lastTime = 0, gameOver = false;

function drawBlock(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x*BLOCK, y*BLOCK, BLOCK-1, BLOCK-1);
}

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let y=0; y<ROWS; ++y)
    for(let x=0; x<COLS; ++x)
      if(board[y][x]) drawBlock(x, y, COLORS[board[y][x]]);
  if(piece)
    for(let y=0; y<piece.shape.length; ++y)
      for(let x=0; x<piece.shape[y].length; ++x)
        if(piece.shape[y][x])
          drawBlock(piece.x+x, piece.y+y, COLORS[piece.shape[y][x]]);
}

function collide(board, piece) {
  for(let y=0; y<piece.shape.length; ++y)
    for(let x=0; x<piece.shape[y].length; ++x)
      if(piece.shape[y][x] &&
         (board[y+piece.y] && board[y+piece.y][x+piece.x]) !== 0)
        return true;
  return false;
}

function merge(board, piece) {
  for(let y=0; y<piece.shape.length; ++y)
    for(let x=0; x<piece.shape[y].length; ++x)
      if(piece.shape[y][x]) board[y+piece.y][x+piece.x] = piece.shape[y][x];
}

function rotate(matrix) {
  return matrix[0].map((_,i) => matrix.map(row => row[i])).reverse();
}

function drop() {
  if(gameOver) return;
  piece.y++;
  if(collide(board, piece)) {
    piece.y--;
    merge(board, piece);
    resetPiece();
    sweep();
    if(collide(board, piece)) {
      gameOver = true;
      setTimeout(() => alert('Game Over! Score: ' + score), 100);
    }
  }
  dropCounter = 0;
}

function move(dir) {
  piece.x += dir;
  if(collide(board, piece)) piece.x -= dir;
}

function hardDrop() {
  while(!collide(board, piece)) piece.y++;
  piece.y--;
  merge(board, piece);
  resetPiece();
  sweep();
}

function rotatePiece() {
  let old = piece.shape;
  piece.shape = rotate(piece.shape);
  if(collide(board, piece)) piece.shape = old;
}

function sweep() {
  let lines = 0;
  for(let y=ROWS-1; y>=0; --y) {
    if(board[y].every(cell => cell)) {
      board.splice(y,1);
      board.unshift(Array(COLS).fill(0));
      lines++;
      y++;
    }
  }
  if(lines) {
    score += lines * 100;
    document.getElementById('score').textContent = 'Score : ' + score;
  }
}

function resetPiece() {
  if(!nextPiece) nextPiece = randomPiece();
  piece = nextPiece;
  nextPiece = randomPiece();
  piece.x = Math.floor(COLS/2) - Math.floor(piece.shape[0].length/2);
  piece.y = 0;
}

function randomPiece() {
  let type = 1 + Math.floor(Math.random()*7);
  return {shape: SHAPES[type].map(r=>r.slice()), x:0, y:0};
}

function update(time=0) {
  const delta = time - lastTime;
  lastTime = time;
  dropCounter += delta;
  if(dropCounter > dropInterval) drop();
  draw();
  requestAnimationFrame(update);
}

document.addEventListener('keydown', e => {
  if(gameOver) return;
  if(e.key === 'ArrowLeft') move(-1);
  if(e.key === 'ArrowRight') move(1);
  if(e.key === 'ArrowDown') drop();
  if(e.key === 'ArrowUp') rotatePiece();
  if(e.key === ' ') hardDrop();
});

resetPiece();
update();