import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  Calculator,
  LayoutGrid,
  Check,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  HOTEL_INFO,
  ROOMS,
  GALLERY_ITEMS,
  ISLAND_DISTANCES,
  Room,
  formatTRY,
  img,
} from '../data/hotelData';
import { ReservationFlow, ReservationPrefill } from '../components/ReservationFlow';
import { RoomDetailModal } from '../components/RoomDetailModal';
import { Lightbox } from '../components/Lightbox';
import { StudioBar } from '../components/StudioBar';

interface DesignProps {
  onNavigate: (path: string) => void;
}

const DECK_PHOTOS = [
  { src: img('p22.jpg'), caption: '01 / SİMETRİK TAŞ KORİDOR & EGE UFKU' },
  { src: img('p20.jpg'), caption: '02 / ÜÇ KATLI KESME TAŞ MİMARİ' },
  { src: img('cta-1.jpg'), caption: '03 / KUŞ BAKIŞI YERLEŞİM PLANI' },
  { src: img('p24.jpg'), caption: '04 / AVLU GEÇİDİ & DENİZ EKSENİ' },
  { src: img('p23.jpg'), caption: '05 / DELUXE ODA İÇ MEKAN DOKUSU' },
  { src: img('hero-2.jpg'), caption: '06 / GECE CEPHE AYDINLATMASI' },
];

