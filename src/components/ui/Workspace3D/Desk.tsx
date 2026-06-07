"use client";

import { Box } from "@react-three/drei";

export default function Desk() {
  return (
    <group position={[0, -0.2, 0]}>
      {/* Table Top */}
      <Box args={[10, 0.1, 6]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0B1120" roughness={0.5} />
      </Box>
      
      {/* Grid Pattern on Desk */}
      <gridHelper args={[10, 20, "#1e293b", "#1e293b"]} position={[0, 0.06, 0]} />
    </group>
  );
}
