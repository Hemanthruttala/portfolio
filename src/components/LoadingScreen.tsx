import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SESSION_KEY = 'portfolio-intro-seen';

const STATUS_MESSAGES = [
  'Initializing digital experience...',
  'Connecting the blockchain network...',
  'Preparing the portfolio...',
  'Almost ready...',
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Packet {
  edgeIdx: number;
  t: number;
  speed: number;
  color: string;
}

/**
 * Lightweight 3D perspective-projected blockchain network canvas.
 * Renders an icosahedral core, orbiting nodes, depth-faded edges,
 * and glowing data packets travelling along the connections.
 */
function Network3DCanvas({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isLowPower =
      window.innerWidth < 768 ||
      (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency || 4) <= 4);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Golden-ratio icosahedron vertices for central 3D geometric core
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawCore: Vec3[] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: (x / len) * 86, y: (y / len) * 86, z: (z / len) * 86 };
    });

    const coreEdges: [number, number][] = [];
    for (let i = 0; i < rawCore.length; i++) {
      for (let j = i + 1; j < rawCore.length; j++) {
        const d = Math.hypot(
          rawCore[i].x - rawCore[j].x,
          rawCore[i].y - rawCore[j].y,
          rawCore[i].z - rawCore[j].z
        );
        if (d < 98) coreEdges.push([i, j]);
      }
    }

    // Outer orbiting blockchain network nodes
    const outerCount = isLowPower ? 8 : 14;
    const outerNodes: Vec3[] = Array.from({ length: outerCount }, (_, i) => {
      const theta = (i / outerCount) * Math.PI * 2;
      const yAngle = Math.sin(i * 1.7) * 0.65;
      const r = 135 + (i % 3) * 26;
      return {
        x: Math.cos(theta) * Math.cos(yAngle) * r,
        y: Math.sin(yAngle) * r,
        z: Math.sin(theta) * Math.cos(yAngle) * r,
      };
    });

    const allBaseNodes = [...rawCore, ...outerNodes];
    const allEdges: [number, number][] = [...coreEdges];
    for (let i = rawCore.length; i < allBaseNodes.length; i++) {
      // Connect each outer node to 2 nearest core vertices and next outer node
      allEdges.push([i, i % rawCore.length]);
      allEdges.push([i, (i + 5) % rawCore.length]);
      const nextOuter =
        rawCore.length + ((i - rawCore.length + 1) % outerNodes.length);
      allEdges.push([i, nextOuter]);
    }

    const packetColors = ['#06b6d4', '#3b82f6', '#8b5cf6'];
    const packetCount = isLowPower ? 10 : 18;
    const packets: Packet[] = Array.from({ length: packetCount }, (_, i) => ({
      edgeIdx: Math.floor((i * allEdges.length) / packetCount),
      t: Math.random(),
      speed: 0.008 + Math.random() * 0.01,
      color: packetColors[i % packetColors.length],
    }));

    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Network formation fade-in
      const formationAlpha = Math.min(1, elapsed / 0.45);
      const rotY = elapsed * 0.55;
      const rotX = Math.sin(elapsed * 0.4) * 0.28;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const fov = 420;

      const projected = allBaseNodes.map((pt, idx) => {
        const organic = idx >= rawCore.length ? Math.sin(elapsed * 1.4 + idx) * 6 : 0;
        const px = pt.x + organic;
        const py = pt.y + organic * 0.5;
        const pz = pt.z;

        // Rotate Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const scale = fov / (fov + z2 + 120);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          z: z2,
          scale,
        };
      });

      // Draw edges
      for (let i = 0; i < allEdges.length; i++) {
        const [a, b] = allEdges[i];
        const pa = projected[a];
        const pb = projected[b];
        const isCore = a < rawCore.length && b < rawCore.length;
        const depthAlpha = Math.max(0.12, Math.min(0.85, (pa.scale + pb.scale) * 0.5));
        const alpha =
          formationAlpha *
          depthAlpha *
          (isCore ? (isDark ? 0.55 : 0.42) : isDark ? 0.25 : 0.2);

        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.strokeStyle = isCore
          ? `rgba(59, 130, 246, ${alpha})`
          : `rgba(139, 92, 246, ${alpha})`;
        ctx.lineWidth = isCore ? 1.25 : 0.85;
        ctx.stroke();
      }

      // Draw travelling data packets
      for (const pkt of packets) {
        pkt.t += pkt.speed;
        if (pkt.t > 1) {
          pkt.t = 0;
          pkt.edgeIdx = (pkt.edgeIdx + 3) % allEdges.length;
        }
        const [a, b] = allEdges[pkt.edgeIdx];
        const pa = projected[a];
        const pb = projected[b];
        const x = pa.sx + (pb.sx - pa.sx) * pkt.t;
        const y = pa.sy + (pb.sy - pa.sy) * pkt.t;

        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.globalAlpha = formationAlpha * 0.9;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const isCore = i < rawCore.length;
        const r = (isCore ? 2.8 : 2.2) * p.scale;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = isCore
          ? isDark
            ? 'rgba(6, 182, 212, 0.9)'
            : 'rgba(37, 99, 235, 0.85)'
          : isDark
            ? 'rgba(139, 92, 246, 0.85)'
            : 'rgba(124, 58, 237, 0.75)';
        ctx.globalAlpha = formationAlpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}

