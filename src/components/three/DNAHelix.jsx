import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

const DNAHelix = ({ height = 8, radius = 1.5, segments = 40 }) => {
  const groupRef = useRef();

  // Generate helix points
  const helixData = useMemo(() => {
    const points1 = [];
    const points2 = [];
    const connections = [];

    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 4; // Two full rotations
      const y = (i / segments) * height - height / 2;

      // First strand
      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      points1.push({ x: x1, y, z: z1 });

      // Second strand (opposite)
      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;
      points2.push({ x: x2, y, z: z2 });

      // Create connections every few segments
      if (i % 4 === 0) {
        connections.push({
          start: { x: x1, y, z: z1 },
          end: { x: x2, y, z: z2 },
          id: i
        });
      }
    }

    return { points1, points2, connections };
  }, [height, radius, segments]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.3;
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* First DNA strand */}
      {helixData.points1.map((point, index) => (
        <Sphere
          key={`strand1-${index}`}
          position={[point.x, point.y, point.z]}
          scale={0.08}
        >
          <meshStandardMaterial
            color="#B8860B"
            emissive="#B8860B"
            emissiveIntensity={0.2}
            transparent
            opacity={0.8}
          />
        </Sphere>
      ))}

      {/* Second DNA strand */}
      {helixData.points2.map((point, index) => (
        <Sphere
          key={`strand2-${index}`}
          position={[point.x, point.y, point.z]}
          scale={0.08}
        >
          <meshStandardMaterial
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.2}
            transparent
            opacity={0.8}
          />
        </Sphere>
      ))}

      {/* Connection bars */}
      {helixData.connections.map((connection, index) => {
        const start = new THREE.Vector3(connection.start.x, connection.start.y, connection.start.z);
        const end = new THREE.Vector3(connection.end.x, connection.end.y, connection.end.z);
        const direction = new THREE.Vector3().subVectors(end, start);
        const length = direction.length();
        const center = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

        // Calculate rotation to align cylinder with connection
        const quaternion = new THREE.Quaternion();
        quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());

        return (
          <Cylinder
            key={`connection-${index}`}
            position={[center.x, center.y, center.z]}
            rotation={[quaternion.x, quaternion.y, quaternion.z]}
            args={[0.02, 0.02, length, 8]}
          >
            <meshStandardMaterial
              color="#FFA500"
              transparent
              opacity={0.6}
              emissive="#FFA500"
              emissiveIntensity={0.1}
            />
          </Cylinder>
        );
      })}
    </group>
  );
};

export default DNAHelix;
