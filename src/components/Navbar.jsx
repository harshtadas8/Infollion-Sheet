// src/components/Navbar.jsx
import React from 'react';
import { useStore } from '../store/useStore';

export const Navbar = () => {
  // Separating these out prevents unnecessary re-renders and potential crashes
  const undo = useStore((state) => state.undo);
  const redo = useStore((state) => state.redo);
  const past = useStore((state) => state.past || []);
  const future = useStore((state) => state.future || []);
  const addRow = useStore((state) => state.addRow);
  const addColumn = useStore((state) => state.addColumn);
  const theme = useStore((state) => state.theme);
  const toggleTheme = useStore((state) => state.toggleTheme);

  const isDark = theme === 'dark';

  const bg = isDark ? '#1e293b' : '#ffffff';
  const border = isDark ? '#334155' : '#e2e8f0';
  const text = isDark ? '#f8fafc' : '#0f172a';
  const btnBg = isDark ? '#334155' : '#f8fafc';
  const btnHover = isDark ? '#475569' : '#f1f5f9';

  const buttonStyle = {
    padding: '6px 12px',
    backgroundColor: btnBg,
    border: `1px solid ${border}`,
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
    color: text,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.15s ease',
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 24px',
      backgroundColor: bg,
      borderBottom: `1px solid ${border}`,
      color: text,
    }}>
      {/* LEFT: Branding */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Custom SVG Grid Icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#38bdf8' : '#0284c7'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
          <div style={{ fontWeight: '800', fontSize: '18px', letterSpacing: '-0.5px' }}>
            Sheet<span style={{ color: isDark ? '#38bdf8' : '#0284c7' }}>Engine</span>
          </div>
        </div>
        <div style={{ height: '20px', width: '1px', backgroundColor: border }} />
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={buttonStyle} onClick={addRow} onMouseOver={(e) => e.currentTarget.style.backgroundColor = btnHover} onMouseOut={(e) => e.currentTarget.style.backgroundColor = btnBg}>
            + Row
          </button>
          <button style={buttonStyle} onClick={addColumn} onMouseOver={(e) => e.currentTarget.style.backgroundColor = btnHover} onMouseOut={(e) => e.currentTarget.style.backgroundColor = btnBg}>
            + Column
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button 
          style={{ ...buttonStyle, opacity: past.length === 0 ? 0.4 : 1, cursor: past.length === 0 ? 'not-allowed' : 'pointer' }} 
          onClick={undo} disabled={past.length === 0}
        >
          ↩ Undo
        </button>
        <button 
          style={{ ...buttonStyle, opacity: future.length === 0 ? 0.4 : 1, cursor: future.length === 0 ? 'not-allowed' : 'pointer' }} 
          onClick={redo} disabled={future.length === 0}
        >
          ↪ Redo
        </button>
        
        <div style={{ height: '20px', width: '1px', backgroundColor: border, margin: '0 4px' }} />
        
        <button 
          onClick={toggleTheme}
          style={{ ...buttonStyle, padding: '6px 10px', fontSize: '16px' }}
          title="Toggle Dark Mode"
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </div>
  );
};