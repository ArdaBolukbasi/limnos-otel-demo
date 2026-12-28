import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Monitor,
  LayoutGrid,
  X,
  Minimize2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { DESIGNS, DesignTheme } from '../data/hotelData';

interface StudioBarProps {
  currentTheme: DesignTheme;
  onNavigate: (path: string) => void;
}

export const StudioBar: React.FC<StudioBarProps> = ({ currentTheme, onNavigate }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileModalOpen, setMobileModalOpen] = useState(false);

  // Never show switcher inside the mobile preview iframe itself
  const isPreviewFrame =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === 'mobile';

  if (isPreviewFrame) return null;

  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const currentDesign = DESIGNS.find((d) => d.id === currentTheme) || DESIGNS[0];
  const iframeSrc = `${base}${currentDesign.path}?preview=mobile`;

  return (
    <>
      {/* ALWAYS-VISIBLE PROMINENT "MOBİL GÖRÜNÜM" TOGGLE BUTTON (Top-Right Floating Pill, hidden only on real tiny phones < 460px) */}
      <div className="hidden min-[460px]:flex fixed bottom-5 right-5 z-[72] no-print items-center gap-2">
        <button
          onClick={() => setMobileModalOpen(true)}
          className="px-4 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs shadow-[0_10px_35px_rgba(245,158,11,0.45)] border border-amber-200/70 flex items-center gap-2 transition hover:scale-105 cursor-pointer"
          title="Mobil görünüme geç (390×844)"
        >
          <Smartphone className="w-4 h-4" />
          <span>Mobil Görünüme Geç</span>
        </button>
      </div>

      {/* FLOATING 7-DESIGN SWITCHER (Bottom-Left on >= 640px) */}
      <div className="hidden sm:flex fixed bottom-5 left-5 z-[70] no-print items-center">
        {collapsed ? (
          <button
            onClick={() => setCollapsed(false)}
            className="px-3.5 py-2.5 rounded-full bg-neutral-950/92 text-white border border-white/15 shadow-2xl backdrop-blur-xl flex items-center gap-2 text-xs font-medium hover:bg-neutral-900 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>7 Tasarım</span>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1 p-1.5 rounded-full bg-neutral-950/92 text-white border border-white/15 shadow-2xl backdrop-blur-xl text-xs max-w-[66vw] overflow-x-auto no-scrollbar"
          >
            <button
              onClick={() => onNavigate('/')}
              className="px-3 py-2 rounded-full hover:bg-white/10 transition flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer shrink-0"
              title="Tüm 7 Tasarım Hub"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="font-medium">Hub</span>
            </button>

            <div className="w-px h-4 bg-white/15 shrink-0" />

            {DESIGNS.map((d) => {
              const active = d.id === currentTheme;
              return (
                <button
                  key={d.id}
                  onClick={() => onNavigate(d.path)}
                  title={`${d.number} — ${d.name}`}
                  className={`px-2.5 py-2 rounded-full transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                    active
                      ? 'bg-white text-neutral-950 font-semibold shadow px-3'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">{d.number}</span>
                  {active && (
                    <span className="hidden lg:inline">
                      {d.name.replace('Limnos ', '').replace(' by Limnos', '').replace(' Sanctuary', '')}
                    </span>
                  )}
                </button>
              );
            })}

            <button
              onClick={() => setCollapsed(true)}
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition cursor-pointer shrink-0"
              title="Çubuğu küçült"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </div>

      {/* LIVE INTERACTIVE iPHONE MOBILE VIEW OVERLAY */}
      <AnimatePresence>
        {mobileModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-neutral-950/94 backdrop-blur-xl flex flex-col items-center justify-center p-3 sm:p-5"
            onClick={() => setMobileModalOpen(false)}
          >
            {/* Top Controls */}
            <div
              className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-2 text-white mb-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono">
                  390 × 844 • Mobil Görünüm
                </span>
                <span className="text-sm font-semibold">{currentDesign.name}</span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {DESIGNS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => onNavigate(d.path)}
                    className={`px-2.5 py-1.5 rounded-full text-xs transition cursor-pointer shrink-0 ${
                      d.id === currentTheme
                        ? 'bg-white text-neutral-950 font-semibold'
                        : 'bg-white/10 text-white/75 hover:bg-white/20'
                    }`}
                  >
                    {d.number}
                  </button>
                ))}
                <button
                  onClick={() => setMobileModalOpen(false)}
                  className="ml-1 px-3.5 py-1.5 rounded-full bg-amber-400 text-neutral-950 font-semibold hover:bg-amber-300 text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Monitor className="w-3.5 h-3.5" /> Masaüstüne Dön
                </button>
                <button
                  onClick={() => setMobileModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Kapat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Realistic iPhone 16 Pro Frame */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-neutral-900 rounded-[48px] p-[11px] shadow-[0_30px_100px_rgba(0,0,0,0.85)] border-[3px] border-neutral-700/80"
            >
              <div className="absolute top-[20px] left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20 pointer-events-none flex items-center justify-end pr-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-700" />
              </div>

              <div className="w-[min(390px,90vw)] h-[min(81vh,790px)] rounded-[38px] overflow-hidden bg-black relative">
                <iframe
                  key={iframeSrc}
                  src={iframeSrc}
                  title={`${currentDesign.name} Mobil Önizleme`}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>

            <p className="text-xs text-white/50 mt-2.5 flex items-center gap-1.5">
              <ExternalLink className="w-3.5 h-3.5" />
              Gerçek mobil arayüz aktif — tüm tasarımlar arasında üstteki 01–07 numaralarla anında geçiş yapabilirsiniz.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
