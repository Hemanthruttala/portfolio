import { useRef, useState } from 'react';
import { ExternalLink, Code2, Sparkles } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import type { Project } from '../types';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectCardProps {
  project: Project;
  onNotify?: (message: string) => void;
}

export default function ProjectCard({ project, onNotify }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);

  const isUpcoming = project.status === 'upcoming';
  const showImage = Boolean(project.image && !imgError);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 6, rotateY: x * 6 });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-blue-200/80 light-glass glass-card transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-xl hover:shadow-blue-500/15 dark:border-white/10 dark:bg-none dark:bg-navy-900/60 dark:hover:border-blue-400/40"
    >
      {/* Project Image / Designed Geometric Placeholder */}
      <div className="relative h-48 w-full overflow-hidden border-b border-blue-200/70 bg-gradient-to-br from-blue-100/80 via-violet-100/60 to-cyan-100/70 dark:border-white/10 dark:from-navy-800 dark:via-navy-900 dark:to-navy-800">
        {showImage ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
            {/* Subtle grid background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20 dark:opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
                backgroundSize: '20px 20px',
              }}
            />
            {/* Glowing geometric emblem */}
            <div className="relative flex flex-col items-center gap-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/25 bg-white/70 shadow-lg shadow-blue-500/10 backdrop-blur-md dark:border-white/15 dark:bg-white/5">
                <Code2 className="h-7 w-7 text-electric-blue dark:text-electric-cyan" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
                Preview Coming Soon
              </span>
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-blue-700 backdrop-blur-md dark:border-blue-400/25 dark:bg-navy-950/80 dark:text-blue-300">
            <Sparkles className="h-3 w-3 text-electric-cyan" aria-hidden="true" />
            {isUpcoming ? 'Upcoming Project' : project.status === 'in-progress' ? 'In Progress' : 'Completed'}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-navy-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-blue-200/80 bg-blue-50/80 px-2.5 py-1 text-xs font-medium text-navy-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center gap-3 border-t border-blue-200/60 pt-4 dark:border-white/10">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white/90 px-3 py-2 text-xs font-semibold text-navy-800 transition-all duration-200 hover:scale-[1.02] hover:border-blue-500 hover:text-blue-600 active:scale-[0.98] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-blue-400"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              disabled
              onClick={() => onNotify?.('GitHub repository coming soon.')}
              title="Coming soon"
              aria-label="GitHub repository coming soon"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-blue-200/60 bg-blue-50/50 px-3 py-2 text-xs font-semibold text-navy-600/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-500"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Coming soon
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-blue to-electric-violet px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              disabled
              onClick={() => onNotify?.('Live demo coming soon.')}
              title="Coming soon"
              aria-label="Live demo coming soon"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-blue-200/60 bg-blue-50/50 px-3 py-2 text-xs font-semibold text-navy-600/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-500"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Coming soon
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
