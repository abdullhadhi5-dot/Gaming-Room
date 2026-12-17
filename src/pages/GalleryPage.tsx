import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Eye, Moon, Play, Sun, X } from 'lucide-react';
import { GALLERY_SHOTS, RGB_PRESETS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

export const GalleryPage: React.FC = () => {
  const applyRgbPreset = useStudioStore((s) => s.applyRgbPreset);
  const setCameraPreset = useStudioStore((s) => s.setCameraPreset);
  const setSelectedObject = useStudioStore((s) => s.setSelectedObject);
  const setDayMode = useStudioStore((s) => s.setDayMode);
  const setPage = useStudioStore((s) => s.setPage);

  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const loadIn3DRoom = (shot: (typeof GALLERY_SHOTS)[number]) => {
    setSelectedObject(null);
    applyRgbPreset(shot.presetId);
    setDayMode(shot.isDayMode);
    setCameraPreset(shot.cameraPreset);
    setPage('experience');
  };

  const activeShot = GALLERY_SHOTS.find((s) => s.id === lightboxId);

  return (
    <div className="neon-grid-bg min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="border-b border-white/10 pb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            <Camera className="h-3.5 w-3.5" />
            Curated Angles & Lighting Moods
          </span>
          <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-5xl">
            STUDIO GALLERY
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">
            Explore signature lighting configurations and camera perspectives. Click any card to
            preview or load that exact atmosphere live in the 3D Room.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GALLERY_SHOTS.map((shot, i) => {
            const preset = RGB_PRESETS.find((p) => p.id === shot.presetId) ?? RGB_PRESETS[0];
            return (
              <motion.div
                key={shot.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="glass-panel group overflow-hidden rounded-2xl transition hover:border-cyan-400/40"
              >
                {/* Stylized Architectural Studio Thumbnail */}
                <div
                  onClick={() => setLightboxId(shot.id)}
                  className="relative h-52 cursor-pointer overflow-hidden bg-[#070912] p-5"
                >
                  {/* Simulated 3D Perspective Glow */}
                  <div
                    className="absolute inset-0 opacity-70 transition-transform duration-500 group-hover:scale-105"
                    style={{
                      background: shot.isDayMode
                        ? `radial-gradient(circle at 80% 20%, #fff4db44, transparent 55%), linear-gradient(135deg, #1b2234, #0c101a)`
                        : `radial-gradient(circle at 25% 30%, ${preset.primary}45, transparent 55%), radial-gradient(circle at 80% 75%, ${preset.secondary}45, transparent 55%), #070912`,
                    }}
                  />
                  {/* Architectural Wireframe Silhouette */}
                  <svg
                    viewBox="0 0 320 180"
                    className="relative z-10 h-full w-full opacity-80"
                    fill="none"
                  >
                    <rect
                      x="60"
                      y="55"
                      width="200"
                      height="65"
                      rx="6"
                      stroke={preset.primary}
                      strokeWidth="1.5"
                    />
                    <path
                      d="M80 125 L240 125 L255 148 L65 148 Z"
                      stroke={preset.secondary}
                      strokeWidth="1.5"
                    />
                    <circle cx="220" cy="88" r="18" stroke={preset.primary} strokeWidth="1.2" />
                    <line x1="25" y1="22" x2="295" y2="22" stroke={preset.primary} strokeWidth="2" />
                  </svg>

                  {/* Badges */}
                  <div className="absolute left-4 top-4 z-20 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {shot.tag}
                    </span>
                    <span className="flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-slate-300 backdrop-blur-md">
                      {shot.isDayMode ? (
                        <Sun className="h-3 w-3 text-amber-300" />
                      ) : (
                        <Moon className="h-3 w-3 text-cyan-300" />
                      )}
                      {shot.isDayMode ? 'Day' : 'Night'}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 z-20 rounded-lg bg-black/60 p-2 text-slate-300 opacity-0 transition group-hover:opacity-100">
                    <Eye className="h-4 w-4" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-white">{shot.title}</h2>
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/30"
                      style={{
                        background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{shot.subtitle}</p>

                  <button
                    onClick={() => loadIn3DRoom(shot)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 py-2.5 text-xs font-bold tracking-wider text-cyan-200 transition hover:bg-cyan-400/20"
                  >
                    <Play className="h-3.5 w-3.5" />
                    LOAD ANGLE IN 3D ROOM
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-xl rounded-2xl p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
                    {activeShot.tag}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeShot.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{activeShot.subtitle}</p>
                </div>
                <button
                  onClick={() => setLightboxId(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  onClick={() => setLightboxId(null)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    loadIn3DRoom(activeShot);
                    setLightboxId(null);
                  }}
                  className="rounded-xl bg-cyan-400 px-5 py-2 text-xs font-bold text-black hover:bg-cyan-300"
                >
                  Open in Live 3D
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
