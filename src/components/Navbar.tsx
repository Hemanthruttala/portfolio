import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Download, Menu, X } from 'lucide-react';
import siteConfig from '../config/site';
import { useResumeAvailability } from '../hooks/useResumeAvailability';
import Logo from './Logo';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onNotify?: (message: string) => void;
}

interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Certifications', href: '#certifications', sectionId: 'certifications' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, onNotify }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const resumeAvailable = useResumeAvailability();
  const [showResumeNotification, setShowResumeNotification] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const notificationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Intersection Observer for active section tracking ──
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.sectionId);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // Pick the entry with the highest intersection ratio
          const mostVisible = visibleEntries.reduce((prev, curr) =>
            curr.intersectionRatio > prev.intersectionRatio ? curr : prev
          );
          setActiveSection(mostVisible.target.id);
        }
      },
      {
        rootMargin: '-80px 0px -40% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // ── Resume availability handled by useResumeAvailability hook ──

  // ── Close mobile menu on Escape key ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // ── Focus trap for mobile menu ──
  useEffect(() => {
    if (!isMobileMenuOpen || !mobileMenuRef.current) return;

    const menu = mobileMenuRef.current;
    const focusableElements = menu.querySelectorAll<HTMLElement>(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable?.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleTabTrap);
    firstFocusable?.focus();

    return () => document.removeEventListener('keydown', handleTabTrap);
  }, [isMobileMenuOpen]);

  // ── Prevent body scroll when mobile menu is open ──
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // ── Cleanup notification timeout ──
  useEffect(() => {
    return () => {
      if (notificationTimeoutRef.current) {
        clearTimeout(notificationTimeoutRef.current);
      }
    };
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setIsMobileMenuOpen(false);
    },
    []
  );

  const handleResumeDownload = useCallback(() => {
    if (!resumeAvailable) {
      if (onNotify) {
        onNotify('Resume will be available shortly.');
      } else {
        setShowResumeNotification(true);
        if (notificationTimeoutRef.current) {
          clearTimeout(notificationTimeoutRef.current);
        }
        notificationTimeoutRef.current = setTimeout(() => {
          setShowResumeNotification(false);
        }, 3000);
      }
      return;
    }
    const link = document.createElement('a');
    link.href = siteConfig.resumePath;
    link.download = `${siteConfig.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [resumeAvailable, onNotify]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b
          bg-white/85 dark:bg-navy-950/80
          backdrop-blur-xl
          border-blue-200/70 dark:border-glass-border-dark
          shadow-sm shadow-blue-500/5 dark:shadow-none
          transition-colors duration-300"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* ── LEFT: Customizable Logo ── */}
            <button
              type="button"
              onClick={scrollToTop}
              className="group relative flex items-center gap-2.5 rounded-xl
                focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
                dark:focus-visible:ring-offset-navy-950"
              aria-label="Scroll to top"
            >
              <Logo size="md" />
            </button>

            {/* ── CENTER: Desktop Navigation Links ── */}
            <div className="hidden lg:flex lg:items-center lg:gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <a
                    key={link.sectionId}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.sectionId)}
                    className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                      ${
                        isActive
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-navy-600 dark:text-gray-300 hover:text-navy-900 dark:hover:text-white'
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute inset-x-1 -bottom-px h-0.5 rounded-full
                          bg-gradient-to-r from-blue-500 to-violet-500"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* ── RIGHT: Theme Toggle + Resume + Hamburger ── */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle */}
              <motion.button
                onClick={toggleTheme}
                className="relative flex h-9 w-9 items-center justify-center rounded-lg
                  text-navy-600 dark:text-gray-300
                  hover:bg-navy-100 dark:hover:bg-white/10
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                  transition-colors duration-200"
                whileTap={{ scale: 0.9, rotate: 15 }}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, rotate: -90, scale: 0 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute"
                    >
                      <Sun className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, rotate: 90, scale: 0 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -90, scale: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute"
                    >
                      <Moon className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Download Resume */}
              <div className="relative hidden sm:block">
                <motion.button
                  onClick={handleResumeDownload}
                  className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5
                    text-xs font-medium
                    border-navy-200 dark:border-white/20
                    text-navy-700 dark:text-gray-200
                    hover:border-blue-500 hover:text-blue-600
                    dark:hover:border-blue-400 dark:hover:text-blue-400
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                    transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume
                </motion.button>

                {/* Resume notification */}
                <AnimatePresence>
                  {showResumeNotification && (
                    <motion.div
                      initial={{ opacity: 0, y: -4, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-56 rounded-lg border p-3
                        text-xs font-medium shadow-lg
                        bg-white dark:bg-navy-900
                        border-amber-200 dark:border-amber-500/30
                        text-amber-700 dark:text-amber-300"
                      role="alert"
                    >
                      Resume will be available shortly.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Hamburger Button (mobile) */}
              <motion.button
                ref={hamburgerRef}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="flex h-9 w-9 items-center justify-center rounded-lg lg:hidden
                  text-navy-600 dark:text-gray-300
                  hover:bg-navy-100 dark:hover:bg-white/10
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                  transition-colors duration-200"
                whileTap={{ scale: 0.9 }}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMobileMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.15 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ opacity: 0, rotate: 90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -90 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              ref={mobileMenuRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden border-t lg:hidden
                bg-white/95 dark:bg-navy-950/95
                backdrop-blur-xl
                border-glass-border-light dark:border-glass-border-dark"
              role="menu"
            >
              <div className="space-y-1 px-4 py-4">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.sectionId;
                  return (
                    <motion.a
                      key={link.sectionId}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.sectionId)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.2 }}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                        ${
                          isActive
                            ? 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                            : 'text-navy-600 dark:text-gray-300 hover:bg-navy-50 dark:hover:bg-white/5 hover:text-navy-900 dark:hover:text-white'
                        }`}
                      role="menuitem"
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </motion.a>
                  );
                })}

                {/* Mobile Resume Button */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05, duration: 0.2 }}
                  className="pt-2"
                >
                  <button
                    onClick={handleResumeDownload}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5
                      text-sm font-medium
                      border-navy-200 dark:border-white/20
                      text-navy-700 dark:text-gray-200
                      hover:border-blue-500 hover:text-blue-600
                      dark:hover:border-blue-400 dark:hover:text-blue-400
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                      transition-all duration-200"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </button>
                </motion.div>

                {/* Mobile Resume notification */}
                <AnimatePresence>
                  {showResumeNotification && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="rounded-lg border p-3 text-center text-xs font-medium
                        border-amber-200 dark:border-amber-500/30
                        bg-amber-50 dark:bg-amber-500/10
                        text-amber-700 dark:text-amber-300"
                      role="alert"
                    >
                      Resume will be available shortly.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
};

export default Navbar;
