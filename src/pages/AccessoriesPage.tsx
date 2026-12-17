import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Headphones, Plus, ShoppingBag } from 'lucide-react';
import { ObjectId, STUDIO_OBJECTS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

const ACCESSORY_CARDS: {
  id: string;
  objectId: ObjectId;
  filter: 'Peripherals' | 'Furniture' | 'Audio' | 'Decor';
  title: string;
  subtitle: string;
  priceNum: number;
  highlight: string;
}[] = [
  {
    id: 'mk100',
    objectId: 'keyboard',
    filter: 'Peripherals',
    title: 'NEXUS MK-100 Mechanical RGB',
    subtitle: 'CNC Billet Aluminum · Hall-Effect 8KHz',
    priceNum: 340,
    highlight: '0.1mm Rapid Trigger Actuation',
  },
  {
    id: 'apex-mouse',
    objectId: 'mouse',
    filter: 'Peripherals',
    title: 'APEX Aero Wireless Mouse',
    subtitle: '49g Magnesium Shell + Magnetic Dock',
    priceNum: 199,
    highlight: '35,000 DPI · 8KHz Wireless',
  },
  {
    id: 'vanguard-chair',
    objectId: 'chair',
    filter: 'Furniture',
    title: 'VANGUARD Carbon Chair',
    subtitle: 'Forged Carbon Spine · Alcantara Bolsters',
    priceNum: 1290,
    highlight: 'Customizable Luminous Side Piping',
  },
  {
    id: 'creator-audio',
    objectId: 'accessories',
    filter: 'Audio',
    title: 'Creator Audio & Boom Suite',
    subtitle: 'XLR Mic · Planar Headset · Studio Speakers',
    priceNum: 1380,
    highlight: '24-Bit Studio Reference Acoustics',
  },
  {
    id: 'shelves-collectibles',
    objectId: 'shelves-posters',
    filter: 'Decor',
    title: 'Floating Shelves & Cyber Art',
    subtitle: 'LED Glass Ledges · Collectibles · Posters',
    priceNum: 780,
    highlight: 'Levitating Energy Core Included',
  },
];

const FILTERS = ['All', 'Peripherals', 'Furniture', 'Audio', 'Decor'] as const;

export const AccessoriesPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>(['mk100', 'apex-mouse', 'vanguard-chair']);
  const focusObjectIn3D = useStudioStore((s) => s.focusObjectIn3D);
  const setPage = useStudioStore((s) => s.setPage);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);

  const visible =
    filter === 'All'
      ? ACCESSORY_CARDS
      : ACCESSORY_CARDS.filter((c) => c.filter === filter);

  const toggleKit = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalCost = ACCESSORY_CARDS.filter((c) => selectedIds.includes(c.id)).reduce(
    (sum, c) => sum + c.priceNum,
    0
  );

  return (
    <div className="neon-grid-bg min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              <Headphones className="h-3.5 w-3.5" />
              Peripherals & Collectibles
            </span>
            <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-5xl">
              STUDIO ACCESSORIES
            </h1>
            <p className="mt-3 max-w-xl text-sm text-slate-400">
              Curated esports peripherals, acoustic furniture, and illuminated collectibles. Click
              any item to inspect it inside the 3D gaming room.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="glass-panel flex flex-wrap gap-1.5 rounded-2xl p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  filter === f
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Accessory Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((card, i) => {
            const obj = STUDIO_OBJECTS[card.objectId];
            const inKit = selectedIds.includes(card.id);
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: rgbPrimary }}
                    >
                      {card.filter}
                    </span>
                    <span className="font-display text-base font-bold text-white">
                      ${card.priceNum.toLocaleString()}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-bold text-white">{card.title}</h2>
                  <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>

                  <div className="mt-4 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs font-medium text-cyan-200">
                    {card.highlight}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-400">{obj.description}</p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
                  <button
                    onClick={() => toggleKit(card.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      inKit
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {inKit ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    {inKit ? 'In Build List' : 'Add to Build'}
                  </button>

                  <button
                    onClick={() => focusObjectIn3D(card.objectId, true)}
                    className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-cyan-400/20 hover:text-cyan-200"
                  >
                    <span>3D View</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Build Summary Bar */}
        <div className="glass-panel mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
              <ShoppingBag className="h-5 w-5 text-cyan-300" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-400">
                Selected Studio Kit ({selectedIds.length} items)
              </div>
              <div className="font-display text-2xl font-bold text-white">
                ${totalCost.toLocaleString()}
              </div>
            </div>
          </div>

          <button
            onClick={() => setPage('contact')}
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-display text-xs font-bold tracking-wider text-black transition hover:opacity-90"
          >
            REQUEST CUSTOM BUILD QUOTE
          </button>
        </div>
      </div>
    </div>
  );
};
