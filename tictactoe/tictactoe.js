"use strict";


// ==========================================
// Canvas setup
// ==========================================

const canvas =
    document.querySelector("#gameBoard");

const ctx =
    canvas.getContext("2d");

const status =
    document.querySelector("#status");

const newGameButton =
    document.querySelector("#newGame");


// ==========================================
// Game settings
// ==========================================

const boardSize = 3;

const squareSize =
    canvas.width / boardSize;


let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];


let currentPlayer = "X";

let gameOver = false;


// ==========================================
// Draw board
// ==========================================

const drawBoard = () => {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.strokeStyle = "#666";

    ctx.lineWidth = 2;


    // Vertical lines
    for (let i = 1; i < boardSize; i++) {

        ctx.beginPath();

        ctx.moveTo(
            i * squareSize,
            0
        );

        ctx.lineTo(
            i * squareSize,
            canvas.height
        );

        ctx.stroke();
    }


    // Horizontal lines
    for (let i = 1; i < boardSize; i++) {

        ctx.beginPath();

        ctx.moveTo(
            0,
            i * squareSize
        );

        ctx.lineTo(
            canvas.width,
            i * squareSize
        );

        ctx.stroke();
    }
};


// ==========================================
// Draw X
// ==========================================

const drawX = (
    row,
    column
) => {

    const padding = 30;

    const x =
        column * squareSize;

    const y =
        row * squareSize;


    ctx.strokeStyle = "black";

    ctx.lineWidth = 6;


    ctx.beginPath();

    ctx.moveTo(
        x + padding,
        y + padding
    );

    ctx.lineTo(
        x + squareSize - padding,
        y + squareSize - padding
    );

    ctx.stroke();


    ctx.beginPath();

    ctx.moveTo(
        x + squareSize - padding,
        y + padding
    );

    ctx.lineTo(
        x + padding,
        y + squareSize - padding
    );

    ctx.stroke();
};


// ==========================================
// Draw O
// ==========================================

const drawO = (
    row,
    column
) => {

    const centerX =
        column * squareSize +
        squareSize / 2;

    const centerY =
        row * squareSize +
        squareSize / 2;


    const radius =
        squareSize / 2 - 30;


    ctx.strokeStyle = "black";

    ctx.lineWidth = 6;


    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        radius,
        0,
        Math.PI * 2
    );

    ctx.stroke();
};


// ==========================================
// Draw mark
// ==========================================

const drawMark = (
    row,
    column,
    player
) => {

    if (player === "X") {

        drawX(
            row,
            column
        );

    } else {

        drawO(
            row,
            column
        );
    }
};


// ==========================================
// Check winner
// ==========================================

const checkWinner = () => {

    const winningPatterns = [

        // Rows
        [
            [0, 0],
            [0, 1],
            [0, 2]
        ],

        [
            [1, 0],
            [1, 1],
            [1, 2]
        ],

        [
            [2, 0],
            [2, 1],
            [2, 2]
        ],


        // Columns
        [
            [0, 0],
            [1, 0],
            [2, 0]
        ],

        [
            [0, 1],
            [1, 1],
            [2, 1]
        ],

        [
            [0, 2],
            [1, 2],
            [2, 2]
        ],


        // Diagonals
        [
            [0, 0],
            [1, 1],
            [2, 2]
        ],

        [
            [0, 2],
            [1, 1],
            [2, 0]
        ]

    ];


    for (
        const pattern
        of winningPatterns
    ) {

        const [
            first,
            second,
            third
        ] = pattern;


        const value =
            board[first[0]][first[1]];


        if (
            value !== "" &&
            value ===
                board[second[0]][second[1]] &&
            value ===
                board[third[0]][third[1]]
        ) {

            return value;
        }
    }


    return null;
};


// ==========================================
// Check draw
// ==========================================

const checkDraw = () => {

    for (
        let row = 0;
        row < boardSize;
        row++
    ) {

        for (
            let column = 0;
            column < boardSize;
            column++
        ) {

            if (
                board[row][column] === ""
            ) {

                return false;
            }
        }
    }


    return true;
};


// ==========================================
// Handle canvas click
// ==========================================

const handleClick = event => {

    // Ignore clicks after game ends.
    if (gameOver) {

        return;
    }


    const rect =
        canvas.getBoundingClientRect();


    const scaleX =
        canvas.width / rect.width;

    const scaleY =
        canvas.height / rect.height;


    const mouseX =
        (event.clientX - rect.left) *
        scaleX;

    const mouseY =
        (event.clientY - rect.top) *
        scaleY;


    const column =
        Math.floor(
            mouseX / squareSize
        );

    const row =
        Math.floor(
            mouseY / squareSize
        );


    // Ignore occupied squares.
    if (
        board[row][column] !== ""
    ) {

        return;
    }


    // Save player's mark.
    board[row][column] =
        currentPlayer;


    // Draw player's mark.
    drawMark(
        row,
        column,
        currentPlayer
    );


    // Check for winner.
    const winner =
        checkWinner();


    if (winner !== null) {

        status.textContent =
            `${winner} wins!`;

        gameOver = true;

        return;
    }


    // Check for draw.
    if (checkDraw()) {

        status.textContent =
            "Game ends in a draw!";

        gameOver = true;

        return;
    }


    // Switch players.
    if (currentPlayer === "X") {

        currentPlayer = "O";

    } else {

        currentPlayer = "X";
    }


    status.textContent =
        `${currentPlayer}'s turn`;
};


// ==========================================
// New game
// ==========================================

const newGame = () => {

    board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];


    currentPlayer = "X";

    gameOver = false;


    status.textContent =
        "X's turn";


    drawBoard();
};


// ==========================================
// Event listeners
// ==========================================

canvas.addEventListener(
    "click",
    handleClick
);


newGameButton.addEventListener(
    "click",
    newGame
);


// ==========================================
// Start game
// ==========================================

drawBoard();