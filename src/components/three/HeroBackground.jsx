import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HeroBackground = ({ count = 2000 }) => {
  const points = useRef();
  
  // Generate random points in 3D space
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;
    }
    
    return positions;
  }, [count]);

  useFrame((state) => {
    const { clock } = state;
    
    if (points.current) {
      points.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.2;
      points.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.2;
    }
  });

  return (
    <group>
      <Points
        ref={points}
        positions={particlesPosition}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#B8860B"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
};

export default HeroBackground;
