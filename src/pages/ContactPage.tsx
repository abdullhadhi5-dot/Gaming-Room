import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { RGB_PRESETS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';

export const ContactPage: React.FC = () => {
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);
  const deskMaterial = useStudioStore((s) => s.deskMaterial);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState<'creator' | 'esports' | 'sanctuary'>('sanctuary');
  const [theme, setTheme] = useState(RGB_PRESETS[0].name);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="neon-grid-bg min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-white/10 pb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            Commission Your Room
          </span>
          <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-5xl">
            CONTACT NEXUS STUDIO
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">
            Ready to bring your customized NEXUS 3D gaming room into physical reality? Send your
            specifications to our architectural engineering team.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          {/* Left Info Column */}
          <div className="space-y-5 lg:col-span-2">
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-base font-bold text-white">Flagship Showrooms</h2>
              <div className="mt-5 space-y-4 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-white">Los Angeles — Cyber District</div>
                    <div className="text-slate-400">8800 Sunset Tech Blvd, Suite 400</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                  <div>
                    <div className="font-semibold text-white">Tokyo — Shibuya Lab</div>
                    <div className="text-slate-400">3-14-9 Jingumae, Shibuya-ku</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>concierge@nexusgaming.studio</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>+1 (310) 555-0194</span>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Active 3D Configuration Snapshot
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Desk Material</span>
                  <span className="font-semibold capitalize text-white">{deskMaterial}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Primary LED Accent</span>
                  <span className="font-mono font-semibold" style={{ color: rgbPrimary }}>
                    {rgbPrimary.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-12 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  BLUEPRINT REQUEST RECEIVED
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
                  Thank you, <span className="text-white">{name}</span>. Our studio architect has
                  logged your <span className="uppercase text-cyan-300">{tier}</span> commission
                  with the <span className="text-cyan-300">{theme}</span> lighting profile and will
                  contact <span className="text-white">{email}</span> within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="mt-6 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-300">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.io"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300">Studio Package Tier</label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { id: 'creator' as const, label: 'Creator Pro', price: '$12K+' },
                      { id: 'esports' as const, label: 'Esports Arena', price: '$18K+' },
                      { id: 'sanctuary' as const, label: 'Full Sanctuary', price: '$26K+' },
                    ].map((opt) => (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() => setTier(opt.id)}
                        className={`rounded-xl border p-3 text-left transition ${
                          tier === opt.id
                            ? 'border-cyan-400/60 bg-cyan-400/15'
                            : 'border-white/10 bg-black/30 hover:bg-white/5'
                        }`}
                      >
                        <div className="text-xs font-bold text-white">{opt.label}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-cyan-300">{opt.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300">
                    Preferred Lighting Profile
                  </label>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b0e18] px-4 py-3 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
                  >
                    {RGB_PRESETS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300">
                    Room Dimensions & Custom Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. 14x12 ft room, triple curved OLED setup, acoustic wood slats..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-black transition hover:opacity-95"
                >
                  <Send className="h-4 w-4" />
                  SEND STUDIO COMMISSION REQUEST
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
