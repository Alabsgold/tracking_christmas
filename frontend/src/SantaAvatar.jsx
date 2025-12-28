import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SantaAvatar = ({ handData }) => {
  // Use refs for direct manipulation for performance
  const groupRef = useRef();

  // Santa's parts
  const bodyRef = useRef();
  const headRef = useRef();
  const leftHandRef = useRef();
  const rightHandRef = useRef();

  useFrame(() => {
    if (!handData || handData.length === 0) return;

    // Basic mapping:
    // We assume handData[0] is the user's hand.
    // We map the wrist position to the Santa's hand position.

    // In a real rigorous rigging system, we would map all 21 joints to bones.
    // Here, for the "Procedural Image" aspect, we animate the Santa's hand
    // to follow the user's hand.

    const hand = handData[0]; // Get first detected hand
    if (hand && hand.length > 0) {
       // Landmark 0 is wrist, 9 is middle finger mcp
       const wrist = hand[0];

       // Map MediaPipe coordinates (0-1) to Three.js world space
       // MediaPipe: x: 0-1 (left-right), y: 0-1 (top-bottom), z: relative
       // Three.js: 0,0 is center.

       const x = (wrist.x - 0.5) * -5; // Invert X for mirror effect
       const y = -(wrist.y - 0.5) * 5;
       const z = wrist.z * -5;

       if (rightHandRef.current) {
         // Smooth interpolation could go here
         rightHandRef.current.position.set(x + 1, y, z);
       }

       // Simple interaction: If hand is high, rotate head
       if (y > 0.5 && headRef.current) {
         headRef.current.rotation.y += 0.05;
       }
    }
  });

  // Procedural Santa Mesh
  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Body: Red Cylinder/Box */}
      <mesh ref={bodyRef} position={[0, 0, 0]}>
        <capsuleGeometry args={[0.8, 2.5, 4, 8]} />
        <meshStandardMaterial color="red" />
      </mesh>

      {/* Belt */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.2, 32]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* Head: White/Skin Sphere */}
      <mesh ref={headRef} position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#ffe0bd" />

        {/* Hat */}
         <mesh position={[0, 0.5, 0]}>
            <coneGeometry args={[0.6, 1, 32]} />
            <meshStandardMaterial color="red" />
         </mesh>
         <mesh position={[0, 1, 0]}>
            <sphereGeometry args={[0.15]} />
            <meshStandardMaterial color="white" />
         </mesh>

         {/* Beard */}
         <mesh position={[0, -0.2, 0.4]}>
            <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI/2]} />
            <meshStandardMaterial color="white" />
         </mesh>
      </mesh>

      {/* Right Hand (Controlled by user) */}
      <mesh ref={rightHandRef} position={[1.2, 0.5, 0]}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Left Hand (Static or Mirrored) */}
      <mesh ref={leftHandRef} position={[-1.2, 0.5, 0]}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
};

export default SantaAvatar;
