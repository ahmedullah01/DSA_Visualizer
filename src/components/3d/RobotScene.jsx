import { useRef, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { useEventListener } from '../../hooks/useEventListener';

export default function RobotScene() {
  const group = useRef();
  const headRef = useRef();
  const torsoRef = useRef();

  // Mouse tracking vector
  const mouse = useRef(new THREE.Vector2());

  const handleMouseMove = useCallback((e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, []);

  useEventListener('mousemove', handleMouseMove);

  useFrame((state, delta) => {
    if (headRef.current) {
      // Smoothly interpolate head rotation towards mouse position
      const targetX = mouse.current.y * 0.5; // Up/down look
      const targetY = mouse.current.x * 0.8; // Left/right look
      
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetX, 5 * delta);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY, 5 * delta);
    }
    
    if (torsoRef.current) {
      // Subtle torso tracking
      torsoRef.current.rotation.y = THREE.MathUtils.lerp(torsoRef.current.rotation.y, mouse.current.x * 0.2, 3 * delta);
      torsoRef.current.rotation.x = THREE.MathUtils.lerp(torsoRef.current.rotation.x, mouse.current.y * 0.1, 3 * delta);
    }
  });

  const bodyMaterial = <meshPhysicalMaterial color="#ffffff" metalness={0.8} roughness={0.1} clearcoat={1} clearcoatRoughness={0.1} />;
  const accentMaterial = <meshPhysicalMaterial color="#141414" metalness={0.9} roughness={0.3} />;
  const glowMaterial = <meshBasicMaterial color="#38bdf8" toneMapped={false} />;

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.2, 0.2]}>
      <group ref={group} position={[0, -1, 0]}>
        
        {/* Head */}
        <group ref={headRef} position={[0, 2.5, 0]}>
          <RoundedBox args={[1.2, 1.2, 1.4]} radius={0.15} smoothness={4}>
            {bodyMaterial}
          </RoundedBox>
          {/* Eyes / Visor */}
          <mesh position={[0, 0.1, 0.72]}>
            <boxGeometry args={[0.8, 0.3, 0.05]} />
            <meshPhysicalMaterial color="#000000" metalness={1} roughness={0} />
          </mesh>
          <mesh position={[0, 0.1, 0.73]}>
            <boxGeometry args={[0.6, 0.1, 0.05]} />
            {glowMaterial}
          </mesh>
          {/* Ear details */}
          <Cylinder args={[0.3, 0.3, 1.5, 32]} rotation={[0, 0, Math.PI/2]} position={[0, 0, 0]}>
            {accentMaterial}
          </Cylinder>
        </group>

        {/* Neck */}
        <Cylinder args={[0.2, 0.3, 0.6, 32]} position={[0, 1.8, 0]}>
          {accentMaterial}
        </Cylinder>

        {/* Torso */}
        <group ref={torsoRef} position={[0, 0.5, 0]}>
          <RoundedBox args={[2, 2.2, 1]} radius={0.2} smoothness={4}>
            {bodyMaterial}
          </RoundedBox>
          {/* Core Glow */}
          <mesh position={[0, 0, 0.51]}>
            <circleGeometry args={[0.3, 32]} />
            {glowMaterial}
          </mesh>
          {/* Accent plates */}
          <RoundedBox args={[1.6, 0.8, 1.1]} position={[0, 0.4, 0]} radius={0.1}>
            {accentMaterial}
          </RoundedBox>
          <RoundedBox args={[1.6, 0.5, 1.1]} position={[0, -0.6, 0]} radius={0.1}>
            {accentMaterial}
          </RoundedBox>
        </group>

        {/* Arms (Resting) */}
        {/* Left Arm */}
        <group position={[-1.3, 1.2, 0]}>
          <RoundedBox args={[0.6, 1.8, 0.6]} radius={0.1} position={[0, -0.6, 0]} rotation={[0, 0, 0.2]}>
            {bodyMaterial}
          </RoundedBox>
        </group>
        {/* Right Arm */}
        <group position={[1.3, 1.2, 0]}>
          <RoundedBox args={[0.6, 1.8, 0.6]} radius={0.1} position={[0, -0.6, 0]} rotation={[0, 0, -0.2]}>
            {bodyMaterial}
          </RoundedBox>
        </group>

      </group>
    </Float>
  );
}
