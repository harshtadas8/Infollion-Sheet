// src/engine/graph.js

/**
 * Performs a topological sort using DFS on the dependents graph.
 * Returns the exact order cells must be recalculated, and detects cycles.
 */
export const getRecalculationOrder = (startNodeId, cellsState) => {
  const order = [];
  const visited = new Set();
  const visiting = new Set(); // Tracks the current recursion stack

  const dfs = (nodeId) => {
    if (visiting.has(nodeId)) {
      throw new Error("Cycle detected"); // A cell depends on itself!
    }
    if (visited.has(nodeId)) {
      return; // Already processed this node
    }

    visiting.add(nodeId);

    const cell = cellsState[nodeId];
    if (cell && cell.dependents) {
      // Traverse all cells that depend on this one
      cell.dependents.forEach((depId) => {
        dfs(depId);
      });
    }

    visiting.delete(nodeId);
    visited.add(nodeId);
    
    // In a standard topological sort for dependents, the deepest dependent
    // finishes first. We want to evaluate the source first, so we will 
    // reverse the array at the end.
    order.push(nodeId);
  };

  try {
    dfs(startNodeId);
    // Reverse the order so the start node evaluates first, then its direct children, etc.
    return { order: order.reverse(), hasCycle: false };
  } catch (error) {
    return { order: [], hasCycle: true };
  }
};