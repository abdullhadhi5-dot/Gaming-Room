import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { useStudioStore } from './store/useStudioStore';
import { HomePage } from './pages/HomePage';
import { ExperiencePage } from './pages/ExperiencePage';
import { GamingSetupPage } from './pages/GamingSetupPage';
import { AccessoriesPage } from './pages/AccessoriesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const currentPage = useStudioStore((s) => s.currentPage);
  const setPage = useStudioStore((s) => s.setPage);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'experience':
        return <ExperiencePage />;
      case 'setup':
        return <GamingSetupPage />;
      case 'accessories':
        return <AccessoriesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05060a] font-sans text-white">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>

      {/* Footer shown on non-fullscreen pages */}
      {currentPage !== 'experience' && (
        <footer className="border-t border-white/10 bg-[#040508] px-4 py-10 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
            <div className="font-display font-bold tracking-[0.2em] text-slate-300">
              NEXUS <span className="text-cyan-400">GAMING</span>
            </div>
            <div className="flex flex-wrap justify-center gap-5">
              {(['home', 'experience', 'setup', 'accessories', 'gallery', 'about', 'contact'] as const).map(
                (p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setPage(p);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="capitalize transition hover:text-cyan-300"
                  >
                    {p === 'experience' ? '3D Room' : p === 'setup' ? 'Gaming Setup' : p}
                  </button>
                )
              )}
            </div>
            <div>© {new Date().getFullYear()} NEXUS GAMING STUDIO</div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
