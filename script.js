document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const scoreDisplay = document.getElementById('score');
    const restartButton = document.getElementById('restart-button');
    const tryAgainButton = document.getElementById('try-again-button');
    const gameOverMessage = document.getElementById('game-over-message');
    const gridSize = 4;
    let grid = [];
    let score = 0;

    gameOverMessage.style.display = 'none';

    // Initialize grid
    function initializeGrid() {
        for (let i = 0; i < gridSize; i++) {
            grid[i] = [];
            for (let j = 0; j < gridSize; j++) {
                grid[i][j] = 0;
            }
        }
    }

    // Create the board display
    function createBoard() {
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                const tile = document.createElement('div');
                tile.classList.add('tile');
                gameBoard.appendChild(tile);
            }
        }
        addRandomTile();
        addRandomTile();
        updateDisplay();
    }

    // Add a random tile (2 or 4) to an empty cell
    function addRandomTile() {
        let emptyTiles = [];
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                if (grid[i][j] === 0) {
                    emptyTiles.push({ x: i, y: j });
                }
            }
        }
        if (emptyTiles.length > 0) {
            const { x, y } = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
            grid[x][y] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    // Update the display
    function updateDisplay() {
        const tiles = document.querySelectorAll('.tile');
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                const tile = tiles[i * gridSize + j];
                tile.textContent = grid[i][j] === 0 ? '' : grid[i][j];
                tile.style.backgroundColor = getTileColor(grid[i][j]);
            }
        }
        scoreDisplay.textContent = score;
    }

    // Get color for tile
    function getTileColor(value) {
        switch (value) {
            case 2: return '#eee4da';
            case 4: return '#ede0c8';
            case 8: return '#f2b179';
            case 16: return '#f59563';
            case 32: return '#f67c5f';
            case 64: return '#f65e3b';
            case 128: return '#edcf72';
            case 256: return '#edcc61';
            case 512: return '#edc850';
            case 1024: return '#edc53f';
            default: return '#ccc0b3';
        }
    }

    // Handle keyboard input
    document.addEventListener('keydown', (e) => {
        let moved = false;
        switch (e.key) {
            case 'ArrowUp':
                moved = moveUp();
                break;
            case 'ArrowDown':
                moved = moveDown();
                break;
            case 'ArrowLeft':
                moved = moveLeft();
                break;
            case 'ArrowRight':
                moved = moveRight();
                break;
        }
        if (moved) {
            addRandomTile();
            updateDisplay();
            checkGameOver();
        }
    });

    // Move functions
    function moveUp() {
        let moved = false;
        for (let j = 0; j < gridSize; j++) {
            for (let i = 1; i < gridSize; i++) {
                if (grid[i][j] !== 0) {
                    let k = i;
                    while (k > 0 && grid[k - 1][j] === 0) {
                        grid[k - 1][j] = grid[k][j];
                        grid[k][j] = 0;
                        k--;
                        moved = true;
                    }
                    if (k > 0 && grid[k - 1][j] === grid[k][j]) {
                        grid[k - 1][j] *= 2;
                        score += grid[k-1][j];
                        grid[k][j] = 0;
                        moved = true;
                    }
                }
            }
        }
        return moved;
    }

    function moveDown() {
        let moved = false;
        for (let j = 0; j < gridSize; j++) {
            for (let i = gridSize - 2; i >= 0; i--) {
                if (grid[i][j] !== 0) {
                    let k = i;
                    while (k < gridSize - 1 && grid[k + 1][j] === 0) {
                        grid[k + 1][j] = grid[k][j];
                        grid[k][j] = 0;
                        k++;
                        moved = true;
                    }
                    if (k < gridSize - 1 && grid[k + 1][j] === grid[k][j]) {
                        grid[k + 1][j] *= 2;
                        score += grid[k+1][j];
                        grid[k][j] = 0;
                        moved = true;
                    }
                }
            }
        }
        return moved;
    }

    function moveLeft() {
        let moved = false;
        for (let i = 0; i < gridSize; i++) {
            for (let j = 1; j < gridSize; j++) {
                if (grid[i][j] !== 0) {
                    let k = j;
                    while (k > 0 && grid[i][k - 1] === 0) {
                        grid[i][k - 1] = grid[i][k];
                        grid[i][k] = 0;
                        k--;
                        moved = true;
                    }
                    if (k > 0 && grid[i][k - 1] === grid[i][k]) {
                        grid[i][k - 1] *= 2;
                        score += grid[i][k-1];
                        grid[i][k] = 0;
                        moved = true;
                    }
                }
            }
        }
        return moved;
    }

    function moveRight() {
        let moved = false;
        for (let i = 0; i < gridSize; i++) {
            for (let j = gridSize - 2; j >= 0; j--) {
                if (grid[i][j] !== 0) {
                    let k = j;
                    while (k < gridSize - 1 && grid[i][k + 1] === 0) {
                        grid[i][k + 1] = grid[i][k];
                        grid[i][k] = 0;
                        k++;
                        moved = true;
                    }
                    if (k < gridSize - 1 && grid[i][k + 1] === grid[i][k]) {
                        grid[i][k + 1] *= 2;
                        score += grid[i][k+1];
                        grid[i][k] = 0;
                        moved = true;
                    }
                }
            }
        }
        return moved;
    }

    function checkGameOver() {
        // Check for empty cells
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                if (grid[i][j] === 0) {
                    return; // Not game over
                }
            }
        }

        // Check for possible merges
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                if (j < gridSize - 1 && grid[i][j] === grid[i][j + 1]) {
                    return; // Not game over
                }
                if (i < gridSize - 1 && grid[i][j] === grid[i + 1][j]) {
                    return; // Not game over
                }
            }
        }

        // If no empty cells and no possible merges, game over
        gameOverMessage.style.display = 'flex';
    }

    function restartGame() {
        score = 0;
        initializeGrid();
        addRandomTile();
        addRandomTile();
        updateDisplay();
        gameOverMessage.style.display = 'none';
    }

    restartButton.addEventListener('click', restartGame);
    tryAgainButton.addEventListener('click', restartGame);

    initializeGrid();
    createBoard();
});