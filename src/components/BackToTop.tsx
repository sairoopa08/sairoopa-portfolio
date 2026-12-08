import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0b1124]/90 text-slate-100 shadow-lg shadow-black/50 backdrop-blur-md transition-all duration-150 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:-translate-y-0.5"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
