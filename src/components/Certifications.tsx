import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import certifications from '../data/certifications';
import CertificateCard from './CertificateCard';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-pink-500/20 bg-pink-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600 dark:text-pink-400">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            Milestones
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 sm:text-lg">
            Documenting the journey, one milestone at a time.
          </p>
        </motion.div>

        {/* Certificate Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="flex"
            >
              <CertificateCard certification={cert} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
