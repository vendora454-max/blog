import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import ParticleSystem from './ParticleSystem';
import HolographicGrid from './HolographicGrid';
import GlitchEffect from './GlitchEffect';

const HeroBackground = ({ count = 3000 }) => {
  const [mousePosition, setMousePosition] = useState([0, 0]);
  const { viewport } = useThree();

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      setMousePosition([x, y]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <group>
      {/* Advanced Particle System */}
      <ParticleSystem count={count} mousePosition={mousePosition} />

      {/* Holographic Grid */}
      <HolographicGrid size={25} divisions={30} />

      {/* Glitch Effects */}
      <GlitchEffect position={[0, 2, -5]} size={[8, 6]} />
      <GlitchEffect position={[-8, -1, -3]} size={[6, 4]} />
      <GlitchEffect position={[8, 1, -7]} size={[5, 5]} />
    </group>
  );
};

export default HeroBackground;
