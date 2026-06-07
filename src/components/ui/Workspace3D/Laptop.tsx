"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Plane, Float } from "@react-three/drei";
import * as THREE from "three";

export default function Laptop() {
  const group = useRef<THREE.Group>(null);

  return (
    <group ref={group} rotation={[0.2, -0.4, 0]}>
      {/* Base */}
      <Box args={[4, 0.2, 3]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.2} />
      </Box>

      {/* Keyboard area detail */}
      <Box args={[3.6, 0.05, 2]} position={[0, 0.1, 0.2]}>
        <meshStandardMaterial color="#1e293b" />
      </Box>

      {/* Lid / Screen */}
      <group position={[0, 0.1, -1.5]} rotation={[-Math.PI / 2.5, 0, 0]}>
        {/* Lid Back */}
        <Box args={[4, 3, 0.1]} position={[0, 1.5, 0]}>
          <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.2} />
        </Box>
        
        {/* Screen Content Placeholder (Glowing) */}
        <Plane args={[3.8, 2.8]} position={[0, 1.5, 0.06]}>
          <meshStandardMaterial 
            color="#38BDF8" 
            emissive="#38BDF8" 
            emissiveIntensity={2} 
            toneMapped={false}
          />
        </Plane>
      </group>
    </group>
  );
}
