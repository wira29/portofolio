"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState } from "react";
import { PerspectiveCamera, Environment, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import Laptop from "./Laptop";
import Desk from "./Desk";

function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Smooth mouse follow
    const targetX = (state.mouse.x * Math.PI) / 10;
    const targetY = (state.mouse.y * Math.PI) / 20;
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX,
      0.1
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -targetY,
      0.1
    );
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Laptop />
      </Float>
      <Desk />
      
      <ContactShadows 
        position={[0, -0.2, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={1} 
      />
    </group>
  );
}

export default function WorkspaceScene() {
  return (
    <div className="h-full w-full">
      <Canvas dpr={[1, 2]} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={35} />
          
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#38BDF8" />
          <spotLight 
            position={[-10, 10, 10]} 
            angle={0.15} 
            penumbra={1} 
            intensity={2} 
            color="#8B5CF6" 
            castShadow 
          />
          
          <SceneContent />
          
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
