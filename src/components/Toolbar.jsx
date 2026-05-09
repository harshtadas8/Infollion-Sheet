// src/components/Toolbar.jsx
import React from 'react';
import { useStore } from '../store/useStore';

export const Toolbar = () => {
  const undo = useStore((state) => state.undo);
  const redo = useStore((state) => state.redo);
  const pastLength = useStore((state) => state.past.length);
  const futureLength = useStore((state) => state.future.length);

  const buttonStyle = {
    padding: '6px 14px',
    backgroundColor: '#ffffff',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
    color: '#334155',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.15s ease-in-out',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  };

  const disabledStyle = {
    ...buttonStyle,
    opacity: 0.4,
    cursor: 'not-allowed',
    boxShadow: 'none',
    backgroundColor: '#f8fafc',
  };

  return (
    <div style={{
      display: 'flex',
      padding: '16px 24px',
      backgroundColor: '#f8fafc', // Very light slate
      borderBottom: '1px solid #e2e8f0',
      marginBottom: '20px',
      alignItems: 'center',
      gap: '12px',
    }}>
      <div style={{ fontWeight: '700', fontSize: '16px', color: '#0f172a', marginRight: '20px' }}>
        📊 SheetEngine
      </div>
      
      <div style={{ height: '24px', width: '1px', backgroundColor: '#cbd5e1', marginRight: '8px' }} />

      <button 
        style={pastLength === 0 ? disabledStyle : buttonStyle} 
        onClick={undo}
        disabled={pastLength === 0}
        onMouseOver={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#f1f5f9')}
        onMouseOut={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#ffffff')}
      >
        <span style={{ fontSize: '16px' }}>↩</span> Undo
      </button>
      <button 
        style={futureLength === 0 ? disabledStyle : buttonStyle} 
        onClick={redo}
        disabled={futureLength === 0}
        onMouseOver={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#f1f5f9')}
        onMouseOut={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = '#ffffff')}
      >
        <span style={{ fontSize: '16px' }}>↪</span> Redo
      </button>
    </div>
  );
};