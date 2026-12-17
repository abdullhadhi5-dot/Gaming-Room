import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Layers, Monitor, Power, Shield, Sparkles } from 'lucide-react';
import { ObjectId, STUDIO_OBJECTS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

const SETUP_IDS: ObjectId[] = [
  'gaming-pc',
  'monitors',
  'desk',
  'ceiling-lights',
  'neon-wall',
  'acoustic-panels',
];

export const GamingSetupPage: React.FC = () => {
  const focusObjectIn3D = useStudioStore((s) => s.focusObjectIn3D);
  const pcPoweredOn = useStudioStore((s) => s.pcPoweredOn);
  const togglePcPower = useStudioStore((s) => s.togglePcPower);
  const monitorMode = useStudioStore((s) => s.monitorMode);
  const cycleMonitorMode = useStudioStore((s) => s.cycleMonitorMode);
  const deskMaterial = useStudioStore((s) => s.deskMaterial);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);

  return (
    <div className="neon-grid-bg min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              <Cpu className="h-3.5 w-3.5" />
              Core Architecture
            </span>
            <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-5xl">
              THE BATTLE STATION
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-400">
              Every structural layer of NEXUS GAMING is engineered for zero-latency performance,
              studio acoustics, and synchronized RGB ambiance.
            </p>
          </div>

          {/* Live Quick Controls */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={togglePcPower}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                pcPoweredOn
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-red-400/40 bg-red-500/15 text-red-300'
              }`}
            >
              <Power className="h-3.5 w-3.5" />
              PC: {pcPoweredOn ? 'ACTIVE' : 'STANDBY'}
            </button>
            <button
              onClick={cycleMonitorMode}
              className="glass-panel flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:border-cyan-400/40"
            >
              <Monitor className="h-3.5 w-3.5" />
              Displays: {monitorMode.toUpperCase()}
            </button>
          </div>
        </motion.div>

        {/* Architecture Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SETUP_IDS.map((id, idx) => {
            const item = STUDIO_OBJECTS[id];
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: rgbPrimary }}
                    >
                      {item.category}
                    </span>
                    <span className="font-display text-sm font-bold text-slate-200">
                      {item.price}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-bold text-white">{item.name}</h2>
                  <p className="mt-1 text-xs font-medium text-cyan-300/80">{item.tagline}</p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">{item.description}</p>

                  {/* Spec List */}
                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {item.specs.map((s) => (
                      <div key={s.label} className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">{s.label}</span>
                        <span className="font-medium text-slate-200">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[11px] text-slate-500">
                    {id === 'desk' ? `Active: ${deskMaterial}` : '3D Interactive Asset'}
                  </span>
                  <button
                    onClick={() => focusObjectIn3D(id, true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400/15 px-3.5 py-2 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/30 transition hover:bg-cyan-400/25"
                  >
                    <span>Inspect in 3D</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Highlight Banner */}
        <div className="glass-panel mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15">
              <Shield className="h-6 w-6 text-purple-300" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Unified Thermal & Acoustic Balance
              </h3>
              <p className="mt-1 max-w-xl text-xs text-slate-400">
                Whisper-quiet 21 dBA operation under full 4K 240Hz load, paired with NRC 0.95
                perimeter foam and walnut sound diffusion.
              </p>
            </div>
          </div>
          <button
            onClick={() => focusObjectIn3D('gaming-pc', true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 px-5 py-3 font-display text-xs font-bold tracking-wider text-black transition hover:opacity-90"
          >
            <Sparkles className="h-4 w-4" />
            LAUNCH 3D STUDIO
          </button>
        </div>
      </div>
    </div>
  );
};
