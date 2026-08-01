// Grid configuration
const ROWS = 20;
const COLS = 40;
let START_ROW = 9;
let START_COL = 8;
let END_ROW = 9;
let END_COL = 31;

let grid = [];
let isDrawing = false;
let drawMode = null; // 'wall', 'erase', 'start', 'end'
let isVisualizing = false;

// Statistics elements
const statAlgo = document.getElementById('stat-algo');
const statVisited = document.getElementById('stat-visited');
const statLength = document.getElementById('stat-length');
const statTime = document.getElementById('stat-time');

// Initialize grid
function initGrid() {
    const gridDom = document.getElementById('grid');
    gridDom.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;
    gridDom.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
    gridDom.innerHTML = '';
    grid = [];

    for (let r = 0; r < ROWS; r++) {
        const row = [];
        for (let c = 0; c < COLS; c++) {
            const node = {
                r,
                c,
                isStart: r === START_ROW && c === START_COL,
                isEnd: r === END_ROW && c === END_COL,
                isWall: false,
                isVisited: false,
                parent: null,
                g: Infinity,
                h: Infinity,
                f: Infinity
            };
            row.push(node);

            const cell = document.createElement('div');
            cell.id = `node-${r}-${c}`;
            cell.className = 'node';
            if (node.isStart) cell.classList.add('node-start');
            if (node.isEnd) cell.classList.add('node-end');

            // Mouse events
            cell.addEventListener('mousedown', (e) => handleMouseDown(r, c, e));
            cell.addEventListener('mouseenter', () => handleMouseEnter(r, c));
            
            gridDom.appendChild(cell);
        }
        grid.push(row);
    }
}

document.addEventListener('mouseup', () => {
    isDrawing = false;
    drawMode = null;
});

function handleMouseDown(r, c, e) {
    if (isVisualizing) return;
    e.preventDefault();
    isDrawing = true;
    const node = grid[r][c];
    if (node.isStart) {
        drawMode = 'start';
    } else if (node.isEnd) {
        drawMode = 'end';
    } else if (node.isWall) {
        drawMode = 'erase';
        toggleWall(r, c, false);
    } else {
        drawMode = 'wall';
        toggleWall(r, c, true);
    }
}

function handleMouseEnter(r, c) {
    if (!isDrawing || isVisualizing) return;
    const node = grid[r][c];

    if (drawMode === 'start') {
        if (!node.isEnd && !node.isWall) {
            updateStartNode(r, c);
        }
    } else if (drawMode === 'end') {
        if (!node.isStart && !node.isWall) {
            updateEndNode(r, c);
        }
    } else if (drawMode === 'wall') {
        if (!node.isStart && !node.isEnd) {
            toggleWall(r, c, true);
        }
    } else if (drawMode === 'erase') {
        if (!node.isStart && !node.isEnd) {
            toggleWall(r, c, false);
        }
    }
}

function toggleWall(r, c, setWall) {
    grid[r][c].isWall = setWall;
    const cell = document.getElementById(`node-${r}-${c}`);
    if (setWall) {
        cell.classList.add('node-wall');
    } else {
        cell.classList.remove('node-wall');
    }
}

function updateStartNode(r, c) {
    const oldCell = document.getElementById(`node-${START_ROW}-${START_COL}`);
    oldCell.classList.remove('node-start');
    grid[START_ROW][START_COL].isStart = false;

    START_ROW = r;
    START_COL = c;
    grid[r][c].isStart = true;
    const newCell = document.getElementById(`node-${r}-${c}`);
    newCell.classList.add('node-start');
}

function updateEndNode(r, c) {
    const oldCell = document.getElementById(`node-${END_ROW}-${END_COL}`);
    oldCell.classList.remove('node-end');
    grid[END_ROW][END_COL].isEnd = false;

    END_ROW = r;
    END_COL = c;
    grid[r][c].isEnd = true;
    const newCell = document.getElementById(`node-${r}-${c}`);
    newCell.classList.add('node-end');
}

// Helpers
function getNeighbors(node) {
    const neighbors = [];
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dr, dc] of dirs) {
        const nr = node.r + dr;
        const nc = node.c + dc;
        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
            neighbors.push(grid[nr][nc]);
        }
    }
    return neighbors;
}

// Algorithms
function runBFS() {
    const start = grid[START_ROW][START_COL];
    const queue = [start];
    const visitedInOrder = [];
    
    start.isVisited = true;
    
    while (queue.length > 0) {
        const curr = queue.shift();
        visitedInOrder.push(curr);
        
        if (curr.isEnd) break;
        
        for (const neighbor of getNeighbors(curr)) {
            if (!neighbor.isVisited && !neighbor.isWall) {
                neighbor.isVisited = true;
                neighbor.parent = curr;
                queue.push(neighbor);
            }
        }
    }
    return visitedInOrder;
}

