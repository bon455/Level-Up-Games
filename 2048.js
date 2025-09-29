const size = 4;
let board = [];
let score = 0;
const gameDiv = document.getElementById('game');
const scoreDiv = document.getElementById('score');

function initBoard() {
  board = [];
  for(let i=0; i<size; i++) {
    board.push(Array(size).fill(0));
  }
  addTile();
  addTile();
  draw();
  score = 0;
  scoreDiv.textContent = "Score : 0";
}

function addTile() {
  let empty = [];
  for(let r=0; r<size; r++)
    for(let c=0; c<size; c++)
      if(board[r][c] === 0) empty.push([r,c]);
  if(empty.length === 0) return;
  let [r,c] = empty[Math.floor(Math.random() * empty.length)];
  board[r][c] = Math.random() < 0.9 ? 2 : 4;
}

function draw() {
  gameDiv.innerHTML = '';
  for(let r=0; r<size; r++) {
    let rowDiv = document.createElement('div');
    rowDiv.className = 'row';
    for(let c=0; c<size; c++) {
      let cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.value = board[r][c];
      cell.textContent = board[r][c] === 0 ? '' : board[r][c];
      rowDiv.appendChild(cell);
    }
    gameDiv.appendChild(rowDiv);
  }
}

function move(dir) {
  let moved = false;
  let merged = [];
  for(let i=0; i<size; i++) merged.push(Array(size).fill(false));
  let _score = 0;

  function slideRow(row) {
    let arr = row.filter(n => n);
    for(let i=0; i<arr.length-1; i++) {
      if(arr[i] === arr[i+1]) {
        arr[i] *= 2;
        _score += arr[i];
        arr[i+1] = 0;
      }
    }
    arr = arr.filter(n => n);
    while(arr.length < size) arr.push(0);
    return arr;
  }

  let before = JSON.stringify(board);

  if(dir === 'Left') {
    for(let r=0; r<size; r++) {
      board[r] = slideRow(board[r]);
    }
  } else if(dir === 'Right') {
    for(let r=0; r<size; r++) {
      board[r] = slideRow(board[r].reverse()).reverse();
    }
  } else if(dir === 'Up') {
    for(let c=0; c<size; c++) {
      let col = [];
      for(let r=0; r<size; r++) col.push(board[r][c]);
      col = slideRow(col);
      for(let r=0; r<size; r++) board[r][c] = col[r];
    }
  } else if(dir === 'Down') {
    for(let c=0; c<size; c++) {
      let col = [];
      for(let r=0; r<size; r++) col.push(board[r][c]);
      col = slideRow(col.reverse()).reverse();
      for(let r=0; r<size; r++) board[r][c] = col[r];
    }
  }

  if(JSON.stringify(board) !== before) {
    moved = true;
    score += _score;
    scoreDiv.textContent = "Score : " + score;
  }
  return moved;
}

function isGameOver() {
  for(let r=0; r<size; r++)
    for(let c=0; c<size; c++)
      if(board[r][c] === 0) return false;
  for(let r=0; r<size; r++)
    for(let c=0; c<size-1; c++)
      if(board[r][c] === board[r][c+1]) return false;
  for(let c=0; c<size; c++)
    for(let r=0; r<size-1; r++)
      if(board[r][c] === board[r+1][c]) return false;
  return true;
}

document.addEventListener('keydown', (e) => {
  let key = e.key.replace('Arrow', '');
  if(['Left','Right','Up','Down'].includes(key)) {
    if(move(key)) {
      addTile();
      draw();
      if(isGameOver()) {
        setTimeout(() => alert("Game Over!\nScore: " + score), 100);
        initBoard();
      }
    }
  }
});

initBoard();