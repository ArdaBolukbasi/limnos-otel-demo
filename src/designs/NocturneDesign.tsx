import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Compass,
  BedDouble,
  Image as ImageIcon,
  Calendar,
  Maximize2,
  Users,
  MapPin,
  Star,
  Phone,
  ChevronRight,
  Play,
  LayoutGrid,
} from 'lucide-react';
import {
  HOTEL_INFO,
  ROOMS,
  GALLERY_ITEMS,
  ISLAND_DISTANCES,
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

const HERO_SCENES = [
  {
    id: 0,
    label: '01 • GECE IŞILTISI',
    title: 'Gecenin Sakinliğinde Taşın Büyüsü',
    subtitle: 'Yıldızların altında sıcak ışıkla parlayan Gökçeada taş mimarisi.',
    image: img('hero-2.jpg'),
  },
  {
    id: 1,
    label: '02 • ALTIN SAAT',
    title: 'Kuzey Ege’de Gün Batımı Ritüeli',
    subtitle: 'Palmiyelerin arasından süzülen kızıl ufuk ve terasta özel seçki şaraplar.',
    image: img('hero-4.jpg'),
  },
  {
    id: 2,
    label: '03 • SONSUZ UFUK',
    title: 'Denizle Bütünleşen Özel Sığınak',
    subtitle: 'Kalabalıktan uzak, sadece rüzgarın ve dalgaların duyulduğu butik konaklama.',
    image: img('p22.jpg'),
  },
];

const EXPERIENCES = [
  {
    title: 'Yıldızlı Gece & Teras Lounge',
    tag: '20:00 — 23:30',
    desc: 'Gökçeada’nın ışık kirliliğinden uzak gökyüzü altında, yerel bağ şarapları ve sakin caz tınıları eşliğinde dinlenme.',
    image: img('hero-2.jpg'),
  },
  {
    title: 'Gün Batımı Avlu Sofrası',
    tag: '19:15 — 21:30',
    desc: 'Kuzey Ege’nin taze deniz ürünleri, taş fırın ekşi mayalı ekmek ve organik ada zeytinyağı ile özel akşam menüsü.',
    image: img('hero-4.jpg'),
  },
  {
    title: 'Sonsuzluk Hissiyatlı Havuz',
    tag: '08:00 — 20:00',
    desc: 'Doğrudan deniz ufkuna bakan taş güneşlenme terası, özel localar ve serinletici imza kokteyller.',
    image: img('p03.jpg'),
  },
  {
    title: 'Gizli Koy & Tekne Concierge',
    tag: 'Özel Planlama',
    desc: 'Yıldızkoy Sualtı Milli Parkı ve bakir güney koyları için misafirlerimize özel kaptanlı tekne rotaları.',
    image: img('hero-1.jpg'),
  },
];

export const NocturneDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [selectedSuiteIdx, setSelectedSuiteIdx] = useState(0);
  const [expIdx, setExpIdx] = useState(0);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  const featuredSuite = ROOMS[selectedSuiteIdx];

  return (
    <div className="min-h-screen bg-[#0B0E11] text-[#F3EFE6] font-manrope bg-grain pb-24 md:pb-0">
      {/* Floating Glass Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-[#0B0E11]/90 via-[#0B0E11]/55 to-transparent backdrop-blur-[6px]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
          <a href="#nocturne-hero" className="flex items-center gap-3">
            <img src={HOTEL_INFO.logo} alt="Limnos Otel" className="h-9 md:h-11 object-contain" />
            <div className="hidden sm:block border-l border-white/15 pl-3">
              <span className="font-bodoni text-lg tracking-wider block leading-none">LIMNOS</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#D6B278]">NOCTURNE</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-white/75">
            <a href="#suitler" className="hover:text-[#D6B278] transition">Süitler</a>
            <a href="#deneyimler" className="hover:text-[#D6B278] transition">Deneyimler</a>
            <a href="#filmseridi" className="hover:text-[#D6B278] transition">Galeri</a>
            <a href="#concierge" className="hover:text-[#D6B278] transition">Concierge</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate('/')}
              className="md:hidden w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/80"
              aria-label="Tüm Tasarımlar"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => openBooking()}
              className="px-5 py-2.5 rounded-full bg-[#D6B278] text-[#0B0E11] hover:bg-[#E7C998] transition text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer shadow-[0_0_25px_rgba(214,178,120,0.3)]"
            >
              Rezervasyon
            </button>
          </div>
        </div>
      </header>

      {/* CINEMATIC FULL-SCREEN HERO REEL */}
      <section id="nocturne-hero" className="relative h-[100dvh] min-h-[680px] flex flex-col justify-end overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={sceneIdx}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SCENES[sceneIdx].image}
              alt={HERO_SCENES[sceneIdx].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E11] via-[#0B0E11]/45 to-[#0B0E11]/55" />
          </motion.div>
        </AnimatePresence>

        {/* Ambient Gold Radial Glow */}
        <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-[#D6B278]/15 blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 pb-24 md:pb-16">
          <div className="max-w-3xl">
            <motion.p
              key={`lbl-${sceneIdx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.32em] text-[#D6B278] mb-4 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {HERO_SCENES[sceneIdx].label} • GÖKÇEADA
            </motion.p>
            <motion.h1
              key={`ttl-${sceneIdx}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="font-bodoni text-4xl sm:text-6xl lg:text-7xl leading-[1.03] font-normal tracking-tight"
            >
              {HERO_SCENES[sceneIdx].title}
            </motion.h1>
            <p className="text-sm md:text-lg text-white/75 mt-5 max-w-xl leading-relaxed">
              {HERO_SCENES[sceneIdx].subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <button
                onClick={() => openBooking()}
                className="px-7 py-4 rounded-full bg-[#D6B278] text-[#0B0E11] hover:bg-[#E7C998] font-semibold text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2.5 transition cursor-pointer shadow-[0_10px_35px_rgba(214,178,120,0.28)]"
              >
                VIP Rezervasyon Başlat
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#suitler"
                className="px-6 py-4 rounded-full border border-white/25 hover:border-[#D6B278] text-xs uppercase tracking-[0.18em] backdrop-blur-md transition inline-flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 text-[#D6B278]" /> Süitleri Keşfet
              </a>
            </div>
          </div>

          {/* Scene Selector Strip */}
          <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-3 gap-3 md:gap-6">
            {HERO_SCENES.map((sc, i) => (
              <button
                key={sc.id}
                onClick={() => setSceneIdx(i)}
                className={`text-left group cursor-pointer transition ${
                  i === sceneIdx ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                }`}
              >
                <div className="h-[2px] w-full bg-white/15 overflow-hidden mb-2.5">
                  <div
                    className={`h-full bg-[#D6B278] transition-all duration-500 ${
                      i === sceneIdx ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>
                <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-[#D6B278] block">
                  {sc.label}
                </span>
                <span className="hidden md:block text-xs text-white/75 truncate mt-0.5">
                  {sc.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE METRICS RIBBON */}
      <section className="border-y border-white/10 bg-[#0F141A]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { val: '14', lbl: 'Özel Taş Süit & Oda' },
            { val: '4.9 ★', lbl: '248 Doğrulanmış Değerlendirme' },
            { val: '180°', lbl: 'Kesintisiz Kuzey Ege Ufku' },
            { val: '7/24', lbl: 'Kişisel Ada Concierge' },
          ].map((m) => (
            <div key={m.lbl} className="border-l border-[#D6B278]/35 pl-4">
              <p className="font-bodoni text-2xl md:text-3xl text-[#D6B278]">{m.val}</p>
              <p className="text-xs text-white/60 mt-1">{m.lbl}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SUITE SHOWCASE */}
      <section id="suitler" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#D6B278]">Özel Koleksiyon</p>
            <h2 className="font-bodoni text-4xl md:text-5xl mt-2">Süitler & Taş Odalar</h2>
          </div>
          <p className="text-sm text-white/60 max-w-md">
            Her süiti seçerek detaylı fotoğraf galerisini inceleyebilir veya doğrudan tarih belirleyerek rezerve edebilirsiniz.
          </p>
        </div>

        {/* Desktop Interactive Split Showcase */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch">
          <div className="col-span-5 space-y-2.5">
            {ROOMS.map((room, idx) => {
              const active = idx === selectedSuiteIdx;
              return (
                <button
                  key={room.id}
                  onClick={() => setSelectedSuiteIdx(idx)}
                  className={`w-full text-left p-5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-4 ${
                    active
                      ? 'bg-[#171E27] border-[#D6B278] shadow-[0_0_30px_rgba(214,178,120,0.12)]'
                      : 'bg-[#11161C]/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#D6B278]">
                      <span>{room.code}</span>
                      <span>•</span>
                      <span>{room.areaSqm} m²</span>
                    </div>
                    <h3 className="font-bodoni text-xl mt-1">{room.name}</h3>
                    <p className="text-xs text-white/55 mt-0.5">{room.view}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-semibold text-[#D6B278] block">
                      {formatTRY(room.basePrice)}
                    </span>
                    <span className="text-[10px] text-white/45">/ gece</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="col-span-7 bg-[#131921] rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between">
            <div className="relative h-[380px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={featuredSuite.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  src={featuredSuite.coverImage}
                  alt={featuredSuite.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#131921] via-transparent to-black/30" />
              {featuredSuite.badge && (
                <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-[#D6B278] text-[#0B0E11] text-[11px] font-semibold uppercase tracking-wider">
                  {featuredSuite.badge}
                </span>
              )}
            </div>

            <div className="p-8 -mt-12 relative z-10 space-y-5">
              <div>
                <h3 className="font-bodoni text-3xl">{featuredSuite.name}</h3>
                <p className="text-sm text-white/70 mt-2 leading-relaxed">{featuredSuite.description}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-[#D6B278]">
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5" /> {featuredSuite.areaSqm} m²
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> Maks. {featuredSuite.maxGuests} Misafir
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 inline-flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5" /> {featuredSuite.bedType}
                </span>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-white/50 block">Gecelik başlangıç (Kahvaltı dahil)</span>
                  <span className="text-2xl font-semibold text-[#D6B278]">
                    {formatTRY(featuredSuite.basePrice)}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveRoom(featuredSuite)}
                    className="px-5 py-3 rounded-full border border-white/20 hover:border-[#D6B278] text-xs uppercase tracking-wider transition cursor-pointer"
                  >
                    Fotoğraflar & Detay
                  </button>
                  <button
                    onClick={() => openBooking({ roomId: featuredSuite.id })}
                    className="px-6 py-3 rounded-full bg-[#D6B278] text-[#0B0E11] hover:bg-[#E7C998] font-semibold text-xs uppercase tracking-wider transition cursor-pointer"
                  >
                    Rezerve Et
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Swipeable Luxury Suite Cards */}
        <div className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-3">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              className="min-w-[85vw] sm:min-w-[360px] snap-center rounded-2xl bg-[#131921] border border-white/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56" onClick={() => setActiveRoom(room)}>
                  <img src={room.coverImage} alt={room.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131921] via-transparent to-transparent" />
                  {room.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#D6B278] text-[#0B0E11] text-[10px] font-semibold">
                      {room.badge}
                    </span>
                  )}
                </div>
                <div className="p-5 -mt-4 relative">
                  <p className="text-[11px] uppercase tracking-widest text-[#D6B278]">{room.view} • {room.areaSqm} m²</p>
                  <h3 className="font-bodoni text-2xl mt-1">{room.name}</h3>
                  <p className="text-xs text-white/65 mt-2 line-clamp-2">{room.description}</p>
                </div>
              </div>
              <div className="px-5 pb-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-white/50 block">Gecelik</span>
                  <span className="text-lg font-semibold text-[#D6B278]">{formatTRY(room.basePrice)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveRoom(room)}
                    className="px-3.5 py-2 rounded-full border border-white/20 text-xs"
                  >
                    Detay
                  </button>
                  <button
                    onClick={() => openBooking({ roomId: room.id })}
                    className="px-4 py-2 rounded-full bg-[#D6B278] text-[#0B0E11] font-semibold text-xs"
                  >
                    Seç
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CURATED EXPERIENCES ACCORDION */}
      <section id="deneyimler" className="bg-[#0F141A] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative h-[340px] md:h-[500px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={expIdx}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  src={EXPERIENCES[expIdx].image}
                  alt={EXPERIENCES[expIdx].title}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#D6B278]">
                  {EXPERIENCES[expIdx].tag}
                </span>
                <p className="font-bodoni text-2xl mt-1">{EXPERIENCES[expIdx].title}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#D6B278]">İmza Deneyimler</p>
              <h2 className="font-bodoni text-4xl md:text-5xl mt-2">
                Geceden Gündüze Küratörlü Anlar
              </h2>
            </div>

            <div className="space-y-3">
              {EXPERIENCES.map((exp, i) => {
                const open = expIdx === i;
                return (
                  <button
                    key={exp.title}
                    onClick={() => setExpIdx(i)}
                    className={`w-full text-left p-5 rounded-xl border transition cursor-pointer ${
                      open
                        ? 'bg-[#171E27] border-[#D6B278]/60'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bodoni text-xl">{exp.title}</h3>
                      <span className="text-[11px] font-mono text-[#D6B278]">{exp.tag}</span>
                    </div>
                    {open && (
                      <p className="text-xs md:text-sm text-white/65 mt-2.5 leading-relaxed">
                        {exp.desc}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CINEMATIC FILMSTRIP GALLERY */}
      <section id="filmseridi" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#D6B278]">Görsel Günlük</p>
            <h2 className="font-bodoni text-4xl md:text-5xl mt-2">Limnos Atmosferi</h2>
          </div>
          <span className="text-xs text-white/50 hidden sm:inline">Büyütmek için fotoğrafa dokunun</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_ITEMS.slice(0, 10).map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className={`group relative rounded-xl overflow-hidden border border-white/10 cursor-pointer ${
                idx === 0 || idx === 3 ? 'col-span-2 h-56 md:h-72' : 'h-44 md:h-60'
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition flex items-end p-3.5">
                <span className="text-xs text-white/90">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* REVIEWS & CONCIERGE */}
      <section id="concierge" className="border-t border-white/10 bg-[#0F141A]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-[#D6B278]">Misafir İzlenimleri</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GUEST_REVIEWS.slice(0, 2).map((r) => (
                <div key={r.name} className="p-6 rounded-2xl bg-[#141B23] border border-white/10">
                  <div className="flex gap-1 text-[#D6B278] mb-3">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">“{r.quote}”</p>
                  <p className="text-xs text-[#D6B278] font-medium mt-4">{r.name}</p>
                  <p className="text-[11px] text-white/45">{r.stay}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-7 rounded-2xl bg-gradient-to-br from-[#19222C] to-[#11161C] border border-[#D6B278]/30 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#D6B278]">Konum & Ulaşım</p>
              <h3 className="font-bodoni text-3xl mt-2">Özel Ada Concierge</h3>
              <div className="space-y-2.5 mt-5 text-xs">
                {ISLAND_DISTANCES.slice(0, 4).map((d) => (
                  <div key={d.place} className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-white/75">{d.place}</span>
                    <span className="text-[#D6B278] font-mono">{d.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-white/60 inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D6B278]" /> {HOTEL_INFO.phone}
              </span>
              <button
                onClick={() => openBooking()}
                className="px-5 py-2.5 rounded-full bg-[#D6B278] text-[#0B0E11] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                Hemen Ayırt <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED MOBILE LUXURY APP-STYLE BOTTOM TAB BAR */}
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-50 no-print rounded-2xl bg-[#121820]/92 backdrop-blur-xl border border-white/15 shadow-2xl px-2 py-2 flex items-center justify-around">
        <a href="#nocturne-hero" className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-white/75">
          <Compass className="w-4 h-4 text-[#D6B278]" />
          <span className="text-[10px]">Keşfet</span>
        </a>
        <a href="#suitler" className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-white/75">
          <BedDouble className="w-4 h-4" />
          <span className="text-[10px]">Süitler</span>
        </a>
        <a href="#filmseridi" className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-white/75">
          <ImageIcon className="w-4 h-4" />
          <span className="text-[10px]">Galeri</span>
        </a>
        <button
          onClick={() => openBooking()}
          className="px-4 py-2.5 rounded-xl bg-[#D6B278] text-[#0B0E11] text-xs font-bold inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(214,178,120,0.4)]"
        >
          <Calendar className="w-3.5 h-3.5" />
          Ayırt
        </button>
      </nav>

      {/* Modals & Studio Switcher */}
      <RoomDetailModal
        room={activeRoom}
        theme="nocturne"
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId, startStep: 1 })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="nocturne"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={GALLERY_ITEMS.slice(0, 10)}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="nocturne" onNavigate={onNavigate} />
    </div>
  );
};
