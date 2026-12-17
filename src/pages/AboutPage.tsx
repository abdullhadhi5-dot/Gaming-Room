import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, Layers, ShieldCheck, Sparkles, Volume2 } from 'lucide-react';
import { useStudioStore } from '../store/useStudioStore';

export const AboutPage: React.FC = () => {
  const setPage = useStudioStore((s) => s.setPage);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);

  return (
    <div className="neon-grid-bg min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-white/10 pb-10"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            Architectural Gaming Studios
          </span>
          <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-5xl">
            ABOUT NEXUS GAMING
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            NEXUS GAMING was founded at the intersection of luxury interior architecture, esports
            hardware engineering, and cinematic ambient lighting. We design turnkey private gaming
            sanctuaries for pro players, creators, and collectors who refuse to compromise between
            raw frame-rate supremacy and museum-grade aesthetics.
          </p>
        </motion.div>

        {/* Three Pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Cpu,
              title: 'Zero-Bottleneck Compute',
              desc: 'Every TITAN rig is custom-plumbed, thermally stress-tested for 48 hours, and acoustically tuned under 22 dBA.',
            },
            {
              icon: Volume2,
              title: 'Studio Acoustic Isolation',
              desc: 'Multi-layered NRC 0.95 pyramid dampening and slatted hardwood diffusers eliminate room echo for broadcast clarity.',
            },
            {
              icon: Layers,
              title: 'Unified RGBIC Architecture',
              desc: 'Ceiling channels, desk diffusers, monitor ambilight, and hex wall tiles synchronize smoothly at 60 FPS.',
            },
          ].map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-panel rounded-2xl p-6"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/50"
                  style={{ boxShadow: `0 0 20px ${rgbPrimary}30` }}
                >
                  <Icon className="h-5 w-5" style={{ color: rgbPrimary }} />
                </div>
                <h2 className="mt-5 font-display text-lg font-bold text-white">{pillar.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Studio Metrics */}
        <div className="glass-panel mt-12 grid gap-6 rounded-2xl p-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, value: '140+', label: 'Bespoke Studios Built' },
            { icon: ShieldCheck, value: '5-Yr', label: 'Full Hardware Warranty' },
            { icon: Cpu, value: '240Hz', label: 'Triple OLED Calibration' },
            { icon: Sparkles, value: '16.8M', label: 'Addressable RGB Colors' },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-white">{m.value}</div>
                  <div className="text-xs text-slate-400">{m.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <button
            onClick={() => setPage('experience')}
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 px-6 py-3.5 font-display text-xs font-bold tracking-wider text-black transition hover:opacity-90"
          >
            ENTER 3D ROOM EXPERIENCE
          </button>
          <button
            onClick={() => setPage('contact')}
            className="glass-panel rounded-xl px-6 py-3.5 font-display text-xs font-bold tracking-wider text-white hover:border-cyan-400/40"
          >
            BOOK A CONSULTATION
          </button>
        </div>
      </div>
    </div>
  );
};
