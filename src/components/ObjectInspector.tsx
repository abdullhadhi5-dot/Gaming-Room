import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Fan,
  Monitor,
  Palette,
  Power,
  RotateCw,
  Sparkles,
  X,
} from 'lucide-react';
import { STUDIO_OBJECTS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

export const ObjectInspector: React.FC = () => {
  const selectedObject = useStudioStore((s) => s.selectedObject);
  const setSelectedObject = useStudioStore((s) => s.setSelectedObject);
  const setCustomizerOpen = useStudioStore((s) => s.setCustomizerOpen);

  const pcPoweredOn = useStudioStore((s) => s.pcPoweredOn);
  const togglePcPower = useStudioStore((s) => s.togglePcPower);
  const fanBoost = useStudioStore((s) => s.fanBoost);
  const toggleFanBoost = useStudioStore((s) => s.toggleFanBoost);
  const spinChair = useStudioStore((s) => s.spinChair);
  const cycleMonitorMode = useStudioStore((s) => s.cycleMonitorMode);
  const monitorMode = useStudioStore((s) => s.monitorMode);
  const deskMaterial = useStudioStore((s) => s.deskMaterial);
  const setDeskMaterial = useStudioStore((s) => s.setDeskMaterial);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);

  const info = selectedObject ? STUDIO_OBJECTS[selectedObject] : null;

  return (
    <AnimatePresence>
      {info && (
        <motion.div
          key={info.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="glass-panel pointer-events-auto w-full max-w-sm rounded-2xl p-4 sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
                style={{ color: rgbPrimary }}
              >
                <Sparkles className="h-2.5 w-2.5" />
                {info.category}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">
                {info.name}
              </h3>
              <p className="text-xs text-slate-400">{info.tagline}</p>
            </div>

            <button
              onClick={() => setSelectedObject(null)}
              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close inspector"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-300">{info.description}</p>

          {/* Specs Grid */}
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            {info.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-white/10 bg-black/30 px-2.5 py-2"
              >
                <div className="text-[10px] uppercase tracking-wider text-slate-500">
                  {spec.label}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-semibold text-slate-200">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Object-Specific Actions */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-500">Est. Value</span>
              <div className="font-display text-sm font-bold text-white">{info.price}</div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {info.id === 'gaming-pc' && (
                <>
                  <button
                    onClick={togglePcPower}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      pcPoweredOn
                        ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border border-red-400/40 bg-red-500/15 text-red-300'
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" />
                    {pcPoweredOn ? 'Power On' : 'Powered Off'}
                  </button>
                  <button
                    onClick={toggleFanBoost}
                    className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      fanBoost
                        ? 'border-cyan-400/50 bg-cyan-400/20 text-cyan-200'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <Fan className={`h-3.5 w-3.5 ${fanBoost ? 'animate-spin' : ''}`} />
                    {fanBoost ? 'Turbo' : 'Quiet'}
                  </button>
                </>
              )}

              {info.id === 'monitors' && (
                <button
                  onClick={cycleMonitorMode}
                  className="flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
                >
                  <Monitor className="h-3.5 w-3.5" />
                  Mode: {monitorMode.toUpperCase()}
                </button>
              )}

              {info.id === 'chair' && (
                <button
                  onClick={spinChair}
                  className="flex items-center gap-1.5 rounded-xl border border-purple-400/40 bg-purple-500/15 px-3 py-1.5 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  Spin Chair
                </button>
              )}

              {info.id === 'desk' && (
                <button
                  onClick={() => {
                    const order: ('carbon' | 'obsidian' | 'walnut')[] = [
                      'carbon',
                      'obsidian',
                      'walnut',
                    ];
                    const next = order[(order.indexOf(deskMaterial) + 1) % order.length];
                    setDeskMaterial(next);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
                >
                  <Palette className="h-3.5 w-3.5" />
                  Finish: {deskMaterial}
                </button>
              )}

              {(info.id === 'ceiling-lights' || info.id === 'neon-wall') && (
                <button
                  onClick={() => setCustomizerOpen(true)}
                  className="flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
                >
                  <Palette className="h-3.5 w-3.5" />
                  Tune RGB
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
