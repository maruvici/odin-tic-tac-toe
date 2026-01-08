/**
 * Project: odin-tic-tac-toe
 * Author: maruvici
 */

"use strict";
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded and parsed");
});

/**
 * Main functions
 */
function createPlayer(name, mark) {
  let score = 0;
  const gainPoint = () => score++;
  const getScore = () => score;
  const resetPoints = () => (score = 0);

  return { name, mark, gainPoint, getScore, resetPoints };
}

const gameboard = (function () {
  let gameboard = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  const placeMark = function (row, col, mark) {
    gameboard[row][col] = mark === "O" ? 1 : -1;
  };

  const checkGameState = function () {
    const lines = [
      // Rows
      [
        [0, 0],
        [0, 1],
        [0, 2],
      ],
      [
        [1, 0],
        [1, 1],
        [1, 2],
      ],
      [
        [2, 0],
        [2, 1],
        [2, 2],
      ],
      // Columns
      [
        [0, 0],
        [1, 0],
        [2, 0],
      ],
      [
        [0, 1],
        [1, 1],
        [2, 1],
      ],
      [
        [0, 2],
        [1, 2],
        [2, 2],
      ],
      // Diagonals
      [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
      [
        [0, 2],
        [1, 1],
        [2, 0],
      ],
    ];

    for (let line of lines) {
      const sum = line.reduce(
        (acc, [row, col]) => acc + gameboard[row][col],
        0
      );

      if (sum === 3) return "O";
      if (sum === -3) return "X";
    }

    // Check for draw
    const isDraw = gameboard.flat().every((element) => element !== 0);
    return isDraw === true ? "Draw" : "Continue";
  };

  const resetGameboard = function () {
    gameboard = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
  };

  const checkGameboard = () => gameboard;

  return { placeMark, checkGameState, resetGameboard, checkGameboard };
})();

const gameController = (function() {
    let p1, p2;
    let totalRounds = 0;
    let currentRound = 1;
    let isp1Turn = true;
    let gameOver = false;

    const initGame = function(nameOne, nameTwo, rounds) {
        p1 = createPlayer(nameOne, "O");
        p2 = createPlayer(nameTwo, "X");
        totalRounds = rounds;
        currentRound = 1;
        gameOver = false;
        updateScoreboard();
        displayController.displayTurn(currentRound, p1.name);
    };

    const playMove = function(row, col) {
        if (gameOver) return;

        const currentPlayer = isp1Turn ? p1 : p2;
        
        gameboard.placeMark(row, col, currentPlayer.mark);
        displayController.updateCell(row, col, currentPlayer.mark);

        const status = gameboard.checkGameState();
        if (status !== "Continue") {
            handleRoundEnd(status);
        } else {
            isp1Turn = !isp1Turn;
            const nextPlayer = isp1Turn ? p1 : p2;
            displayController.displayTurn(currentRound, nextPlayer.name);
        } 
    };

    const handleRoundEnd = function(status) {
        if (status === "O") {
            p1.gainPoint();
        } else if (status === "X")  {
            p2.gainPoint(); 
        } 

        updateScoreboard();
        gameboard.resetGameboard();
        displayController.resetGameboard();
        
        if (currentRound < totalRounds) {
            displayController.displayResult(`Round ${currentRound} Over!`);
            currentRound++;
        } else {
            gameOver = true;
            checkFinalGameResult(p1, p2);
        }
    };

    const updateScoreboard = () => {
        displayController.displayScores(
            p1.name, p1.getScore(), 
            p2.name, p2.getScore()
        );
    };

    const checkFinalGameResult = function(p1, p2) {
        let finalMessage = "";

        if (p1.getScore() > p2.getScore()) {
            finalMessage = `GAME OVER: ${p1.name} Wins!`;
        } else if (p2.getScore() > p1.getScore()) {
            finalMessage = `GAME OVER: ${p2.name} Wins!`;
        } else {
            finalMessage = "GAME OVER: The match is a Draw!";
        }

        displayController.displayResult(finalMessage);
    };

    return { initGame, playMove };
})();

const displayController = (function () {
  const displayTurn = function (round, playerName) {
    const turnContainer = document.querySelector(".gameTurn");
    turnContainer.textContent = `Round ${round}: ${playerName}'s Turn`;
  };

  const displayResult = function (result) {
    const resultContainer = document.querySelector(".gameTurn");
    resultContainer.textContent = result;
  };

  const displayScores = function (pOneName, pOneScore, pTwoName, pTwoScore) {
    const pOneContainer = document.querySelector("span[class=p1Score]");
    pOneContainer.textContent = `${pOneName}: ${pOneScore}`;
    const pTwoContainer = document.querySelector("span[class=p2Score]");
    pTwoContainer.textContent = `${pTwoName}: ${pTwoScore}`;
  };

  const updateCell = function (row, col, mark) {
    const cellContainer = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
    const span = cellContainer.firstChild;
    span.textContent = mark;
  }

  const resetGameboard = function () {
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            const cellContainer = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            const span = cellContainer.firstChild;
            span.textContent = "";
        }
    }
  }

  return { displayTurn, displayScores, displayResult, updateCell, resetGameboard };
})();

// Event Listener
const boardElement = document.querySelector('.gameboard');
boardElement.addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (cell && cell.querySelector('span').textContent === "") {
        gameController.playMove(cell.dataset.row, cell.dataset.col);
    }
});

/**
 * Dark Mode Toggling
 */
window.onload = function () {
  let currentTheme = localStorage.getItem("theme");

  // Adjust visual theme of page
  if (currentTheme == "dark-mode") {
    document.body.classList.toggle("dark-mode");
    document.getElementById("toggleIcon").textContent = "sunny";
  } else {
    document.getElementById("toggleIcon").textContent = "bedtime";
  }
};

function toggleMode() {
  // Toggle dark mode on and off
  document.body.classList.toggle("dark-mode");

  // Save current theme for other webpages
  let theme = document.body.classList.contains("dark-mode")
    ? "dark-mode"
    : "light-mode";
  localStorage.setItem("theme", theme);

  // Change toggle icon to opposite theme icon
  if (theme == "dark-mode") {
    document.getElementById("toggleIcon").textContent = "sunny";
  } else {
    document.getElementById("toggleIcon").textContent = "bedtime";
  }
}

// Dialog Handling
const dialog = document.querySelector("dialog");
const showButton = document.querySelector("#dialogIcon");
const addButton = document.querySelector("#addButton");
const closeButton = document.querySelector("#closeButton");

showButton.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

/**
 * Form Handling
 */
const myForm = document.querySelector("#newGameForm");
myForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());
  gameController.initGame(
    data.p1Name,
    data.p2Name,
    data.gameRounds
  );
  this.reset();
  dialog.close();
});
