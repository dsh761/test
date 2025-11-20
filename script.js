document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const scoreDisplay = document.getElementById('score');
    const size = 4;
    let board = [];
    let score = 0;

    // Initialize Game
    function initGame() {
        score = 0;
        scoreDisplay.innerText = score;
        board = Array(size * size).fill(0);
        for (let i = 0; i < size * size; i++) {
            let tile = document.createElement('div');
            tile.className = 'tile';
            gameBoard.appendChild(tile);
        }
        generateTile();
        generateTile();
        updateDisplay();
    }

    // Generate a new tile
    function generateTile() {
        let emptyTiles = board.map((val, index) => val === 0 ? index : -1).filter(val => val !== -1);
        if (emptyTiles.length > 0) {
            let randomIndex = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
            board[randomIndex] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    // Update the board display
    function updateDisplay() {
        const tiles = document.querySelectorAll('.tile');
        for (let i = 0; i < board.length; i++) {
            tiles[i].innerText = board[i] === 0 ? '' : board[i];
            tiles[i].className = 'tile' + (board[i] > 0 ? ' tile-' + board[i] : '');
        }
        scoreDisplay.innerText = score;
    }

    // Move logic
    function move(direction) {
        let moved = false;
        let newBoard = board.slice();

        const moveRow = (row) => {
            let arr = row.filter(val => val);
            let missing = size - arr.length;
            let zeros = Array(missing).fill(0);
            arr = arr.concat(zeros);
            return arr;
        };

        const mergeRow = (row) => {
            for (let i = 0; i < size - 1; i++) {
                if (row[i] !== 0 && row[i] === row[i + 1]) {
                    row[i] *= 2;
                    score += row[i];
                    row[i + 1] = 0;
                }
            }
            return row;
        };

        if (direction === 'left' || direction === 'right') {
            for (let i = 0; i < size; i++) {
                let row = newBoard.slice(i * size, i * size + size);
                if (direction === 'right') row.reverse();
                let newRow = moveRow(mergeRow(moveRow(row)));
                if (direction === 'right') newRow.reverse();
                for (let j = 0; j < size; j++) {
                    newBoard[i * size + j] = newRow[j];
                }
            }
        } else { // up or down
             for (let i = 0; i < size; i++) {
                let col = [];
                for (let j = 0; j < size; j++) {
                    col.push(newBoard[i + j * size]);
                }
                if (direction === 'down') col.reverse();
                let newCol = moveRow(mergeRow(moveRow(col)));
                if (direction === 'down') newCol.reverse();
                for (let j = 0; j < size; j++) {
                    newBoard[i + j * size] = newCol[j];
                }
            }
        }

        if (JSON.stringify(board) !== JSON.stringify(newBoard)) {
            moved = true;
            board = newBoard;
        }

        if (moved) {
            generateTile();
            updateDisplay();
            checkGameOver();
        }
    }

    function checkGameOver() {
        // Check for 1024
        if (board.includes(1024)) {
            alert("You win!");
            return;
        }

        // Check for no empty tiles and no possible moves
        let emptyTiles = board.filter(val => val === 0).length;
        if (emptyTiles === 0) {
            let possibleMove = false;
            for(let i = 0; i < size; i++) {
                for(let j = 0; j < size; j++) {
                    let current = board[i*size+j];
                    if (j < size - 1 && current === board[i*size+j+1]) possibleMove = true;
                    if (i < size - 1 && current === board[(i+1)*size+j]) possibleMove = true;
                }
            }
            if(!possibleMove) {
                alert("Game Over!");
            }
        }
    }

    // Keyboard input
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') move('up');
        if (e.key === 'ArrowDown') move('down');
        if (e.key === 'ArrowLeft') move('left');
        if (e.key === 'ArrowRight') move('right');
    });

    initGame();
});
