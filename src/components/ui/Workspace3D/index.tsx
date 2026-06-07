"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./Scene"), { 
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-background/50 backdrop-blur-sm">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-accent border-t-transparent" />
    </div>
  )
});

export default function Workspace3D() {
  return (
    <div className="h-full w-full">
      <Scene />
    </div>
  );
}
