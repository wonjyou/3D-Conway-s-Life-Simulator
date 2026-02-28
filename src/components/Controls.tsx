import React from 'react';
import { Play, Pause, RotateCcw, Shuffle, Plus, Minus, Camera } from 'lucide-react';

interface ControlsProps {
  isRunning: boolean;
  onToggleRunning: () => void;
  onReset: () => void;
  onRandomize: () => void;
}

export const Controls = ({
  isRunning,
  onToggleRunning,
  onReset,
  onRandomize,
}: ControlsProps) => {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-2xl z-10">
      <button
        onClick={onToggleRunning}
        className={`p-3 rounded-xl transition-all ${
          isRunning 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-emerald-500 hover:bg-emerald-600 text-white'
        }`}
        title={isRunning ? "Pause" : "Start"}
      >
        {isRunning ? <Pause size={24} /> : <Play size={24} />}
      </button>

      <div className="w-px h-8 bg-white/20 mx-2" />

      <button
        onClick={onRandomize}
        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
        title="Randomize"
      >
        <Shuffle size={24} />
      </button>

      <button
        onClick={onReset}
        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
        title="Reset"
      >
        <RotateCcw size={24} />
      </button>

      <div className="w-px h-8 bg-white/20 mx-2" />
      
      <div className="flex flex-col items-center px-4 text-white/60 text-[10px] uppercase tracking-widest font-bold">
        <Camera size={16} className="mb-1" />
        <span>Orbit to Move</span>
      </div>
    </div>
  );
};
