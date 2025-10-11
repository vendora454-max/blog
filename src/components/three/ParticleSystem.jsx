import React, { useRef, useMemo, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleSystem = ({ count = 5000, mousePosition = [0, 0] }) => {
  const points = useRef();
  const { viewport } = useThree();

  // Generate particles with more sophisticated positioning
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Create a more structured distribution
      const radius = Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Color based on position and distance
      const distance = Math.sqrt(positions[i3] ** 2 + positions[i3 + 1] ** 2 + positions[i3 + 2] ** 2);
      const normalizedDistance = distance / 15;

      // Create gradient from gold to burgundy
      const gold = new THREE.Color('#B8860B');
      const burgundy = new THREE.Color('#800000');
      const color = gold.clone().lerp(burgundy, normalizedDistance);

      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  // Mouse interaction effect
  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (points.current) {
      // Gentle rotation
      points.current.rotation.x = Math.sin(time * 0.1) * 0.1;
      points.current.rotation.y = time * 0.05;

      // Mouse interaction
      const [mouseX, mouseY] = mousePosition;
      points.current.rotation.x += mouseY * 0.1;
      points.current.rotation.y += mouseX * 0.1;

      // Breathing effect
      const scale = 1 + Math.sin(time * 0.5) * 0.1;
      points.current.scale.setScalar(scale);
    }
  });

  return (
    <Points
      ref={points}
      positions={particlesPosition.positions}
      colors={particlesPosition.colors}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        vertexColors
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
};

export default ParticleSystem;
