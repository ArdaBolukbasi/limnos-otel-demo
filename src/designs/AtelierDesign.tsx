import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Menu,
  X,
  Calendar,
  MapPin,
  Phone,
  Instagram,
  Maximize2,
  Users,
  Sparkles,
  ChevronRight,
  Star,
} from 'lucide-react';
import {
  HOTEL_INFO,
  ROOMS,
  GALLERY_ITEMS,
  ISLAND_DISTANCES,
  DAILY_RHYTHM,
  GUEST_REVIEWS,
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

export const AtelierDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeRhythm, setActiveRhythm] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState<string>('Tümü');

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  const categories = ['Tümü', 'Mimari & Taş Doku', 'Havuz & Teras', 'Odalar & Balkon', 'Gün Batımı & Ada'];
  const filteredGallery =
    galleryFilter === 'Tümü'
      ? GALLERY_ITEMS.slice(0, 12)
      : GALLERY_ITEMS.filter((g) => g.category === galleryFilter);

  const rhythmImages = [img('p06.jpg'), img('p03.jpg'), img('p14.jpg'), img('hero-4.jpg')];

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1C2320] font-jakarta pb-24 md:pb-0">
      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-50 bg-[#F6F3EC]/90 backdrop-blur-md border-b border-[#DDD5C7]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#B5694B] hidden sm:inline">
              Gökçeada
            </span>
            <span className="h-3.5 w-px bg-[#DDD5C7] hidden sm:inline-block" />
            <span className="font-cormorant text-2xl md:text-3xl tracking-tight font-medium">
              Atelier Limnos
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#5B564D]">
            <a href="#mimari" className="hover:text-[#1C2320] transition">01 Mimari</a>
            <a href="#odalar" className="hover:text-[#1C2320] transition">02 Odalar</a>
            <a href="#ritim" className="hover:text-[#1C2320] transition">03 Ada Ritmi</a>
            <a href="#galeri" className="hover:text-[#1C2320] transition">04 Arşiv</a>
            <a href="#konum" className="hover:text-[#1C2320] transition">05 Konum</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openBooking()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C2320] text-[#F6F3EC] hover:bg-[#B5694B] transition text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              Rezervasyon
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 border border-[#DDD5C7] flex items-center justify-center cursor-pointer"
              aria-label="Menü"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Linen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-0 z-[75] bg-[#F6F3EC] p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-[#DDD5C7] pb-4">
              <span className="font-cormorant text-2xl">Atelier Limnos</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 border border-[#DDD5C7] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-5 my-auto">
              {[
                { num: '01', label: 'Mimari & Felsefe', href: '#mimari' },
                { num: '02', label: 'Odalar & Süitler', href: '#odalar' },
                { num: '03', label: 'Gökçeada Ritmi', href: '#ritim' },
                { num: '04', label: 'Fotoğraf Arşivi', href: '#galeri' },
                { num: '05', label: 'Konum & İletişim', href: '#konum' },
              ].map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline gap-4 border-b border-[#DDD5C7]/70 pb-3"
                >
                  <span className="text-xs font-mono text-[#B5694B]">{item.num}</span>
                  <span className="font-cormorant text-3xl">{item.label}</span>
                </a>
              ))}
            </div>
            <div className="space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking();
                }}
                className="w-full py-4 bg-[#1C2320] text-[#F6F3EC] text-xs uppercase tracking-[0.2em]"
              >
                Rezervasyon Başlat
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('/');
                }}
                className="w-full py-3 border border-[#DDD5C7] text-xs uppercase tracking-[0.18em] text-[#5B564D]"
              >
                ← Tüm 4 Tasarıma Dön
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO: Asymmetric Magazine Cover */}
      <section id="top" className="relative border-b border-[#DDD5C7]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[84vh]">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 px-5 md:px-10 py-12 lg:py-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DDD5C7]">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#6A655C]">
              <span>Sayı 04 • Kuzey Ege</span>
              <span>{HOTEL_INFO.coordinates}</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="my-10 lg:my-0"
            >
              <p className="text-xs uppercase tracking-[0.26em] text-[#B5694B] mb-5">
                Limnos Otel • Gökçeada Taş Sığınak
              </p>
              <h1 className="font-cormorant text-5xl sm:text-6xl xl:text-[74px] leading-[0.98] font-normal tracking-tight">
                Taşın sessizliği, <em className="italic font-light text-[#B5694B]">Ege’nin</em> saf ışığı.
              </h1>
              <p className="text-sm md:text-base text-[#5E5950] leading-relaxed mt-7 max-w-md">
                Kaleköy sırtlarında doğal ada taşından yükselen, sadece 14 özel odası ve denize açılan sakin havuzuyla zamansız bir Gökçeada konaklaması.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-9">
                <button
                  onClick={() => openBooking()}
                  className="px-7 py-4 bg-[#1C2320] text-[#F6F3EC] hover:bg-[#B5694B] transition text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2.5 cursor-pointer"
                >
                  Konaklama Planla
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="#odalar"
                  className="px-6 py-4 border border-[#1C2320]/25 hover:border-[#1C2320] transition text-xs uppercase tracking-[0.18em]"
                >
                  Odaları Keşfet
                </a>
              </div>
            </motion.div>

            {/* Bottom Micro Ledger */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#DDD5C7] text-xs">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#7A7469]">Sezon</span>
                <span className="font-medium mt-0.5 block">Nisan – Kasım</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#7A7469]">Misafir Puanı</span>
                <span className="font-medium mt-0.5 block">{HOTEL_INFO.rating} / 5.0</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#7A7469]">Başlangıç</span>
                <span className="font-medium mt-0.5 block">{formatTRY(5800)}</span>
              </div>
            </div>
          </div>

          {/* Right Full-Bleed Architectural Photograph */}
          <div className="lg:col-span-7 relative min-h-[420px] lg:min-h-full overflow-hidden bg-[#1C2320]">
            <img
              src={img('p20.jpg')}
              alt="Limnos Otel Taş Mimari"
              className="w-full h-full object-cover animate-kenburns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

            {/* Floating Inset Polaroid Card (Desktop) */}
            <div className="hidden sm:block absolute bottom-8 left-8 bg-[#F6F3EC]/95 backdrop-blur-md p-3.5 border border-[#DDD5C7] max-w-[260px] shadow-xl">
              <div className="h-32 overflow-hidden mb-3">
                <img src={img('p19.jpg')} alt="Balkon Manzarası" className="w-full h-full object-cover" />
              </div>
              <p className="font-cormorant text-lg leading-snug">
                “Her sabah balkon kapınız doğrudan Kuzey Ege ufkuna açılır.”
              </p>
              <button
                onClick={() => openBooking({ startStep: 2 })}
                className="mt-2.5 text-[11px] uppercase tracking-[0.18em] text-[#B5694B] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                Müsait Odaları Gör <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / ARCHITECTURE & PHILOSOPHY */}
      <section id="mimari" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#DDD5C7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B5694B]">
              01 / Mimari & Atmosfer
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl leading-[1.06]">
              Yerel taş, yüksek tavan ve rüzgarla uyumlu sadelik.
            </h2>
            <p className="text-sm md:text-base text-[#5E5950] leading-relaxed">
              Limnos Otel, Gökçeada’nın yüzyıllık taş işçiliğini çağdaş Akdeniz minimalizmiyle yeniden yorumlar. Yapay süslemelerden arındırılmış avlular, serin taş koridorlar ve günün her saatinde renk değiştiren deniz manzarası ile yavaşlamaya davet eder.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#DDD5C7]">
              <div>
                <p className="font-cormorant text-3xl text-[#B5694B]">%100</p>
                <p className="text-xs text-[#6A655C] mt-1">Doğal Gökçeada kesme taş duvar işçiliği</p>
              </div>
              <div>
                <p className="font-cormorant text-3xl text-[#B5694B]">4 dk</p>
                <p className="text-xs text-[#6A655C] mt-1">Yıldızkoy Sualtı Milli Parkı’na sürüş</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 md:gap-6 items-end">
            <div className="col-span-7 overflow-hidden">
              <img
                src={img('p22.jpg')}
                alt="Taş Koridor ve Deniz"
                className="w-full h-[320px] md:h-[480px] object-cover hover:scale-105 transition duration-700"
              />
              <p className="text-[11px] uppercase tracking-widest text-[#7A7469] mt-2.5">
                Fig. 01 — İki taş blok arasından havuz ve Ege ufku
              </p>
            </div>
            <div className="col-span-5 overflow-hidden">
              <img
                src={img('p05.jpg')}
                alt="Ada Papatyaları ve Fener"
                className="w-full h-[260px] md:h-[380px] object-cover hover:scale-105 transition duration-700"
              />
              <p className="text-[11px] uppercase tracking-widest text-[#7A7469] mt-2.5">
                Fig. 02 — Avlu geçişi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / ROOMS FOLIO */}
      <section id="odalar" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#DDD5C7]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B5694B]">
              02 / Konaklama Koleksiyonu
            </span>
            <h2 className="font-cormorant text-4xl md:text-6xl mt-2">Odalar & Süitler</h2>
          </div>
          <p className="text-sm text-[#5E5950] max-w-md">
            Her biri gün ışığını ve ada meltemini içeri alacak şekilde konumlandırılmış 5 farklı oda kategorisi. Organik Ege kahvaltısı tüm konaklamalara dahildir.
          </p>
        </div>

        {/* Mobile Horizontal Snap Carousel / Desktop Editorial Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-4 md:pb-0">
          {ROOMS.map((room, idx) => (
            <article
              key={room.id}
              className={`min-w-[84vw] sm:min-w-[360px] md:min-w-0 snap-center bg-[#FBF9F4] border border-[#DDD5C7] flex flex-col justify-between group ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div
                  onClick={() => setActiveRoom(room)}
                  className={`relative overflow-hidden cursor-pointer ${
                    idx === 0 ? 'h-64 md:h-80' : 'h-64'
                  }`}
                >
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#F6F3EC]/95 text-[#1C2320] text-[10px] font-mono uppercase tracking-widest">
                      {room.code}
                    </span>
                    {room.badge && (
                      <span className="px-2.5 py-1 bg-[#1C2320] text-[#F6F3EC] text-[10px] uppercase tracking-widest">
                        {room.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#7A7469] mb-2">
                    <span>{room.view}</span>
                    <span>{room.areaSqm} m²</span>
                  </div>
                  <h3
                    onClick={() => setActiveRoom(room)}
                    className="font-cormorant text-2xl md:text-3xl hover:text-[#B5694B] transition cursor-pointer"
                  >
                    {room.name}
                  </h3>
                  <p className="text-xs md:text-sm text-[#635E55] mt-2 leading-relaxed line-clamp-2">
                    {room.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-[#7A7469] mt-4 pt-4 border-t border-[#EAE3D7]">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5" /> {room.areaSqm} m²
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Maks. {room.maxGuests} kişi
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#7A7469] block">Gecelik</span>
                  <span className="text-lg font-semibold">{formatTRY(room.basePrice)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveRoom(room)}
                    className="px-3.5 py-2.5 border border-[#1C2320]/25 hover:border-[#1C2320] text-xs transition cursor-pointer"
                  >
                    İncele
                  </button>
                  <button
                    onClick={() => openBooking({ roomId: room.id, startStep: 1 })}
                    className="px-4 py-2.5 bg-[#1C2320] text-[#F6F3EC] hover:bg-[#B5694B] text-xs uppercase tracking-wider transition cursor-pointer"
                  >
                    Ayırt
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 03 / DAILY ISLAND RHYTHM */}
      <section id="ritim" className="bg-[#1C2320] text-[#F6F3EC]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#D89B7C]">
                03 / Ada Ritmi & Gastronomi
              </span>
              <h2 className="font-cormorant text-4xl md:text-5xl mt-2">
                Limnos’ta Bir Günün Akışı
              </h2>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {DAILY_RHYTHM.map((item, idx) => {
                const active = activeRhythm === idx;
                return (
                  <button
                    key={item.time}
                    onClick={() => setActiveRhythm(idx)}
                    className={`w-full text-left py-5 px-3 transition cursor-pointer flex items-start gap-5 ${
                      active ? 'bg-white/5' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#D89B7C] pt-1">{item.time}</span>
                    <div className="flex-1">
                      <h3 className="font-cormorant text-2xl">{item.title}</h3>
                      {active && (
                        <p className="text-xs md:text-sm text-[#C8C3B9] mt-2 leading-relaxed">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[380px] md:h-[520px] overflow-hidden border border-white/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeRhythm}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  src={rhythmImages[activeRhythm]}
                  alt={DAILY_RHYTHM[activeRhythm].title}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-5 left-5 right-5 bg-[#1C2320]/85 backdrop-blur-md p-4 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D89B7C]">
                    Saat {DAILY_RHYTHM[activeRhythm].time}
                  </span>
                  <p className="font-cormorant text-xl">{DAILY_RHYTHM[activeRhythm].title}</p>
                </div>
                <button
                  onClick={() => openBooking()}
                  className="px-4 py-2 bg-[#F6F3EC] text-[#1C2320] text-xs uppercase tracking-wider cursor-pointer"
                >
                  Deneyimle
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / EDITORIAL GALLERY */}
      <section id="galeri" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#DDD5C7]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B5694B]">
              04 / Fotoğraf Arşivi
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl mt-2">Işık, Taş ve Ufuk</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`px-3.5 py-2 text-xs transition cursor-pointer border ${
                  galleryFilter === cat
                    ? 'bg-[#1C2320] text-[#F6F3EC] border-[#1C2320]'
                    : 'border-[#DDD5C7] text-[#635E55] hover:border-[#1C2320]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {filteredGallery.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className={`group relative overflow-hidden bg-[#EAE3D7] text-left cursor-pointer ${
                idx === 0 || idx === 5 ? 'col-span-2 h-60 md:h-80' : 'h-48 md:h-64'
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                <span className="text-xs text-white font-medium">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 05 / LOCATION & GUEST NOTES */}
      <section id="konum" className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B5694B]">
              05 / Gökçeada Rehberi
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl">Adanın En Özel Noktalarına Dakikalar İçinde</h2>
            <div className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
              {ISLAND_DISTANCES.map((d) => (
                <div key={d.place} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm">{d.place}</p>
                    <p className="text-xs text-[#7A7469]">{d.note}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-cormorant text-2xl text-[#B5694B]">{d.time}</span>
                    <span className="block text-[11px] font-mono text-[#7A7469]">{d.distance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B5694B]">
              Misafir Defteri
            </span>
            <div className="space-y-4">
              {GUEST_REVIEWS.map((r) => (
                <div key={r.name} className="p-6 bg-[#FBF9F4] border border-[#DDD5C7]">
                  <div className="flex gap-0.5 text-[#B5694B] mb-3">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-cormorant text-xl leading-relaxed italic">“{r.quote}”</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#7A7469]">
                    <span className="font-semibold text-[#1C2320]">{r.name}</span>
                    <span>{r.stay}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#DDD5C7] bg-[#EFEAE0]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div>
            <p className="font-cormorant text-3xl">Atelier Limnos</p>
            <p className="text-xs text-[#6A655C] mt-1">{HOTEL_INFO.location}</p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[#5E5950]">
            <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.phone}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Gökçeada</span>
            <span className="inline-flex items-center gap-1.5"><Instagram className="w-3.5 h-3.5" /> {HOTEL_INFO.instagram}</span>
          </div>
          <div className="md:text-right">
            <button
              onClick={() => openBooking()}
              className="px-6 py-3 bg-[#1C2320] text-[#F6F3EC] text-xs uppercase tracking-[0.2em] cursor-pointer"
            >
              Rezervasyon Yap
            </button>
          </div>
        </div>
      </footer>

      {/* DEDICATED MOBILE FLOATING EDITORIAL PILL */}
      <div className="md:hidden fixed bottom-4 inset-x-4 z-50 no-print">
        <div className="bg-[#1C2320]/95 backdrop-blur-xl text-[#F6F3EC] px-4 py-3 shadow-2xl border border-white/10 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#D89B7C] block">
              Gecelik Başlangıç
            </span>
            <span className="font-cormorant text-xl leading-none">{formatTRY(5800)}</span>
          </div>
          <button
            onClick={() => openBooking()}
            className="px-5 py-2.5 bg-[#F6F3EC] text-[#1C2320] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            Rezervasyon
          </button>
        </div>
      </div>

      {/* Modals & Studio Switcher */}
      <RoomDetailModal
        room={activeRoom}
        theme="atelier"
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId, startStep: 1 })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="atelier"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={filteredGallery}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="atelier" onNavigate={onNavigate} />
    </div>
  );
};
