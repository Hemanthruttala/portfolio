import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

/* ── Blockchain Node ── */
function BlockchainNode({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <octahedronGeometry args={[0.2, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.85}
        roughness={0.3}
        metalness={0.7}
      />
    </mesh>
  );
}

/* ── Connection Line ── */
function ConnectionLine({ start, end, color }: { start: [number, number, number]; end: [number, number, number]; color: string }) {
  return (
    <Line
      points={[start, end]}
      color={color}
      transparent
      opacity={0.3}
      lineWidth={1}
    />
  );
}

/* ── Orbital Ring ── */
function OrbitalRing({ radius, color, speed }: { radius: number; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    meshRef.current.rotation.z = state.clock.elapsedTime * speed;
    meshRef.current.rotation.x = Math.PI / 3;
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[radius, 0.008, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        transparent
        opacity={0.4}
      />
    </mesh>
  );
}

/* ── Floating Particles ── */
function FloatingParticles({ count = 30 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const reducedMotion = useReducedMotion();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#60a5fa"
        size={0.03}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

/* ── Main Scene ── */
function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.15;
    groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.1) * 0.05;
  });

  const nodes: { pos: [number, number, number]; color: string; scale: number }[] = [
    { pos: [0, 1.2, 0], color: '#3b82f6', scale: 1.2 },
    { pos: [1.3, 0.3, 0.5], color: '#8b5cf6', scale: 1 },
    { pos: [-1.3, 0.3, -0.3], color: '#06b6d4', scale: 1 },
    { pos: [0.8, -1, -0.4], color: '#d946ef', scale: 0.9 },
    { pos: [-0.8, -1, 0.4], color: '#3b82f6', scale: 0.9 },
    { pos: [0, 0, 1], color: '#8b5cf6', scale: 0.8 },
    { pos: [1.5, -0.5, -0.8], color: '#06b6d4', scale: 0.7 },
    { pos: [-1.5, -0.5, 0.8], color: '#ec4899', scale: 0.7 },
  ];

  const connections: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [2, 4], [3, 5],
    [4, 5], [1, 5], [2, 5], [3, 6], [4, 7],
    [0, 5], [6, 1], [7, 2],
  ];

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {nodes.map((node, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <BlockchainNode position={node.pos} color={node.color} scale={node.scale} />
        </Float>
      ))}

      {/* Connections */}
      {connections.map(([a, b], i) => (
        <ConnectionLine
          key={`line-${i}`}
          start={nodes[a].pos}
          end={nodes[b].pos}
          color="#60a5fa"
        />
      ))}

      {/* Orbital Rings */}
      <OrbitalRing radius={1.8} color="#3b82f6" speed={0.1} />
      <OrbitalRing radius={2.2} color="#8b5cf6" speed={-0.07} />

      {/* Floating particles */}
      <FloatingParticles count={25} />

      {/* Ambient lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={0.8} color="#3b82f6" />
      <pointLight position={[-3, -2, 2]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[0, 2, -3]} intensity={0.4} color="#06b6d4" />
    </group>
  );
}

/* ── CSS Fallback ── */
function CSSFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-48 h-48 sm:w-64 sm:h-64">
        {/* Rotating rings */}
        <div className="absolute inset-0 rounded-full border border-electric-blue/30 animate-spin" style={{ animationDuration: '20s' }} />
        <div className="absolute inset-4 rounded-full border border-electric-violet/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
        <div className="absolute inset-8 rounded-full border border-electric-cyan/20 animate-spin" style={{ animationDuration: '25s' }} />
        
        {/* Center glow */}
        <div className="absolute inset-12 rounded-full bg-gradient-to-br from-electric-blue/10 via-electric-violet/10 to-electric-cyan/10 animate-pulse" />
        
        {/* Nodes */}
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <div
            key={deg}
            className="absolute w-3 h-3 rounded-full bg-electric-blue/60 shadow-lg shadow-electric-blue/30"
            style={{
              top: `${50 + 42 * Math.sin((deg * Math.PI) / 180)}%`,
              left: `${50 + 42 * Math.cos((deg * Math.PI) / 180)}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Exported Component ── */
export default function Hero3DScene() {
  return (
    <div className="w-full h-full min-h-[300px]">
      <ErrorBoundary fallback={<CSSFallback />}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Scene />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}

/* ── Error Boundary ── */
import { Component, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('3D Scene failed to load, using CSS fallback:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
