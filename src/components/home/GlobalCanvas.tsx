"use client";

import React, { useRef, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Environment, 
  Sparkles, 
  Stars, 
  Float, 
  PerspectiveCamera,
  Sky,
  Text,
  Html,
} from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/lib/store';
import gsap from 'gsap';

const BLAST_ORIGIN = new THREE.Vector3(0, -5, -40);
const EXPLOSION_START = 0.2; // Scroll progress when explosion starts
const EXPLOSION_PEAK = 0.35;  // Scroll progress when explosion hits peak

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
}

// 1. IMPROVED VIDEO SCRUBBING (FIXED ZOOM)
function ScrubVideo() {
  const scrollProgress = useStore((state) => state.scrollProgress);
  const meshRef = useRef<THREE.Mesh>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoTexture, setVideoTexture] = useState<THREE.VideoTexture | null>(null);

  useEffect(() => {
    const video = document.createElement('video');
    video.src = '/video.mp4';
    video.muted = true;
    video.loop = false;
    video.playsInline = true;
    video.preload = "auto";
    video.load();
    videoRef.current = video;

    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    setVideoTexture(texture);

    return () => {
      video.pause();
      video.src = "";
      video.remove();
    };
  }, []);

  useFrame((state) => {
    if (videoRef.current && videoRef.current.duration) {
      const targetTime = scrollProgress * videoRef.current.duration;
      // Precision scrubbing
      videoRef.current.currentTime = targetTime;
      
      if (meshRef.current) {
        // Subtle rising motion
        meshRef.current.position.y = 10 + scrollProgress * 25;
        
        // DECISIVE ZOOM FIX: Responsive scaling to fit viewport
        const distance = 50 - meshRef.current.position.z;
        const vFov = (state.camera as THREE.PerspectiveCamera).fov * Math.PI / 180;
        const visibleHeight = 2 * Math.tan(vFov / 2) * distance;
        const visibleWidth = visibleHeight * state.viewport.aspect;
        
        // We want the video to fit OR cover the screen based on aspect
        // Scale the plane to slightly larger than visible area for "safe" bleed
        meshRef.current.scale.set(visibleWidth * 1.1 / 200, visibleHeight * 1.1 / 112.5, 1);
      }
    }
  });

  if (!videoTexture) return null;

  return (
    <mesh ref={meshRef} position={[0, 10, -150]}>
      {/* Base geometry is normalized, scaling happens in useFrame */}
      <planeGeometry args={[200, 112.5]} /> 
      <meshBasicMaterial 
        map={videoTexture} 
        toneMapped={false} 
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// 2. MOUNTAIN GEOMETRY (VISIBLE BEFORE BLAST)
function Mountains() {
  const scrollProgress = useStore((state) => state.scrollProgress);
  const meshRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(800, 400, 120, 120);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const noise = 
            Math.sin(x * 0.04) * Math.cos(y * 0.04) * 20 + 
            Math.sin(x * 0.08) * 8 + 
            Math.abs(Math.cos(x * 0.06) * Math.sin(y * 0.06)) * 12;
        pos.setZ(i, noise > 0 ? noise : 0);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const blastFactor = Math.max(0, (scrollProgress - EXPLOSION_START) / (EXPLOSION_PEAK - EXPLOSION_START));
      meshRef.current.position.y = -60 + scrollProgress * 15 - (blastFactor * 25);
      
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = blastFactor * 10;
      mat.opacity = 1 - Math.min(0.7, blastFactor * 1.1);
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -60, -90]} rotation={[-Math.PI / 2.15, 0, 0]}>
      <meshStandardMaterial 
        color="#080c14" 
        roughness={0.9} 
        metalness={0.1} 
        flatShading 
        transparent
        emissive="#ff3300"
        emissiveIntensity={0}
      />
    </mesh>
  );
}

