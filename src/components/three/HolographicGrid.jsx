import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import * as THREE from 'three';

const HolographicGrid = ({ size = 20, divisions = 50 }) => {
  const gridRef = useRef();
  const materialRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (gridRef.current) {
      // Subtle rotation
      gridRef.current.rotation.x = Math.sin(time * 0.1) * 0.05;
      gridRef.current.rotation.z = Math.sin(time * 0.15) * 0.03;

      // Floating motion
      gridRef.current.position.y = Math.sin(time * 0.2) * 0.5;
    }

    if (materialRef.current) {
      // Animate opacity for holographic effect
      materialRef.current.opacity = 0.3 + Math.sin(time * 2) * 0.1;
    }
  });

  return (
    <Grid
      ref={gridRef}
      position={[0, -2, 0]}
      args={[size, divisions]}
      cellSize={size / divisions}
      cellThickness={0.5}
      cellColor="#B8860B"
      sectionSize={size / 5}
      sectionThickness={1}
      sectionColor="#800000"
      fadeDistance={30}
      fadeStrength={1}
      followCamera={false}
      infiniteGrid={true}
    >
      <meshBasicMaterial
        ref={materialRef}
        transparent
        opacity={0.3}
        color="#B8860B"
        blending={THREE.AdditiveBlending}
      />
    </Grid>
  );
};

export default HolographicGrid;
