import { useState, useCallback, useRef, useEffect } from 'react';

export const useGameOfLife = (rows: number, cols: number) => {
  const [grid, setGrid] = useState<number[][]>(() => {
    const g = [];
    for (let i = 0; i < rows; i++) {
      g.push(new Array(cols).fill(0));
    }
    return g;
  });

  const [isRunning, setIsRunning] = useState(false);
  const runningRef = useRef(isRunning);
  runningRef.current = isRunning;

  const randomize = useCallback(() => {
    const newGrid = [];
    for (let i = 0; i < rows; i++) {
      newGrid.push(Array.from({ length: cols }, () => (Math.random() > 0.7 ? 1 : 0)));
    }
    setGrid(newGrid);
  }, [rows, cols]);

  const reset = useCallback(() => {
    const newGrid = [];
    for (let i = 0; i < rows; i++) {
      newGrid.push(new Array(cols).fill(0));
    }
    setGrid(newGrid);
    setIsRunning(false);
  }, [rows, cols]);

  const toggleCell = useCallback((r: number, c: number) => {
    setGrid((prev) => {
      const newGrid = prev.map((row) => [...row]);
      newGrid[r][c] = newGrid[r][c] ? 0 : 1;
      return newGrid;
    });
  }, []);

  const runSimulation = useCallback(() => {
    if (!runningRef.current) return;

    setGrid((g) => {
      const nextGrid = g.map((row) => [...row]);
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          let neighbors = 0;
          const operations = [
            [0, 1], [0, -1], [1, -1], [-1, 1],
            [1, 1], [-1, -1], [1, 0], [-1, 0]
          ];
          operations.forEach(([x, y]) => {
            const newI = i + x;
            const newJ = j + y;
            if (newI >= 0 && newI < rows && newJ >= 0 && newJ < cols) {
              neighbors += g[newI][newJ] > 0 ? 1 : 0;
            }
          });

          if (g[i][j] > 0) {
            if (neighbors < 2 || neighbors > 3) {
              nextGrid[i][j] = 0;
            } else {
              nextGrid[i][j] = g[i][j] + 1;
            }
          } else {
            if (neighbors === 3) {
              nextGrid[i][j] = 1;
            }
          }
        }
      }
      return nextGrid;
    });

    setTimeout(runSimulation, 200);
  }, [rows, cols]);

  useEffect(() => {
    if (isRunning) {
      runSimulation();
    }
  }, [isRunning, runSimulation]);

  return {
    grid,
    setGrid,
    isRunning,
    setIsRunning,
    randomize,
    reset,
    toggleCell
  };
};
