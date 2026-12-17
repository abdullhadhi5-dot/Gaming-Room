import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Camera,
  ChevronRight,
  Eye,
  Minus,
  Moon,
  Palette,
  Plus,
  Power,
  RotateCcw,
  Sliders,
  Sparkles,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  CameraPresetId,
  ChairAccent,
  DeskMaterial,
  MonitorMode,
  RGB_PRESETS,
} from '../data/studioCatalog';
import { MovementInput, useStudioStore } from '../store/useStudioStore';
import { ObjectInspector } from './ObjectInspector';

const DESK_OPTIONS: { id: DeskMaterial; label: string }[] = [
  { id: 'carbon', label: 'Carbon Weave' },
  { id: 'obsidian', label: 'Matte Obsidian' },
  { id: 'walnut', label: 'Smoked Walnut' },
];

const CHAIR_OPTIONS: { id: ChairAccent; label: string; hex: string }[] = [
  { id: 'cyan', label: 'Cyan', hex: '#00f0ff' },
  { id: 'purple', label: 'Purple', hex: '#9d4edd' },
  { id: 'blue', label: 'Blue', hex: '#3b82f6' },
  { id: 'crimson', label: 'Crimson', hex: '#ef4444' },
  { id: 'emerald', label: 'Emerald', hex: '#10b981' },
];

const MONITOR_OPTIONS: { id: MonitorMode; label: string }[] = [
  { id: 'telemetry', label: 'Telemetry HUD' },
  { id: 'matrix', label: 'Neon Matrix' },
  { id: 'odyssey', label: 'Space Odyssey' },
  { id: 'stealth', label: 'Stealth' },
];

