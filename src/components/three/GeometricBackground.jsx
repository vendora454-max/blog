import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Line } from '@react-three/drei';
import * as THREE from 'three';

const GeometricBackground = ({ count = 800 }) => {
  const points = useRef();
  const lines = useRef();

  // Generate geometric pattern positions
  const { positions, connections } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const connections = [];
    const vertices = [];

    // Create a more structured pattern with less randomness
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Reduced spread for more concentrated pattern
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 5;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      vertices.push(new THREE.Vector3(x, y, z));
    }

    // Create fewer connections between points
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const distance = vertices[i].distanceTo(vertices[j]);
        if (distance < 2 && Math.random() > 0.85) {
          connections.push(vertices[i], vertices[j]);
        }
      }
    }

    return { positions, connections };
  }, [count]);

  // Create line geometry
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(connections);
    return geometry;
  }, [connections]);

  useFrame((state) => {
    const { clock } = state;
    const time = clock.getElapsedTime();

    if (points.current) {
      // Reduced rotation and floating motion
      points.current.rotation.x = Math.sin(time * 0.05) * 0.05;
      points.current.rotation.y = time * 0.02;
      points.current.position.y = Math.sin(time * 0.1) * 0.1;
    }

    if (lines.current) {
      lines.current.rotation.x = Math.sin(time * 0.05) * 0.05;
      lines.current.rotation.y = time * 0.02;
      lines.current.position.y = Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <group>
      <Points
        ref={points}
        positions={positions}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#B8860B"
          size={0.01}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.6}
        />
      </Points>

      <line ref={lines}>
        <bufferGeometry attach="geometry" {...lineGeometry} />
        <lineBasicMaterial
          attach="material"
          color="#B8860B"
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
        />
      </line>
    </group>
  );
};

export default GeometricBackground;
