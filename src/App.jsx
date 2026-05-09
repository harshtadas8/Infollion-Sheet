// src/App.jsx
import React from 'react';
import { Grid } from './components/Grid';
import { Navbar } from './components/Navbar';
import { useStore } from './store/useStore';

function App() {
  const theme = useStore((state) => state.theme);
  const isDark = theme === 'dark';

  return (
    <div style={{ 
      height: '100%',
      width: '100%',
      backgroundColor: isDark ? '#0f172a' : '#f8fafc', // Slate 900 for dark, light gray for light
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden', // Prevent whole page scroll
      transition: 'background-color 0.2s ease',
    }}>
      <Navbar />
      
      {/* The grid container takes up the rest of the screen and scrolls internally */}
      <div style={{ 
        flex: 1, 
        overflow: 'auto', 
        padding: '24px',
      }}>
        <Grid />
      </div>
    </div>
  );
}

export default App;