import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Waves,
  Wind,
  Calendar,
  Users,
  Search,
  Sparkles,
  MapPin,
  Star,
  ArrowRight,
  Check,
  Clock,
  Phone,
  LayoutGrid,
  Compass,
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

function futureDate(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

export const SolisDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [checkIn, setCheckIn] = useState(() => futureDate(14));
  const [checkOut, setCheckOut] = useState(() => futureDate(17));
  const [adults, setAdults] = useState(2);
  const [roomFilter, setRoomFilter] = useState<'all' | 'sea' | 'suite'>('all');
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  const filteredRooms = ROOMS.filter((r) => {
    if (roomFilter === 'sea') return r.view.toLowerCase().includes('deniz');
    if (roomFilter === 'suite') return r.areaSqm >= 40;
    return true;
  });

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    openBooking({
      checkIn,
      checkOut,
      adults,
      startStep: 2,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#132238] font-dmsans pb-24 md:pb-0">
      {/* Live Gökçeada Weather & Sea Strip */}
      <div className="bg-[#1652A8] text-white text-[11px] md:text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar whitespace-nowrap">
          <div className="flex items-center gap-4 md:gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sun className="w-3.5 h-3.5 text-[#FFD166]" /> Gökçeada 27°C Açık
            </span>
            <span className="inline-flex items-center gap-1.5 opacity-90">
              <Waves className="w-3.5 h-3.5 text-sky-200" /> Deniz 24°C
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 opacity-90">
              <Wind className="w-3.5 h-3.5 text-sky-200" /> Kuzey Meltemi 14 kt
            </span>
          </div>
          <span className="text-sky-100">
            Direkt Rezervasyon İndirimi: <strong className="text-white underline">{HOTEL_INFO.promoCode}</strong>
          </span>
        </div>
      </div>

      {/* Sunlit Navigation */}
      <header className="sticky top-0 z-50 bg-[#FAF7F1]/92 backdrop-blur-md border-b border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <a href="#solis-top" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#1652A8] text-white flex items-center justify-center shadow-sm">
              <Sun className="w-5 h-5 text-[#FFD166]" />
            </div>
            <div>
              <span className="font-fraunces text-xl md:text-2xl font-semibold tracking-tight block leading-none text-[#1652A8]">
                Solis
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E09132] font-semibold">
                by Limnos Otel
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3C4C63]">
            <a href="#solis-odalar" className="hover:text-[#1652A8] transition">Odalar</a>
            <a href="#solis-gun" className="hover:text-[#1652A8] transition">Günün Akışı</a>
            <a href="#solis-galeri" className="hover:text-[#1652A8] transition">Galeri</a>
            <a href="#solis-ada" className="hover:text-[#1652A8] transition">Gökçeada</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('/')}
              className="md:hidden w-9 h-9 rounded-full border border-[#DCD4C6] bg-white flex items-center justify-center text-[#1652A8]"
              aria-label="Tüm Tasarımlar"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => openBooking()}
              className="px-5 py-2.5 rounded-full bg-[#1652A8] text-white hover:bg-[#0F3F85] transition text-xs md:text-sm font-semibold shadow-md shadow-[#1652A8]/20 cursor-pointer"
            >
              Rezervasyon Yap
            </button>
          </div>
        </div>

        {/* Mobile Story-Style Quick Chips */}
        <div className="md:hidden flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          {[
            { label: 'Odalar', href: '#solis-odalar' },
            { label: 'Havuz & Teras', href: '#solis-galeri' },
            { label: 'Günün Akışı', href: '#solis-gun' },
            { label: 'Gökçeada', href: '#solis-ada' },
            { label: 'Yorumlar', href: '#solis-yorumlar' },
          ].map((chip) => (
            <a
              key={chip.label}
              href={chip.href}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#E6DFD3] text-xs font-medium text-[#1652A8] shrink-0"
            >
              {chip.label}
            </a>
          ))}
        </div>
      </header>

      {/* HERO WITH MEDITERRANEAN ARCHES + LIVE SEARCH BAR */}
      <section id="solis-top" className="max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0D6] text-[#B86A14] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Gökçeada’nın En Güneşli Butik Taş Oteli
            </span>
            <h1 className="font-fraunces text-4xl sm:text-5xl xl:text-6xl leading-[1.06] font-normal text-[#132238]">
              Maviye açılan <span className="italic text-[#1652A8]">Ege sabahları</span>, taş avluda uzun yazlar.
            </h1>
            <p className="text-sm md:text-base text-[#546379] leading-relaxed max-w-xl">
              Limnos Otel’in kiremit çatılarının ötesinde uzanan masmavi Kuzey Ege, turkuaz havuz ve ev yapımı Gökçeada kahvaltısıyla unutulmaz bir ada tatiline uyanın.
            </p>

            {/* Quick Trust Pills */}
            <div className="flex flex-wrap gap-3 text-xs font-medium text-[#1652A8]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6DFD3]">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Ege Kahvaltısı Dahil
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6DFD3]">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Ücretsiz İptal
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6DFD3]">
                <Star className="w-3.5 h-3.5 text-[#E09132] fill-current" /> {HOTEL_INFO.rating} ({HOTEL_INFO.reviewCount} Yorum)
              </span>
            </div>
          </div>

          {/* Arched Mediterranean Photo Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-3 md:gap-4 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="col-span-7 arch-mask overflow-hidden h-[320px] sm:h-[420px] shadow-xl border-4 border-white"
            >
              <img src={img('hero-1.jpg')} alt="Limnos Otel Deniz Panoraması" className="w-full h-full object-cover" />
            </motion.div>
            <div className="col-span-5 space-y-3 md:space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="arch-mask overflow-hidden h-[190px] sm:h-[250px] shadow-lg border-4 border-white"
              >
                <img src={img('p03.jpg')} alt="Turkuaz Havuz" className="w-full h-full object-cover" />
              </motion.div>
              <div className="bg-white rounded-2xl p-4 border border-[#E6DFD3] shadow-sm">
                <p className="text-[11px] uppercase tracking-wider text-[#E09132] font-bold">Yıldızkoy’a</p>
                <p className="font-fraunces text-2xl text-[#1652A8] mt-0.5">Sadece 4 dk</p>
                <p className="text-xs text-[#5E6D82]">Sualtı Milli Parkı & Plaj</p>
              </div>
            </div>
          </div>
        </div>

        {/* INSTANT HORIZON BOOKING BAR */}
        <form
          onSubmit={handleHeroSearch}
          className="mt-8 md:mt-12 bg-white rounded-3xl p-4 md:p-5 shadow-[0_20px_50px_rgba(22,82,168,0.10)] border border-[#E6DFD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 md:gap-4 items-center"
        >
          <div className="lg:col-span-3 px-3 py-2 rounded-2xl bg-[#FAF7F1]">
            <label className="text-[11px] uppercase tracking-wider font-bold text-[#1652A8] flex items-center gap-1.5 mb-1">
              <Calendar className="w-3.5 h-3.5" /> Giriş Tarihi
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold outline-none"
            />
          </div>

          <div className="lg:col-span-3 px-3 py-2 rounded-2xl bg-[#FAF7F1]">
            <label className="text-[11px] uppercase tracking-wider font-bold text-[#1652A8] flex items-center gap-1.5 mb-1">
              <Calendar className="w-3.5 h-3.5" /> Çıkış Tarihi
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold outline-none"
            />
          </div>

          <div className="lg:col-span-3 px-3 py-2 rounded-2xl bg-[#FAF7F1]">
            <label className="text-[11px] uppercase tracking-wider font-bold text-[#1652A8] flex items-center gap-1.5 mb-1">
              <Users className="w-3.5 h-3.5" /> Misafir Sayısı
            </label>
            <select
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full bg-transparent text-sm font-semibold outline-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} Yetişkin</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-[#1652A8] hover:bg-[#0F3F85] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#1652A8]/25 transition cursor-pointer"
            >
              <Search className="w-4 h-4" />
              Müsait Odaları Gör
            </button>
          </div>
        </form>
      </section>

      {/* ROOMS SECTION WITH FILTER PILLS */}
      <section id="solis-odalar" className="bg-white border-y border-[#E8E0D2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#E09132]">
                Güneşli Odalar
              </span>
              <h2 className="font-fraunces text-3xl md:text-5xl mt-1.5 text-[#132238]">
                Kendinize En Uygun Odayı Seçin
              </h2>
            </div>

            <div className="flex gap-2">
              {[
                { id: 'all', label: 'Tüm Odalar' },
                { id: 'sea', label: 'Deniz Manzaralı' },
                { id: 'suite', label: 'Geniş Süit & Villa' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRoomFilter(tab.id as 'all' | 'sea' | 'suite')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    roomFilter === tab.id
                      ? 'bg-[#1652A8] text-white'
                      : 'bg-[#FAF7F1] text-[#546379] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className="rounded-3xl bg-[#FAF7F1] border border-[#E6DFD3] overflow-hidden flex flex-col justify-between group hover:shadow-xl transition"
              >
                <div>
                  <div
                    onClick={() => setActiveRoom(room)}
                    className="relative h-60 overflow-hidden cursor-pointer m-2.5 rounded-2xl"
                  >
                    <img
                      src={room.coverImage}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    {room.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#1652A8] text-[11px] font-bold shadow">
                        {room.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#132238]/80 text-white text-[11px] backdrop-blur-sm">
                      {room.areaSqm} m² • Maks. {room.maxGuests} kişi
                    </span>
                  </div>

                  <div className="px-5 pt-3 pb-4">
                    <p className="text-xs font-semibold text-[#E09132]">{room.view}</p>
                    <h3
                      onClick={() => setActiveRoom(room)}
                      className="font-fraunces text-2xl mt-0.5 cursor-pointer hover:text-[#1652A8] transition"
                    >
                      {room.name}
                    </h3>
                    <p className="text-xs text-[#5E6D82] mt-2 leading-relaxed line-clamp-2">
                      {room.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#E6DFD3] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-[#5E6D82] block">Kahvaltı dahil gecelik</span>
                    <span className="text-xl font-bold text-[#1652A8]">{formatTRY(room.basePrice)}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveRoom(room)}
                      className="px-3.5 py-2.5 rounded-full bg-white border border-[#DCD4C6] text-xs font-semibold text-[#132238] hover:border-[#1652A8] cursor-pointer"
                    >
                      İncele
                    </button>
                    <button
                      onClick={() => openBooking({ roomId: room.id, checkIn, checkOut, adults })}
                      className="px-4 py-2.5 rounded-full bg-[#1652A8] text-white text-xs font-semibold hover:bg-[#0F3F85] cursor-pointer"
                    >
                      Ayırt
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY FLOW TIMELINE */}
      <section id="solis-gun" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#E09132]">
            Yavaş Ada Hayatı
          </span>
          <h2 className="font-fraunces text-3xl md:text-5xl mt-1.5">
            Solis’te Güneşli Bir Gün
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DAILY_RHYTHM.map((step, i) => {
            const pics = [img('p18.jpg'), img('p06.jpg'), img('p14.jpg'), img('hero-4.jpg')];
            return (
              <div key={step.time} className="bg-white rounded-3xl p-4 border border-[#E6DFD3] flex flex-col justify-between">
                <div>
                  <div className="h-44 rounded-2xl overflow-hidden mb-4 relative">
                    <img src={pics[i]} alt={step.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#1652A8] text-xs font-bold inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {step.time}
                    </span>
                  </div>
                  <h3 className="font-fraunces text-xl">{step.title}</h3>
                  <p className="text-xs text-[#5E6D82] mt-2 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SUNLIT GALLERY */}
      <section id="solis-galeri" className="bg-[#1652A8] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#FFD166]">
                Kartpostallık Anlar
              </span>
              <h2 className="font-fraunces text-3xl md:text-5xl mt-1.5">
                Havuz, Taş ve Kuzey Ege
              </h2>
            </div>
            <button
              onClick={() => setLightboxIdx(0)}
              className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold inline-flex items-center gap-2 self-start cursor-pointer"
            >
              Tam Ekran Galeri <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {GALLERY_ITEMS.slice(1, 9).map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                  idx === 1 || idx === 6 ? 'col-span-2 h-52 md:h-72' : 'h-44 md:h-56'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex items-end p-3.5">
                  <span className="text-xs font-medium text-white">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* AERIAL ISLAND GUIDE & REVIEWS */}
      <section id="solis-ada" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-[32px] p-5 md:p-8 border border-[#E6DFD3]">
          <div className="lg:col-span-6">
            <img
              src={img('cta-1.jpg')}
              alt="Limnos Otel Havadan Görünüm"
              className="w-full h-72 md:h-[400px] object-cover rounded-2xl"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1652A8]">
              <Compass className="w-4 h-4" /> Gökçeada Keşif Haritası
            </span>
            <h2 className="font-fraunces text-3xl md:text-4xl">
              Her Koya ve Tarihi Köye Dakikalar İçinde
            </h2>
            <div className="space-y-2.5">
              {ISLAND_DISTANCES.map((d) => (
                <div
                  key={d.place}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F1] text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#132238]">{d.place}</p>
                    <p className="text-xs text-[#5E6D82]">{d.note}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#1652A8]/10 text-[#1652A8] font-bold text-xs shrink-0">
                    {d.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div id="solis-yorumlar" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GUEST_REVIEWS.map((r) => (
            <div key={r.name} className="bg-white rounded-3xl p-6 border border-[#E6DFD3]">
              <div className="flex gap-1 text-[#E09132] mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#38475C] leading-relaxed">“{r.quote}”</p>
              <div className="mt-4 pt-3 border-t border-[#EFEAE0]">
                <p className="font-bold text-sm">{r.name}</p>
                <p className="text-xs text-[#6B7A90]">{r.stay}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-[#E6DFD3] py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-fraunces text-2xl text-[#1652A8] font-semibold">Solis by Limnos Otel</p>
            <p className="text-xs text-[#5E6D82] mt-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> {HOTEL_INFO.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#3C4C63]">
            <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#1652A8]" /> {HOTEL_INFO.phone}</span>
            <button
              onClick={() => openBooking()}
              className="px-6 py-3 rounded-full bg-[#1652A8] text-white font-semibold cursor-pointer"
            >
              Rezervasyon Yap
            </button>
          </div>
        </div>
      </footer>

      {/* DEDICATED MOBILE COBALT ACTION DOCK */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-50 no-print">
        <div className="rounded-full bg-white/95 backdrop-blur-xl p-2 pl-5 shadow-[0_12px_40px_rgba(22,82,168,0.22)] border border-[#DCE6F5] flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase text-[#E09132] block leading-none">
              Kahvaltı Dahil
            </span>
            <span className="text-base font-bold text-[#1652A8]">{formatTRY(5800)} / gece</span>
          </div>
          <button
            onClick={() => openBooking({ checkIn, checkOut, adults })}
            className="px-5 py-3 rounded-full bg-[#1652A8] text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            Fiyat Gör & Ayırt <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Modals & Studio Switcher */}
      <RoomDetailModal
        room={activeRoom}
        theme="solis"
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId, checkIn, checkOut, adults })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="solis"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={GALLERY_ITEMS.slice(1, 9)}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="solis" onNavigate={onNavigate} />
    </div>
  );
};
