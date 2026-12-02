import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="group inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white/90 px-4 py-2 text-xs font-semibold text-navy-700 shadow-sm transition-all duration-200 hover:scale-105 hover:border-blue-500 hover:text-blue-600 active:scale-95 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:shadow-none dark:hover:border-blue-400 dark:hover:text-blue-400"
    >
      <span>Back to top</span>
      <ArrowUp
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
