import React from 'react';
import Scene from "../Scene";
import { Canvas as ThreeCanvas } from "@react-three/fiber";

function SceneCanvas() {
  return (
    <div className="w-full relative" style={{ height: '200vh' }}>
      <div className="fixed top-0 left-0 w-full h-screen overflow-hidden" style={{ zIndex: 1 }}>
        <ThreeCanvas
          className="w-full h-full"
          camera={{ position: [0, 15, 40], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene />
        </ThreeCanvas>
      </div>
    </div>
  );
}

export default SceneCanvas;