import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  ArrowUpRight,
  Calendar,
  Maximize2,
  Users,
  Sparkles,
  MapPin,
  Phone,
  Star,
  LayoutGrid,
  MoveHorizontal,
} from 'lucide-react';
import {
  HOTEL_INFO,
  ROOMS,
  GALLERY_ITEMS,
  GUEST_REVIEWS,
  Room,
  formatTRY,
  img,
} from '../data/hotelData';
import { ReservationFlow, ReservationPrefill } from '../components/ReservationFlow';
import { RoomDetailModal } from '../components/RoomDetailModal';
import { Lightbox } from '../components/Lightbox';
import { StudioBar } from '../components/StudioBar';
import { InteractivePriceCalendar } from '../components/InteractivePriceCalendar';
import { IslandInteractiveMap } from '../components/IslandInteractiveMap';

interface DesignProps {
  onNavigate: (path: string) => void;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

export const VillaDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [dayNightSplit, setDayNightSplit] = useState(52); // % revealing day on left, night on right
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F9F4EA] text-[#18352B] font-manrope pb-24 md:pb-0">
      {/* Classical Estate Top Ribbon */}
      <div className="bg-[#18352B] text-[#F9F4EA] text-[11px] tracking-[0.22em] uppercase py-2.5 px-5 text-center border-b border-[#A9844F]/40">
        VILLA LIMNOS • GÖKÇEADA TAŞ MALİKANESİ • KALEKÖY, KUZEY EGE
      </div>

      {/* Double-Rule Heritage Header */}
      <header className="sticky top-0 z-50 bg-[#F9F4EA]/95 backdrop-blur-md border-b border-[#D9CEB8]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-18 md:h-20 flex items-center justify-between gap-4">
          <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.18em] text-[#4C5E54]">
            <a href="#villa-hikaye" className="hover:text-[#18352B] transition">Malikane</a>
            <a href="#villa-odalar" className="hover:text-[#18352B] transition">Süitler</a>
            <a href="#villa-takvim" className="hover:text-[#18352B] transition">Fiyat Takvimi</a>
          </nav>

          <a href="#villa-top" className="text-center">
            <span className="font-bodoni text-2xl md:text-3xl tracking-[0.06em] block leading-none text-[#18352B]">
              Villa Limnos
            </span>
            <span className="text-[9px] uppercase tracking-[0.34em] text-[#A9844F] block mt-1">
              EST. GÖKÇEADA
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#villa-harita"
              className="hidden lg:inline text-xs uppercase tracking-[0.18em] text-[#4C5E54] hover:text-[#18352B] transition mr-2"
            >
              Ada Haritası
            </a>
            <button
              onClick={() => onNavigate('/')}
              className="md:hidden w-9 h-9 border border-[#D9CEB8] flex items-center justify-center text-[#18352B]"
              aria-label="Tüm Tasarımlar"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => openBooking()}
              className="px-5 py-2.5 bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F] transition text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              Rezervasyon
            </button>
          </div>
        </div>
      </header>

      {/* HERO WITH INTERACTIVE DAY <-> NIGHT ATMOSPHERE SLIDER */}
      <section id="villa-top" className="max-w-7xl mx-auto px-5 md:px-10 pt-8 md:pt-12 pb-16">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A9844F]">
            Gündüzden Geceye Yaşayan Taş Mimari
          </p>
          <h1 className="font-cormorant text-4xl sm:text-6xl lg:text-[68px] leading-[1.02] font-normal">
            Kuzey Ege’de zamansız bir <em className="italic text-[#A9844F]">ada malikanesi.</em>
          </h1>
          <p className="text-sm md:text-base text-[#54645B] max-w-xl mx-auto">
            Aşağıdaki pirinç sürgüyü sağa-sola kaydırarak Villa Limnos’un güneşli ada öğleden sonrasından yıldızlı gece ışığına dönüşümünü deneyimleyin.
          </p>
        </div>

        {/* Interactive Before/After Day-Night Curtain Frame */}
        <div className="p-2.5 sm:p-4 bg-[#FFFDF8] border border-[#D9CEB8] shadow-xl">
          <div className="relative h-[380px] sm:h-[520px] lg:h-[600px] overflow-hidden select-none bg-[#0F1B17]">
            {/* Night Layer (Right / Full Base) */}
            <img
              src={img('hero-2.jpg')}
              alt="Villa Limnos Gece Işıltısı"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#0F1B17]/80 backdrop-blur-md text-[#F9F4EA] text-[11px] uppercase tracking-widest inline-flex items-center gap-1.5 border border-[#A9844F]/40">
              <Moon className="w-3.5 h-3.5 text-[#D6B278]" /> Gece • 21:30
            </span>

            {/* Day Layer (Left Clipped) */}
            <div
              style={{ clipPath: `inset(0 ${100 - dayNightSplit}% 0 0)` }}
              className="absolute inset-0"
            >
              <img
                src={img('p20.jpg')}
                alt="Villa Limnos Gündüz Güneşi"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#F9F4EA]/90 backdrop-blur-md text-[#18352B] text-[11px] uppercase tracking-widest inline-flex items-center gap-1.5 border border-[#D9CEB8]">
                <Sun className="w-3.5 h-3.5 text-[#A9844F]" /> Gündüz • 14:00
              </span>
            </div>

            {/* Vertical Brass Divider Line & Handle */}
            <div
              style={{ left: `${dayNightSplit}%` }}
              className="absolute top-0 bottom-0 w-0.5 bg-[#F9F4EA] shadow-[0_0_12px_rgba(0,0,0,0.6)] pointer-events-none z-20"
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#18352B] text-[#F9F4EA] border-2 border-[#A9844F] shadow-2xl flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Transparent full-area range input for buttery desktop + touch drag */}
            <input
              type="range"
              min={5}
              max={95}
              value={dayNightSplit}
              onChange={(e) => setDayNightSplit(Number(e.target.value))}
              aria-label="Gündüz ve gece görünümünü karşılaştır"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
          </div>

          {/* Quick Atmosphere Preset Strip */}
          <div className="pt-3.5 px-1 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDayNightSplit(88)}
                className="px-3 py-1.5 border border-[#D9CEB8] hover:border-[#18352B] transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Sun className="w-3.5 h-3.5 text-[#A9844F]" /> Gündüz
              </button>
              <button
                onClick={() => setDayNightSplit(50)}
                className="px-3 py-1.5 border border-[#D9CEB8] hover:border-[#18352B] transition cursor-pointer"
              >
                50 / 50
              </button>
              <button
                onClick={() => setDayNightSplit(12)}
                className="px-3 py-1.5 border border-[#D9CEB8] hover:border-[#18352B] transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Moon className="w-3.5 h-3.5 text-[#18352B]" /> Gece
              </button>
            </div>
            <button
              onClick={() => openBooking()}
              className="px-5 py-2 bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F] uppercase tracking-[0.18em] text-[11px] font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              Konaklamanızı Ayırtın <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ESTATE STORY */}
      <section id="villa-hikaye" className="bg-[#18352B] text-[#F9F4EA] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.28em] text-[#C8A46B]">
              Malikane Felsefesi
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl leading-[1.06]">
              Bir otelden çok, Ege’de size ait bir yazlık ev.
            </h2>
            <p className="text-sm md:text-base text-[#D8E0DA] leading-relaxed">
              Sabah kekik kokulu rüzgarla taş bahçede uyanmak, öğlen palmiye gölgesindeki havuzda serinlemek ve akşam terastan Yıldızkoy ufkuna bakmak... Villa Limnos, acele etmeyen misafirler için 14 özenli odadan oluşur.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/15">
              <div>
                <p className="font-cormorant text-3xl text-[#C8A46B]">14</p>
                <p className="text-[11px] text-white/65 mt-0.5">Seçkin Oda</p>
              </div>
              <div>
                <p className="font-cormorant text-3xl text-[#C8A46B]">4.9</p>
                <p className="text-[11px] text-white/65 mt-0.5">Misafir Puanı</p>
              </div>
              <div>
                <p className="font-cormorant text-3xl text-[#C8A46B]">%100</p>
                <p className="text-[11px] text-white/65 mt-0.5">Doğal Taş</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 p-2 bg-[#F9F4EA]/10 border border-[#C8A46B]/30">
              <img src={img('p14.jpg')} alt="Taş Malikane" className="w-full h-72 md:h-[420px] object-cover" />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="p-2 bg-[#F9F4EA]/10 border border-[#C8A46B]/30">
                <img src={img('p19.jpg')} alt="Balkon Kapısı" className="w-full h-40 md:h-52 object-cover" />
              </div>
              <div className="p-4 border border-[#C8A46B]/35 bg-white/5">
                <p className="font-cormorant text-xl italic text-[#F9F4EA]">
                  “Taşın serinliği, sabah kahvaltısındaki sıcak pişi ve balkondan mavi ufuk.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUITES COLLECTION WITH ROMAN NUMERALS */}
      <section id="villa-odalar" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#D9CEB8]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.28em] text-[#A9844F]">
            Özel Odalar & Süitler
          </span>
          <h2 className="font-cormorant text-4xl md:text-5xl mt-2">
            Beş Farklı Yaşam Alanı
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {ROOMS.map((room, i) => (
            <motion.article
              key={room.id}
              whileHover={{ y: -4 }}
              className="bg-[#FFFDF8] border border-[#D9CEB8] p-3 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div
                  onClick={() => setActiveRoom(room)}
                  className="relative h-60 overflow-hidden cursor-pointer border border-[#EAE2D2]"
                >
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                  />
                  <span className="absolute top-3 left-3 w-8 h-8 bg-[#18352B] text-[#F9F4EA] font-bodoni text-sm flex items-center justify-center border border-[#A9844F]/50">
                    {ROMAN[i]}
                  </span>
                </div>

                <div className="px-2 pt-5 pb-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A9844F]">
                    {room.view}
                  </p>
                  <h3
                    onClick={() => setActiveRoom(room)}
                    className="font-cormorant text-2xl md:text-3xl mt-1 cursor-pointer hover:text-[#A9844F] transition"
                  >
                    {room.name}
                  </h3>
                  <p className="text-xs text-[#5E6D64] mt-2 leading-relaxed line-clamp-2">
                    {room.description}
                  </p>
                  <div className="flex gap-4 mt-4 pt-3 border-t border-[#EAE2D2] text-xs text-[#5E6D64]">
                    <span className="inline-flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5" /> {room.areaSqm} m²</span>
                    <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Maks. {room.maxGuests}</span>
                  </div>
                </div>
              </div>

              <div className="px-2 pb-2 pt-3 border-t border-[#EAE2D2] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#6A756B] block">Gecelik</span>
                  <span className="text-lg font-semibold">{formatTRY(room.basePrice)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveRoom(room)}
                    className="px-3.5 py-2 border border-[#18352B]/25 text-xs hover:border-[#18352B] cursor-pointer"
                  >
                    Detay
                  </button>
                  <button
                    onClick={() => openBooking({ roomId: room.id })}
                    className="px-4 py-2 bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F] text-xs uppercase tracking-wider cursor-pointer transition"
                  >
                    Seç
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* LIVE VISUAL PRICE CALENDAR SECTION */}
      <section id="villa-takvim" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#D9CEB8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.28em] text-[#A9844F]">
              Şeffaf Müsaitlik & Fiyatlar
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl leading-[1.06]">
              En Avantajlı Günleri Takvimden Doğrudan Seçin
            </h2>
            <p className="text-sm text-[#54645B] leading-relaxed">
              Tarih deneme-yanılması yapmadan her günün gecelik başlangıç fiyatını tek bakışta görün. Yeşil işaretli hafta içi günlerde %8 ek sezon avantajından faydalanın.
            </p>
            <div className="p-5 bg-[#FFFDF8] border border-[#D9CEB8] space-y-2 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#A9844F] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Direkt Rezervasyon Ayrıcalığı
              </p>
              <p className="text-[#54645B]">
                Web sitemizden doğrudan yapılan tüm rezervasyonlarda organik Gökçeada kahvaltısı ve girişte yerel ada ikramları dahildir.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InteractivePriceCalendar
              basePrice={5800}
              variant="villa"
              onSelectRange={(checkIn, checkOut) =>
                openBooking({ checkIn, checkOut, startStep: 2 })
              }
            />
          </div>
        </div>
      </section>

      {/* INTERACTIVE GÖKÇEADA MAP SECTION */}
      <section id="villa-harita" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 border-b border-[#D9CEB8]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#A9844F]">
              İnteraktif Ada Rehberi
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl mt-1.5">
              Villa Limnos ve Çevresi
            </h2>
          </div>
          <p className="text-sm text-[#54645B] max-w-md">
            Harita üzerindeki koylara, tarihi Rum köylerine ve feribot iskelesine tıklayarak mesafeleri ve önerilerimizi keşfedin.
          </p>
        </div>

        <IslandInteractiveMap
          variant="villa"
          onBookTransfer={() => openBooking({ startStep: 1 })}
        />
      </section>

      {/* GALLERY + REVIEWS */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-20 space-y-16">
        <div>
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-cormorant text-3xl md:text-4xl">Malikane Albümü</h2>
            <span className="text-xs text-[#6A756B]">Tam ekran için dokunun</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALLERY_ITEMS.slice(0, 8).map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="p-1.5 bg-[#FFFDF8] border border-[#D9CEB8] overflow-hidden group cursor-pointer"
              >
                <div className="h-40 md:h-52 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GUEST_REVIEWS.map((r) => (
            <div key={r.name} className="p-6 bg-[#FFFDF8] border border-[#D9CEB8]">
              <div className="flex gap-1 text-[#A9844F] mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="font-cormorant text-xl italic leading-relaxed">“{r.quote}”</p>
              <p className="text-xs font-semibold mt-4">{r.name}</p>
              <p className="text-[11px] text-[#6A756B]">{r.stay}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#18352B] text-[#F9F4EA] py-12 px-5 md:px-10 border-t border-[#A9844F]/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-bodoni text-2xl">Villa Limnos</p>
            <p className="text-xs text-white/65 mt-1 inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C8A46B]" /> {HOTEL_INFO.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <Phone className="w-3.5 h-3.5 text-[#C8A46B]" /> {HOTEL_INFO.phone}
            </span>
            <button
              onClick={() => openBooking()}
              className="px-6 py-3 bg-[#A9844F] text-[#F9F4EA] uppercase tracking-widest font-semibold cursor-pointer"
            >
              Rezervasyon Yap
            </button>
          </div>
        </div>
      </footer>

      {/* DEDICATED MOBILE CYPRESS DOCK */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-50 no-print bg-[#18352B] text-[#F9F4EA] border border-[#A9844F]/50 px-4 py-3 shadow-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#C8A46B] block">Villa Limnos</span>
          <span className="font-cormorant text-xl leading-none">{formatTRY(5800)} / gece</span>
        </div>
        <button
          onClick={() => openBooking()}
          className="px-5 py-2.5 bg-[#A9844F] text-[#F9F4EA] text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
        >
          <Calendar className="w-3.5 h-3.5" /> Ayırt
        </button>
      </div>

      <RoomDetailModal
        room={activeRoom}
        theme="villa"
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="villa"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={GALLERY_ITEMS.slice(0, 8)}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="villa" onNavigate={onNavigate} />
    </div>
  );
};
