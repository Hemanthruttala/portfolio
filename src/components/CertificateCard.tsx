import { Award, ExternalLink, Calendar, Building } from 'lucide-react';
import type { Certification } from '../types';
import TiltCard from './TiltCard';

interface CertificateCardProps {
  certification: Certification;
}

export default function CertificateCard({ certification }: CertificateCardProps) {
  const hasCredential = Boolean(certification.credentialUrl || certification.image);
  const isPlaceholder = !certification.provider && !hasCredential;

  return (
    <TiltCard maxTilt={6} className="w-full h-full">
      <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-200/80 light-glass p-6 glass-card transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-lg hover:shadow-violet-500/15 dark:border-white/10 dark:bg-none dark:bg-navy-900/60 dark:hover:border-violet-400/40 dark:hover:shadow-violet-500/10">
        {/* Decorative top accent border */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-electric-blue via-electric-violet to-electric-cyan opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-electric-violet transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:text-violet-300">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="rounded-full border border-blue-200/80 bg-blue-50/80 px-2.5 py-1 text-[11px] font-medium text-navy-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              {isPlaceholder ? 'Upcoming' : 'Verified'}
            </span>
          </div>

          <h3 className="text-base font-bold text-navy-900 dark:text-white sm:text-lg">
            {isPlaceholder ? 'Certification to be added.' : certification.name}
          </h3>

          {certification.provider && (
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-electric-blue dark:text-electric-cyan">
              <Building className="h-3.5 w-3.5" aria-hidden="true" />
              {certification.provider}
            </p>
          )}

          {certification.date && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-navy-600/80 dark:text-slate-400">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {certification.date}
            </p>
          )}

          {certification.description && (
            <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
              {certification.description}
            </p>
          )}
        </div>

        {/* Credential Action */}
        <div className="mt-6 border-t border-blue-200/60 pt-4 dark:border-white/10">
          {hasCredential ? (
            <a
              href={certification.credentialUrl || certification.image}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition-all duration-200 hover:scale-[1.02] hover:bg-violet-500/20 active:scale-[0.98] dark:text-violet-300"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Credential
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Credential not yet available"
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-blue-200/60 bg-blue-50/50 px-4 py-2 text-xs font-semibold text-navy-600/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-500"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Credential Pending
            </button>
          )}
        </div>
      </article>
    </TiltCard>
  );
}