export const StudioHUD: React.FC = () => {
  const cameraPreset = useStudioStore((s) => s.cameraPreset);
  const setCameraPreset = useStudioStore((s) => s.setCameraPreset);
  const setSelectedObject = useStudioStore((s) => s.setSelectedObject);
  const triggerZoom = useStudioStore((s) => s.triggerZoom);
  const setMovementKey = useStudioStore((s) => s.setMovementKey);

  const customizerOpen = useStudioStore((s) => s.customizerOpen);
  const setCustomizerOpen = useStudioStore((s) => s.setCustomizerOpen);

  const isDayMode = useStudioStore((s) => s.isDayMode);
  const setDayMode = useStudioStore((s) => s.setDayMode);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);
  const rgbSecondary = useStudioStore((s) => s.rgbSecondary);
  const rgbRainbow = useStudioStore((s) => s.rgbRainbow);
  const rgbIntensity = useStudioStore((s) => s.rgbIntensity);
  const setRgbColors = useStudioStore((s) => s.setRgbColors);
  const applyRgbPreset = useStudioStore((s) => s.applyRgbPreset);
  const setRgbRainbow = useStudioStore((s) => s.setRgbRainbow);
  const setRgbIntensity = useStudioStore((s) => s.setRgbIntensity);

  const deskMaterial = useStudioStore((s) => s.deskMaterial);
  const setDeskMaterial = useStudioStore((s) => s.setDeskMaterial);
  const chairAccent = useStudioStore((s) => s.chairAccent);
  const setChairAccent = useStudioStore((s) => s.setChairAccent);
  const monitorMode = useStudioStore((s) => s.monitorMode);
  const setMonitorMode = useStudioStore((s) => s.setMonitorMode);

  const pcPoweredOn = useStudioStore((s) => s.pcPoweredOn);
  const togglePcPower = useStudioStore((s) => s.togglePcPower);
  const showCollectibles = useStudioStore((s) => s.showCollectibles);
  const toggleCollectibles = useStudioStore((s) => s.toggleCollectibles);
  const showNeonWall = useStudioStore((s) => s.showNeonWall);
  const toggleNeonWall = useStudioStore((s) => s.toggleNeonWall);
  const showBoomMic = useStudioStore((s) => s.showBoomMic);
  const toggleBoomMic = useStudioStore((s) => s.toggleBoomMic);

  const holdMoveProps = (key: keyof MovementInput) => ({
    onPointerDown: () => setMovementKey(key, true),
    onPointerUp: () => setMovementKey(key, false),
    onPointerLeave: () => setMovementKey(key, false),
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 pt-20 sm:p-6 sm:pt-24">
      {/* TOP BAR: Camera Presets + Customizer Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        {/* Camera Angle Pills */}
        <div className="glass-panel pointer-events-auto flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl p-1.5">
          <div className="flex items-center gap-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Camera className="h-3.5 w-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Views</span>
          </div>
          {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((id) => {
            const active = cameraPreset === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setSelectedObject(null);
                  setCameraPreset(id);
                }}
                className={`rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {CAMERA_PRESETS[id].label}
              </button>
            );
          })}
          <button
            onClick={() => {
              setSelectedObject(null);
              setCameraPreset('overview');
            }}
            title="Reset Camera"
            className="rounded-xl p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Right Controls: Customizer Trigger */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => setCustomizerOpen(!customizerOpen)}
            className="glass-panel flex items-center gap-2 rounded-2xl border border-cyan-400/35 px-4 py-2.5 text-xs font-semibold tracking-wider text-white transition hover:border-cyan-400/70"
            style={{ boxShadow: `0 0 20px ${rgbPrimary}30` }}
          >
            <Sliders className="h-4 w-4 text-cyan-300" />
            <span>Studio Customizer</span>
            <ChevronRight
              className={`h-3.5 w-3.5 transition-transform ${customizerOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* MIDDLE/BOTTOM ROW: Movement Controls + Object Inspector */}
      <div className="flex flex-col-reverse items-end justify-between gap-4 md:flex-row md:items-end">
        {/* Bottom-Left: Interactive Movement D-Pad & Zoom */}
        <div className="glass-panel pointer-events-auto flex items-center gap-3 rounded-2xl p-3">
          {/* Directional Move Pad */}
          <div className="grid grid-cols-3 gap-1">
            <div />
            <button
              {...holdMoveProps('forward')}
              title="Move Forward (W)"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 active:bg-cyan-400/30"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <div />
            <button
              {...holdMoveProps('left')}
              title="Strafe Left (A)"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 active:bg-cyan-400/30"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              {...holdMoveProps('backward')}
              title="Move Backward (S)"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 active:bg-cyan-400/30"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <button
              {...holdMoveProps('right')}
              title="Strafe Right (D)"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 active:bg-cyan-400/30"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Elevation + Zoom Controls */}
          <div className="flex flex-col gap-1 border-l border-white/10 pl-3">
            <div className="flex gap-1">
              <button
                onClick={() => triggerZoom('in')}
                title="Zoom In"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
              >
                <ZoomIn className="h-3.5 w-3.5 text-cyan-300" />
              </button>
              <button
                onClick={() => triggerZoom('out')}
                title="Zoom Out"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
              >
                <ZoomOut className="h-3.5 w-3.5 text-cyan-300" />
              </button>
            </div>
            <div className="flex gap-1">
              <button
                {...holdMoveProps('up')}
                title="Elevate Up (E)"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                {...holdMoveProps('down')}
                title="Elevate Down (Q)"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="hidden border-l border-white/10 pl-3 text-[11px] leading-snug text-slate-400 sm:block">
            <p className="font-semibold text-slate-200">360° Interactive Studio</p>
            <p>Drag to orbit · Scroll to zoom</p>
            <p>WASD to walk · Click objects</p>
          </div>
        </div>

        {/* Bottom-Right: Clicked Object Inspector */}
        <ObjectInspector />
      </div>

      {/* SLIDE-OVER STUDIO CUSTOMIZER DRAWER */}
      <AnimatePresence>
        {customizerOpen && (
          <motion.aside
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="glass-panel pointer-events-auto fixed bottom-3 right-3 top-20 z-40 flex w-[calc(100%-1.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl sm:bottom-6 sm:right-6 sm:top-24"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-cyan-400" />
                <h2 className="font-display text-sm font-bold tracking-wider text-white">
                  STUDIO CUSTOMIZER
                </h2>
              </div>
              <button
                onClick={() => setCustomizerOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {/* Day / Night Mode */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Environment Lighting
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setDayMode(false)}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition ${
                      !isDayMode
                        ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    Night Neon
                  </button>
                  <button
                    onClick={() => setDayMode(true)}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition ${
                      isDayMode
                        ? 'border-amber-300/50 bg-amber-400/15 text-amber-200'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    Daylight
                  </button>
                </div>
              </div>

              {/* RGB Color Presets */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    RGB Spectrum Presets
                  </label>
                  <button
                    onClick={() => setRgbRainbow(!rgbRainbow)}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition ${
                      rgbRainbow
                        ? 'bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-black'
                        : 'border border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    Rainbow {rgbRainbow ? 'On' : 'Off'}
                  </button>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {RGB_PRESETS.map((preset) => {
                    const selected = !rgbRainbow && rgbPrimary === preset.primary;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => applyRgbPreset(preset.id)}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          selected
                            ? 'border-white/40 bg-white/15 text-white'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full"
                          style={{
                            background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                          }}
                        />
                        <span className="truncate">{preset.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Pickers + Intensity */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                    <span>Primary</span>
                    <input
                      type="color"
                      value={rgbPrimary}
                      onChange={(e) => setRgbColors(e.target.value)}
                      className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </label>
                  <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                    <span>Secondary</span>
                    <input
                      type="color"
                      value={rgbSecondary}
                      onChange={(e) => setRgbColors(rgbPrimary, e.target.value)}
                      className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </label>
                </div>

                <div className="mt-3">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>LED Brightness</span>
                    <span className="font-mono text-cyan-300">{Math.round(rgbIntensity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.2}
                    step={0.05}
                    value={rgbIntensity}
                    onChange={(e) => setRgbIntensity(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-cyan-400"
                  />
                </div>
              </div>

              {/* Desk Material */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Desk Surface Material
                </label>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {DESK_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setDeskMaterial(opt.id)}
                      className={`rounded-xl border px-2 py-2 text-[11px] font-semibold transition ${
                        deskMaterial === opt.id
                          ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                          : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chair Accent Trim */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Gaming Chair Trim
                </label>
                <div className="mt-2 flex items-center gap-2">
                  {CHAIR_OPTIONS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setChairAccent(c.id)}
                      title={c.label}
                      className={`h-8 flex-1 rounded-xl border transition ${
                        chairAccent === c.id ? 'scale-105 border-white' : 'border-white/15 opacity-70 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Monitor Wallpaper Mode */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Triple OLED Display Mode
                </label>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {MONITOR_OPTIONS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMonitorMode(m.id)}
                      className={`rounded-xl border px-3 py-2 text-[11px] font-semibold transition ${
                        monitorMode === m.id
                          ? 'border-purple-400/50 bg-purple-500/20 text-purple-200'
                          : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Studio Hardware & Accessory Toggles */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Hardware & Accessories
                </label>
                <div className="mt-2 space-y-2">
                  {[
                    {
                      label: 'TITAN X9 PC Power',
                      active: pcPoweredOn,
                      toggle: togglePcPower,
                      icon: Power,
                    },
                    {
                      label: 'Neon Wall Decorations',
                      active: showNeonWall,
                      toggle: toggleNeonWall,
                      icon: Sparkles,
                    },
                    {
                      label: 'Floating Shelf Collectibles',
                      active: showCollectibles,
                      toggle: toggleCollectibles,
                      icon: Eye,
                    },
                    {
                      label: 'Studio Boom Microphone',
                      active: showBoomMic,
                      toggle: toggleBoomMic,
                      icon: Eye,
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={item.toggle}
                      className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                    >
                      <span>{item.label}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          item.active
                            ? 'bg-cyan-400/20 text-cyan-300'
                            : 'bg-slate-800 text-slate-500'
                        }`}
                      >
                        {item.active ? 'Active' : 'Hidden'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};
