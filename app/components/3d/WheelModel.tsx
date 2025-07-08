"use client";
import { useRef, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Center } from '@react-three/drei';
import * as THREE from 'three';

// Loading fallback component
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="white" wireframe />
    </mesh>
  );
}

function Wheel() {
  const { scene } = useGLTF('/3d-objects/wheel.gltf');
  const meshRef = useRef<THREE.Group>(null);

  // Continuous slow rotation using useFrame
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01; // Slow rotation
    }
  });

  // Create material
  const cyanMaterial = new THREE.MeshStandardMaterial({
    color: '#00D4FF'
  });

  // Apply material to all meshes
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.material = cyanMaterial;
        }
      });
    }
  }, [scene, cyanMaterial]);

  if (!scene) return null;

  return (
    <group>
      {/* Stationary background glow with blur effect */}
     
      
      {/* Rotating wheel */}
      <group ref={meshRef}>
        <Center>
          <primitive object={scene} scale={5} />
        </Center>
      </group>
    </group>
  );
}

interface WheelModelProps {
  className?: string;
}

export default function WheelModel({ className = "" }: WheelModelProps) {

  return (
    <div className={`wheel-container ${className}`} style={{ width: '100%', height: '100%',  }}>
      <Canvas
        camera={{ 
          position: [0, 0, 10], 
          fov: 75,
          near: 0.1,
          far: 1000
        }}
        style={{ 
          background: 'transparent',
          width: '100%',
          height: '100%',
        }}
        className="w-full h-full canvas-container "
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight 
          position={[-10, -10, -5]} 
          intensity={0.8}
        />
        <pointLight position={[0, 0, 10]} intensity={0.5} />
        <pointLight position={[0, 5, 0]} intensity={0.3} />
        
        <Suspense fallback={<LoadingFallback />}>
          <Wheel />
        </Suspense>
        
        {/* Environment for better lighting */}
        <Environment preset="city" />
        
      </Canvas>
    </div>
  );
}

 