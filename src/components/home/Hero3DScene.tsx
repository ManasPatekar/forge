"use client";

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Sparkles, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

function BlastElement() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.5}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial 
        color="#111" 
        metalness={1} 
        roughness={0.2} 
        emissive="#ff3d00"
        emissiveIntensity={0.5}
        wireframe={true}
      />
    </mesh>
  );
}

function InnerCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= delta * 0.5;
      meshRef.current.rotation.z += delta * 0.1;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.6, 2]} />
      <meshStandardMaterial 
        color="#ff5722"
        emissive="#ff5722"
        emissiveIntensity={1.5}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function Hero3DScene() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
          <fog attach="fog" args={['#0a0a0a', 2, 10]} />
          
          <ambientLight intensity={0.1} />
          <pointLight position={[2, 2, 2]} intensity={2} color="#ff5722" />
          <pointLight position={[-2, -2, -2]} intensity={1} color="#d32f2f" />
          
          <group position={[0, 0, 0]}>
            <BlastElement />
            <InnerCore />
          </group>

          <Sparkles count={200} scale={10} size={2} speed={0.4} opacity={0.5} color="#ff5722" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <Environment preset="night" />
        </Canvas>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-none px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
        >
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-2xl">
            Controlled <span className="text-[var(--color-brand-orange)]">Power</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-light mb-8">
            Engineering advanced blast solutions for the modern industrial frontier.
          </p>
          <div className="pointer-events-auto flex justify-center gap-6">
            <button className="px-8 py-3 bg-[var(--color-brand-orange)] hover:bg-[#ff3d00] text-black font-bold uppercase tracking-widest text-sm transition-all shadow-[0_0_20px_rgba(255,87,34,0.3)]">
              Discover Technology
            </button>
            <button className="px-8 py-3 outline outline-1 outline-[var(--color-brand-grey)] hover:bg-white/5 text-white font-bold uppercase tracking-widest text-sm transition-all md:block hidden">
              View Case Studies
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black pointer-events-none z-10" 
           style={{ background: 'radial-gradient(circle, transparent 30%, #000 100%)' }}></div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="uppercase text-[10px] tracking-[0.3em] font-bold text-gray-500">Initiate Sequence</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-brand-orange)] to-transparent animate-pulse"></div>
      </div>
    </div>
  );
}
