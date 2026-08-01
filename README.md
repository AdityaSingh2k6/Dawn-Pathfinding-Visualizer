# Dawn-Pathfinding-Visualizer
# **Project Report**

## **Dawn Pathfinding Visualizer**

### **A Web-Based Interactive Pathfinding Algorithm Simulator**

---

# 1. Introduction

The **Dawn Pathfinding Visualizer** is a lightweight, responsive, frontend-only web application developed using **HTML, CSS, and JavaScript**. The primary objective of this project is to demonstrate and compare the working principles of popular graph search and pathfinding algorithms through an interactive visual interface. The application enables users to create custom environments, generate mazes, execute multiple algorithms, and observe each algorithm's behavior in real time. The implementation follows a simple three-file architecture consisting of `index.html`, `style.css`, and `script.js`, making the project easy to understand, maintain, and extend.

Pathfinding algorithms play an essential role in computer science and are widely used in applications such as navigation systems, robotics, artificial intelligence, network routing, and video game development. Although these algorithms are often taught theoretically, visualizing their execution greatly improves conceptual understanding by showing how nodes are explored, how decisions are made, and how the shortest path is determined.

---

# 2. Objectives

The major objectives of this project are:

* To provide an interactive platform for learning pathfinding algorithms.
* To visualize algorithm execution step by step.
* To compare the efficiency and behavior of multiple algorithms.
* To demonstrate the effect of obstacles and maze structures on pathfinding.
* To present execution statistics such as visited nodes, runtime, and path length.
* To build a responsive web application using only frontend technologies.

---

# 3. Problem Statement

Understanding graph traversal and shortest path algorithms through textbooks alone can be difficult because the internal working of these algorithms is not directly visible. Students often struggle to understand how nodes are explored, why different algorithms produce different paths, and how algorithm efficiency varies.

This project addresses this challenge by providing an interactive visualization where users can place obstacles, modify the environment, execute different algorithms, and immediately observe the exploration process and resulting paths.

---

# 4. Technologies Used

| Technology       | Purpose                                                                  |
| ---------------- | ------------------------------------------------------------------------ |
| HTML5            | Application structure and user interface                                 |
| CSS3             | Styling, responsive layout, animations, and visual themes                |
| JavaScript (ES6) | Algorithm implementation, grid management, event handling, and animation |

The application is completely frontend-based and requires no server or database, allowing it to run directly in any modern web browser.

---

# 5. System Architecture

The project follows a clean three-file architecture:

### index.html

Defines the application's structural components, including the control panel, statistics panel, legend, and grid container.

### style.css

Provides the visual appearance of the application using CSS Grid layouts, responsive design principles, hardware-accelerated transitions, and a pastel "dawn/cloudy" theme.

### script.js

Contains the complete application logic including:

* Grid generation
* State management
* Mouse interactions
* Drag-and-drop functionality
* Search algorithms
* Maze generation
* Animation timing
* Statistics calculation

This separation of responsibilities improves readability, maintainability, and future scalability.

---

# 6. Data Structures Used

Every cell of the grid is represented as a node object containing:

* Row and column coordinates
* Start/end node information
* Wall status
* Visited status
* Parent node reference
* Cost values (`g`, `h`, and `f`) used during pathfinding

The parent reference enables reconstruction of the final shortest path after the destination has been reached, while the cost values are essential for Dijkstra's and A* algorithms.

---

# 7. Algorithms Implemented

## 7.1 Breadth-First Search (BFS)

Breadth-First Search explores the graph level by level. Beginning from the start node, it visits every neighboring node before moving deeper into the graph.

**Working Principle**

* Uses a Queue (FIFO).
* Expands all immediate neighbors first.
* Continues until the destination is found.

**Advantages**

* Always finds the shortest path in an unweighted graph.
* Easy to understand and implement.

**Complexity**

* Time Complexity: **O(V + E)**
* Space Complexity: **O(V)**

---

## 7.2 Depth-First Search (DFS)

Depth-First Search explores one path completely before backtracking to explore alternative paths.

**Working Principle**

