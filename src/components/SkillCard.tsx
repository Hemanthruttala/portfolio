import { useRef, useState } from 'react';
import {
  Link as LinkIcon,
  Globe,
  Monitor,
  Terminal,
  Coffee,
  Network,
  MessageCircle,
  Code2,
  Blocks,
  Workflow,
  Database,
  Brain,
  Clock,
} from 'lucide-react';
import type { Skill } from '../types';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SkillCardProps {
  skill: Skill;
  gradient: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Link: LinkIcon,
  Globe,
  Monitor,
  Terminal,
  Coffee,
  Network,
  MessageCircle,
  Code2,
  Blocks,
  Workflow,
  Database,
  Brain,
  Clock,
};

export default function SkillCard({ skill, gradient }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const Icon = ICON_MAP[skill.icon] || Code2;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      tabIndex={0}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="group relative h-full rounded-2xl border border-blue-200/80 light-glass p-5 glass-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-500/15 focus-visible:border-blue-500 dark:border-white/10 dark:bg-none dark:bg-navy-900/60 dark:hover:border-blue-400/40"
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h4 className="text-base font-semibold text-navy-900 dark:text-white">
            {skill.name}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
            {skill.description}
          </p>
        </div>
      </div>
    </div>
  );
}
