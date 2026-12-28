import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Smartphone,
  Sparkles,
  Check,
  Copy,
  X,
  ExternalLink,
  Layers,
  CalendarCheck,
  Compass,
} from 'lucide-react';
import { DESIGNS, HOTEL_INFO, DesignMeta } from '../data/hotelData';

interface ShowcaseHubProps {
  onNavigate: (path: string) => void;
}

export const ShowcaseHub: React.FC<ShowcaseHubProps> = ({ onNavigate }) => {
  const [mobilePreview, setMobilePreview] = useState<DesignMeta | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

  const getShareUrl = (path: string) => {
    if (typeof window === 'undefined') return `${base}${path}`;
    return `${window.location.origin}${base}${path}`;
  };

  const copyLink = (design: DesignMeta) => {
    navigator.clipboard?.writeText(getShareUrl(design.path));
    setCopiedId(design.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="min-h-screen bg-[#0A0C0F] text-[#F4F1EA] font-jakarta">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[400px] rounded-full bg-amber-500/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full bg-sky-500/10 blur-[140px]" />
      </div>

      {/* Top Studio Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#0A0C0F]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={HOTEL_INFO.logo} alt="Limnos Otel" className="h-9 object-contain" />
            <div className="border-l border-white/15 pl-3">
              <p className="text-sm font-semibold tracking-wide">Limnos Otel Gökçeada</p>
              <p className="text-[11px] text-white/50">Demo Tasarım Sunumu • 7 Farklı Konsept</p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-white/65">
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              Promo Kodu: <strong className="text-amber-300 font-mono">{HOTEL_INFO.promoCode}</strong>
            </span>
          </div>
        </div>
      </header>

      {/* Hero Intro */}
      <main className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
        <div className="max-w-3xl space-y-5 mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" /> Birbirinden Tamamen Farklı 7 Canlı Otel Tasarımı (Yeni 05–07 Eklendi!)
          </span>
          <h1 className="font-cormorant text-4xl sm:text-6xl leading-[1.03] font-normal">
            Aynı otel, yedi farklı <em className="italic text-amber-300">dijital karakter.</em>
          </h1>
          <p className="text-sm md:text-base text-white/65 leading-relaxed">
            Referans sitedeki gerçek Gökçeada Limnos Otel fotoğraflarıyla hazırlanan her konsept; kendi özgün tasarım diline, özel mobil arayüzüne, etkileşimli oda detaylarına ve uçtan uca 5 adımlı rezervasyon akışına sahiptir. Her tasarımı kendi bağımsız bağlantısından açabilir veya doğrudan mobil önizleme ile test edebilirsiniz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2 text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Layers className="w-3.5 h-3.5 text-amber-300" /> 7 Bağımsız URL
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Smartphone className="w-3.5 h-3.5 text-amber-300" /> Özel Mobil Tasarım
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <CalendarCheck className="w-3.5 h-3.5 text-amber-300" /> Baştan Sona Rezervasyon Akışı
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Compass className="w-3.5 h-3.5 text-amber-300" /> Gerçek Otel Fotoğrafları
            </span>
          </div>
        </div>

        {/* 4 Design Concept Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {DESIGNS.map((design, idx) => (
            <motion.article
              key={design.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="group rounded-3xl bg-[#12161C] border border-white/10 hover:border-white/25 overflow-hidden flex flex-col justify-between transition shadow-2xl"
            >
              <div>
                {/* Preview Banner */}
                <div
                  onClick={() => onNavigate(design.path)}
                  className="relative h-64 sm:h-72 overflow-hidden cursor-pointer"
                >
                  <img
                    src={design.heroImage}
                    alt={design.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12161C] via-[#12161C]/25 to-black/35" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-mono text-amber-300 border border-white/15">
                      TASARIM {design.number}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] text-white/85 border border-white/10">
                      {design.styleLabel}
                    </span>
                  </div>

                  {/* Color Palette Dots */}
                  <div className="absolute bottom-4 left-5 flex items-center gap-1.5">
                    {design.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="w-5 h-5 rounded-full border border-white/40 shadow"
                        title={hex}
                      />
                    ))}
                    <span className="ml-2 text-[11px] text-white/75 font-mono hidden sm:inline">
                      {design.fonts}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-amber-300/90">
                      {design.tagline}
                    </p>
                    <h2 className="font-cormorant text-3xl sm:text-4xl font-normal mt-1">
                      {design.name}
                    </h2>
                  </div>

                  <p className="text-sm text-white/65 leading-relaxed">{design.description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {design.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-white/75">
                        <Check className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyLink(design)}
                    className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/75 inline-flex items-center gap-1.5 transition cursor-pointer"
                    title="Doğrudan bağlantıyı kopyala"
                  >
                    {copiedId === design.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> {design.path}
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setMobilePreview(design)}
                    className="inline-flex px-3.5 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/35 text-xs font-semibold text-amber-200 items-center gap-1.5 transition cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-amber-300" />
                    Mobil Görünüm
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`${base}${design.path}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 transition"
                    title="Yeni sekmede aç"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => onNavigate(design.path)}
                    className="px-5 py-2.5 rounded-xl bg-white text-neutral-950 hover:bg-amber-300 font-semibold text-xs inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    Tasarımı İncele
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      {/* Footer Note */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-5 md:px-10 text-center text-xs text-white/45">
        Limnos Otel Gökçeada Demo Tasarım Koleksiyonu • Tüm oda fiyatları, müsaitlik ve rezervasyon akışları demo verilerle çalışır.
      </footer>

      {/* Live Mobile Preview Modal from Hub */}
      <AnimatePresence>
        {mobilePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            onClick={() => setMobilePreview(null)}
          >
            <div
              className="w-full max-w-3xl flex items-center justify-between text-white mb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono">
                  390 × 844 • Canlı Mobil Önizleme
                </span>
                <span className="font-semibold text-sm">{mobilePreview.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const p = mobilePreview.path;
                    setMobilePreview(null);
                    onNavigate(p);
                  }}
                  className="px-4 py-1.5 rounded-full bg-white text-neutral-950 text-xs font-semibold cursor-pointer"
                >
                  Tam Ekran Aç →
                </button>
                <button
                  onClick={() => setMobilePreview(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-neutral-900 rounded-[52px] p-[12px] shadow-2xl border-[3px] border-neutral-700"
            >
              <div className="absolute top-[22px] left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20 pointer-events-none" />
              <div className="w-[390px] h-[min(82vh,800px)] rounded-[40px] overflow-hidden bg-black">
                <iframe
                  src={`${base}${mobilePreview.path}?preview=mobile`}
                  title={`${mobilePreview.name} Mobil Önizleme`}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
