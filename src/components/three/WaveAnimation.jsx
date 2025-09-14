import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const WaveAnimation = ({ width = 50, height = 50, intensity = 0.5 }) => {
  const meshRef = useRef();
  const materialRef = useRef();

  // Create wave geometry
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(10, 10, width - 1, height - 1);
    return geo;
  }, [width, height]);

  // Store original positions
  const originalPositions = useMemo(() => {
    return geometry.attributes.position.array.slice();
  }, [geometry]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position.array;

      // Create wave effect
      for (let i = 0; i < positions.length; i += 3) {
        const x = originalPositions[i];
        const y = originalPositions[i + 1];

        // Multiple wave frequencies for complex pattern
        const wave1 = Math.sin(x * 0.5 + time * 2) * intensity;
        const wave2 = Math.sin(y * 0.3 + time * 1.5) * intensity * 0.5;
        const wave3 = Math.sin((x + y) * 0.2 + time) * intensity * 0.3;

        positions[i + 2] = wave1 + wave2 + wave3;
      }

      meshRef.current.geometry.attributes.position.needsUpdate = true;
      meshRef.current.geometry.computeVertexNormals();

      // Rotate the entire mesh slowly
      meshRef.current.rotation.z = time * 0.1;
    }

    // Animate material properties
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.1 + Math.sin(time * 2) * 0.05;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -2, 0]}
    >
      <meshStandardMaterial
        ref={materialRef}
        color="#B8860B"
        transparent
        opacity={0.4}
        wireframe
        emissive="#B8860B"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
};

export default WaveAnimation;
