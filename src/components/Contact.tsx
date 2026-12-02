import { motion } from 'framer-motion';
import { Phone, Mail, GraduationCap, ExternalLink, MessageSquare } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import siteConfig from '../config/site';
import ContactForm from './ContactForm';
import TiltCard from './TiltCard';

export default function Contact() {
  const cleanPhone = siteConfig.phone.replace(/\s+/g, '');

  const contactItems = [
    {
      label: 'Phone',
      value: siteConfig.phone,
      href: `tel:${cleanPhone}`,
      icon: Phone,
      external: false,
      gradient: 'from-electric-cyan to-electric-blue',
    },
    {
      label: 'Personal Email',
      value: siteConfig.personalEmail,
      href: `mailto:${siteConfig.personalEmail}`,
      icon: Mail,
      external: false,
      gradient: 'from-electric-blue to-electric-violet',
    },
    {
      label: 'University Email',
      value: siteConfig.universityEmail,
      href: `mailto:${siteConfig.universityEmail}`,
      icon: GraduationCap,
      external: false,
      gradient: 'from-electric-violet to-electric-magenta',
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: siteConfig.linkedinUrl,
      icon: LinkedInIcon,
      external: true,
      gradient: 'from-blue-600 to-cyan-500',
    },
    {
      label: 'GitHub',
      value: 'github.com/Hemanthruttala',
      href: siteConfig.githubUrl,
      icon: GitHubIcon,
      external: true,
      gradient: 'from-slate-700 to-slate-900 dark:from-slate-600 dark:to-slate-800',
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-24">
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
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            Get in Touch
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Let’s Connect
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-navy-600 dark:text-slate-400 sm:text-lg">
            I’m open to internships, collaborations, and opportunities to learn and build impactful
            technology.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Cards (5 cards) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="space-y-3.5 lg:col-span-5"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard key={item.label} maxTilt={4}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-blue-200/80 light-glass p-4 glass-card transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/70 hover:shadow-md hover:shadow-blue-500/15 dark:border-white/10 dark:bg-none dark:bg-navy-900/60 dark:hover:border-blue-400/40"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-navy-600/80 dark:text-slate-400">
                          {item.label}
                        </p>
                        <p className="truncate text-sm font-semibold text-navy-900 dark:text-white">
                          {item.value}
                        </p>
                      </div>
                    </div>
                    {item.external && (
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-navy-600/60 transition-colors group-hover:text-electric-blue dark:text-slate-400 dark:group-hover:text-electric-cyan"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </TiltCard>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
