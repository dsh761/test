document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.querySelector('.grid-container');
    const tileContainer = document.querySelector('.tile-container');
    const scoreElement = document.getElementById('score');
    const newGameButton = document.getElementById('new-game-button');
    const size = 4;
    let grid = [];
    let score = 0;

    // Create the game board
    function createGrid() {
        for (let i = 0; i < size * size; i++) {
            const cell = document.createElement('div');
            cell.classList.add('grid-cell');
            gridContainer.appendChild(cell);
        }
    }

    // Initialize the game
    function initializeGame() {
        grid = Array(size).fill(null).map(() => Array(size).fill(0));
        score = 0;
        updateScore();
        addRandomTile();
        addRandomTile();
        renderGrid();
    }

    // Add a random tile to the board
    function addRandomTile() {
        let emptyCells = [];
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                if (grid[i][j] === 0) {
                    emptyCells.push({ x: i, y: j });
                }
            }
        }

        if (emptyCells.length > 0) {
            const { x, y } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            const value = Math.random() < 0.9 ? 2 : 4;
            grid[x][y] = value;
        }
    }

    // Render the grid and tiles
    function renderGrid() {
        tileContainer.innerHTML = '';
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                if (grid[i][j] !== 0) {
                    const tile = document.createElement('div');
                    tile.classList.add('tile');
                    tile.style.top = `${i * 100}px`;
                    tile.style.left = `${j * 100}px`;
                    tile.dataset.value = grid[i][j];
                    tile.textContent = grid[i][j];
                    tileContainer.appendChild(tile);
                }
            }
        }
    }

    // Update the score
    function updateScore() {
        scoreElement.textContent = score;
    }

    // Handle keyboard input
    document.addEventListener('keydown', (event) => {
        switch (event.key) {
            case 'ArrowUp':
                move('up');
                break;
            case 'ArrowDown':
                move('down');
                break;
            case 'ArrowLeft':
                move('left');
                break;
            case 'ArrowRight':
                move('right');
                break;
        }
    });

    // Move tiles
    function move(direction) {
        let moved = false;
        let newGrid = JSON.parse(JSON.stringify(grid));

        if (direction === 'up' || direction === 'left') {
            for (let i = 0; i < size; i++) {
                let row = [];
                for (let j = 0; j < size; j++) {
                    row.push(direction === 'up' ? newGrid[j][i] : newGrid[i][j]);
                }
                let newRow = transformRow(row);
                for (let j = 0; j < size; j++) {
                    if (direction === 'up') {
                        if (newGrid[j][i] !== newRow[j]) {
                            moved = true;
                        }
                        newGrid[j][i] = newRow[j];
                    } else {
                        if (newGrid[i][j] !== newRow[j]) {
                            moved = true;
                        }
                        newGrid[i][j] = newRow[j];
                    }
                }
            }
        } else {
            for (let i = 0; i < size; i++) {
                let row = [];
                for (let j = 0; j < size; j++) {
                    row.push(direction === 'down' ? newGrid[j][i] : newGrid[i][j]);
                }
                let newRow = transformRow(row.reverse()).reverse();
                for (let j = 0; j < size; j++) {
                    if (direction === 'down') {
                        if (newGrid[j][i] !== newRow[j]) {
                            moved = true;
                        }
                        newGrid[j][i] = newRow[j];
                    } else {
                        if (newGrid[i][j] !== newRow[j]) {
                            moved = true;
                        }
                        newGrid[i][j] = newRow[j];
                    }
                }
            }
        }

        if (moved) {
            grid = newGrid;
            addRandomTile();
            renderGrid();
            updateScore();
        }
    }

    // Transform a row
    function transformRow(row) {
        let newRow = row.filter(cell => cell !== 0);
        for (let i = 0; i < newRow.length - 1; i++) {
            if (newRow[i] === newRow[i + 1]) {
                newRow[i] *= 2;
                score += newRow[i];
                newRow.splice(i + 1, 1);
            }
        }
        while (newRow.length < size) {
            newRow.push(0);
        }
        return newRow;
    }

    newGameButton.addEventListener('click', initializeGame);

    // Check game state
    function checkGameState() {
        let win = false;
        let gameOver = true;

        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                if (grid[i][j] === 1024) {
                    win = true;
                }
                if (grid[i][j] === 0) {
                    gameOver = false;
                }
                if (i < size - 1 && grid[i][j] === grid[i + 1][j]) {
                    gameOver = false;
                }
                if (j < size - 1 && grid[i][j] === grid[i][j + 1]) {
                    gameOver = false;
                }
            }
        }

        if (win) {
            alert('You win!');
        } else if (gameOver) {
            alert('Game over!');
        }
    }

    // Override move function to check game state after move
    const originalMove = move;
    move = function(direction) {
        originalMove(direction);
        checkGameState();
    }

    createGrid();
    initializeGame();
});
