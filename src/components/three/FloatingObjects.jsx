import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Octahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';

const FloatingObject = ({ position, geometry, color, scale = 1, speed = 1 }) => {
  const meshRef = useRef();
  const initialY = position[1];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (meshRef.current) {
      // Floating motion
      meshRef.current.position.y = initialY + Math.sin(time * speed) * 0.5;

      // Gentle rotation
      meshRef.current.rotation.x = time * 0.2 * speed;
      meshRef.current.rotation.y = time * 0.3 * speed;
      meshRef.current.rotation.z = time * 0.1 * speed;
    }
  });

  const GeometryComponent = {
    sphere: Sphere,
    box: Box,
    octahedron: Octahedron,
    torus: Torus
  }[geometry];

  return (
    <GeometryComponent
      ref={meshRef}
      position={position}
      scale={scale}
      args={geometry === 'torus' ? [0.3, 0.1, 8, 16] : undefined}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.6}
        roughness={0.4}
        metalness={0.6}
        emissive={color}
        emissiveIntensity={0.1}
      />
    </GeometryComponent>
  );
};

const FloatingObjects = ({ count = 8 }) => {
  const objects = useMemo(() => {
    const geometries = ['sphere', 'box', 'octahedron', 'torus'];
    const colors = ['#B8860B', '#FFD700', '#FFA500', '#FF8C00'];

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ],
      geometry: geometries[Math.floor(Math.random() * geometries.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: 0.2 + Math.random() * 0.3,
      speed: 0.5 + Math.random() * 1
    }));
  }, [count]);

  return (
    <group>
      {objects.map((obj) => (
        <FloatingObject
          key={obj.id}
          position={obj.position}
          geometry={obj.geometry}
          color={obj.color}
          scale={obj.scale}
          speed={obj.speed}
        />
      ))}
    </group>
  );
};

export default FloatingObjects;
