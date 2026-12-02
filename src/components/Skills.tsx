import { motion } from 'framer-motion';
import { Blocks, Code2, BookOpen, Users, Layers } from 'lucide-react';
import skillCategories from '../data/skills';
import SkillCard from './SkillCard';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Blocks,
  Code2,
  BookOpen,
  Users,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Capabilities
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Technical Strengths
          </h2>
          <p className="mt-3 text-base text-navy-600 dark:text-slate-400 sm:text-lg">
            Building a foundation for thoughtful, useful technology.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="space-y-10">
          {skillCategories.map((category, catIdx) => {
            const CatIcon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="rounded-3xl border border-blue-200/75 bg-gradient-to-br from-blue-50/70 via-white/75 to-violet-50/70 p-6 sm:p-8 glass-card shadow-sm shadow-blue-500/5 dark:border-white/10 dark:bg-none dark:bg-navy-900/35 dark:shadow-none"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${category.gradient} text-white shadow-sm`}
                  >
                    <CatIcon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white sm:text-xl">
                    {category.title}
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={`${category.title}-${skillIdx}-${skill.name}`}
                      initial={{ opacity: 0, y: 18, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: skillIdx * 0.08 }}
                      className="h-full"
                    >
                      <SkillCard
                        skill={skill}
                        gradient={category.gradient}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center text-sm font-medium text-slate-500 dark:text-slate-400"
        >
          Continuously learning and expanding my development toolkit.
        </motion.p>
      </div>
    </section>
  );
}
