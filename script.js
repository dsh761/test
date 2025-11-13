document.addEventListener('DOMContentLoaded', () => {
    const gridDisplay = document.querySelector('.grid');
    const scoreDisplay = document.getElementById('score');
    const gameOverDisplay = document.querySelector('.game-over');
    const restartButton = document.getElementById('restart-button');
    const resetButton = document.getElementById('reset-button');
    const size = 4;
    let grid = [];
    let score = 0;

    // Game initialization
    function init() {
        // Create the grid cells
        for (let i = 0; i < size * size; i++) {
            const cell = document.createElement('div');
            cell.classList.add('grid-cell');
            gridDisplay.appendChild(cell);
        }
        resetGame();
    }

    // Reset the game
    function resetGame() {
        grid = Array(size * size).fill(0);
        score = 0;
        scoreDisplay.textContent = score;
        gameOverDisplay.style.display = 'none';
        generateNumber();
        generateNumber();
        draw();
    }

    // Draw the grid
    function draw() {
        // Remove existing tiles
        const existingTiles = document.querySelectorAll('.tile');
        existingTiles.forEach(tile => tile.remove());

        grid.forEach((value, i) => {
            if (value !== 0) {
                const tile = document.createElement('div');
                tile.classList.add('tile');
                tile.textContent = value;
                tile.style.backgroundColor = getTileColor(value);
                const x = i % size;
                const y = Math.floor(i / size);
                tile.style.left = `${x * 85 + 15}px`;
                tile.style.top = `${y * 85 + 15}px`;
                gridDisplay.appendChild(tile);
            }
        });
    }

    // Generate a new number (2 or 4) in a random empty cell
    function generateNumber() {
        let emptyCells = [];
        grid.forEach((value, i) => {
            if (value === 0) {
                emptyCells.push(i);
            }
        });

        if (emptyCells.length > 0) {
            const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            grid[randomIndex] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    // Get tile color based on its value
    function getTileColor(value) {
        const colors = {
            2: '#eee4da',
            4: '#ede0c8',
            8: '#f2b179',
            16: '#f59563',
            32: '#f67c5f',
            64: '#f65e3b',
            128: '#edcf72',
            256: '#edcc61',
            512: '#edc850',
            1024: '#edc53f',
        };
        return colors[value] || '#3c3a32';
    }

    // Move functions
    function move(direction) {
        let moved = false;
        let tempGrid = [];

        if (direction === 'left' || direction === 'right') {
            for (let i = 0; i < size; i++) {
                const row = grid.slice(i * size, i * size + size);
                const newRow = transform(row, direction);
                tempGrid.push(...newRow);
                if (JSON.stringify(row) !== JSON.stringify(newRow)) {
                    moved = true;
                }
            }
        } else { // up or down
            for (let i = 0; i < size; i++) {
                const col = [];
                for (let j = 0; j < size; j++) {
                    col.push(grid[i + j * size]);
                }
                const newCol = transform(col, direction);
                for (let j = 0; j < size; j++) {
                    if (!tempGrid[i + j * size]) {
                        tempGrid[i + j * size] = 0; // Initialize if not present
                    }
                    tempGrid[i + j * size] = newCol[j];
                }
                if (JSON.stringify(col) !== JSON.stringify(newCol)) {
                    moved = true;
                }
            }
        }
        grid = tempGrid;
        if (moved) {
            generateNumber();
            draw();
            checkGameOver();
        }
    }

    function transform(line, direction) {
        let newLine = line.filter(cell => cell !== 0);
        if (direction === 'left' || direction === 'up') {
            for (let i = 0; i < newLine.length - 1; i++) {
                if (newLine[i] === newLine[i + 1]) {
                    newLine[i] *= 2;
                    score += newLine[i];
                    newLine.splice(i + 1, 1);
                }
            }
        } else { // right or down
            for (let i = newLine.length - 1; i > 0; i--) {
                if (newLine[i] === newLine[i - 1]) {
                    newLine[i] *= 2;
                    score += newLine[i];
                    newLine.splice(i - 1, 1);
                    i--; // Skip the next element
                }
            }
        }
        while (newLine.length < size) {
            if (direction === 'left' || direction === 'up') {
                newLine.push(0);
            } else {
                newLine.unshift(0);
            }
        }
        scoreDisplay.textContent = score;
        return newLine;
    }


    // Check for game over
    function checkGameOver() {
        let isGameOver = true;
        // Check for empty cells
        if (grid.includes(0)) {
            isGameOver = false;
        }

        // Check for possible merges
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                const current = grid[i * size + j];
                // Check right
                if (j < size - 1 && current === grid[i * size + j + 1]) {
                    isGameOver = false;
                }
                // Check down
                if (i < size - 1 && current === grid[(i + 1) * size + j]) {
                    isGameOver = false;
                }
            }
        }

        if (isGameOver) {
            gameOverDisplay.style.display = 'flex';
        }
    }

    // Keyboard controls
    document.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowUp') {
            move('up');
        } else if (e.key === 'ArrowDown') {
            move('down');
        } else if (e.key === 'ArrowLeft') {
            move('left');
        } else if (e.key === 'ArrowRight') {
            move('right');
        }
    });

    // Button controls
    restartButton.addEventListener('click', resetGame);
    resetButton.addEventListener('click', resetGame);


    init();
});