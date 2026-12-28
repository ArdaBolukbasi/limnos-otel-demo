import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Monitor, LayoutGrid, X, ExternalLink, Minimize2, Sparkles } from 'lucide-react';
import { DESIGNS, DesignTheme } from '../data/hotelData';

interface StudioBarProps {
  currentTheme: DesignTheme;
  onNavigate: (path: string) => void;
}

export const StudioBar: React.FC<StudioBarProps> = ({ currentTheme, onNavigate }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileModalOpen, setMobileModalOpen] = useState(false);

  // Hide completely when rendered inside the mobile preview iframe
  const isPreviewFrame =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === 'mobile';

  if (isPreviewFrame) return null;

  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const currentDesign = DESIGNS.find((d) => d.id === currentTheme) || DESIGNS[0];
  const iframeSrc = `${base}${currentDesign.path}?preview=mobile`;

  return (
    <>
      {/* Discreet Desktop Floating Studio Switcher */}
      <div className="hidden md:flex fixed bottom-5 left-5 z-[70] no-print items-center">
        {collapsed ? (
          <button
            onClick={() => setCollapsed(false)}
            className="px-3.5 py-2.5 rounded-full bg-neutral-950/90 text-white border border-white/15 shadow-2xl backdrop-blur-xl flex items-center gap-2 text-xs font-medium hover:bg-neutral-900 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>4 Tasarım • Mobil Önizle</span>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1.5 p-1.5 rounded-full bg-neutral-950/90 text-white border border-white/15 shadow-2xl backdrop-blur-xl text-xs"
          >
            <button
              onClick={() => onNavigate('/')}
              className="px-3 py-2 rounded-full hover:bg-white/10 transition flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer"
              title="Tüm Tasarımlar Hub"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="font-medium">Hub</span>
            </button>

            <div className="w-px h-4 bg-white/15" />

            {DESIGNS.map((d) => {
              const active = d.id === currentTheme;
              return (
                <button
                  key={d.id}
                  onClick={() => onNavigate(d.path)}
                  className={`px-3 py-2 rounded-full transition cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-white text-neutral-950 font-semibold shadow'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-60">{d.number}</span>
                  <span>{d.name.replace('Limnos ', '').replace(' by Limnos', '')}</span>
                </button>
              );
            })}

            <div className="w-px h-4 bg-white/15" />

            <button
              onClick={() => setMobileModalOpen(true)}
              className="px-3.5 py-2 rounded-full bg-amber-400 text-neutral-950 font-semibold hover:bg-amber-300 transition flex items-center gap-1.5 cursor-pointer"
              title="Bu tasarımın gerçek mobil görünümünü incele"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobil Görünüm</span>
            </button>

            <button
              onClick={() => setCollapsed(true)}
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition cursor-pointer"
              title="Çubuğu küçült"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Live Interactive iPhone Mobile Preview Overlay */}
      <AnimatePresence>
        {mobileModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-neutral-950/92 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            onClick={() => setMobileModalOpen(false)}
          >
            {/* Top controls */}
            <div
              className="w-full max-w-4xl flex items-center justify-between text-white mb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono">
                  390 × 844 px • Mobil Önizleme
                </span>
                <span className="text-sm font-medium">{currentDesign.name}</span>
              </div>

              <div className="flex items-center gap-2">
                {DESIGNS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => onNavigate(d.path)}
                    className={`px-3 py-1.5 rounded-full text-xs transition cursor-pointer ${
                      d.id === currentTheme
                        ? 'bg-white text-neutral-950 font-semibold'
                        : 'bg-white/10 text-white/75 hover:bg-white/20'
                    }`}
                  >
                    {d.number} {d.name.split(' ')[0]}
                  </button>
                ))}
                <button
                  onClick={() => setMobileModalOpen(false)}
                  className="ml-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Monitor className="w-3.5 h-3.5" /> Masaüstüne Dön
                </button>
                <button
                  onClick={() => setMobileModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Realistic iPhone Frame */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-neutral-900 rounded-[52px] p-[12px] shadow-[0_30px_100px_rgba(0,0,0,0.85)] border-[3px] border-neutral-700/80"
            >
              {/* Dynamic Island */}
              <div className="absolute top-[22px] left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20 pointer-events-none flex items-center justify-end pr-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-700" />
              </div>

              <div className="w-[390px] h-[min(82vh,800px)] rounded-[40px] overflow-hidden bg-black relative">
                <iframe
                  key={iframeSrc}
                  src={iframeSrc}
                  title={`${currentDesign.name} Mobil Önizleme`}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>

            <p className="text-xs text-white/50 mt-3 flex items-center gap-1.5">
              <ExternalLink className="w-3.5 h-3.5" />
              Gerçek responsive mobil arayüz aktif — kaydırabilir, oda inceleyebilir ve rezervasyon akışını test edebilirsiniz.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
