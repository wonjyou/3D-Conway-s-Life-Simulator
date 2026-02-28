import React from 'react';
import { World } from './components/World';
import { Controls } from './components/Controls';
import { useGameOfLife } from './hooks/useGameOfLife';

export default function App() {
  const { 
    grid, 
    isRunning, 
    setIsRunning, 
    randomize, 
    reset, 
    toggleCell 
  } = useGameOfLife(20, 20);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0f172a]">
      {/* Header */}
      <div className="absolute top-8 left-8 z-10">
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">
          Life <span className="text-emerald-400">Sim</span>
        </h1>
        <p className="text-white/40 text-xs font-mono mt-1 uppercase tracking-widest">
          Conway's Game of Life • Isometric Edition
        </p>
      </div>

      {/* Main Simulation View */}
      <World grid={grid} onCellClick={toggleCell} />

      {/* UI Controls */}
      <Controls 
        isRunning={isRunning}
        onToggleRunning={() => setIsRunning(!isRunning)}
        onReset={reset}
        onRandomize={randomize}
      />

      {/* Instructions Overlay */}
      <div className="absolute top-8 right-8 text-right z-10 pointer-events-none">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-xl">
          <p className="text-white/60 text-[10px] uppercase font-bold mb-2">Instructions</p>
          <ul className="text-white/40 text-[11px] space-y-1">
            <li>• Click cells to toggle life</li>
            <li>• Drag to rotate camera</li>
            <li>• Scroll to zoom</li>
            <li>• Right click to pan</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
