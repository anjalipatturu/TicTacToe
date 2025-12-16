const board = document.getElementById("board");
const statusText = document.getElementById("status");
const overlay = document.getElementById("overlay");
const resultText = document.getElementById("result-text");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleCellClick(cell, index) {
  if (gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  cell.innerText = currentPlayer;

  if (checkWin()) {
    showResult(`Player ${currentPlayer} Wins! 🎉`);
    gameActive = false;
  } else if (!gameState.includes("")) {
    showResult("It's a Draw! 🤝");
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Player ${currentPlayer}'s turn`;
  }
}

function checkWin() {
  return winningConditions.some(condition => {
    return condition.every(index => gameState[index] === currentPlayer);
  });
}

function resetGame() {
  gameState = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = `Player X's turn`;
  document.querySelectorAll(".cell").forEach(cell => cell.innerText = "");
  overlay.style.display = "none"; // hide result screen
}

function newGame() {
  resetGame();
}

function createBoard() {
  board.innerHTML = "";
  gameState.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleCellClick(cell, index));
    board.appendChild(cell);
  });
}

function showResult(message) {
  resultText.innerText = message;
  overlay.style.display = "flex"; // show result screen
}

createBoard();
