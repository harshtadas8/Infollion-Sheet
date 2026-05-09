// src/engine/evaluator.js
import { expandRanges } from './parser';

// 1. Define our custom spreadsheet functions!
const spreadsheetFunctions = {
  SUM: (...args) => args.reduce((sum, val) => sum + (Number(val) || 0), 0),
  AVERAGE: (...args) => args.length ? args.reduce((sum, val) => sum + (Number(val) || 0), 0) / args.length : 0,
  MAX: (...args) => Math.max(...args.map(a => Number(a) || 0)),
  MIN: (...args) => Math.min(...args.map(a => Number(a) || 0)),
};

export const evaluateFormula = (formula, cellsState) => {
  // 2. Expand ranges (A1:A3 -> A1,A2,A3) and remove the '=' sign
  let expandedFormula = expandRanges(formula);
  let expression = expandedFormula.substring(1);

  // 3. Inject actual numerical values into the string
  const cellReferenceRegex = /[A-Z]+[0-9]+/g;
  expression = expression.replace(cellReferenceRegex, (match) => {
    const referencedCell = cellsState[match];
    
    if (!referencedCell || !referencedCell.computed) return 0;
    if (referencedCell.error) throw new Error(referencedCell.error);

    // Ensure we are parsing text inputs as numbers so Math functions don't break
    const numericValue = parseFloat(referencedCell.computed);
    return isNaN(numericValue) ? 0 : numericValue; 
  });

  // 4. Safely evaluate with Context Injection
  try {
    const funcNames = Object.keys(spreadsheetFunctions); // ['SUM', 'AVERAGE', ...]
    const funcImpls = Object.values(spreadsheetFunctions); // [fn(), fn(), ...]

    // This dynamically creates a function equivalent to:
    // new Function('SUM', 'AVERAGE', 'MAX', 'MIN', 'return SUM(5, 10, 15)')
    const evaluator = new Function(...funcNames, `return ${expression}`);
    
    // We call the function and pass our actual JavaScript implementations in as arguments
    const result = evaluator(...funcImpls);

    if (!Number.isFinite(result) || isNaN(result)) throw new Error("#ERROR");
    
    return result.toString();
  } catch (error) {
    return "#ERROR";
  }
};