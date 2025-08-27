
var count = 1;
var cell = document.querySelectorAll(".cell");
var status = document.getElementById("status");
var board = Array(9).fill(null);
var gameOver = false;

cell.forEach((v) => {
    v.addEventListener("click", function () {
        play(this.id);
    });
});

function play(id) {
    if (gameOver) return;
    var index = parseInt(id) - 1;
    var target = document.getElementById(id);
    if (board[index] !== null) return;

    var img = document.createElement("img");
    img.width = 100;

    if (count % 2 !== 0) {
        img.src = "x.png";
        board[index] = "X";
        status.textContent = "Player O's Turn";
    } else {
        img.src = "o.png";
        board[index] = "O";
        status.textContent = "Player X's Turn";
    }

    target.appendChild(img);

    if (checkWinner()) {
        status.textContent = `Player ${board[index]} Wins! 🎉`;
        gameOver = true;
        return;
    }

    count++;
    if (count > 9) {
        status.textContent = "It's a Draw!";
        gameOver = true;
    }
}

function checkWinner() {
    const winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

function resetGame() {
    board.fill(null);
    count = 1;
    gameOver = false;
    status.textContent = "Player X's Turn";
    cell.forEach(c => c.innerHTML = "");
}