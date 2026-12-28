import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Users,
  BedDouble,
  Eye,
  Check,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Room, DesignTheme, formatTRY, HOTEL_INFO } from '../data/hotelData';

interface RoomDetailModalProps {
  room: Room | null;
  theme: DesignTheme;
  onClose: () => void;
  onBookRoom: (roomId: string) => void;
}

const THEME_STYLES: Record<
  DesignTheme,
  {
    panel: string;
    muted: string;
    border: string;
    pill: string;
    cta: string;
    heading: string;
    radius: string;
  }
> = {
  atelier: {
    panel: 'bg-[#F6F3EC] text-[#1C2320] font-jakarta',
    muted: 'text-[#66625A]',
    border: 'border-[#DDD5C7]',
    pill: 'bg-[#ECE6DA] text-[#1C2320]',
    cta: 'bg-[#1C2320] text-[#F6F3EC] hover:bg-[#B5694B]',
    heading: 'font-cormorant',
    radius: 'rounded-sm',
  },
  nocturne: {
    panel: 'bg-[#11161C] text-[#F3EFE6] font-manrope',
    muted: 'text-[#9BA3AE]',
    border: 'border-white/10',
    pill: 'bg-white/5 text-[#D6B278] border border-[#D6B278]/25',
    cta: 'bg-[#D6B278] text-[#0B0E11] hover:bg-[#E4C693]',
    heading: 'font-bodoni',
    radius: 'rounded-xl',
  },
  solis: {
    panel: 'bg-[#FFFDF9] text-[#142033] font-dmsans',
    muted: 'text-[#5A677B]',
    border: 'border-[#E6DFD3]',
    pill: 'bg-[#EFF5FF] text-[#1652A8]',
    cta: 'bg-[#1652A8] text-white hover:bg-[#0F3F85]',
    heading: 'font-fraunces',
    radius: 'rounded-3xl',
  },
  archive: {
    panel: 'bg-[#ECEAE4] text-[#111111] font-space',
    muted: 'text-[#55544E]',
    border: 'border-[#111111]/20',
    pill: 'bg-[#E1DED6] text-[#111111] font-mono-tech',
    cta: 'bg-[#111111] text-[#ECEAE4] hover:bg-[#2F5D50]',
    heading: 'font-instrument',
    radius: 'rounded-none',
  },
  villa: {
    panel: 'bg-[#F9F4EA] text-[#18352B] font-manrope',
    muted: 'text-[#5D6B62]',
    border: 'border-[#D9CEB8]',
    pill: 'bg-[#EFE8D9] text-[#18352B] border border-[#D9CEB8]',
    cta: 'bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F]',
    heading: 'font-cormorant',
    radius: 'rounded-sm',
  },
  khora: {
    panel: 'bg-[#EDE3D5] text-[#2B211A] font-jakarta',
    muted: 'text-[#6D5B4E]',
    border: 'border-[#D8C8B4]',
    pill: 'bg-[#E3D5C3] text-[#2B211A]',
    cta: 'bg-[#A84E2C] text-white hover:bg-[#2B211A]',
    heading: 'font-fraunces',
    radius: 'rounded-3xl',
  },
  studio: {
    panel: 'bg-white text-[#0F1115] font-space',
    muted: 'text-neutral-500',
    border: 'border-neutral-200',
    pill: 'bg-neutral-100 text-[#0F1115]',
    cta: 'bg-[#0F1115] text-white hover:bg-[#0E6BA8]',
    heading: 'font-cormorant',
    radius: 'rounded-2xl',
  },
};

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  theme,
  onClose,
  onBookRoom,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const s = THEME_STYLES[theme];

  useEffect(() => {
    setPhotoIdx(0);
  }, [room?.id]);

  return (
    <AnimatePresence>
      {room && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl border ${s.border} ${s.panel} ${s.radius} md:overflow-hidden grid grid-cols-1 md:grid-cols-12`}
          >
            {/* Photo Gallery Side */}
            <div className="md:col-span-6 relative bg-black min-h-[260px] md:min-h-[540px] flex flex-col">
              <img
                src={room.images[photoIdx]}
                alt={room.name}
                className="w-full h-72 md:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

              <button
                onClick={onClose}
                className="md:hidden absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase bg-black/60 text-white backdrop-blur-md rounded">
                  {room.code}
                </span>
                {room.badge && (
                  <span className="px-2.5 py-1 text-[11px] font-medium bg-white/90 text-neutral-900 rounded">
                    {room.badge}
                  </span>
                )}
              </div>

              <button
                onClick={() => setPhotoIdx((photoIdx - 1 + room.images.length) % room.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                aria-label="Önceki fotoğraf"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPhotoIdx((photoIdx + 1) % room.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                aria-label="Sonraki fotoğraf"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Thumbnails */}
              <div className="absolute bottom-3 inset-x-3 flex gap-2 justify-center">
                {room.images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIdx(i)}
                    className={`w-14 h-10 rounded overflow-hidden border-2 transition cursor-pointer ${
                      i === photoIdx ? 'border-white scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specs & Info Side */}
            <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between md:max-h-[90vh] md:overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-xs uppercase tracking-widest mb-1 ${s.muted}`}>
                      {room.floor} • {room.view}
                    </p>
                    <h3 className={`text-2xl md:text-3xl font-medium leading-tight ${s.heading}`}>
                      {room.name}
                    </h3>
                  </div>
                  <button
                    onClick={onClose}
                    className={`hidden md:flex w-9 h-9 items-center justify-center border ${s.border} hover:opacity-70 transition cursor-pointer shrink-0`}
                    aria-label="Kapat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className={`text-sm leading-relaxed mt-3 ${s.muted}`}>{room.description}</p>

                {/* Key Metrics */}
                <div className={`grid grid-cols-2 gap-3 py-4 my-5 border-y ${s.border}`}>
                  <div className="flex items-center gap-2.5 text-sm">
                    <Maximize2 className="w-4 h-4 opacity-60 shrink-0" />
                    <span>{room.areaSqm} m² Yaşam Alanı</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <Users className="w-4 h-4 opacity-60 shrink-0" />
                    <span>Maks. {room.maxGuests} Misafir</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <BedDouble className="w-4 h-4 opacity-60 shrink-0" />
                    <span>{room.bedType}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <Eye className="w-4 h-4 opacity-60 shrink-0" />
                    <span>{room.view}</span>
                  </div>
                </div>

                {/* Amenities */}
                <p className="text-xs uppercase tracking-widest font-semibold mb-3 opacity-70">
                  Oda Ayrıcalıkları
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {room.amenities.map((a) => (
                    <span
                      key={a}
                      className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded ${s.pill}`}
                    >
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      {a}
                    </span>
                  ))}
                </div>

                <div className={`flex items-start gap-2.5 text-xs p-3 rounded border ${s.border} ${s.muted}`}>
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 opacity-80" />
                  <span>
                    Giriş {HOTEL_INFO.checkIn} • Çıkış {HOTEL_INFO.checkOut}. Girişten 7 gün öncesine kadar ücretsiz iptal garantisi.
                  </span>
                </div>
              </div>

              {/* Footer Price + Book CTA */}
              <div className={`mt-6 pt-5 border-t ${s.border} flex items-center justify-between gap-4`}>
                <div>
                  <span className={`text-xs block ${s.muted}`}>Gecelik başlangıç</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold">{formatTRY(room.basePrice)}</span>
                    <span className={`text-xs ${s.muted}`}>/ gece</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onBookRoom(room.id);
                  }}
                  className={`px-5 py-3.5 text-sm font-medium inline-flex items-center gap-2 transition cursor-pointer ${s.cta} ${
                    theme === 'solis' ? 'rounded-full' : theme === 'nocturne' ? 'rounded-lg' : ''
                  }`}
                >
                  Bu Odayı Seç
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
