import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const DataFlow = ({ count = 20 }) => {
  const groupRef = useRef();

  // Generate flowing data lines
  const dataLines = useMemo(() => {
    const lines = [];

    for (let i = 0; i < count; i++) {
      const points = [];
      const segments = 20;

      for (let j = 0; j < segments; j++) {
        const t = j / segments;
        const x = (Math.random() - 0.5) * 20;
        const y = (t - 0.5) * 15 + Math.sin(t * Math.PI * 4 + i) * 2;
        const z = (Math.random() - 0.5) * 10;

        points.push(new THREE.Vector3(x, y, z));
      }

      lines.push({
        points,
        color: i % 3 === 0 ? '#B8860B' : i % 3 === 1 ? '#FFD700' : '#FFA500',
        speed: 0.5 + Math.random() * 1,
        offset: Math.random() * Math.PI * 2
      });
    }

    return lines;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle rotation
      groupRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {dataLines.map((line, index) => (
        <Line
          key={index}
          points={line.points}
          color={line.color}
          lineWidth={1}
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      ))}
    </group>
  );
};

export default DataFlow;
