# Dawn Pathfinding Visualizer - Documentation

This project is a lightweight, responsive, frontend-only **Pathfinding Visualizer** implemented with vanilla HTML, CSS, and JavaScript.

---

## 1. Project Architecture

The application is structured into a clean three-file architecture to keep maintenance simple:
- **`index.html`**: Defines the structural layout, controlling panels, legends, stats, and the grid mount point.
- **`style.css`**: Formats the visual elements into a pastel *dawn/cloudy* theme. It leverages CSS Grid for grid layouts and hardware-accelerated animations for fluid node state transitions.
- **`script.js`**: Contains the state management, grid rendering, mouse/drag event handlers, search algorithms, maze generators, and asynchronous timers for rendering search steps step-by-step.

---

## 2. Algorithms & Data Structures

All algorithms run over a 2D grid where each cell is represented as a node object:
```javascript
{
    r, c,            // Coordinates
    isStart, isEnd,  // Roles
    isWall, isVisited,
    parent,          // Pointer to previous node for backtracking
    g, h, f          // Metrics used by Dijkstra and A*
}
```

### Breadth-First Search (BFS)
- **Concept**: Explores nodes layer-by-layer starting from the origin.
- **Data Structure**: Queue (First-In, First-Out).
- **Complexity**: Time: \(O(V + E)\), Space: \(O(V)\).
- **Shortest Path**: Guaranteed.

### Depth-First Search (DFS)
- **Concept**: Explores as deep as possible along each branch before backtracking.
- **Data Structure**: Stack (Last-In, First-Out).
- **Complexity**: Time: \(O(V + E)\), Space: \(O(V)\).
- **Shortest Path**: Not guaranteed.

### Dijkstra's Algorithm
- **Concept**: Finds the shortest paths from the source to all other nodes in a weighted graph. (All edge weights are \(1\) in this grid layout).
- **Data Structure**: Array list serving as a Min-Priority Queue, sorted on `g` (distance from start).
- **Complexity**: Time: \(O(V^2)\) due to linear scans, optimized for visual grids without the token overhead of a binary heap.
- **Shortest Path**: Guaranteed.

### A* Search
- **Concept**: Uses heuristics to guide the search towards the end node, minimizing explored nodes.
- **Heuristic**: Manhattan Distance: \(h = |r_1 - r_2| + |c_1 - c_2|\).
- **Data Structure**: Array list serving as a Priority Queue, sorted on \(f = g + h\).
- **Complexity**: Time: \(O(V^2)\), Space: \(O(V)\).
- **Shortest Path**: Guaranteed.

---

## 3. Core Features
1. **Interactive Grid Painting**: Single click or drag to draw and erase walls. Start/End markers can be picked up and relocated.
2. **Procedural Mazes**: 
   - **Random Maze**: Assigns wall attributes randomly to a portion of the grid.
   - **Recursive Division**: Generates clean, grid-aligned maze structures using division lines.
3. **Control Adjustments**: Adjustable speeds (Fast, Medium, Slow) to view the node discovery flow.
4. **Live Statistics**: Updates execution metrics (nodes visited, path length, algorithm runtime) on execution finish.