export default function LoadingScreen() {
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isDark] = useState(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (!isVisible || reducedMotion) {
      setIsVisible(false);
      return;
    }

    const start = performance.now();
    const minIntroDuration = 1400; // Brief, polished intro
    let rafId: number;
    let finished = false;

    const complete = () => {
      if (finished) return;
      finished = true;
      sessionStorage.setItem(SESSION_KEY, '1');
      setTimeout(() => setIsVisible(false), 180);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minIntroDuration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (pct < 28) setMessageIndex(0);
      else if (pct < 58) setMessageIndex(1);
      else if (pct < 86) setMessageIndex(2);
      else setMessageIndex(3);

      if (ratio < 1 || document.readyState === 'loading') {
        rafId = requestAnimationFrame(tick);
      } else {
        complete();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, reducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#f3f7ff] via-[#eef4ff] to-[#f5f3ff] px-4 dark:bg-none dark:bg-navy-950"
        >
          {/* Cinematic ambient lighting layers */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-blue/20 blur-[120px] dark:bg-electric-blue/15" />
            <div className="absolute left-1/3 top-1/3 h-[280px] w-[280px] rounded-full bg-electric-violet/20 blur-[100px] dark:bg-electric-violet/15" />
            <div className="absolute bottom-1/4 right-1/3 h-[260px] w-[260px] rounded-full bg-electric-cyan/20 blur-[100px] dark:bg-electric-cyan/15" />
          </div>

          {/* 3D Blockchain Network Stage + Central Logo */}
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
            {/* CSS 3D Orbital Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-full border border-electric-cyan/35 animate-spin-slow"
              style={{ transform: 'perspective(800px) rotateX(62deg)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-electric-violet/35 animate-spin"
              style={{
                animationDuration: '14s',
                animationDirection: 'reverse',
                transform: 'perspective(800px) rotateY(58deg)',
              }}
            />

            {/* 3D Network Canvas */}
            <div className="absolute inset-0">
              <Network3DCanvas isDark={isDark} />
            </div>

            {/* Central Logo Reveal with Glass Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex items-center justify-center rounded-3xl border border-blue-300/60 bg-white/75 p-3 shadow-2xl shadow-blue-500/25 backdrop-blur-xl dark:border-blue-400/25 dark:bg-navy-900/75"
            >
              <Logo size="lg" animateHover={false} />
            </motion.div>
          </div>

          {/* Typography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-4 flex max-w-lg flex-col items-center text-center"
          >
            <h1 className="bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-violet gradient-text text-base font-extrabold tracking-[0.18em] sm:text-xl">
              RUTTALA HEMANTH SRI SATYA SAI
            </h1>
            <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-navy-700/80 dark:text-slate-300/80 sm:text-xs">
              BLOCKCHAIN | WEB3 | FRONTEND DEVELOPMENT
            </p>

            {/* Progress Bar */}
            <div className="mt-6 w-60 sm:w-72">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-blue-200/70 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-violet shadow-[0_0_12px_rgba(59,130,246,0.6)] transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={messageIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium text-navy-600 dark:text-slate-400"
                  >
                    {STATUS_MESSAGES[messageIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="font-semibold tabular-nums text-electric-blue dark:text-electric-cyan">
                  {progress}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