function runDFS() {
    const start = grid[START_ROW][START_COL];
    const stack = [start];
    const visitedInOrder = [];
    const visitedSet = new Set();
    
    while (stack.length > 0) {
        const curr = stack.pop();
        if (visitedSet.has(curr) || curr.isWall) continue;
        
        visitedSet.add(curr);
        visitedInOrder.push(curr);
        
        if (curr.isEnd) break;
        
        for (const neighbor of getNeighbors(curr)) {
            if (!visitedSet.has(neighbor) && !neighbor.isWall) {
                neighbor.parent = curr;
                stack.push(neighbor);
            }
        }
    }
    return visitedInOrder;
}

function runDijkstra() {
    const start = grid[START_ROW][START_COL];
    start.g = 0;
    const unvisited = [];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            unvisited.push(grid[r][c]);
        }
    }
    const visitedInOrder = [];

    while (unvisited.length > 0) {
        unvisited.sort((a, b) => a.g - b.g);
        const curr = unvisited.shift();
        
        if (curr.isWall) continue;
        if (curr.g === Infinity) break;
        
        curr.isVisited = true;
        visitedInOrder.push(curr);
        
        if (curr.isEnd) break;
        
        for (const neighbor of getNeighbors(curr)) {
            if (!neighbor.isVisited && !neighbor.isWall) {
                const alt = curr.g + 1;
                if (alt < neighbor.g) {
                    neighbor.g = alt;
                    neighbor.parent = curr;
                }
            }
        }
    }
    return visitedInOrder;
}

function runAStar() {
    const start = grid[START_ROW][START_COL];
    const end = grid[END_ROW][END_COL];
    
    start.g = 0;
    start.h = Math.abs(start.r - end.r) + Math.abs(start.c - end.c);
    start.f = start.g + start.h;
    
    const openSet = [start];
    const visitedInOrder = [];
    const openSetCheck = new Set([start]);
    
    while (openSet.length > 0) {
        openSet.sort((a, b) => a.f - b.f);
        const curr = openSet.shift();
        openSetCheck.delete(curr);
        
        if (curr.isWall) continue;
        
        curr.isVisited = true;
        visitedInOrder.push(curr);
        
        if (curr.isEnd) break;
        
        for (const neighbor of getNeighbors(curr)) {
            if (neighbor.isWall) continue;
            
            const tentativeG = curr.g + 1;
            if (tentativeG < neighbor.g) {
                neighbor.parent = curr;
                neighbor.g = tentativeG;
                neighbor.h = Math.abs(neighbor.r - end.r) + Math.abs(neighbor.c - end.c);
                neighbor.f = neighbor.g + neighbor.h;
                
                if (!openSetCheck.has(neighbor)) {
                    openSet.push(neighbor);
                    openSetCheck.add(neighbor);
                }
            }
        }
    }
    return visitedInOrder;
}

// Generate path array
function getPath() {
    const path = [];
    let curr = grid[END_ROW][END_COL].parent;
    while (curr && !curr.isStart) {
        path.unshift(curr);
        curr = curr.parent;
    }
    return path;
}

// Animation
function animate(visitedInOrder, path, speed) {
    isVisualizing = true;
    let delay = 10;
    if (speed === 'medium') delay = 25;
    if (speed === 'slow') delay = 50;

    let i = 0;
    function step() {
        if (i < visitedInOrder.length) {
            const node = visitedInOrder[i];
            if (!node.isStart && !node.isEnd) {
                const cell = document.getElementById(`node-${node.r}-${node.c}`);
                cell.classList.add('node-visited');
            }
            i++;
            setTimeout(step, delay);
        } else {
            animatePath(path);
        }
    }
    step();
}

function animatePath(path) {
    let i = 0;
    function step() {
        if (i < path.length) {
            const node = path[i];
            const cell = document.getElementById(`node-${node.r}-${node.c}`);
            cell.classList.remove('node-visited');
            cell.classList.add('node-path');
            i++;
            setTimeout(step, 30);
        } else {
            isVisualizing = false;
            statLength.innerText = path.length + (grid[END_ROW][END_COL].parent ? 2 : 0);
        }
    }
    step();
}

