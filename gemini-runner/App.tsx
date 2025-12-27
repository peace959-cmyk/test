/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// Add type reference to fix JSX intrinsic element errors for React Three Fiber
/// <reference types="@react-three/fiber" />

import React, { Suspense } from 'react';
import { Canvas, useFrame, useThree, ThreeElements } from '@react-three/fiber';
import * as THREE from 'three';
import { Environment } from './components/World/Environment';
import { Player } from './components/World/Player';
import { LevelManager } from './components/World/LevelManager';
import { Effects } from './components/World/Effects';
import { HUD } from './components/UI/HUD';
import { useStore } from './store';

const CameraController = () => {
  const { camera, size } = useThree();
  const { laneCount } = useStore();
  
  useFrame((state, delta) => {
    const aspect = size.width / size.height;
    const isMobile = aspect < 1.2;

    const heightFactor = isMobile ? 2.5 : 0.8;
    const distFactor = isMobile ? 5.5 : 1.5;

    const extraLanes = Math.max(0, laneCount - 3);

    // Slightly further back to accommodate two players
    const targetY = 6.5 + (extraLanes * heightFactor);
    const targetZ = 10.0 + (extraLanes * distFactor);

    const targetPos = new THREE.Vector3(0, targetY, targetZ);
    camera.position.lerp(targetPos, delta * 2.0);
    camera.lookAt(0, 0, -30); 
  });
  
  return null;
};

function Scene() {
  return (
    <>
        <Environment />
        <group>
            {/* Player 1 Group */}
            <group userData={{ isPlayer: true, playerId: 0 }} name="PlayerGroup0">
                 <Player id={0} />
            </group>
            {/* Player 2 Group */}
            <group userData={{ isPlayer: true, playerId: 1 }} name="PlayerGroup1">
                 <Player id={1} />
            </group>
            <LevelManager />
        </group>
        <Effects />
    </>
  );
}

function App() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none">
      <HUD />
      <Canvas
        shadows
        dpr={[1, 1.5]} 
        gl={{ antialias: false, stencil: false, depth: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 6.5, 10], fov: 60 }}
      >
        <CameraController />
        <Suspense fallback={null}>
            <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;