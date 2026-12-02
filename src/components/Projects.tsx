import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import projects from '../data/projects';
import ProjectCard from './ProjectCard';

interface ProjectsProps {
  onNotify?: (message: string) => void;
}

export default function Projects({ onNotify }: ProjectsProps) {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            Portfolio
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 sm:text-lg">
            Exploring ideas and turning them into working experiences.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="flex"
            >
              <ProjectCard project={project} onNotify={onNotify} />
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center text-sm font-medium text-slate-500 dark:text-slate-400"
        >
          Projects will be added soon. I’m currently building and learning.
        </motion.p>
      </div>
    </section>
  );
}
