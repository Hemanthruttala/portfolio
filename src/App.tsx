import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import LoadingScreen from './components/LoadingScreen';
import ParticleBackground from './components/ParticleBackground';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Hobbies from './components/Hobbies';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-300/60 to-transparent dark:via-blue-500/20" />
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const clearToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen />

      <div className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#f6f9ff] via-[#f1f6ff] to-[#f4f5ff] text-navy-900 transition-colors duration-300 dark:bg-none dark:bg-navy-950 dark:text-slate-100">
        {/* Background ambient effects */}
        <ParticleBackground isDark={isDark} />
        <CursorGlow />

        {/* Skip to main content for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-electric-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar theme={theme} toggleTheme={toggleTheme} onNotify={showToast} />

        <main id="main-content" className="relative z-10">
          <Hero onNotify={showToast} />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Hobbies />
          <SectionDivider />
          <Projects onNotify={showToast} />
          <SectionDivider />
          <Certifications />
          <SectionDivider />
          <Contact />
        </main>

        <Footer />

        <Toast message={toastMessage} onClose={clearToast} />
      </div>
    </MotionConfig>
  );
}
