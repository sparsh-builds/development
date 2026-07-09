import React, { useRef } from "react";
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';

const RotatingCube = () => {
  const meshRef = useRef();

  // useFrame runs on every render frame. 
  // We use delta (time since last frame) to ensure smooth rotation regardless of frame rate.
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta;
      meshRef.current.rotation.x += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <cylinderGeometry args={[1, 1, 1]} />
      <meshLambertMaterial color="#7eacdb" emissive="#223344" />

      <Sparkles count={100} scale={1} size={6} speed={0.002} noise={0.2} color={"orange"}/>
    </mesh>
  );
};

const App = () => {
  return (
    <Canvas style={{ width: '100vw', height: '100vh' }}>
      {/* Background color */}
      <color attach="background" args={['#F0F0F0']} />

      {/* Ambient light so the dark sides of the cylinder aren't pitch black */}
      <ambientLight intensity={1.5} />
      
      {/* Directional Light */}
      <directionalLight position={[10, 5, 5]} intensity={10} color={0x9CDBA6} />

      {/* 3D Object */}
      <RotatingCube />

      {/* Camera Controls */}
      <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
    </Canvas>
  );
};

export default App;