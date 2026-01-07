import React, { useState } from 'react';
import Terminal from './components/Terminal';
import MatrixRain from './components/MatrixRain';
import PongGame from './components/PongGame';
import { Theme } from './types';

function App() {
  const [theme, setTheme] = useState<Theme>(Theme.CYBER);
  const [matrixMode, setMatrixMode] = useState(false);
  const [pongMode, setPongMode] = useState(false);

  const toggleTheme = () => {
    // Cycle through themes
    const themes = Object.values(Theme);
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const getBgClass = () => {
    switch (theme) {
      case Theme.CYBER: return 'bg-cyber-bg';
      case Theme.MATRIX: return 'bg-matrix-bg';
      case Theme.AMBER: return 'bg-amber-bg';
      case Theme.DRACULA: return 'bg-dracula-bg';
      default: return 'bg-cyber-bg';
    }
  };

  return (
    <div className={`min-h-screen w-full relative transition-colors duration-500 overflow-hidden ${getBgClass()}`}>
      {/* Visual Effects Layer */}
      <div className="scanlines pointer-events-none absolute inset-0 z-50"></div>
      <div className="crt-flicker pointer-events-none absolute inset-0 z-40"></div>
      
      {/* Vignette */}
      <div 
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
            background: 'radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(0,0,0,0.8) 100%)',
            boxShadow: 'inset 0 0 100px rgba(0,0,0,0.9)'
        }}
      ></div>

      {/* Background Matrix Effect (Conditional) */}
      {matrixMode && <MatrixRain />}

      {/* Game Overlay */}
      {pongMode && (
        <PongGame onClose={() => setPongMode(false)} theme={theme} />
      )}

      {/* Main Content */}
      <Terminal 
        theme={theme} 
        toggleTheme={toggleTheme} 
        setMatrixMode={setMatrixMode}
        matrixMode={matrixMode}
        setPongMode={setPongMode}
      />
    </div>
  );
}

export default App;