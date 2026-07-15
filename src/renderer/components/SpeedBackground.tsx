import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function SpeedTunnel() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 2;
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });
  
  return (
    <group ref={groupRef}>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, 0, -i * 2]}>
          <ringGeometry args={[1 + i * 0.3, 1.2 + i * 0.3, 32]} />
          <meshBasicMaterial 
            color="#ff6b00" 
            transparent 
            opacity={0.3 - i * 0.03}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export const SpeedBackground: React.FC = () => {
  const [speedLines, setSpeedLines] = React.useState<Array<{ id: number; left: number; delay: number; angle: number }>>([]);
  const [particles, setParticles] = React.useState<Array<{ id: number; left: number; top: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newSpeedLines: Array<{ id: number; left: number; delay: number; angle: number }> = [];
    for (let i = 0; i < 12; i++) {
      newSpeedLines.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        angle: Math.random() * 360
      });
    }
    setSpeedLines(newSpeedLines);
    
    const newParticles: Array<{ id: number; left: number; top: number; delay: number }> = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3
      });
    }
    setParticles(newParticles);
  }, []);
  
  return (
    <div className="speed-bg">
      <div className="motion-grid"></div>
      <div className="speed-scanlines"></div>
      <div className="speed-glitch"></div>
      
      {/* Speed Lines */}
      {speedLines.map((line) => (
        <div
          key={line.id}
          className="speed-line"
          style={{
            left: `${line.left}%`,
            animationDelay: `${line.delay}s`,
            animationDuration: `${1.5 + Math.random() * 1}s`,
            transform: `rotate(${line.angle}deg)`
          }}
        />
      ))}
      
      {/* Velocity Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="velocity-particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.6} color="#ff6b00" />
        <pointLight position={[-10, -10, 10]} intensity={0.4} color="#ffc800" />
        <SpeedTunnel />
      </Canvas>
    </div>
  );
};

