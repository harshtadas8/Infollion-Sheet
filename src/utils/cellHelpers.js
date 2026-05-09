// src/utils/cellHelpers.js

/**
 * Converts a 0-based index to an uppercase column letter (0 -> A, 1 -> B ... 25 -> Z)
 * 65 is the ASCII value for 'A'
 */
export const getColumnLetter = (index) => {
  return String.fromCharCode(65 + index);
};