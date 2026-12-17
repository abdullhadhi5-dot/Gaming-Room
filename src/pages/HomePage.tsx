import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  Cpu,
  Layers,
  Moon,
  Palette,
  Sliders,
  Sparkles,
  Sun,
  Volume2,
  Zap,
} from 'lucide-react';
import { RGB_PRESETS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';
import { StudioCanvas } from '../three/StudioScene';

export const HomePage: React.FC = () => {
  const setPage = useStudioStore((s) => s.setPage);
  const setCustomizerOpen = useStudioStore((s) => s.setCustomizerOpen);
  const focusObjectIn3D = useStudioStore((s) => s.focusObjectIn3D);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);
  const applyRgbPreset = useStudioStore((s) => s.applyRgbPreset);
  const isDayMode = useStudioStore((s) => s.isDayMode);
  const toggleDayMode = useStudioStore((s) => s.toggleDayMode);

  const handleExplore = () => {
    setCustomizerOpen(false);
    setPage('experience');
  };

  const handleCustomize = () => {
    setPage('experience');
    setCustomizerOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#05060a]">
      {/* ==================== HERO SECTION WITH LIVE 3D ROOM ==================== */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
        {/* Live 3D Gaming Room Canvas */}
        <div className="absolute inset-0 z-0">
          <StudioCanvas interactive={false} autoOrbit={true} />
          {/* Cinematic Gradient Scrims so text reads crisply while 3D glows behind */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05060a]/90 via-[#05060a]/55 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-[#05060a]/50" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-black/50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: rgbPrimary }} />
              NEXUS GAMING // BESPOKE 3D SANCTUARY
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-5 font-display text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              ENTER THE{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(120deg, ${rgbPrimary}, #9d4edd, #3b82f6)`,
                }}
              >
                NEXT LEVEL
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-5 max-w-xl text-base text-slate-300 sm:text-xl"
            >
              Your Ultimate Gaming Universe Starts Here.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={handleExplore}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl px-7 py-4 font-display text-xs font-bold tracking-[0.16em] text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg, ${rgbPrimary}, #60a5fa)`,
                  boxShadow: `0 0 32px ${rgbPrimary}55`,
                }}
              >
                <Box className="h-4 w-4" />
                <span>EXPLORE 3D ROOM</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={handleCustomize}
                className="glass-panel inline-flex items-center gap-2.5 rounded-2xl border border-white/20 px-7 py-4 font-display text-xs font-bold tracking-[0.16em] text-white transition hover:border-cyan-400/50 hover:bg-white/10"
              >
                <Sliders className="h-4 w-4 text-cyan-300" />
                <span>CUSTOMIZE YOUR SETUP</span>
              </button>
            </motion.div>

            {/* Live Hero RGB & Mode Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="glass-panel mt-10 inline-flex flex-wrap items-center gap-3 rounded-2xl px-4 py-3"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <Palette className="h-3.5 w-3.5 text-cyan-400" />
                Live Atmosphere
              </span>
              <div className="flex items-center gap-1.5">
                {RGB_PRESETS.slice(0, 5).map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => applyRgbPreset(preset.id)}
                    title={preset.name}
                    className={`h-6 w-6 rounded-full border transition-transform hover:scale-110 ${
                      rgbPrimary === preset.primary ? 'scale-110 border-white' : 'border-white/20'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                    }}
                  />
                ))}
              </div>
              <div className="h-4 w-px bg-white/15" />
              <button
                onClick={toggleDayMode}
                className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-white/10"
              >
                {isDayMode ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-300" />
                    Day Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-cyan-300" />
                    Night Mode
                  </>
                )}
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== ARCHITECTURAL TELEMETRY STRIP ==================== */}
      <section className="relative z-10 border-y border-white/10 bg-[#070910]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
          {[
            { label: 'Triple Curved Display', value: '3× 34" 240Hz OLED' },
            { label: 'Flagship Compute', value: 'RTX 4090 + 9950X' },
            { label: 'Acoustic Rating', value: 'NRC 0.95 Studio' },
            { label: '3D Experience', value: '360° Interactive 60 FPS' },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-cyan-400/40 pl-4">
              <div className="text-[11px] uppercase tracking-widest text-slate-400">
                {stat.label}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== INTERACTIVE STUDIO CAPABILITIES ==================== */}
      <section className="neon-grid-bg relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                Engineered Immersion
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Inside the NEXUS Sanctuary
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Click any zone below to jump straight into the real-time 3D gaming studio with
              camera lock and live telemetry.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Cpu,
                title: 'TITAN X9 Glass Rig',
                desc: 'Inspect the liquid-cooled dual-chamber tower, toggle power, and boost fan telemetry.',
                objId: 'gaming-pc' as const,
                accent: '#00f0ff',
              },
              {
                icon: Layers,
                title: 'Triple Curved Array',
                desc: '1000R wrap-around QD-OLED displays with live switchable HUD & synthwave modes.',
                objId: 'monitors' as const,
                accent: '#9d4edd',
              },
              {
                icon: Volume2,
                title: 'Acoustic & Neon Walls',
                desc: 'Pyramid acoustic panels, wooden slat diffusers, hex light tiles, and floating shelves.',
                objId: 'neon-wall' as const,
                accent: '#3b82f6',
              },
              {
                icon: Zap,
                title: 'Ergonomic Battle Station',
                desc: 'Customize desk carbon/walnut finishes, RGB keyboard wave, and chair trim colors.',
                objId: 'chair' as const,
                accent: '#f72585',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => focusObjectIn3D(card.objId, true)}
                  className="glass-panel group cursor-pointer rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/40"
                    style={{ boxShadow: `0 0 20px ${card.accent}30` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: card.accent }} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-white group-hover:text-cyan-300">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{card.desc}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    <span>Inspect in 3D</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