// 2.5 HUD TELEMETRY (FLOATING IN 3D SPACE)
function HUD3D() {
  const scrollProgress = useStore((state) => state.scrollProgress);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.03;
      groupRef.current.position.y = scrollProgress * 50;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -20]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Text
          position={[-35, 15, 0]}
          fontSize={1.2}
          color="#ff4400"
          anchorX="left"
          anchorY="middle"
          fillOpacity={0.6}
        >
          {`COORD_X: 42.128\nCOORD_Y: 71.992\nALT: 1240m`}
        </Text>
        <Text
          position={[35, -15, 0]}
          fontSize={1.2}
          color="#38bdf8"
          anchorX="right"
          anchorY="middle"
          fillOpacity={0.4}
        >
          {`EST_IMPACT: T-MINUS 0.4s\nSEISMIC: NOMINAL\nSYSTEM: ACTIVE`}
        </Text>
      </Float>
      
      {/* Decorative HUD lines */}
      <mesh position={[-36, 15, -1]}>
        <planeGeometry args={[10, 0.1]} />
        <meshBasicMaterial color="#ff4400" transparent opacity={0.3} />
      </mesh>
      <mesh position={[36, -15, -1]}>
        <planeGeometry args={[10, 0.1]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

// 2.6 CINEMATIC 3D TEXT (INTERWOVEN)
function CinematicText3D() {
  const scrollProgress = useStore((state) => state.scrollProgress);
  const textRef1 = useRef<THREE.Group>(null);
  const textRef2 = useRef<THREE.Group>(null);

  useFrame(() => {
    if (textRef1.current && textRef2.current) {
      const blastFactor = Math.max(0, (scrollProgress - EXPLOSION_START) * 5);
      textRef1.current.position.z = -50 + blastFactor * 20;
      textRef2.current.position.z = -45 + blastFactor * 30;
      textRef1.current.opacity = 1 - Math.min(1, blastFactor);
      textRef2.current.opacity = 1 - Math.min(1, blastFactor);
    }
  });

  return (
    <group position={[0, 5, -50]}>
      <group ref={textRef1}>
        <Text
          position={[0, 8, 0]}
          fontSize={12}
          color="white"
          anchorX="center"
          anchorY="middle"
          letterSpacing={-0.05}
        >
          CONTROLLED
        </Text>
      </group>
      <group ref={textRef2} position={[0, -4, 5]}>
        <Text
          position={[0, 0, 0]}
          fontSize={15}
          color="#ff4400"
          anchorX="center"
          anchorY="middle"
          letterSpacing={-0.08}
        >
          POWER
        </Text>
      </group>
    </group>
  );
}

// 3. FRAGMENTS (FLY TOWARD USER)
const dummy = new THREE.Object3D();
function RockFragments() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const scrollProgress = useStore((state) => state.scrollProgress);
  const isMobile = useIsMobile();
  const count = isMobile ? 60 : 200;
  
  const fragments = useMemo(() => {
    return Array.from({ length: 250 }).map(() => ({
      initialX: (Math.random() - 0.5) * 120,
      initialY: (Math.random() - 0.5) * 80 - 20,
      initialZ: -40 - Math.random() * 60, 
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.2) * 40,
        70 + Math.random() * 120 // Forward speed
      ),
      rotation: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
      rotVel: [Math.random() * 4, Math.random() * 4, Math.random() * 4] as [number, number, number],
      scale: 0.5 + Math.random() * 2.5,
    }));
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const blastImpact = Math.max(0, (scrollProgress - EXPLOSION_START) * 12);
    
    for (let i = 0; i < count; i++) {
      const frag = fragments[i];
      const x = frag.initialX + frag.velocity.x * blastImpact;
      const y = frag.initialY + frag.velocity.y * blastImpact;
      const z = frag.initialZ + frag.velocity.z * blastImpact;

      dummy.position.set(x, y, z);
      dummy.rotation.x = frag.rotation.x + state.clock.elapsedTime * frag.rotVel[0];
      dummy.rotation.y = frag.rotation.y + state.clock.elapsedTime * frag.rotVel[1];
      
      // Scale down or hide as they pass the camera (at Z=50)
      const distToCam = 50 - z;
      const scale = distToCam < 0 ? 0 : frag.scale;
      dummy.scale.setScalar(scale);

      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null as any, null as any, 250]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial 
        color="#222" 
        roughness={0.8} 
        metalness={0.4} 
        emissive="#ff5722" 
        emissiveIntensity={0.5} 
      />
    </instancedMesh>
  );
}

// 4. BLAST FLASH 
function BlastFlash() {
  const scrollProgress = useStore((state) => state.scrollProgress);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      const impact = Math.max(0, 1 - Math.abs(scrollProgress - EXPLOSION_START) * 20);
      meshRef.current.scale.setScalar(impact * 400);
      (meshRef.current.material as THREE.MeshStandardMaterial).opacity = impact * 0.9;
    }
  });

  return (
    <mesh ref={meshRef} position={BLAST_ORIGIN}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial 
        color="#fff" 
        emissive="#ffcc00" 
        emissiveIntensity={60} 
        transparent 
        opacity={0} 
        side={THREE.BackSide}
      />
    </mesh>
  );
}

export default function GlobalCanvas() {
  const scrollProgress = useStore((state) => state.scrollProgress);

  return (
    <>
      {/* Background Layer (Sky, Stars, Scrub Video) */}
      <div className="fixed inset-0 z-0 bg-black">
        <Canvas dpr={[1, 2]} gl={{ antialias: false }}>
          <PerspectiveCamera makeDefault position={[0, 5, 50]} fov={50} />
          <fog attach="fog" args={['#000', 60, 450]} />
          
          <Stars radius={300} depth={60} count={4000} factor={7} saturation={0} fade speed={1} />
          <Sky distance={450000} sunPosition={[0, -0.05, -1]} inclination={0} azimuth={0.25} turbidity={5} rayleigh={0.1} />
          
          <ambientLight intensity={0.5} />
          <pointLight 
            position={[0, 50, -100]} 
            intensity={scrollProgress > EXPLOSION_START ? 3000 : 0} 
            color="#ff4400" 
          />
          
          <ScrubVideo />
          <Mountains />
          <CinematicText3D />
          <HUD3D />
          <Environment preset="night" />
        </Canvas>
      </div>

      {/* Foreground Layer (Fragments, Sparkles, Flash) */}
      <div className="fixed inset-0 z-40 pointer-events-none">
        <Canvas dpr={[1, 2]} gl={{ antialias: false, alpha: true }}>
          <PerspectiveCamera makeDefault position={[0, 5, 50]} fov={50} />
          
          <ambientLight intensity={0.4} />
          <RockFragments />
          <BlastFlash />
          
          <Sparkles 
            count={scrollProgress > EXPLOSION_START ? 1200 : 300} 
            scale={160} 
            size={scrollProgress > EXPLOSION_START ? 5 : 2} 
            speed={2} 
            color="#ffaa00"
            opacity={0.5}
          />
          
          <Environment preset="night" />
        </Canvas>
      </div>

      {/* Cinematic Vignette */}
      <div className="fixed inset-0 pointer-events-none z-50 shadow-[inset_0_0_200px_rgba(0,0,0,1)] bg-[radial-gradient(circle_at_center,transparent_0%,black_160%)] opacity-80" />
    </>
  );
}
