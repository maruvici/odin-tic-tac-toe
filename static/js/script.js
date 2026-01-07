/**
 * Project: odin-tic-tac-toe
 * Author: maruvici
 */

'use strict';
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded and parsed');
    playGame();
});

/**
 * Main functions
 */

function createPlayer (name, mark) {
    let score = 0;
    const gainPoint = () => score++;
    const resetPoints = () => score = 0;

    return { name, mark, gainPoint, resetPoints };
}

const game = (function () {

    const playRound = function () {
        do {

        } while(gameboard.checkGameState !== "Continue");
    }

})();

const gameboard = (function () {
    let gameboard = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0]
    ];
    
    const placeMark = function (row, col, mark) {
        gameboard[row][col] = mark === "O" ? 1 : -1;
    };

    const checkGameboard = () => gameboard;

    const checkGameState = function () {
        const lines = [
            // Rows
            [[0,0], [0,1], [0,2]], [[1,0], [1,1], [1,2]], [[2,0], [2,1], [2,2]],
            // Columns
            [[0,0], [1,0], [2,0]], [[0,1], [1,1], [2,1]], [[0,2], [1,2], [2,2]],
            // Diagonals
            [[0,0], [1,1], [2,2]], [[0,2], [1,1], [2,0]]
        ];

        for (let line of lines) {
            const sum = line.reduce((acc, [row, col]) => acc + gameboard[row][col], 0);

            if (sum === 3) return "O";
            if (sum === -3) return "X";
        }

        // Check for draw
        const isDraw = gameboard.flat().every((element) => element !== 0);
        return isDraw === true ? "Draw" : "Continue";
    };

    const resetGameboard = function () {
        gameboard = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    };

    return { placeMark, checkGameboard, checkGameState, resetGameboard }
})();

/**
 * Main application logic
 */
function playGame() {
    const nameOne = prompt("What is Player One's Name?", "playerOne");
    let playerOne = createPlayer(nameOne, "O");
    const nameTwo = prompt("What is Player Two's Name?", "playerTwo");
    let playerTwo = createPlayer(nameTwo, "X");
    const rounds = prompt("How many rounds to play?");
    
    for (let i=0; i < rounds; i++) {
        console.log(`Round ${i} Begin`)

        let isPlayerOneTurn = true;

        do {
            if (isPlayerOneTurn) {
                console.log("Player One's Turn")
            } else {
                console.log("Player Two's Turn")
            }

            const rowChoice = Number(prompt("What row?"));
            const colChoice = Number(prompt("What col?"));
            gameboard.placeMark(rowChoice, colChoice, isPlayerOneTurn ? playerOne.mark : playerTwo.mark);

            console.log(gameboard.checkGameboard());

            isPlayerOneTurn = !isPlayerOneTurn;
        } while (gameboard.checkGameState() === "Continue");

        switch (gameboard.checkGameState()) {
            case "O":
                console.log("Player One Wins");
                playerOne.gainPoint;
                break;
            case "X":
                console.log("Player Two Wins");
                playerTwo.gainPoint;
                break;
            case "Draw":
                console.log("It's a tie")
                break;
        }

        gameboard.resetGameboard();


    }

}

/**
 * Event Listeners
 */
function setupEventListeners() {
    // Add your event listeners here
}