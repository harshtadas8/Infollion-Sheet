// src/components/Cell.jsx
import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';

export const Cell = ({ cellId }) => {
  const cellData = useStore((state) => state.cells[cellId]);
  const setCellValue = useStore((state) => state.setCellValue);
  const theme = useStore((state) => state.theme); // <--- Pull theme from store

  // isEditing is NOW STRICTLY for "Edit Mode" (double-click or actively typing)
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (!isEditing) {
      setInputValue(cellData ? cellData.computed : '');
    }
  }, [cellData, isEditing]);

  // 1. SINGLE CLICK: Just "Select" the cell. Do not enter Edit Mode yet.
  const handleFocus = () => {
    setIsEditing(false);
    setInputValue(cellData ? cellData.computed : '');
  };

  // 2. DOUBLE CLICK: Enter true "Edit Mode" to modify formulas.
  const handleDoubleClick = () => {
    setIsEditing(true);
    setInputValue(cellData ? cellData.value : '');
  };

  const handleBlur = () => {
    if (isEditing) {
      setCellValue(cellId, inputValue);
    }
    setIsEditing(false);
  };

  // 3. TYPING INTERCEPTION
  const handleChange = (e) => {
    if (!isEditing) {
      // If they start typing while in "Selected Mode", we act like Excel:
      // We clear the old cell, enter Edit Mode, and capture the new letter they just typed.
      setIsEditing(true);
      setInputValue(e.nativeEvent.data || ''); 
    } else {
      // Normal typing in Edit Mode
      setInputValue(e.target.value);
    }
  };

  const handleKeyDown = (e) => {
    const colStr = cellId.match(/[A-Z]+/)[0];
    const rowNum = parseInt(cellId.match(/[0-9]+/)[0], 10);
    const colCode = colStr.charCodeAt(0);
    let nextCellId = null;

    if (e.key === 'Enter') {
      e.target.blur(); // Save current work
      nextCellId = `${colStr}${rowNum + 1}`; // Move down
    } 
    // ONLY navigate with arrows if we are NOT in Edit Mode
    else if (!isEditing) {
      switch (e.key) {
        case 'ArrowUp':
          nextCellId = `${colStr}${Math.max(1, rowNum - 1)}`;
          break;
        case 'ArrowDown':
          nextCellId = `${colStr}${rowNum + 1}`;
          break;
        case 'ArrowLeft':
          nextCellId = `${String.fromCharCode(Math.max(65, colCode - 1))}${rowNum}`;
          break;
        case 'ArrowRight':
          nextCellId = `${String.fromCharCode(colCode + 1)}${rowNum}`;
          break;
        case 'Backspace':
        case 'Delete':
          // Excel clears the cell on Backspace
          e.preventDefault();
          setIsEditing(true);
          setInputValue('');
          break;
        default:
          break;
      }
    }

    if (nextCellId && nextCellId !== cellId) {
      e.preventDefault();
      const nextInput = document.getElementById(`input-${nextCellId}`);
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const displayValue = isEditing ? inputValue : (cellData?.computed || '');
  const isError = typeof displayValue === 'string' && displayValue.startsWith('#');

  // --- THEME VARIABLES ---
  const isDark = theme === 'dark';
  const textColor = isDark ? '#f8fafc' : '#0f172a';
  const cellBg = isDark ? '#1e293b' : '#ffffff';
  const errorBg = isDark ? '#450a0a' : '#fef2f2';

  return (
    <input
      id={`input-${cellId}`}
      type="text"
      value={displayValue}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onDoubleClick={handleDoubleClick}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        border: 'none', 
        padding: '0 6px',
        margin: 0,
        boxShadow: isEditing 
          ? 'inset 0 0 0 2px #3b82f6' 
          : document.activeElement?.id === `input-${cellId}`
            ? 'inset 0 0 0 2px #10b981' 
            : isError 
              ? 'inset 0 0 0 1px #ef4444' 
              : 'none', 
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: '13px',
        // Apply theme-aware background and text colors
        backgroundColor: isEditing ? cellBg : (isError ? errorBg : 'transparent'),
        color: isError && !isEditing ? '#ef4444' : textColor,
        fontWeight: isError && !isEditing ? '600' : '400',
        cursor: isEditing ? 'text' : 'cell',
        outline: 'none', 
      }}
    />
  );
};