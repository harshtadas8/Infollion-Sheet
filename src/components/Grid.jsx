// src/components/Grid.jsx
import React from 'react';
import { Cell } from './Cell';
import { getColumnLetter } from '../utils/cellHelpers';
import { useStore } from '../store/useStore';

export const Grid = () => {
  const rows = useStore((state) => state.rows);
  const cols = useStore((state) => state.cols);
  const theme = useStore((state) => state.theme);
  
  const isDark = theme === 'dark';
  const gridBg = isDark ? '#1e293b' : '#ffffff';
  const headerBg = isDark ? '#0f172a' : '#f1f5f9';
  const borderColor = isDark ? '#334155' : '#cbd5e1';
  const headerText = isDark ? '#94a3b8' : '#64748b';

  return (
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: `40px repeat(${cols}, minmax(100px, 1fr))`,
        gridTemplateRows: `28px repeat(${rows}, 28px)`,
        width: 'max-content',
        backgroundColor: gridBg,
        boxShadow: isDark ? '0 4px 6px rgba(0,0,0,0.3)' : '0 4px 6px rgba(0,0,0,0.05)',
        border: `1px solid ${borderColor}`,
      }}
    >
      {/* Top-Left Corner */}
      <div style={{ backgroundColor: headerBg, borderRight: `1px solid ${borderColor}`, borderBottom: `1px solid ${borderColor}` }} />

      {/* Column Headers */}
      {Array.from({ length: cols }).map((_, colIndex) => (
        <div 
          key={`header-${colIndex}`} 
          style={{
            backgroundColor: headerBg, borderRight: `1px solid ${borderColor}`, borderBottom: `1px solid ${borderColor}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            fontWeight: '600', fontSize: '12px', color: headerText, userSelect: 'none'
          }}
        >
          {getColumnLetter(colIndex)}
        </div>
      ))}

      {/* Rows and Cells */}
      {Array.from({ length: rows }).map((_, rowIndex) => {
        const rowNumber = rowIndex + 1;
        return (
          <React.Fragment key={`row-${rowNumber}`}>
            {/* Row Header */}
            <div style={{
              backgroundColor: headerBg, borderRight: `1px solid ${borderColor}`, borderBottom: `1px solid ${borderColor}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              fontWeight: '600', fontSize: '12px', color: headerText, userSelect: 'none'
            }}>
              {rowNumber}
            </div>

            {/* Cells */}
            {Array.from({ length: cols }).map((_, colIndex) => {
              const colLetter = getColumnLetter(colIndex);
              const cellId = `${colLetter}${rowNumber}`;
              return (
                <div key={cellId} style={{ borderRight: `1px solid ${borderColor}`, borderBottom: `1px solid ${borderColor}`, position: 'relative' }}>
                  <Cell cellId={cellId} />
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
};