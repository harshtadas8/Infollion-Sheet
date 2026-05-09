// src/engine/parser.js

/**
 * Helper to generate an array of cell IDs between a start and end point.
 * Example: getCellsInRange("A1", "B2") -> ["A1", "A2", "B1", "B2"]
 */
export const getCellsInRange = (start, end) => {
  const startColCode = start.match(/[A-Z]+/)[0].charCodeAt(0);
  const startRow = parseInt(start.match(/[0-9]+/)[0], 10);
  const endColCode = end.match(/[A-Z]+/)[0].charCodeAt(0);
  const endRow = parseInt(end.match(/[0-9]+/)[0], 10);

  const minCol = Math.min(startColCode, endColCode);
  const maxCol = Math.max(startColCode, endColCode);
  const minRow = Math.min(startRow, endRow);
  const maxRow = Math.max(startRow, endRow);

  const cells = [];
  for (let col = minCol; col <= maxCol; col++) {
    for (let row = minRow; row <= maxRow; row++) {
      cells.push(`${String.fromCharCode(col)}${row}`);
    }
  }
  return cells;
};

/**
 * Scans a formula for ranges (e.g., A1:A3) and replaces them with a comma-separated list.
 * Example: "=SUM(A1:A3)" -> "=SUM(A1,A2,A3)"
 */
export const expandRanges = (formula) => {
  const rangeRegex = /([A-Z]+[0-9]+):([A-Z]+[0-9]+)/g;
  
  return formula.replace(rangeRegex, (match, start, end) => {
    const cells = getCellsInRange(start, end);
    return cells.join(',');
  });
};

export const isFormula = (value) => {
  return typeof value === 'string' && value.startsWith('=');
};

/**
 * Extracts all unique cell references, now supporting ranges!
 */
export const extractDependencies = (formula) => {
  // 1. Expand the ranges first!
  const expandedFormula = expandRanges(formula);
  
  // 2. Now extract the individual cells just like we used to
  const regex = /[A-Z]+[0-9]+/g;
  const matches = expandedFormula.match(regex);
  
  if (!matches) return [];
  return [...new Set(matches)]; 
};