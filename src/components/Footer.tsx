import siteConfig from '../config/site';
import BackToTop from './BackToTop';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import Logo from './Logo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-blue-200/70 bg-gradient-to-b from-white/80 to-blue-50/70 py-10 backdrop-blur-lg dark:border-white/10 dark:bg-none dark:bg-navy-950/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        {/* Left: Customizable Logo & Name + Tagline */}
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2.5">
            <Logo size="sm" />
            <span className="text-sm font-bold text-navy-900 dark:text-white">
              {siteConfig.name}
            </span>
          </div>
          <p className="text-xs text-navy-600/80 dark:text-slate-400">
            Built with curiosity and code.
          </p>
        </div>

        {/* Center/Right: Socials + Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200/80 bg-white/90 text-navy-700 shadow-sm transition-all duration-200 hover:scale-105 hover:border-blue-500 hover:text-blue-600 active:scale-95 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:shadow-none dark:hover:border-blue-400 dark:hover:text-blue-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-200/80 bg-white/90 text-navy-700 shadow-sm transition-all duration-200 hover:scale-105 hover:border-violet-500 hover:text-violet-600 active:scale-95 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:shadow-none dark:hover:border-violet-400 dark:hover:text-violet-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <BackToTop />
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl border-t border-blue-200/60 px-4 pt-6 text-center text-xs text-navy-600/70 dark:border-white/5 dark:text-slate-500 sm:px-6 lg:px-8">
        &copy; {CURRENT_YEAR} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
