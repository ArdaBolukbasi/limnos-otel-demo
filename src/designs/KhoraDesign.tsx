import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Scale,
  Sparkles,
  ArrowRight,
  Check,
  ShieldCheck,
  Compass,
  Sun,
  Users,
  Maximize2,
  BedDouble,
  Eye,
  X,
  LayoutGrid,
  Phone,
  MapPin,
} from 'lucide-react';
import {
  HOTEL_INFO,
  ROOMS,
  GALLERY_ITEMS,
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

interface MoodJourney {
  id: string;
  label: string;
  tagline: string;
  matchedRoomId: string;
  image: string;
  days: Array<{ day: string; title: string; detail: string }>;
  packageNote: string;
}

const MOOD_JOURNEYS: MoodJourney[] = [
  {
    id: 'honeymoon',
    label: 'Romantik Balayı',
    tagline: 'Gün batımı terası, yerel şarap ve yavaş sabahlar',
    matchedRoomId: 'sunset-honeymoon-suite',
    image: img('hero-4.jpg'),
    packageNote: 'Şampanya ikramı + odaya servis kahvaltı + 13:00 geç çıkış dahil',
    days: [
      { day: '1. Gün', title: 'Karşılama & Terasta Gün Batımı', detail: 'Özel süit süslemesi ve Kaleköy ufkuna karşı Gökçeada bağ şarabı.' },
      { day: '2. Gün', title: 'Gizli Koylar Tekne Rotası', detail: 'Yıldızkoy ve Mavi Koy’da baş başa yüzme, akşam taş avluda mum ışığı.' },
      { day: '3. Gün', title: 'Zeytinliköy & Geç Çıkış', detail: 'Odaya servis kahvaltı sonrası tarihi taş sokaklarda dibek kahvesi.' },
    ],
  },
  {
    id: 'slow',
    label: 'Yavaş Dinlenme',
    tagline: 'Kitap, taş gölgesi ve kalabalıktan tam arınma',
    matchedRoomId: 'aegean-deluxe',
    image: img('p22.jpg'),
    packageNote: 'Ege kahvaltısı + sessiz üst kat deniz manzaralı oda garantisi',
    days: [
      { day: '1. Gün', title: 'Havuz Başında Sessiz Başlangıç', detail: 'Palmiye gölgesi, serin taş duvarlar ve soğuk ada limonatası.' },
      { day: '2. Gün', title: 'Sabah Yüzmesi & Zeytin Bahçeleri', detail: 'Sabah 08:00’de sakin Yıldızkoy, öğleden sonra balkonda deniz esintisi.' },
      { day: '3. Gün', title: 'Uzun Ada Kahvaltısı', detail: 'Keçi peyniri, kekik balı ve ev yapımı reçellerle dingin veda.' },
    ],
  },
  {
    id: 'family',
    label: 'Aile & Doğa',
    tagline: 'Geniş dubleks taş villa, bahçe ve çocuk dostu koylar',
    matchedRoomId: 'family-stone-villa',
    image: img('p14.jpg'),
    packageNote: '4 kişilik kahvaltı + özel havuz şezlongu + ücretsiz otopark',
    days: [
      { day: '1. Gün', title: 'Bahçe & Havuz Keyfi', detail: 'Geniş çim avlu ve doğrudan havuz erişimiyle güvenli aile zamanı.' },
      { day: '2. Gün', title: 'Aydıncık Altın Kum Plajı', detail: 'Sığ, tertemiz sular ve Tuz Gölü çevresinde doğa yürüyüşü.' },
      { day: '3. Gün', title: 'Organik Çiftlik & Köy Gezisi', detail: 'Tepeköy çınarı altında öğle molası ve taze ada dondurması.' },
    ],
  },
  {
    id: 'adventure',
    label: 'Deniz & Kitesurf',
    tagline: 'Rüzgar, dalış ve aktif Gökçeada keşfi',
    matchedRoomId: 'panoramic-corner-suite',
    image: img('hero-1.jpg'),
    packageNote: 'Erken kahvaltı servisi + ekipman depolama alanı dahil',
    days: [
      { day: '1. Gün', title: 'Yıldızkoy Sualtı Milli Parkı', detail: 'Otele 4 dakika mesafede şnorkel ve berrak kaya koyları.' },
      { day: '2. Gün', title: 'Kefaloz Kitesurf Seansı', detail: 'Kuzey meltemiyle tam gün rüzgar sörfü, dönüşte sıcak yağmur duşu.' },
      { day: '3. Gün', title: 'Kaleköy Sahil Yürüyüşü', detail: 'Gün doğumu koşusu ve terasta yüksek proteinli ada kahvaltısı.' },
    ],
  },
];

export const KhoraDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [moodId, setMoodId] = useState<string>('honeymoon');
  const [showTotalStay, setShowTotalStay] = useState<boolean>(false); // transparent pricing toggle (1 night vs 3 nights taxes incl)
  const [wishlist, setWishlist] = useState<string[]>(['aegean-deluxe']);
  const [compareIds, setCompareIds] = useState<string[]>(['aegean-deluxe', 'panoramic-corner-suite', 'sunset-honeymoon-suite']);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  const activeMood = MOOD_JOURNEYS.find((m) => m.id === moodId) || MOOD_JOURNEYS[0];
  const matchedRoom = ROOMS.find((r) => r.id === activeMood.matchedRoomId) || ROOMS[0];

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const comparedRooms = ROOMS.filter((r) => compareIds.includes(r.id));

  const displayPrice = (base: number) => {
    if (!showTotalStay) return formatTRY(base);
    // 3 nights + 2% tax
    return formatTRY(Math.round(base * 3 * 1.02));
  };

  return (
    <div className="min-h-screen bg-[#EDE3D5] text-[#2B211A] font-jakarta pb-24 md:pb-0">
      {/* Organic Top Bar */}
      <header className="sticky top-0 z-50 bg-[#EDE3D5]/92 backdrop-blur-md border-b border-[#D8C8B4]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          <a href="#khora-top" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#A84E2C] text-[#FBF7F1] font-instrument italic text-lg flex items-center justify-center">
              K
            </span>
            <div>
              <span className="font-fraunces text-xl md:text-2xl leading-none block">Khora</span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[#7A6354] block">
                BY LIMNOS OTEL
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] text-[#5F4D40]">
            <a href="#khora-concierge" className="hover:text-[#A84E2C] transition">Rota Eşleştir</a>
            <a href="#khora-odalar" className="hover:text-[#A84E2C] transition">Odalar</a>
            <a href="#khora-karsilastir" className="hover:text-[#A84E2C] transition">
              Karşılaştır ({compareIds.length})
            </a>
            <a href="#khora-galeri" className="hover:text-[#A84E2C] transition">Atmosfer</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('/')}
              className="md:hidden w-9 h-9 rounded-full border border-[#D4C3AE] bg-[#F6EFE6] flex items-center justify-center"
              aria-label="Tüm Tasarımlar"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#F6EFE6] border border-[#D8C8B4] text-xs font-medium">
              <Heart className="w-3.5 h-3.5 text-[#A84E2C] fill-current" /> {wishlist.length}
            </span>
            <button
              onClick={() => openBooking()}
              className="px-5 py-2.5 rounded-full bg-[#A84E2C] text-white hover:bg-[#2B211A] transition text-xs font-semibold cursor-pointer"
            >
              Rezervasyon Yap
            </button>
          </div>
        </div>
      </header>

      {/* BIOPHILIC HERO + DIRECT VS OTA TRANSPARENCY CARD */}
      <section id="khora-top" className="max-w-7xl mx-auto px-5 md:px-10 pt-8 md:pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5D6B54]/15 text-[#3F4D37] text-xs font-semibold">
              <Sun className="w-3.5 h-3.5" /> Gökçeada • Toprak, Taş & Yavaş Yaşam
            </span>
            <h1 className="font-fraunces text-4xl sm:text-6xl leading-[1.04] font-normal">
              Ruh haline göre şekillenen <span className="font-instrument italic text-[#A84E2C]">ada sığınağı.</span>
            </h1>
            <p className="text-sm md:text-base text-[#635346] leading-relaxed max-w-xl">
              Khora, Gökçeada’nın doğal taşını ve sıcak toprağını modern misafirperverlikle birleştirir. Tatil tarzını seç, sana özel 3 günlük ada rotanı ve ideal süitini anında oluşturalım.
            </p>

            {/* DIRECT BOOKING VS OTA TRANSPARENT COMPARISON CARD */}
            <div className="p-4 sm:p-5 rounded-3xl bg-[#F7F0E7] border border-[#D8C8B4] shadow-sm space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#5D6B54] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Şeffaf Direkt Fiyat Garantisi
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#A84E2C] text-white text-[10px] font-bold">
                  -%13 DAHA AVANTAJLI
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-black/[0.03] border border-black/5 opacity-70">
                  <span className="block text-[10px] uppercase tracking-wider">Booking / Aracı Siteler</span>
                  <span className="text-lg font-semibold line-through">{formatTRY(7350)}</span>
                  <span className="block text-[11px]">Kahvaltı hariç • Esnek değil</span>
                </div>
                <div className="p-3 rounded-2xl bg-white border-2 border-[#A84E2C]">
                  <span className="block text-[10px] uppercase tracking-wider text-[#A84E2C] font-bold">
                    Limnos Direkt
                  </span>
                  <span className="text-lg font-bold text-[#2B211A]">{formatTRY(6400)}</span>
                  <span className="block text-[11px] text-[#5D6B54] font-medium">
                    + Ege Kahvaltısı + {HOTEL_INFO.promoCode} (-%10)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-[40px] overflow-hidden h-[380px] sm:h-[520px] border-4 border-[#F7F0E7] shadow-2xl relative">
              <img src={img('hero-4.jpg')} alt="Khora Gün Batımı" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B211A]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FBF7F1] flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#F1C59F]">Gökçeada • Kaleköy</span>
                  <p className="font-fraunces text-2xl sm:text-3xl mt-1">Altın Saatlerde Limnos</p>
                </div>
                <a
                  href="#khora-concierge"
                  className="px-4 py-2.5 rounded-full bg-[#FBF7F1] text-[#2B211A] text-xs font-semibold shrink-0 inline-flex items-center gap-1"
                >
                  Rotanı Oluştur <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE MOOD CONCIERGE / 3-DAY ITINERARY MATCHER */}
      <section id="khora-concierge" className="bg-[#2B211A] text-[#F6EFE6] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#E6A57E] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Kişisel Ada Concierge
              </span>
              <h2 className="font-fraunces text-3xl md:text-5xl mt-1.5">
                Nasıl Bir Gökçeada Hayal Ediyorsun?
              </h2>
            </div>

            {/* Mood Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {MOOD_JOURNEYS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMoodId(m.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    moodId === m.id
                      ? 'bg-[#A84E2C] text-white shadow-lg'
                      : 'bg-white/10 text-white/75 hover:bg-white/20'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMood.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#362A22] rounded-[32px] p-5 md:p-8 border border-white/10"
            >
              {/* Matched Suite Column */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#2B211A] rounded-3xl overflow-hidden border border-white/10">
                <div>
                  <div className="h-56 relative">
                    <img src={matchedRoom.coverImage} alt={matchedRoom.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#A84E2C] text-white text-[10px] uppercase tracking-wider font-bold">
                      Sana Özel Eşleşen Süit
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#E6A57E]">{matchedRoom.view} • {matchedRoom.areaSqm} m²</p>
                    <h3 className="font-fraunces text-2xl mt-1">{matchedRoom.name}</h3>
                    <p className="text-xs text-white/65 mt-2">{activeMood.packageNote}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-white/50 block">Gecelik başlangıç</span>
                    <span className="text-xl font-bold text-[#E6A57E]">{formatTRY(matchedRoom.basePrice)}</span>
                  </div>
                  <button
                    onClick={() => openBooking({ roomId: matchedRoom.id })}
                    className="px-5 py-3 rounded-full bg-[#A84E2C] hover:bg-[#C15C36] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Bu Deneyimi Ayırt <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Curated 3-Day Itinerary */}
              <div className="lg:col-span-7 flex flex-col justify-between p-2 md:p-4 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#E6A57E]">{activeMood.label} • 3 Günlük Önerilen Akış</p>
                  <p className="font-fraunces text-2xl md:text-3xl mt-1">{activeMood.tagline}</p>
                </div>

                <div className="space-y-3">
                  {activeMood.days.map((d) => (
                    <div key={d.day} className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-4">
                      <span className="px-3 py-1 rounded-full bg-[#A84E2C]/25 text-[#F1B796] text-xs font-semibold shrink-0">
                        {d.day}
                      </span>
                      <div>
                        <h4 className="font-semibold text-sm">{d.title}</h4>
                        <p className="text-xs text-white/65 mt-1 leading-relaxed">{d.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ROOMS WITH TRANSPARENT TOTAL-STAY TOGGLE + FAVORITE & COMPARE */}
      <section id="khora-odalar" className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#A84E2C] font-semibold">
              Doğal Dokulu Odalar
            </span>
            <h2 className="font-fraunces text-3xl md:text-5xl mt-1">
              Keşfet, Favorile & Karşılaştır
            </h2>
          </div>

          {/* Transparent Pricing Toggle */}
          <div className="inline-flex p-1 rounded-full bg-[#E1D4C3] border border-[#D4C3AE] self-start">
            <button
              onClick={() => setShowTotalStay(false)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                !showTotalStay ? 'bg-[#2B211A] text-white' : 'text-[#5F4D40]'
              }`}
            >
              Gecelik Fiyat
            </button>
            <button
              onClick={() => setShowTotalStay(true)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                showTotalStay ? 'bg-[#2B211A] text-white' : 'text-[#5F4D40]'
              }`}
            >
              3 Gece Toplam (Vergiler Dahil)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOMS.map((room) => {
            const isFav = wishlist.includes(room.id);
            const isCompared = compareIds.includes(room.id);
            return (
              <div
                key={room.id}
                className="rounded-[28px] bg-[#F7F0E7] border border-[#D8C8B4] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={room.coverImage}
                      alt={room.name}
                      onClick={() => setActiveRoom(room)}
                      className="w-full h-full object-cover cursor-pointer hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button
                        onClick={() => toggleWishlist(room.id)}
                        className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition cursor-pointer ${
                          isFav ? 'bg-[#A84E2C] text-white' : 'bg-black/45 text-white hover:bg-black/65'
                        }`}
                        aria-label="Favorilere ekle"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={() => toggleCompare(room.id)}
                        className={`px-3 h-9 rounded-full backdrop-blur-md text-[11px] font-semibold inline-flex items-center gap-1 transition cursor-pointer ${
                          isCompared
                            ? 'bg-[#5D6B54] text-white'
                            : 'bg-black/45 text-white hover:bg-black/65'
                        }`}
                        title="Karşılaştırma tablosuna ekle/çıkar"
                      >
                        <Scale className="w-3.5 h-3.5" />
                        {isCompared ? 'Eklendi' : 'Kıyasla'}
                      </button>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#5D6B54]">{room.view}</p>
                    <h3
                      onClick={() => setActiveRoom(room)}
                      className="font-fraunces text-2xl mt-0.5 cursor-pointer hover:text-[#A84E2C] transition"
                    >
                      {room.name}
                    </h3>
                    <p className="text-xs text-[#6B5A4D] mt-2 line-clamp-2">{room.description}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#E3D6C6] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#7A685A] block">
                      {showTotalStay ? '3 Gece Vergiler Dahil' : 'Kahvaltı Dahil / Gece'}
                    </span>
                    <span className="text-xl font-bold text-[#2B211A]">
                      {displayPrice(room.basePrice)}
                    </span>
                  </div>
                  <button
                    onClick={() => openBooking({ roomId: room.id })}
                    className="px-4 py-2.5 rounded-full bg-[#2B211A] hover:bg-[#A84E2C] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    Odayı Seç
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SIDE-BY-SIDE ROOM COMPARISON MATRIX */}
      <section id="khora-karsilastir" className="bg-[#E4D7C5] border-y border-[#D4C3AE] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#A84E2C] font-semibold inline-flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" /> Karar Vermeyi Kolaylaştıran Matris
              </span>
              <h2 className="font-fraunces text-3xl md:text-4xl mt-1">
                Odaları Yan Yana Karşılaştır
              </h2>
            </div>
            <p className="text-xs text-[#635346]">
              Yukarıdaki kartlardan en fazla 3 oda seçerek farklarını anında kıyaslayın.
            </p>
          </div>

          <div className="overflow-x-auto no-scrollbar rounded-3xl bg-[#F7F0E7] border border-[#D4C3AE] shadow-sm">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DFD1BF]">
                  <th className="p-5 text-xs uppercase tracking-wider text-[#7A685A] w-44">Özellik</th>
                  {comparedRooms.map((r) => (
                    <th key={r.id} className="p-5 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <img src={r.coverImage} alt={r.name} className="w-full h-28 object-cover rounded-2xl mb-3" />
                          <p className="font-fraunces text-lg leading-tight">{r.name}</p>
                        </div>
                        {comparedRooms.length > 1 && (
                          <button
                            onClick={() => toggleCompare(r.id)}
                            className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center shrink-0 cursor-pointer"
                            aria-label="Kaldır"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6DACB] text-xs sm:text-sm">
                <tr>
                  <td className="p-4 font-semibold text-[#6E5C4F]">Yaşam Alanı</td>
                  {comparedRooms.map((r) => (
                    <td key={r.id} className="p-4 font-medium">
                      <span className="inline-flex items-center gap-1.5"><Maximize2 className="w-3.5 h-3.5 text-[#A84E2C]" /> {r.areaSqm} m²</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#6E5C4F]">Kapasite</td>
                  {comparedRooms.map((r) => (
                    <td key={r.id} className="p-4">
                      <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#A84E2C]" /> Maks. {r.maxGuests} Misafir</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#6E5C4F]">Yatak Düzeni</td>
                  {comparedRooms.map((r) => (
                    <td key={r.id} className="p-4">
                      <span className="inline-flex items-center gap-1.5"><BedDouble className="w-3.5 h-3.5 text-[#A84E2C]" /> {r.bedType}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#6E5C4F]">Manzara</td>
                  {comparedRooms.map((r) => (
                    <td key={r.id} className="p-4">
                      <span className="inline-flex items-center gap-1.5"><Eye className="w-3.5 h-3.5 text-[#5D6B54]" /> {r.view}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[#6E5C4F]">Öne Çıkanlar</td>
                  {comparedRooms.map((r) => (
                    <td key={r.id} className="p-4">
                      <ul className="space-y-1 text-xs text-[#5F4D40]">
                        {r.amenities.slice(0, 3).map((a) => (
                          <li key={a} className="flex items-center gap-1.5">
                            <Check className="w-3 h-3 text-[#5D6B54] shrink-0" /> {a}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#EFE4D6]">
                  <td className="p-5 font-semibold text-[#2B211A]">
                    {showTotalStay ? '3 Gece Toplam' : 'Gecelik Fiyat'}
                  </td>
                  {comparedRooms.map((r) => (
                    <td key={r.id} className="p-5">
                      <span className="text-xl font-bold block mb-2">{displayPrice(r.basePrice)}</span>
                      <button
                        onClick={() => openBooking({ roomId: r.id })}
                        className="px-4 py-2 rounded-full bg-[#A84E2C] text-white text-xs font-semibold hover:bg-[#2B211A] transition cursor-pointer"
                      >
                        Bu Odayı Ayırt
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ORGANIC GALLERY */}
      <section id="khora-galeri" className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#A84E2C] font-semibold">Atmosfer</span>
            <h2 className="font-fraunces text-3xl md:text-4xl mt-1">Toprak, Taş ve Deniz</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {GALLERY_ITEMS.slice(2, 10).map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className="rounded-3xl overflow-hidden h-44 md:h-56 group cursor-pointer border-2 border-[#F7F0E7]"
            >
              <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </button>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2B211A] text-[#F6EFE6] py-12 px-5 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-fraunces text-2xl">Khora Sanctuary — Limnos Otel</p>
            <p className="text-xs text-white/60 mt-1 inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E6A57E]" /> {HOTEL_INFO.location}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#E6A57E]" /> {HOTEL_INFO.phone}</span>
            <button
              onClick={() => openBooking()}
              className="px-6 py-3 rounded-full bg-[#A84E2C] text-white font-semibold cursor-pointer"
            >
              Rezervasyon
            </button>
          </div>
        </div>
      </footer>

      {/* DEDICATED MOBILE TERRACOTTA PILL */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-50 no-print rounded-full bg-[#2B211A] text-[#F6EFE6] p-2 pl-5 shadow-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#E6A57E] block leading-none">
            Direkt Fiyat (-%10)
          </span>
          <span className="text-base font-bold">{formatTRY(5800)} / gece</span>
        </div>
        <button
          onClick={() => openBooking()}
          className="px-5 py-3 rounded-full bg-[#A84E2C] text-white text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" /> Planla
        </button>
      </div>

      <RoomDetailModal
        room={activeRoom}
        theme="khora"
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="khora"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={GALLERY_ITEMS.slice(2, 10)}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="khora" onNavigate={onNavigate} />
    </div>
  );
};
