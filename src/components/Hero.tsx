import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import siteConfig from '../config/site';
import AnimatedRoles from './AnimatedRoles';
import ProfilePhoto from './ProfilePhoto';
import { useResumeAvailability } from '../hooks/useResumeAvailability';
import { useReducedMotion } from '../hooks/useReducedMotion';

const Hero3DScene = lazy(() => import('./Hero3DScene'));

interface HeroProps {
  onNotify: (message: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const TECH_LABELS = [
  { label: 'Blockchain', className: 'top-4 left-4 sm:top-6 sm:left-6' },
  { label: 'Web3 & DApps', className: 'top-8 right-2 sm:top-10 sm:right-6' },
  { label: 'React & TS', className: 'bottom-16 left-2 sm:bottom-20 sm:left-4' },
  { label: 'Python & Java', className: 'bottom-6 right-4 sm:bottom-8 sm:right-8' },
];

function SceneFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div
          className="absolute inset-0 rounded-full border border-electric-blue/30 animate-spin"
          style={{ animationDuration: '20s' }}
        />
        <div
          className="absolute inset-6 rounded-full border border-electric-violet/25 animate-spin"
          style={{ animationDuration: '15s', animationDirection: 'reverse' }}
        />
        <div
          className="absolute inset-12 rounded-full border border-electric-cyan/25 animate-spin"
          style={{ animationDuration: '25s' }}
        />
      </div>
    </div>
  );
}

export default function Hero({ onNotify }: HeroProps) {
  const resumeAvailable = useResumeAvailability();
  const reducedMotion = useReducedMotion();
  const sceneContainerRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleResumeClick = useCallback(() => {
    if (!resumeAvailable) {
      onNotify('Resume will be available shortly.');
      return;
    }
    const link = document.createElement('a');
    link.href = siteConfig.resumePath;
    link.download = `${siteConfig.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [resumeAvailable, onNotify]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType !== 'mouse' || !sceneContainerRef.current) return;
      const rect = sceneContainerRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setParallax({ x: nx * 10, y: ny * 10 });
    },
    [reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

  const nameParts = siteConfig.name.split(' ');
  const firstPart = nameParts.slice(0, 2).join(' ');
  const secondPart = nameParts.slice(2).join(' ');

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-12 lg:py-16"
    >
      {/* Gradient mesh background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-blue-400/12 blur-[130px] dark:bg-electric-cyan/10" />
        <div className="absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full bg-violet-400/10 blur-[120px] dark:bg-electric-violet/10" />
        <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-cyan-400/8 blur-[120px] dark:bg-electric-magenta/[0.07]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:gap-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left"
        >
          {/* Introductory label */}
          <motion.p
            variants={itemVariants}
            className="mb-3 inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-electric-cyan"
          >
            <span className="inline-block h-px w-6 bg-electric-cyan" aria-hidden="true" />
            <span>HELLO, I&apos;M</span>
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="mb-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="bg-gradient-to-r from-electric-cyan via-electric-blue to-electric-violet gradient-text">
              {firstPart}
            </span>{' '}
            <br className="hidden sm:block" />
            <span>{secondPart}</span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div variants={itemVariants} className="mb-5 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
              <AnimatedRoles />
            </div>
          </motion.div>

          {/* Professional Introduction */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-base lg:mx-0"
          >
            {siteConfig.heroIntroduction}
          </motion.p>

          {/* Availability Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300 shadow-sm shadow-emerald-500/10"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!reducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>Open to internships and opportunities</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <button
              type="button"
              onClick={handleResumeClick}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-electric-blue to-electric-violet px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.98]"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-blue-200/90 bg-white/90 px-5 py-3 text-sm font-semibold text-navy-800 shadow-sm shadow-blue-500/10 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-blue-400 hover:bg-blue-50/70 hover:shadow-md active:scale-[0.97] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:shadow-none dark:hover:border-blue-400/50 dark:hover:bg-white/10"
            >
              <GitHubIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>View GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-200/90 bg-white/90 px-5 py-3 text-sm font-semibold text-navy-800 shadow-sm shadow-violet-500/10 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-violet-400 hover:bg-violet-50/70 hover:shadow-md active:scale-[0.97] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:shadow-none dark:hover:border-violet-400/50 dark:hover:bg-white/10"
            >
              <LinkedInIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column — 3D Blockchain Network + Larger Profile Photo */}
        <motion.div
          ref={sceneContainerRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          variants={scaleInVariants}
          initial="hidden"
          animate="visible"
          className="relative flex w-full max-w-[520px] flex-1 items-center justify-center lg:max-w-none"
        >
          <div className="relative flex h-[360px] w-full items-center justify-center rounded-3xl border border-blue-200/80 light-glass glass-card dark:border-white/10 dark:bg-none dark:bg-navy-900/40 sm:h-[440px] lg:h-[520px]">
            {/* Ambient glow behind frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-electric-blue/30 via-electric-violet/25 to-electric-cyan/30 blur-3xl animate-glow-pulse"
            />

            {/* 3D Blockchain Network Layer */}
            <div
              className="absolute inset-0 transition-transform duration-200 ease-out"
              style={{
                transform: reducedMotion
                  ? undefined
                  : `translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)`,
              }}
            >
              <Suspense fallback={<SceneFallback />}>
                <Hero3DScene />
              </Suspense>
            </div>

            {/* Central Profile Photo Frame (increased size) */}
            <div
              className="relative z-10 transition-transform duration-200 ease-out"
              style={{
                transform: reducedMotion
                  ? undefined
                  : `translate3d(${-parallax.x * 0.4}px, ${-parallax.y * 0.4}px, 0)`,
              }}
            >
              <ProfilePhoto className="h-52 w-52 sm:h-64 sm:w-64 lg:h-72 lg:w-72 shadow-2xl shadow-blue-500/25" />
            </div>

            {/* Floating Tech Labels */}
            {TECH_LABELS.map((item, idx) => (
              <div
                key={item.label}
                aria-hidden="true"
                className={`pointer-events-none absolute z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-navy-900/80 dark:text-slate-200 ${item.className}`}
                style={{
                  transform: reducedMotion
                    ? undefined
                    : `translate3d(${parallax.x * (idx % 2 === 0 ? 0.35 : -0.35)}px, ${parallax.y * 0.35}px, 0)`,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-electric-cyan" />
                {item.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
