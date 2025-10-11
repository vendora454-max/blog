import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';

const GlitchEffect = ({ position = [0, 0, 0], size = [10, 10] }) => {
  const meshRef = useRef();
  const materialRef = useRef();

  // Create glitch shader material
  const glitchMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        resolution: { value: new THREE.Vector2(size[0], size[1]) },
        color1: { value: new THREE.Color('#B8860B') },
        color2: { value: new THREE.Color('#800000') },
        color3: { value: new THREE.Color('#FFD700') }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec2 resolution;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform vec3 color3;
        varying vec2 vUv;

        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
        }

        void main() {
          vec2 st = vUv;

          // Create glitch effect
          float glitch = step(0.98, random(vec2(time, st.y)));
          float noise = random(vec2(time * 10.0, st));

          // Color mixing
          vec3 color = mix(color1, color2, sin(time * 2.0 + st.x * 10.0) * 0.5 + 0.5);
          color = mix(color, color3, noise * glitch);

          // Add scan lines
          float scanline = sin(st.y * resolution.y * 0.7) * 0.04 + 0.96;
          color *= scanline;

          // Flicker effect
          float flicker = step(0.95, random(vec2(time * 5.0)));
          color *= flicker;

          gl_FragColor = vec4(color, 0.3);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending
    });
  }, [size]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (glitchMaterial.uniforms) {
      glitchMaterial.uniforms.time.value = time;
    }

    if (meshRef.current) {
      // Subtle rotation
      meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <Plane
      ref={meshRef}
      position={position}
      args={size}
      material={glitchMaterial}
    />
  );
};

export default GlitchEffect;
