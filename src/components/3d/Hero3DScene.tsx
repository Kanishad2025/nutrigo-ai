import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Icosahedron(props: any) {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((state, delta) => (mesh.current.rotation.x += delta * 0.2));
  
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh {...props} ref={mesh}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#10b981" wireframe />
      </mesh>
    </Float>
  );
}

function TorusKnot(props: any) {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((state, delta) => {
    mesh.current.rotation.y += delta * 0.3;
    mesh.current.rotation.z += delta * 0.1;
  });
  
  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
      <mesh {...props} ref={mesh}>
        <torusKnotGeometry args={[0.8, 0.2, 100, 16]} />
        <meshStandardMaterial color="#06b6d4" opacity={0.8} transparent />
      </mesh>
    </Float>
  );
}

const Hero3DScene = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-40">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#f97316" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06b6d4" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Icosahedron position={[2, 1, -2]} />
        <TorusKnot position={[-2.5, -1, -1]} />
        <Icosahedron position={[-1.5, 2, -3]} scale={0.5} />
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default Hero3DScene;