export const ArchiveDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [deckIdx, setDeckIdx] = useState(0);
  const [expandedRoomId, setExpandedRoomId] = useState<string>(ROOMS[0].id);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // On-page Interactive Stay Simulator state
  const [simRoomId, setSimRoomId] = useState(ROOMS[0].id);
  const [simNights, setSimNights] = useState(3);
  const [simGuests, setSimGuests] = useState(2);
  const [simHalfBoard, setSimHalfBoard] = useState(false);
  const [simPromo, setSimPromo] = useState(true);

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  const simCalc = useMemo(() => {
    const room = ROOMS.find((r) => r.id === simRoomId) || ROOMS[0];
    const nightly = room.basePrice + (simHalfBoard ? 1450 : 0);
    const raw = nightly * simNights;
    const disc = simPromo ? Math.round(raw * 0.1) : 0;
    const total = raw - disc;
    return { room, nightly, raw, disc, total };
  }, [simRoomId, simNights, simHalfBoard, simPromo]);

  const launchFromSimulator = () => {
    const start = new Date();
    start.setDate(start.getDate() + 14);
    const end = new Date(start);
    end.setDate(end.getDate() + simNights);
    openBooking({
      roomId: simRoomId,
      adults: simGuests,
      checkIn: start.toISOString().split('T')[0],
      checkOut: end.toISOString().split('T')[0],
      startStep: 2,
    });
  };

  return (
    <div className="min-h-screen bg-[#ECEAE4] text-[#111111] font-space pb-20 md:pb-0">
      {/* Kinetic Marquee Ticker */}
      <div className="border-b border-[#111111] bg-[#111111] text-[#ECEAE4] py-2 overflow-hidden">
        <div className="animate-marquee font-mono-tech text-[11px] uppercase tracking-[0.2em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>LIMNOS OTEL GÖKÇEADA</span>
              <span>•</span>
              <span>{HOTEL_INFO.coordinates}</span>
              <span>•</span>
              <span>14 TAŞ MİMARİ ODA</span>
              <span>•</span>
              <span>DİREKT REZERVASYON KODU: {HOTEL_INFO.promoCode} (-%10)</span>
              <span>•</span>
              <span>YILDIZKOY 4 DK</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Swiss Architectural Header */}
      <header className="sticky top-0 z-50 bg-[#ECEAE4]/95 backdrop-blur-md border-b border-[#111111]">
        <div className="grid grid-cols-12 items-stretch">
          <a
            href="#archive-top"
            className="col-span-7 md:col-span-4 px-4 md:px-8 py-4 border-r border-[#111111] flex items-center justify-between"
          >
            <span className="font-bold tracking-tight text-base md:text-lg uppercase">
              LIMNOS / ARCHIVE
            </span>
            <span className="font-mono-tech text-[10px] text-[#2F5D50] hidden sm:inline">
              [GKÇ-04]
            </span>
          </a>

          <nav className="hidden md:flex col-span-5 items-center justify-around px-4 border-r border-[#111111] font-mono-tech text-xs uppercase">
            <a href="#index-rooms" className="hover:text-[#2F5D50] transition">01.ODALAR</a>
            <a href="#simulator" className="hover:text-[#2F5D50] transition">02.HESAPLA</a>
            <a href="#contact-sheet" className="hover:text-[#2F5D50] transition">03.ARŞİV</a>
            <a href="#coordinates" className="hover:text-[#2F5D50] transition">04.KONUM</a>
          </nav>

          <div className="col-span-5 md:col-span-3 flex items-stretch">
            <button
              onClick={() => onNavigate('/')}
              className="md:hidden px-3.5 border-r border-[#111111] flex items-center justify-center"
              aria-label="Hub"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => openBooking()}
              className="flex-1 bg-[#111111] text-[#ECEAE4] hover:bg-[#2F5D50] transition px-4 py-4 font-mono-tech text-[11px] md:text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>REZERVASYON</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* SPLIT-SCREEN ARCHITECTURAL HERO + INTERACTIVE PHOTO DECK */}
      <section id="archive-top" className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#111111]">
        {/* Left Swiss Typography Panel */}
        <div className="lg:col-span-6 p-6 md:p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#111111]">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase text-[#55544E]">
            <span>KUZEY EGE • TAŞ MİMARİ</span>
            <span className="text-[#2F5D50] font-semibold">● SEZON AÇIK</span>
          </div>

          <div className="my-12 lg:my-16">
            <h1 className="text-5xl sm:text-6xl xl:text-[76px] leading-[0.95] tracking-tight font-medium">
              Sade Taş.{' '}
              <span className="font-instrument italic font-normal text-[#2F5D50]">
                Kesintisiz
              </span>{' '}
              Ege Ufku.
            </h1>
            <p className="text-sm md:text-base text-[#4C4B45] mt-6 max-w-lg leading-relaxed">
              Gökçeada’nın doğal topografyasına saygılı, iki taş blok ve denize yönelen havuz aksıyla tasarlanmış modern butik konaklama.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={() => openBooking()}
                className="px-7 py-4 bg-[#111111] text-[#ECEAE4] hover:bg-[#2F5D50] font-mono-tech text-xs uppercase tracking-widest inline-flex items-center gap-2.5 transition cursor-pointer"
              >
                TARİH & ODA SEÇ <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#simulator"
                className="px-6 py-4 border border-[#111111] hover:bg-[#111111] hover:text-[#ECEAE4] font-mono-tech text-xs uppercase tracking-widest inline-flex items-center gap-2 transition"
              >
                <Calculator className="w-4 h-4" /> FİYAT HESAPLA
              </a>
            </div>
          </div>

          {/* Technical Spec Footer */}
          <div className="grid grid-cols-3 border-t border-[#111111] pt-5 font-mono-tech text-xs gap-4">
            <div>
              <span className="text-[10px] text-[#66655D] block">ÜNİTE</span>
              <span className="font-semibold">14 ODA / 5 TİP</span>
            </div>
            <div>
              <span className="text-[10px] text-[#66655D] block">BAŞLANGIÇ</span>
              <span className="font-semibold">{formatTRY(5800)}/G</span>
            </div>
            <div>
              <span className="text-[10px] text-[#66655D] block">DEĞERLENDİRME</span>
              <span className="font-semibold text-[#2F5D50]">4.9 / 5.0</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Click-to-Cycle Photo Deck */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#111111] text-[#ECEAE4]">
          <div
            onClick={() => setDeckIdx((deckIdx + 1) % DECK_PHOTOS.length)}
            className="relative flex-1 min-h-[380px] lg:min-h-[580px] overflow-hidden cursor-pointer group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={deckIdx}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                src={DECK_PHOTOS[deckIdx].src}
                alt={DECK_PHOTOS[deckIdx].caption}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#111111]/85 font-mono-tech text-[11px] uppercase">
              SONRAKİ KARE İÇİN TIKLA →
            </div>
          </div>

          <div className="p-4 md:px-6 border-t border-white/15 flex items-center justify-between gap-4 font-mono-tech text-xs">
            <span className="truncate">{DECK_PHOTOS[deckIdx].caption}</span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-white/50">
                {String(deckIdx + 1).padStart(2, '0')}/{String(DECK_PHOTOS.length).padStart(2, '0')}
              </span>
              <button
                onClick={() => setDeckIdx((deckIdx - 1 + DECK_PHOTOS.length) % DECK_PHOTOS.length)}
                className="w-8 h-8 border border-white/25 hover:bg-white hover:text-[#111111] flex items-center justify-center transition cursor-pointer"
                aria-label="Önceki kare"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeckIdx((deckIdx + 1) % DECK_PHOTOS.length)}
                className="w-8 h-8 border border-white/25 hover:bg-white hover:text-[#111111] flex items-center justify-center transition cursor-pointer"
                aria-label="Sonraki kare"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / EXPANDABLE ARCHITECTURAL ROOM MATRIX */}
      <section id="index-rooms" className="border-b border-[#111111]">
        <div className="px-6 md:px-12 py-10 border-b border-[#111111] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase text-[#2F5D50]">
              01 / KONAKLAMA İNDEKSİ
            </span>
            <h2 className="text-3xl md:text-5xl font-medium mt-1">
              Oda & Süit <span className="font-instrument italic font-normal">Matrisi</span>
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#55544E]">
            DETAY İÇİN SATIRA TIKLAYIN
          </span>
        </div>

        {/* Table Header (Desktop) */}
        <div className="hidden md:grid grid-cols-12 px-12 py-3 border-b border-[#111111]/25 font-mono-tech text-[11px] uppercase text-[#55544E]">
          <span className="col-span-1">KOD</span>
          <span className="col-span-4">KATEGORİ</span>
          <span className="col-span-2">ALAN</span>
          <span className="col-span-2">MANZARA</span>
          <span className="col-span-2 text-right">GECELİK</span>
          <span className="col-span-1 text-right">DURUM</span>
        </div>

        <div className="divide-y divide-[#111111]">
          {ROOMS.map((room) => {
            const expanded = expandedRoomId === room.id;
            return (
              <div key={room.id} className={expanded ? 'bg-[#E4E1D9]' : 'hover:bg-[#E7E4DC] transition'}>
                <button
                  onClick={() => setExpandedRoomId(expanded ? '' : room.id)}
                  className="w-full text-left px-6 md:px-12 py-5 grid grid-cols-12 items-center gap-2 cursor-pointer"
                >
                  <span className="col-span-3 md:col-span-1 font-mono-tech text-xs text-[#2F5D50] font-semibold">
                    {room.code}
                  </span>
                  <span className="col-span-9 md:col-span-4 font-semibold text-base md:text-lg">
                    {room.name}
                  </span>
                  <span className="col-span-4 md:col-span-2 font-mono-tech text-xs text-[#55544E]">
                    {room.areaSqm} M² • {room.maxGuests} KİŞİ
                  </span>
                  <span className="col-span-4 md:col-span-2 text-xs text-[#55544E] truncate">
                    {room.view}
                  </span>
                  <span className="col-span-4 md:col-span-2 font-mono-tech text-sm font-bold text-right">
                    {formatTRY(room.basePrice)}
                  </span>
                  <span className="hidden md:flex col-span-1 justify-end">
                    {expanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-[#111111]/20"
                    >
                      <div className="px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-5 grid grid-cols-2 gap-2">
                          <img
                            src={room.images[0]}
                            alt={room.name}
                            onClick={() => setActiveRoom(room)}
                            className="col-span-2 h-56 w-full object-cover cursor-pointer border border-[#111111]/15"
                          />
                          <img
                            src={room.images[1]}
                            alt=""
                            onClick={() => setActiveRoom(room)}
                            className="h-28 w-full object-cover cursor-pointer border border-[#111111]/15"
                          />
                          <img
                            src={room.images[2]}
                            alt=""
                            onClick={() => setActiveRoom(room)}
                            className="h-28 w-full object-cover cursor-pointer border border-[#111111]/15"
                          />
                        </div>

                        <div className="lg:col-span-7 space-y-5">
                          <p className="text-sm md:text-base text-[#35342F] leading-relaxed">
                            {room.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {room.amenities.map((a) => (
                              <div key={a} className="flex items-center gap-2 text-xs font-mono-tech">
                                <Check className="w-3.5 h-3.5 text-[#2F5D50] shrink-0" />
                                <span>{a}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-4 border-t border-[#111111]/20 flex flex-wrap gap-3">
                            <button
                              onClick={() => openBooking({ roomId: room.id })}
                              className="px-6 py-3.5 bg-[#111111] text-[#ECEAE4] hover:bg-[#2F5D50] font-mono-tech text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                            >
                              BU ODAYI REZERVE ET <ArrowUpRight className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setActiveRoom(room)}
                              className="px-5 py-3.5 border border-[#111111] font-mono-tech text-xs uppercase tracking-wider hover:bg-[#111111]/5 cursor-pointer"
                            >
                              TÜM FOTOĞRAFLAR
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 02 / LIVE ON-PAGE STAY COST SIMULATOR */}
      <section id="simulator" className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#111111]">
        <div className="lg:col-span-7 p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-[#111111] space-y-8">
          <div>
            <span className="font-mono-tech text-xs uppercase text-[#2F5D50]">
              02 / ANLIK MALİYET SİMÜLATÖRÜ
            </span>
            <h2 className="text-3xl md:text-5xl font-medium mt-1">
              Konaklamanızı <span className="font-instrument italic font-normal">Hesaplayın</span>
            </h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="font-mono-tech text-xs uppercase block mb-2.5 text-[#55544E]">
                Oda Kategorisi Seçin
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ROOMS.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSimRoomId(r.id)}
                    className={`p-3.5 text-left border transition cursor-pointer flex items-center justify-between ${
                      simRoomId === r.id
                        ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                        : 'border-[#111111]/25 hover:border-[#111111]'
                    }`}
                  >
                    <span className="text-xs font-medium truncate pr-2">{r.name}</span>
                    <span className="font-mono-tech text-xs shrink-0">{formatTRY(r.basePrice)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between font-mono-tech text-xs mb-2">
                  <span>GECE SAYISI</span>
                  <span className="font-bold text-[#2F5D50]">{simNights} GECE</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={simNights}
                  onChange={(e) => setSimNights(Number(e.target.value))}
                  className="w-full accent-[#111111] cursor-pointer"
                />
                <div className="flex justify-between font-mono-tech text-[10px] text-[#66655D]">
                  <span>1G</span>
                  <span>5G</span>
                  <span>10G</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono-tech text-xs mb-2">
                  <span>MİSAFİR</span>
                  <span className="font-bold text-[#2F5D50]">{simGuests} YETİŞKİN</span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((g) => (
                    <button
                      key={g}
                      onClick={() => setSimGuests(g)}
                      className={`flex-1 py-2 font-mono-tech text-xs border cursor-pointer ${
                        simGuests === g
                          ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                          : 'border-[#111111]/30'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSimHalfBoard((v) => !v)}
                className={`px-4 py-2.5 border font-mono-tech text-xs cursor-pointer transition ${
                  simHalfBoard
                    ? 'bg-[#2F5D50] text-white border-[#2F5D50]'
                    : 'border-[#111111]/30'
                }`}
              >
                {simHalfBoard ? '✓ ' : '+ '}YARIM PANSİYON (+₺1.450/GECE)
              </button>
              <button
                onClick={() => setSimPromo((v) => !v)}
                className={`px-4 py-2.5 border font-mono-tech text-xs cursor-pointer transition ${
                  simPromo
                    ? 'bg-[#2F5D50] text-white border-[#2F5D50]'
                    : 'border-[#111111]/30'
                }`}
              >
                {simPromo ? '✓ ' : '+ '}DİREKT KOD {HOTEL_INFO.promoCode} (-%10)
              </button>
            </div>
          </div>
        </div>

        {/* Live Folio Output */}
        <div className="lg:col-span-5 p-6 md:p-12 bg-[#111111] text-[#ECEAE4] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between font-mono-tech text-xs text-white/50 pb-4 border-b border-white/15">
              <span>TAHMİNİ FOLYO</span>
              <span>{simCalc.room.code}</span>
            </div>

            <div className="py-6 space-y-3 font-mono-tech text-xs">
              <div className="flex justify-between">
                <span className="text-white/60">ODA</span>
                <span>{simCalc.room.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">PLAN</span>
                <span>{simHalfBoard ? 'Yarım Pansiyon' : 'Ege Kahvaltısı Dahil'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">GECELİK × {simNights}</span>
                <span>{formatTRY(simCalc.raw)}</span>
              </div>
              {simPromo && (
                <div className="flex justify-between text-emerald-400">
                  <span>{HOTEL_INFO.promoCode} İNDİRİM (-%10)</span>
                  <span>-{formatTRY(simCalc.disc)}</span>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-white/15 flex items-baseline justify-between">
              <span className="font-mono-tech text-xs uppercase text-white/60">TOPLAM</span>
              <span className="text-4xl font-semibold tracking-tight">
                {formatTRY(simCalc.total)}
              </span>
            </div>
          </div>

          <button
            onClick={launchFromSimulator}
            className="mt-8 w-full py-4 bg-[#ECEAE4] text-[#111111] hover:bg-[#2F5D50] hover:text-white font-mono-tech text-xs uppercase tracking-widest font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
          >
            BU PLANLA REZERVASYONA GEÇ <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 03 / CONTACT SHEET PHOTO ARCHIVE */}
      <section id="contact-sheet" className="border-b border-[#111111]">
        <div className="px-6 md:px-12 py-10 border-b border-[#111111] flex items-end justify-between">
          <div>
            <span className="font-mono-tech text-xs uppercase text-[#2F5D50]">
              03 / FOTOĞRAF KONTAK BASKI
            </span>
            <h2 className="text-3xl md:text-5xl font-medium mt-1">Görsel Arşiv</h2>
          </div>
          <span className="font-mono-tech text-xs text-[#55544E]">12 KARE</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY_ITEMS.slice(0, 12).map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className="group border-b border-r border-[#111111]/20 p-3 text-left hover:bg-[#E1DED6] transition cursor-pointer"
            >
              <div className="h-40 md:h-52 overflow-hidden bg-black mb-2.5">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#55544E]">
                <span>FIG.{String(idx + 1).padStart(2, '0')}</span>
                <span className="truncate ml-2">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 04 / COORDINATES & FOOTER */}
      <footer id="coordinates" className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 p-6 md:p-12 border-b md:border-b-0 md:border-r border-[#111111] space-y-5">
          <span className="font-mono-tech text-xs uppercase text-[#2F5D50]">
            04 / MESAFE VERİLERİ
          </span>
          <div className="divide-y divide-[#111111]/20 border-y border-[#111111]/20">
            {ISLAND_DISTANCES.map((d) => (
              <div key={d.place} className="py-3 flex justify-between font-mono-tech text-xs">
                <span>{d.place}</span>
                <span className="font-semibold text-[#2F5D50]">{d.time} / {d.distance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 p-6 md:p-12 flex flex-col justify-between gap-6">
          <div>
            <p className="font-bold text-2xl uppercase">LIMNOS OTEL GÖKÇEADA</p>
            <p className="font-mono-tech text-xs text-[#55544E] mt-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> {HOTEL_INFO.location} • {HOTEL_INFO.coordinates}
            </p>
            <p className="font-mono-tech text-xs text-[#55544E] mt-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.phone}
            </p>
          </div>
          <button
            onClick={() => openBooking()}
            className="self-start px-7 py-4 bg-[#111111] text-[#ECEAE4] hover:bg-[#2F5D50] font-mono-tech text-xs uppercase tracking-widest cursor-pointer"
          >
            ONLINE REZERVASYON BAŞLAT →
          </button>
        </div>
      </footer>

      {/* DEDICATED MOBILE FULL-WIDTH SWISS INK BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 no-print border-t border-[#111111] bg-[#111111] text-[#ECEAE4]">
        <button
          onClick={() => openBooking()}
          className="w-full py-4 px-5 flex items-center justify-between font-mono-tech text-xs uppercase tracking-widest"
        >
          <span>{formatTRY(5800)} / GECE’DEN BAŞLAYAN</span>
          <span className="inline-flex items-center gap-1.5 font-bold text-[#9FE0CA]">
            REZERVASYON <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>

      {/* Modals & Studio Switcher */}
      <RoomDetailModal
        room={activeRoom}
        theme="archive"
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="archive"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={GALLERY_ITEMS.slice(0, 12)}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="archive" onNavigate={onNavigate} />
    </div>
  );
};
