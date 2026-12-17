import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Cpu, Menu, Moon, Palette, Sun, X } from 'lucide-react';
import { PageId } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: '3D Room' },
  { id: 'setup', label: 'Gaming Setup' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const currentPage = useStudioStore((s) => s.currentPage);
  const setPage = useStudioStore((s) => s.setPage);
  const isDayMode = useStudioStore((s) => s.isDayMode);
  const toggleDayMode = useStudioStore((s) => s.toggleDayMode);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);
  const setCustomizerOpen = useStudioStore((s) => s.setCustomizerOpen);

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: PageId) => {
    setPage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6">
        {/* Brand Emblem */}
        <button
          onClick={() => handleNav('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/50 transition-transform duration-300 group-hover:scale-105"
            style={{ boxShadow: `0 0 18px ${rgbPrimary}45` }}
          >
            <Cpu className="h-5 w-5" style={{ color: rgbPrimary }} />
          </div>
          <div>
            <span className="font-display text-sm font-extrabold tracking-[0.2em] text-white sm:text-base">
              NEXUS <span style={{ color: rgbPrimary }}>GAMING</span>
            </span>
            <p className="hidden text-[10px] uppercase tracking-[0.24em] text-slate-400 sm:block">
              3D Luxury Studio
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold tracking-wider transition-colors ${
                  active ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-xl border border-white/15 bg-white/10"
                    style={{ boxShadow: `0 0 16px ${rgbPrimary}25` }}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.id === 'experience' && (
                    <Box className="h-3.5 w-3.5" style={{ color: rgbPrimary }} />
                  )}
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Quick Studio Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDayMode}
            title={isDayMode ? 'Switch to Night Neon Mode' : 'Switch to Daylight Mode'}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10"
          >
            {isDayMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" />
                <span className="hidden sm:inline">Day</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-cyan-300" />
                <span className="hidden sm:inline">Night</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              setPage('experience');
              setCustomizerOpen(true);
            }}
            className="hidden items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20 sm:flex"
          >
            <Palette className="h-3.5 w-3.5" />
            <span>Customize</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-panel mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`rounded-xl px-3 py-2.5 text-left text-xs font-semibold tracking-wider transition ${
                      active
                        ? 'border border-cyan-400/40 bg-cyan-400/15 text-white'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
