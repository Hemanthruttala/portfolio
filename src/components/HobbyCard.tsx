import { Cpu, Blocks, Code2, Sparkles, Trophy, Compass } from 'lucide-react';
import type { Hobby } from '../types';
import TiltCard from './TiltCard';

interface HobbyCardProps {
  hobby: Hobby;
}

const HOBBY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Blocks,
  Code2,
  Sparkles,
  Trophy,
  Compass,
};

export default function HobbyCard({ hobby }: HobbyCardProps) {
  const Icon = HOBBY_ICONS[hobby.icon] || Sparkles;

  return (
    <TiltCard className="h-full" maxTilt={7}>
      <article
        tabIndex={0}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-blue-200/80 light-glass p-6 glass-card transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-xl hover:shadow-blue-500/15 focus-visible:border-electric-blue dark:border-white/10 dark:bg-none dark:bg-navy-900/60 dark:hover:border-blue-400/40 dark:hover:shadow-blue-500/10"
      >
        {/* Subtle top gradient glow on hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${hobby.accent} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
        />

        <div
          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${hobby.accent} text-white shadow-md shadow-blue-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <h3 className="text-lg font-bold text-navy-900 dark:text-white">
          {hobby.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
          {hobby.description}
        </p>
      </article>
    </TiltCard>
  );
}