* Uses a Stack (LIFO).
* Moves as deep as possible.
* Backtracks when no further path exists.

**Advantages**

* Lower memory usage in some scenarios.
* Useful for maze exploration and graph traversal.

**Limitation**

* Does not guarantee the shortest path.

**Complexity**

* Time Complexity: **O(V + E)**
* Space Complexity: **O(V)**

---

## 7.3 Dijkstra's Algorithm

Dijkstra's algorithm computes the shortest distance from the source node to every reachable node.

In this project, every edge has an equal weight of 1, simplifying calculations while still demonstrating the algorithm's behavior.

The implementation uses an array-based priority queue instead of a binary heap to keep the code simple and lightweight for educational visualization.

**Advantages**

* Always produces the shortest path.
* Works for weighted graphs with non-negative edge weights.

**Complexity**

* Time Complexity: **O(V²)**
* Space Complexity: **O(V)**

---

## 7.4 A* Search Algorithm

A* is an informed search algorithm that combines the shortest known distance with a heuristic estimate to guide the search toward the destination.

The heuristic used is the **Manhattan Distance**:

**h = |x₁ − x₂| + |y₁ − y₂|**

This heuristic reduces unnecessary exploration and generally allows A* to reach the destination faster than Dijkstra's algorithm while still guaranteeing the shortest path for this grid.

**Advantages**

* Faster than uninformed searches in many cases.
* Explores fewer nodes.
* Guarantees the shortest path under the implemented conditions.

**Complexity**

* Time Complexity: **O(V²)**
* Space Complexity: **O(V)**

---

# 8. Features

The project provides several interactive features that improve learning and usability:

### Interactive Grid

Users can:

* Draw walls
* Remove walls
* Drag the start node
* Drag the destination node

This allows testing algorithms under different scenarios.

### Maze Generation

Two procedural maze generators are included:

**Random Maze**

Randomly places walls across the grid to generate unpredictable environments.

**Recursive Division**

Creates structured maze layouts by recursively dividing the grid with walls and openings.

### Adjustable Speed

Users can visualize algorithms at different speeds:

* Fast
* Medium
* Slow

This helps both beginners and advanced users observe algorithm execution comfortably.

### Live Statistics

After execution, the application displays:

* Number of visited nodes
* Length of the final path
* Execution runtime

These statistics help compare the performance of different algorithms.

---

# 9. Applications

Pathfinding algorithms are widely used in:

* GPS navigation systems
* Google Maps and route planning
* Robotics and autonomous vehicles
* Artificial Intelligence
* Video game character movement
* Network packet routing
* Warehouse automation
* Drone navigation

---

# 10. Advantages

* Easy to understand through visualization.
* Interactive user interface.
* Responsive web application.
* No installation required.
* Runs entirely inside a web browser.
* Educational and beginner-friendly.
* Simple architecture makes future enhancements straightforward.

---

# 11. Limitations

* The current implementation is frontend-only.
* Dijkstra's algorithm uses a simple array-based priority queue rather than a binary heap, prioritizing implementation simplicity over asymptotic efficiency.
* Only four pathfinding algorithms are implemented.
* Edge weights are fixed, so weighted terrain is not currently supported.

---

# 12. Future Scope

Possible future enhancements include:

* Greedy Best-First Search
* Bidirectional Search
* Bellman-Ford Algorithm
* Weighted terrain
* Diagonal movement
* Multiple checkpoints
* Save and load custom mazes
* Import/export grid layouts
* Theme customization
* Step-by-step debugging mode
* Pause, resume, and replay controls
* Mobile gesture support

---

# 13. Conclusion

The Dawn Pathfinding Visualizer successfully demonstrates the behavior of four widely used pathfinding algorithms through an intuitive and interactive interface. By combining algorithm visualization, maze generation, live statistics, and responsive design, the project transforms abstract graph traversal concepts into an engaging learning experience.

Beyond its educational value, the project showcases practical frontend development skills, event-driven programming, animation techniques, and algorithm implementation using only HTML, CSS, and JavaScript. The modular architecture also provides a strong foundation for future enhancements, making it suitable as both a learning tool and a portfolio project.