// Clears
function clearPath() {
    if (isVisualizing) return;
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const node = grid[r][c];
            node.isVisited = false;
            node.parent = null;
            node.g = Infinity;
            node.h = Infinity;
            node.f = Infinity;
            
            const cell = document.getElementById(`node-${r}-${c}`);
            cell.classList.remove('node-visited', 'node-path');
        }
    }
    statVisited.innerText = '0';
    statLength.innerText = '0';
    statTime.innerText = '0 ms';
}

function clearWalls() {
    if (isVisualizing) return;
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            grid[r][c].isWall = false;
            const cell = document.getElementById(`node-${r}-${c}`);
            cell.classList.remove('node-wall');
        }
    }
}

function resetGrid() {
    if (isVisualizing) return;
    clearWalls();
    clearPath();
    updateStartNode(9, 8);
    updateEndNode(9, 31);
}

// Maze Generation
function generateMaze() {
    if (isVisualizing) return;
    clearWalls();
    clearPath();
    const type = document.getElementById('maze-select').value;
    
    if (type === 'random') {
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c].isStart || grid[r][c].isEnd) continue;
                if (Math.random() < 0.28) {
                    toggleWall(r, c, true);
                }
            }
        }
    } else if (type === 'recursive') {
        // Border Walls
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1) {
                    if (!grid[r][c].isStart && !grid[r][c].isEnd) {
                        toggleWall(r, c, true);
                    }
                }
            }
        }
        divide(1, ROWS - 2, 1, COLS - 2, 'horizontal');
    }
}

function divide(rStart, rEnd, cStart, cEnd, orientation) {
    if (rEnd < rStart || cEnd < cStart) return;
    
    if (orientation === 'horizontal') {
        const possibleRows = [];
        for (let r = rStart + 1; r < rEnd; r += 2) possibleRows.push(r);
        const possibleCols = [];
        for (let c = cStart; c <= cEnd; c += 2) possibleCols.push(c);
        
        if (possibleRows.length === 0 || possibleCols.length === 0) return;
        
        const wallRow = possibleRows[Math.floor(Math.random() * possibleRows.length)];
        const passageCol = possibleCols[Math.floor(Math.random() * possibleCols.length)];
        
        for (let c = cStart; c <= cEnd; c++) {
            if (c !== passageCol && !grid[wallRow][c].isStart && !grid[wallRow][c].isEnd) {
                toggleWall(wallRow, c, true);
            }
        }
        
        divide(rStart, wallRow - 1, cStart, cEnd, 'vertical');
        divide(wallRow + 1, rEnd, cStart, cEnd, 'vertical');
    } else {
        const possibleCols = [];
        for (let c = cStart + 1; c < cEnd; c += 2) possibleCols.push(c);
        const possibleRows = [];
        for (let r = rStart; r <= rEnd; r += 2) possibleRows.push(r);
        
        if (possibleCols.length === 0 || possibleRows.length === 0) return;
        
        const wallCol = possibleCols[Math.floor(Math.random() * possibleCols.length)];
        const passageRow = possibleRows[Math.floor(Math.random() * possibleRows.length)];
        
        for (let r = rStart; r <= rEnd; r++) {
            if (r !== passageRow && !grid[r][wallCol].isStart && !grid[r][wallCol].isEnd) {
                toggleWall(r, wallCol, true);
            }
        }
        
        divide(rStart, rEnd, cStart, wallCol - 1, 'horizontal');
        divide(rStart, rEnd, wallCol + 1, cEnd, 'horizontal');
    }
}

// Visualize Trigger
function handleVisualize() {
    if (isVisualizing) return;
    clearPath();
    
    const algo = document.getElementById('algo-select').value;
    const speed = document.getElementById('speed-select').value;
    statAlgo.innerText = document.getElementById('algo-select').options[document.getElementById('algo-select').selectedIndex].text;

    const t0 = performance.now();
    let visited = [];
    if (algo === 'bfs') visited = runBFS();
    else if (algo === 'dfs') visited = runDFS();
    else if (algo === 'dijkstra') visited = runDijkstra();
    else if (algo === 'astar') visited = runAStar();
    const t1 = performance.now();

    statTime.innerText = `${(t1 - t0).toFixed(1)} ms`;
    statVisited.innerText = visited.length;

    const path = getPath();
    animate(visited, path, speed);
}

// Button Events
document.getElementById('btn-visualize').addEventListener('click', handleVisualize);
document.getElementById('btn-maze').addEventListener('click', generateMaze);
document.getElementById('btn-clear-path').addEventListener('click', clearPath);
document.getElementById('btn-clear-walls').addEventListener('click', clearWalls);
document.getElementById('btn-reset').addEventListener('click', resetGrid);

// Run initialization
initGrid();
