document.addEventListener('DOMContentLoaded', () => {
    const gridDisplay = document.querySelector('.grid');
    const scoreDisplay = document.getElementById('score');
    const tileContainer = document.querySelector('.tile-container');
    const newGameButton = document.getElementById('new-game-button');
    const gridSize = 4;
    let grid = [];
    let score = 0;

    // Create the game board
    function createBoard() {
        for (let i = 0; i < gridSize * gridSize; i++) {
            const cell = document.createElement('div');
            cell.classList.add('grid-cell');
            gridDisplay.appendChild(cell);
        }
        grid = Array(gridSize).fill(null).map(() => Array(gridSize).fill(0));
        addRandomTile();
        addRandomTile();
        updateDisplay();
    }

    // Add a random tile (2 or 4) to an empty cell
    function addRandomTile() {
        let emptyCells = [];
        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                if (grid[r][c] === 0) {
                    emptyCells.push({ r, c });
                }
            }
        }
        if (emptyCells.length > 0) {
            const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            grid[r][c] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    // Update the display with the current grid state
    function updateDisplay() {
        tileContainer.innerHTML = '';
        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                if (grid[r][c] !== 0) {
                    const tile = document.createElement('div');
                    tile.classList.add('tile', `tile-${grid[r][c]}`);
                    tile.style.top = `${r * (106.25 + 15) + 15}px`;
                    tile.style.left = `${c * (106.25 + 15) + 15}px`;
                    tile.textContent = grid[r][c];
                    tileContainer.appendChild(tile);
                }
            }
        }
        scoreDisplay.textContent = score;
    }

    // Handle key presses for tile movement
    function move(direction) {
        let moved = false;
        let newGrid = JSON.parse(JSON.stringify(grid));

        if (direction === 'ArrowUp' || direction === 'ArrowDown') {
            for (let c = 0; c < gridSize; c++) {
                const column = newGrid.map(row => row[c]);
                const newColumn = transform(column, direction === 'ArrowUp');
                for (let r = 0; r < gridSize; r++) {
                    if (newGrid[r][c] !== newColumn[r]) moved = true;
                    newGrid[r][c] = newColumn[r];
                }
            }
        } else if (direction === 'ArrowLeft' || direction === 'ArrowRight') {
            for (let r = 0; r < gridSize; r++) {
                const row = newGrid[r];
                const newRow = transform(row, direction === 'ArrowLeft');
                if (newGrid[r].join(',') !== newRow.join(',')) moved = true;
                newGrid[r] = newRow;
            }
        }

        if (moved) {
            grid = newGrid;
            addRandomTile();
            updateDisplay();
            checkGameOver();
        }
    }

    function transform(line, isMovingTowardsStart) {
        let newLine = line.filter(cell => cell !== 0);
        if (!isMovingTowardsStart) newLine.reverse();

        for (let i = 0; i < newLine.length - 1; i++) {
            if (newLine[i] === newLine[i + 1]) {
                newLine[i] *= 2;
                score += newLine[i];
                newLine.splice(i + 1, 1);
            }
        }

        while (newLine.length < gridSize) {
            newLine.push(0);
        }

        if (!isMovingTowardsStart) newLine.reverse();
        return newLine;
    }

    function canMove(grid) {
        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                if (grid[r][c] === 0) return true;
                if (r < gridSize - 1 && grid[r][c] === grid[r + 1][c]) return true;
                if (c < gridSize - 1 && grid[r][c] === grid[r][c + 1]) return true;
            }
        }
        return false;
    }

    // Check for game over
    function checkGameOver() {
        if (!canMove(grid)) {
            alert('Game Over!');
        }
    }

    // Start a new game
    function newGame() {
        score = 0;
        createBoard();
    }

    document.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            move(e.key);
        }
    });

    newGameButton.addEventListener('click', newGame);

    createBoard();
});
