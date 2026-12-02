import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import hobbies from '../data/hobbies';
import HobbyCard from './HobbyCard';

export default function Hobbies() {
  return (
    <section id="interests" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:border-cyan-400/25 dark:text-cyan-400">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            My Interests
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Beyond the Code
          </h2>
          <p className="mt-3 text-base text-navy-600 dark:text-slate-400 sm:text-lg">
            Curiosities, passions, and activities that keep me inspired every day.
          </p>
        </motion.div>

        {/* Six Interactive Hobby Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="h-full"
            >
              <HobbyCard hobby={hobby} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
