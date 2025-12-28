import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import SantaAvatar from './SantaAvatar';
import Dashboard from './Dashboard';
import useHandTracking from './useHandTracking';
import AssetManager from './AssetManager';

function App() {
  const { handData, isConnected } = useHandTracking();

  return (
    <Dashboard isConnected={isConnected} handData={handData}>
      {/* 3D Scene */}
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <SantaAvatar handData={handData} />

        <OrbitControls target={[0, 1, 0]} />
        <Environment preset="snow" />
        <gridHelper args={[20, 20]} />
      </Canvas>

      {/* Floating Asset Manager UI */}
      <AssetManager />
    </Dashboard>
  );
}

export default App;
