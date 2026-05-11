import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import RobotScene from './3d/RobotScene';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-dark-bg flex items-center justify-center">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-[purple]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vh] bg-[#e11d48]/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Big Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none z-0">
        <h1 className="text-[15vw] font-black text-white/[0.03] tracking-tighter whitespace-nowrap">
          AHMEDULLAH
        </h1>
      </div>

      {/* 3D Canvas wrapper */}
      <div className="absolute inset-0 z-10 w-full h-full">
        <Canvas className="pointer-events-auto">
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          
          {/* Lighting */}
          <ambientLight intensity={1.5} />
          <directionalLight position={[0, 10, 5]} intensity={2.5} color="#38bdf8" />
          <directionalLight position={[0, -10, 5]} intensity={1} color="#e11d48" />
          <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" castShadow />
          
          <Environment preset="city" />
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
          
          <Suspense fallback={null}>
            <RobotScene />
          </Suspense>
        </Canvas>
      </div>
      
      {/* UI Overlay */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-bounce opacity-50 pointer-events-none">
        <span className="text-sm tracking-widest uppercase mb-2 font-mono">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
