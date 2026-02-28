import React, { useRef, useEffect, useState } from 'react';
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber';
import { OrbitControls, OrthographicCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface CellProps {
  position: [number, number, number];
  alive: boolean;
  age: number;
  onClick: () => void;
}

const Character = ({ position, alive, age, onClick }: CellProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const isStasis = age >= 3;

  const prevAliveRef = useRef(alive);
  const isDyingRef = useRef(false);

  useEffect(() => {
    if (prevAliveRef.current && !alive) {
      isDyingRef.current = true;
    } else if (alive) {
      isDyingRef.current = false;
    }
    prevAliveRef.current = alive;
  }, [alive]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // Add a pulsing effect when alive, offset by position for an organic wave effect
    const timeOffset = position[0] * 0.2 + position[2] * 0.2;
    const pulse = alive ? 1 + Math.sin(state.clock.elapsedTime * 5 + timeOffset) * 0.08 : 0;
    const bounce = alive ? 0.5 + Math.sin(state.clock.elapsedTime * 5 + timeOffset) * 0.05 : -0.5;
    
    const targetScale = alive ? pulse : 0;
    const targetY = bounce;
    
    // Smooth interpolation
    const lerpSpeed = alive ? 0.15 : 0.3; // Shrink faster when dead
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), lerpSpeed);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, lerpSpeed);
    
    if (materialRef.current) {
      const targetColor = new THREE.Color(
        isDyingRef.current ? "#ef4444" : (isStasis ? "#34d399" : "#4ade80")
      );
      materialRef.current.color.lerp(targetColor, lerpSpeed);
    }

    // Hide if scale is very small to save on rendering (optional)
    groupRef.current.visible = groupRef.current.scale.x > 0.01;
  });

  return (
    <group
      ref={groupRef}
      position={[position[0], alive ? 0.5 : -0.5, position[2]]}
      scale={alive ? 1 : 0}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Simple Blocky Character Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial ref={materialRef} color={isStasis ? "#34d399" : "#4ade80"} />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.2, 0.2, 0.41]}>
        <boxGeometry args={[0.15, 0.15, 0.05]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[-0.2, 0.2, 0.41]}>
        <boxGeometry args={[0.15, 0.15, 0.05]} />
        <meshStandardMaterial color="black" />
      </mesh>
      
      {/* Mouth */}
      {isStasis ? (
        <mesh position={[0, -0.1, 0.41]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.15, 0.04, 16, 32, Math.PI]} />
          <meshStandardMaterial color="black" />
        </mesh>
      ) : (
        <mesh position={[0, -0.15, 0.41]}>
          <boxGeometry args={[0.3, 0.1, 0.05]} />
          <meshStandardMaterial color="black" />
        </mesh>
      )}
    </group>
  );
};
interface WorldProps {
  grid: number[][];
  onCellClick: (r: number, c: number) => void;
}

const GridFloor = ({ rows, cols, onCellClick }: { rows: number, cols: number, onCellClick: (r: number, c: number) => void }) => {
  return (
    <group position={[-(cols / 2) + 0.5, 0, -(rows / 2) + 0.5]}>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <mesh 
            key={`${r}-${c}`} 
            position={[c, 0, r]} 
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e: ThreeEvent<MouseEvent>) => {
              e.stopPropagation();
              onCellClick(r, c);
            }}
            receiveShadow
          >
            <planeGeometry args={[0.95, 0.95]} />
            <meshStandardMaterial 
              color="#1e293b" 
              transparent 
              opacity={0.3} 
              side={THREE.DoubleSide}
            />
          </mesh>
        ))
      )}
    </group>
  );
};

export const World = ({ grid, onCellClick }: WorldProps) => {
  const rows = grid.length;
  const cols = grid[0].length;

  return (
    <div className="w-full h-full bg-[#0f172a]">
      <Canvas shadows dpr={[1, 2]}>
        <OrthographicCamera
          makeDefault
          position={[50, 50, 50]}
          zoom={25}
          near={0.1}
          far={1000}
        />
        <OrbitControls 
          enableDamping 
          dampingFactor={0.05}
          rotateSpeed={0.5}
          minZoom={10}
          maxZoom={100}
        />
        
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <GridFloor rows={rows} cols={cols} onCellClick={onCellClick} />

        <group position={[-(cols / 2) + 0.5, 0, -(rows / 2) + 0.5]}>
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <Character
                key={`${r}-${c}`}
                position={[c, 0, r]}
                alive={cell > 0}
                age={cell}
                onClick={() => onCellClick(r, c)}
              />
            ))
          )}
        </group>

        <ContactShadows 
          position={[0, -0.01, 0]} 
          opacity={0.4} 
          scale={40} 
          blur={2} 
          far={4.5} 
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};
