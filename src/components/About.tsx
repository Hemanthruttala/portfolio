import { motion } from 'framer-motion';
import {
  GraduationCap,
  Building2,
  Calendar,
  MapPin,
  Blocks,
  Layout,
  Cpu,
  Sparkles,
} from 'lucide-react';
import siteConfig from '../config/site';
import TiltCard from './TiltCard';

const FEATURE_CARDS = [
  {
    title: 'Blockchain & Decentralization',
    description: 'Interest in blockchain technology and decentralized applications.',
    icon: Blocks,
    gradient: 'from-electric-blue to-electric-cyan',
  },
  {
    title: 'Building for the Web',
    description: 'Interest in frontend interfaces and interactive web experiences.',
    icon: Layout,
    gradient: 'from-electric-violet to-electric-magenta',
  },
  {
    title: 'Learning & Problem-Solving',
    description:
      'Focus on learning programming, data structures, algorithms, and practical development.',
    icon: Cpu,
    gradient: 'from-electric-cyan to-electric-blue',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Background
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            About Me
          </h2>
          <p className="mt-3 text-base text-navy-600 dark:text-slate-400 sm:text-lg">
            Curious by nature. Driven by technology.
          </p>
        </motion.div>

        {/* Main Grid: Summary + Education Card */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Personal Summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-2xl border border-blue-200/80 light-glass p-6 sm:p-8 glass-card dark:border-white/10 dark:bg-none dark:bg-navy-900/60 lg:col-span-7"
          >
            <div>
              <h3 className="text-xl font-semibold text-navy-900 dark:text-white sm:text-2xl">
                Exploring Web3 &amp; Modern Frontend Craft
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-navy-600 dark:text-slate-300 sm:text-base">
                I&apos;m pursuing my B.Tech in Computer Science Engineering with a specialization in
                Blockchain at {siteConfig.university}. My curiosity revolves around how
                decentralized systems work under the hood and how thoughtful frontend design makes
                complex technology approachable for everyday users.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-navy-600 dark:text-slate-300 sm:text-base">
                Alongside building with React, TypeScript, Python, and Java, I spend time
                strengthening my fundamentals in data structures, algorithms, and clear technical
                communication—aiming to contribute meaningfully in internships, hackathons, and
                collaborative engineering teams.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-blue-200/60 pt-5 text-xs text-navy-700 dark:border-white/10 dark:text-slate-400 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/70 bg-blue-50/80 px-3 py-1.5 dark:border-transparent dark:bg-white/5">
                <MapPin className="h-3.5 w-3.5 text-electric-cyan" aria-hidden="true" />
                {siteConfig.currentLocation}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200/70 bg-violet-50/80 px-3 py-1.5 dark:border-transparent dark:bg-white/5">
                <Building2 className="h-3.5 w-3.5 text-electric-violet" aria-hidden="true" />
                {siteConfig.university}
              </span>
            </div>
          </motion.div>

          {/* Prominent Education Card with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={6} className="h-full">
              <div className="relative h-full overflow-hidden rounded-2xl border border-blue-300/70 bg-gradient-to-br from-blue-50/95 via-white/95 to-violet-50/95 p-6 sm:p-8 glass-card shadow-lg shadow-blue-500/10 transition-all duration-300 hover:border-blue-400/80 hover:shadow-xl hover:shadow-blue-500/15 dark:border-blue-400/20 dark:from-navy-800/80 dark:via-navy-900/80 dark:to-navy-800/80">
            {/* Subtle decorative glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-electric-blue/20 to-electric-violet/20 blur-2xl"
            />

            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-blue to-electric-violet text-white shadow-md shadow-blue-500/25">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                  Education
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                {siteConfig.degree}
              </h3>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-3 dark:border-white/10">
                  <dt className="text-slate-500 dark:text-slate-400">Specialization</dt>
                  <dd className="font-semibold text-electric-blue dark:text-electric-cyan text-right">
                    {siteConfig.specialization}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-3 dark:border-white/10">
                  <dt className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    University
                  </dt>
                  <dd className="font-medium text-slate-800 dark:text-slate-200 text-right">
                    VIT-AP University, Amaravati
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    Expected Graduation
                  </dt>
                  <dd className="rounded-md bg-blue-500/10 px-2.5 py-0.5 font-semibold text-blue-700 dark:text-blue-300">
                    {siteConfig.expectedGraduation}
                  </dd>
                </div>
              </dl>
            </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Supporting Feature Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <TiltCard maxTilt={6} className="h-full">
                  <div className="group h-full rounded-2xl border border-blue-200/80 light-glass p-6 glass-card transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-500/15 dark:border-white/10 dark:bg-none dark:bg-navy-900/50 dark:hover:border-blue-400/30">
                    <div
                      className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-navy-900 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
                      {card.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
