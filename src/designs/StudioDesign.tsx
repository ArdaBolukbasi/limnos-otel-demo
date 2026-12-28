import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  BedDouble,
  Calendar,
  MapPin,
  Image as ImageIcon,
  Compass,
  Maximize2,
  Users,
  Check,
  ArrowUpRight,
  Layers,
  Eye,
  Bath,
  Grid3X3,
  Phone,
  LayoutGrid,
  Star,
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
import { InteractivePriceCalendar } from '../components/InteractivePriceCalendar';
import { IslandInteractiveMap } from '../components/IslandInteractiveMap';

interface DesignProps {
  onNavigate: (path: string) => void;
}

type StudioTab = 'overview' | 'rooms' | 'calendar' | 'map' | 'gallery';
type RoomViewMode = 'interior' | 'balcony' | 'bath' | 'blueprint';

function addDaysISO(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

function shortDateTR(iso: string): string {
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short' }).format(
    new Date(iso + 'T12:00:00')
  );
}

/* Crisp SVG Architectural Blueprint for each room */
const RoomBlueprintSVG: React.FC<{ room: Room }> = ({ room }) => {
  const isLarge = room.areaSqm >= 44;
  return (
    <div className="w-full h-full bg-[#0F131A] text-[#E6EEF5] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono-tech text-[10px] text-sky-300/80 uppercase">
        <span>MİMARİ KAT PLANI • {room.code}</span>
        <span>{room.areaSqm} M² • ÖLÇEK 1:50</span>
      </div>

      <svg viewBox="0 0 420 240" className="w-full h-48 my-2">
        {/* Outer stone walls */}
        <rect x="20" y="25" width="380" height="190" fill="#151C26" stroke="#38BDF8" strokeWidth="2.5" />
        {/* Balcony zone (Top) */}
        <rect x="20" y="25" width="240" height="44" fill="#0E6BA8" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="140" y="51" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontFamily="monospace">
          DENİZ MANZARALI BALKON ({isLarge ? '12 m²' : '6 m²'})
        </text>

        {/* Master Bedroom */}
        <rect x="20" y="69" width="240" height="146" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
        {/* King Bed */}
        <rect x="75" y="108" width="110" height="82" rx="4" fill="#1E293B" stroke="#7DD3FC" strokeWidth="1.5" />
        <rect x="83" y="114" width="42" height="18" rx="2" fill="#38BDF8" fillOpacity="0.25" />
        <rect x="135" y="114" width="42" height="18" rx="2" fill="#38BDF8" fillOpacity="0.25" />
        <text x="130" y="160" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="monospace">
          KING YATAK
        </text>
        <text x="130" y="173" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          180 × 200 CM
        </text>

        {/* Lounge / Extra Suite Zone or Bathroom */}
        <rect x="260" y="25" width="140" height="95" fill="#1A2433" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
        <text x="330" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="monospace">
          {isLarge ? 'OTURMA & SÜİT ALANI' : 'MERMER BANYO'}
        </text>
        <text x="330" y="83" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontFamily="monospace">
          {isLarge ? 'L KOLTUK + ESPRESSO BAR' : 'YAĞMUR DUŞ • 6.5 M²'}
        </text>

        <rect x="260" y="120" width="140" height="95" fill="#141C27" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
        <text x="330" y="163" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="monospace">
          {isLarge ? 'MERMER BANYO & GİYİNME' : 'GİRİŞ HOLÜ & DOLAP'}
        </text>
        <text x="330" y="178" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          {room.floor.toUpperCase()}
        </text>
      </svg>

      <div className="flex items-center justify-between font-mono-tech text-[10px] text-white/55">
        <span>TAŞ DUVAR KALINLIĞI: 55 CM</span>
        <span>YÖN: KUZEY EGE / GÜN BATIMI</span>
      </div>
    </div>
  );
};

export const StudioDesign: React.FC<DesignProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('overview');
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOMS[0].id);
  const [roomViewMode, setRoomViewMode] = useState<RoomViewMode>('interior');
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefill, setPrefill] = useState<ReservationPrefill | undefined>();
  const [activeModalRoom, setActiveModalRoom] = useState<Room | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openBooking = (opts?: ReservationPrefill) => {
    setPrefill(opts);
    setReservationOpen(true);
  };

  const selectedRoom = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];

  // ±3 Day Flexible Price Matrix
  const flexMatrix = useMemo(() => {
    const startOffsets = [10, 11, 12, 13, 14];
    const stayLengths = [2, 3, 4, 5];
    return {
      starts: startOffsets.map((o) => addDaysISO(o)),
      lengths: stayLengths,
      getPrice: (startIdx: number, nights: number) => {
        const mult = startIdx === 1 || startIdx === 2 ? 0.91 : startIdx === 4 ? 1.12 : 1.0;
        const nightly = Math.round((selectedRoom.basePrice * mult) / 100) * 100;
        return { nightly, total: nightly * nights, isBest: startIdx === 1 && nights >= 3 };
      },
    };
  }, [selectedRoom.basePrice]);

  const navItems: Array<{ id: StudioTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Genel Bakış', icon: <Compass className="w-4 h-4" /> },
    { id: 'rooms', label: 'Odalar & Plan', icon: <BedDouble className="w-4 h-4" /> },
    { id: 'calendar', label: 'Fiyat Matrisi', icon: <Calendar className="w-4 h-4" /> },
    { id: 'map', label: 'Ada Haritası', icon: <MapPin className="w-4 h-4" /> },
    { id: 'gallery', label: 'Galeri', icon: <ImageIcon className="w-4 h-4" /> },
  ];

  const getRoomModeImage = (room: Room, mode: RoomViewMode) => {
    if (mode === 'interior') return room.images[0];
    if (mode === 'balcony') return room.images[1] || img('p19.jpg');
    return room.images[3] || img('p10.jpg');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#0F1115] font-space flex flex-col lg:flex-row pb-24 lg:pb-0">
      {/* DESKTOP DOCKED SPATIAL LEFT RAIL */}
      <aside className="hidden lg:flex w-72 xl:w-80 bg-[#0F1115] text-white flex-col justify-between p-6 sticky top-0 h-screen shrink-0 border-r border-white/10">
        <div className="space-y-8">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0E6BA8] flex items-center justify-center font-cormorant text-2xl font-semibold">
                L
              </div>
              <div>
                <p className="font-semibold tracking-tight leading-none">Limnos Studio</p>
                <p className="text-[10px] font-mono-tech text-sky-300 uppercase mt-1">
                  GÖKÇEADA • OS v2.6
                </p>
              </div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" title="Müsaitlik Aktif" />
          </div>

          {/* Spatial Nav */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full px-4 py-3 rounded-xl text-sm flex items-center justify-between transition cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F1115] font-semibold shadow-lg'
                      : 'text-white/65 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    {item.label}
                  </span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#0E6BA8]" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Persistent Mini Live Booking Summary Card inside Sidebar */}
        <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 space-y-3.5">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-sky-300">
            <span>SEÇİLİ ODA</span>
            <span>{selectedRoom.code}</span>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={selectedRoom.coverImage}
              alt={selectedRoom.name}
              className="w-12 h-12 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">{selectedRoom.name}</p>
              <p className="text-sm font-bold text-sky-300">{formatTRY(selectedRoom.basePrice)}/g</p>
            </div>
          </div>
          <button
            onClick={() => openBooking({ roomId: selectedRoom.id })}
            className="w-full py-3 rounded-xl bg-[#0E6BA8] hover:bg-sky-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            Anında Rezervasyon <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* MOBILE NATIVE-APP TOP BAR */}
      <header className="lg:hidden sticky top-0 z-50 bg-[#F7F7F5]/95 backdrop-blur-xl border-b border-neutral-200 px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0F1115] text-white flex items-center justify-center font-cormorant text-xl">
              L
            </div>
            <div>
              <p className="font-semibold text-sm leading-none">Limnos Studio</p>
              <p className="text-[10px] font-mono-tech text-[#0E6BA8] mt-0.5">● MÜSAİTLİK AÇIK</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('/')}
              className="w-9 h-9 rounded-xl bg-white border border-neutral-200 flex items-center justify-center"
              aria-label="Tüm Tasarımlar"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => openBooking({ roomId: selectedRoom.id })}
              className="px-4 py-2 rounded-xl bg-[#0F1115] text-white text-xs font-semibold"
            >
              Ayırt
            </button>
          </div>
        </div>

        {/* Mobile Segmented App Tabs */}
        <div className="flex gap-1.5 mt-3 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition ${
                activeTab === item.id
                  ? 'bg-[#0F1115] text-white'
                  : 'bg-white border border-neutral-200 text-neutral-600'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN SPATIAL WORKSPACE */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10 max-w-[1360px]">
        <AnimatePresence mode="wait">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Bento Spatial Hero */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-8 relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[460px] bg-[#0F1115] text-white flex flex-col justify-between p-6 sm:p-9 shadow-xl">
                  <img
                    src={img('p03.jpg')}
                    alt="Limnos Havuz"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115]/90 via-[#0F1115]/25 to-[#0F1115]/40" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-mono-tech">
                      GÖKÇEADA • {HOTEL_INFO.coordinates}
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-medium inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current" /> {HOTEL_INFO.rating}
                    </span>
                  </div>

                  <div className="relative z-10 max-w-2xl space-y-4">
                    <h1 className="font-cormorant text-4xl sm:text-6xl leading-[1.02]">
                      Mekansal zarafet, <em className="italic text-sky-300">anında</em> planlama.
                    </h1>
                    <p className="text-sm text-white/80 max-w-lg">
                      Kat planlarını inceleyin, ±3 günlük en avantajlı fiyatları görün ve harita üzerinden adayı keşfederek tek ekrandan rezervasyonunuzu tamamlayın.
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        onClick={() => openBooking()}
                        className="px-6 py-3.5 rounded-xl bg-white text-[#0F1115] hover:bg-sky-300 font-semibold text-xs inline-flex items-center gap-2 transition cursor-pointer"
                      >
                        Rezervasyon Başlat <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActiveTab('rooms')}
                        className="px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-semibold inline-flex items-center gap-2 transition cursor-pointer"
                      >
                        <Layers className="w-4 h-4" /> Odalar & Kat Planı
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Stacked Quick Interactive Bento Cards */}
                <div className="xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-5">
                  <div
                    onClick={() => setActiveTab('calendar')}
                    className="rounded-3xl bg-white border border-neutral-200 p-6 flex flex-col justify-between hover:border-[#0E6BA8] transition cursor-pointer shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl bg-[#0E6BA8]/10 text-[#0E6BA8] flex items-center justify-center">
                        <Grid3X3 className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-mono-tech text-emerald-600 font-semibold">-%9 HAFTA İÇİ</span>
                    </div>
                    <div className="mt-5">
                      <h3 className="font-semibold text-lg">Esnek Fiyat Matrisi (±3 Gün)</h3>
                      <p className="text-xs text-neutral-500 mt-1">
                        Tarihinizi 1 gün kaydırarak en düşük toplam konaklama tutarını anında yakalayın.
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => setActiveTab('map')}
                    className="rounded-3xl bg-[#0F1115] text-white p-6 flex flex-col justify-between hover:bg-[#171B22] transition cursor-pointer relative overflow-hidden"
                  >
                    <img
                      src={img('cta-1.jpg')}
                      alt="Kuş bakışı"
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-mono-tech">
                        İNTERAKTİF HARİTA
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-sky-300" />
                    </div>
                    <div className="relative z-10 mt-8">
                      <h3 className="font-semibold text-lg">Yıldızkoy 4 dk • Kaleköy 5 dk</h3>
                      <p className="text-xs text-white/70 mt-1">
                        6 farklı koy ve köy noktasını haritada tıklayarak keşfedin.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Interactive Room Strip right inside Overview */}
              <div className="rounded-3xl bg-white border border-neutral-200 p-5 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[11px] font-mono-tech uppercase text-[#0E6BA8]">HIZLI ODA GEZGİNİ</p>
                    <h2 className="font-cormorant text-3xl mt-0.5">Öne Çıkan Süitler & Odalar</h2>
                  </div>
                  <button
                    onClick={() => setActiveTab('rooms')}
                    className="text-xs font-semibold text-[#0E6BA8] hover:underline cursor-pointer"
                  >
                    Kat Planlarını Gör →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ROOMS.slice(0, 3).map((room) => (
                    <div
                      key={room.id}
                      onClick={() => {
                        setSelectedRoomId(room.id);
                        setActiveTab('rooms');
                      }}
                      className="rounded-2xl border border-neutral-200 overflow-hidden hover:border-[#0E6BA8] transition cursor-pointer group"
                    >
                      <div className="h-44 overflow-hidden relative">
                        <img
                          src={room.coverImage}
                          alt={room.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/70 text-white text-[10px] font-mono-tech">
                          {room.areaSqm} m²
                        </span>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{room.name}</p>
                          <p className="text-xs text-neutral-500">{room.view}</p>
                        </div>
                        <span className="font-bold text-sm text-[#0E6BA8] shrink-0">
                          {formatTRY(room.basePrice)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: ROOMS + INTERACTIVE ARCHITECTURAL BLUEPRINT VIEWER */}
          {activeTab === 'rooms' && (
            <motion.div
              key="rooms"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono-tech uppercase text-[#0E6BA8]">02 / MEKANSAL İNCELEME</p>
                  <h2 className="font-cormorant text-4xl">Odalar, Balkonlar & Kat Planları</h2>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  {ROOMS.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRoomId(r.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        r.id === selectedRoomId
                          ? 'bg-[#0F1115] text-white'
                          : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#0F1115]'
                      }`}
                    >
                      {r.code} • {r.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Interactive Multi-Mode Visual Frame (Interior / Balcony / Bath / Blueprint!) */}
                <div className="xl:col-span-7 bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm flex flex-col">
                  <div className="h-[320px] sm:h-[420px] relative bg-[#0F131A]">
                    {roomViewMode === 'blueprint' ? (
                      <RoomBlueprintSVG room={selectedRoom} />
                    ) : (
                      <img
                        src={getRoomModeImage(selectedRoom, roomViewMode)}
                        alt={selectedRoom.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  {/* Mode Switcher Tabs */}
                  <div className="p-3 bg-neutral-50 border-t border-neutral-200 grid grid-cols-4 gap-2">
                    {[
                      { id: 'interior', label: 'İç Mekan', icon: <BedDouble className="w-3.5 h-3.5" /> },
                      { id: 'balcony', label: 'Manzara', icon: <Eye className="w-3.5 h-3.5" /> },
                      { id: 'bath', label: 'Banyo', icon: <Bath className="w-3.5 h-3.5" /> },
                      { id: 'blueprint', label: 'Kat Planı', icon: <Layers className="w-3.5 h-3.5" /> },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setRoomViewMode(m.id as RoomViewMode)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                          roomViewMode === m.id
                            ? 'bg-[#0E6BA8] text-white shadow'
                            : 'bg-white border border-neutral-200 text-neutral-700 hover:border-[#0E6BA8]'
                        }`}
                      >
                        {m.icon}
                        <span className="truncate">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specs & Instant Reserve Card */}
                <div className="xl:col-span-5 bg-white rounded-3xl border border-neutral-200 p-6 sm:p-7 flex flex-col justify-between shadow-sm">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0E6BA8]/10 text-[#0E6BA8] text-xs font-mono-tech font-semibold">
                        {selectedRoom.code} • {selectedRoom.floor}
                      </span>
                      <span className="text-xs text-amber-600 font-semibold">
                        Son {selectedRoom.remaining} oda
                      </span>
                    </div>

                    <h3 className="font-cormorant text-3xl leading-tight">{selectedRoom.name}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{selectedRoom.description}</p>

                    <div className="grid grid-cols-2 gap-3 py-4 border-y border-neutral-200 text-xs">
                      <div className="flex items-center gap-2">
                        <Maximize2 className="w-4 h-4 text-[#0E6BA8]" /> {selectedRoom.areaSqm} m²
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#0E6BA8]" /> Maks. {selectedRoom.maxGuests} Kişi
                      </div>
                      <div className="col-span-2 flex items-center gap-2">
                        <BedDouble className="w-4 h-4 text-[#0E6BA8]" /> {selectedRoom.bedType}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {selectedRoom.amenities.map((a) => (
                        <span
                          key={a}
                          className="px-2.5 py-1 rounded-lg bg-neutral-100 text-[11px] text-neutral-700 inline-flex items-center gap-1"
                        >
                          <Check className="w-3 h-3 text-[#0E6BA8]" /> {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-neutral-200 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] text-neutral-500 block">Gecelik başlangıç</span>
                      <span className="text-2xl font-bold">{formatTRY(selectedRoom.basePrice)}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveModalRoom(selectedRoom)}
                        className="px-3.5 py-3 rounded-xl border border-neutral-300 text-xs font-semibold cursor-pointer"
                      >
                        Galeri
                      </button>
                      <button
                        onClick={() => openBooking({ roomId: selectedRoom.id })}
                        className="px-5 py-3 rounded-xl bg-[#0F1115] hover:bg-[#0E6BA8] text-white text-xs font-semibold transition cursor-pointer"
                      >
                        Odayı Ayırt
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: FLEXIBLE ±3 DAY PRICE MATRIX + FULL VISUAL CALENDAR */}
          {activeTab === 'calendar' && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div>
                <p className="text-[11px] font-mono-tech uppercase text-[#0E6BA8]">03 / AKILLI FİYAT KEŞFİ</p>
                <h2 className="font-cormorant text-4xl">Esnek Tarih Matrisi & Canlı Takvim</h2>
              </div>

              {/* ±3 Day Flexible Price Matrix */}
              <div className="bg-white rounded-3xl border border-neutral-200 p-5 sm:p-6 shadow-sm overflow-x-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-semibold text-base">±3 Gün Esnek Tarih Tablosu ({selectedRoom.name})</h3>
                    <p className="text-xs text-neutral-500">Hangi giriş günü ve gece sayısında en iyi toplam fiyatı yakaladığınızı görün; hücreye tıklayıp hemen seçin.</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    ★ En Avantajlı Kombinasyon
                  </span>
                </div>

                <table className="w-full min-w-[560px] text-center border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      <th className="p-3 text-left font-mono-tech">GİRİŞ \ SÜRE</th>
                      {flexMatrix.lengths.map((n) => (
                        <th key={n} className="p-3 font-semibold">{n} Gece</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {flexMatrix.starts.map((startIso, sIdx) => (
                      <tr key={startIso}>
                        <td className="p-3 text-left font-semibold whitespace-nowrap">
                          {shortDateTR(startIso)}
                        </td>
                        {flexMatrix.lengths.map((nights) => {
                          const cell = flexMatrix.getPrice(sIdx, nights);
                          const endDate = new Date(startIso + 'T12:00:00');
                          endDate.setDate(endDate.getDate() + nights);
                          const endIso = endDate.toISOString().split('T')[0];
                          return (
                            <td key={nights} className="p-1.5">
                              <button
                                onClick={() =>
                                  openBooking({
                                    roomId: selectedRoom.id,
                                    checkIn: startIso,
                                    checkOut: endIso,
                                    startStep: 2,
                                  })
                                }
                                className={`w-full py-2.5 px-2 rounded-xl border transition cursor-pointer ${
                                  cell.isBest
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900 hover:bg-emerald-100'
                                    : 'bg-neutral-50 border-neutral-200 hover:border-[#0E6BA8] hover:bg-sky-50'
                                }`}
                              >
                                <span className="font-bold block text-sm">{formatTRY(cell.total)}</span>
                                <span className="text-[10px] opacity-70">
                                  {formatTRY(cell.nightly)}/g {cell.isBest ? '★' : ''}
                                </span>
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <InteractivePriceCalendar
                basePrice={selectedRoom.basePrice}
                variant="studio"
                onSelectRange={(checkIn, checkOut) =>
                  openBooking({ roomId: selectedRoom.id, checkIn, checkOut, startStep: 2 })
                }
              />
            </motion.div>
          )}

          {/* TAB 4: INTERACTIVE ISLAND MAP */}
          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div>
                <p className="text-[11px] font-mono-tech uppercase text-[#0E6BA8]">04 / KONUM & KEŞİF</p>
                <h2 className="font-cormorant text-4xl">Gökçeada İnteraktif Harita</h2>
              </div>
              <IslandInteractiveMap
                variant="studio"
                onBookTransfer={() => openBooking({ roomId: selectedRoom.id })}
              />
            </motion.div>
          )}

          {/* TAB 5: GALLERY */}
          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-mono-tech uppercase text-[#0E6BA8]">05 / GÖRSEL KOLEKSİYON</p>
                  <h2 className="font-cormorant text-4xl">Limnos Fotoğraf Galerisi</h2>
                </div>
                <span className="text-xs text-neutral-500">Tam ekran için fotoğrafa dokunun</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {GALLERY_ITEMS.slice(0, 12).map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setLightboxIdx(idx)}
                    className="rounded-2xl overflow-hidden h-44 sm:h-52 border border-neutral-200 group cursor-pointer relative"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
                      <span className="text-[11px] text-white font-medium">{item.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Studio Footer */}
        <footer className="mt-10 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500">
          <span>{HOTEL_INFO.fullName} • {HOTEL_INFO.location}</span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#0E6BA8]" /> {HOTEL_INFO.phone}
          </span>
        </footer>
      </main>

      {/* DEDICATED MOBILE STICKY APP DOCK */}
      <div className="lg:hidden fixed bottom-3 inset-x-3 z-50 no-print rounded-2xl bg-[#0F1115]/95 backdrop-blur-xl text-white p-2.5 pl-4 shadow-2xl border border-white/15 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[10px] font-mono-tech text-sky-300 block truncate">
            {selectedRoom.name}
          </span>
          <span className="text-base font-bold">{formatTRY(selectedRoom.basePrice)} / gece</span>
        </div>
        <button
          onClick={() => openBooking({ roomId: selectedRoom.id })}
          className="px-4 py-2.5 rounded-xl bg-[#0E6BA8] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" /> Anında Ayırt
        </button>
      </div>

      <RoomDetailModal
        room={activeModalRoom}
        theme="studio"
        onClose={() => setActiveModalRoom(null)}
        onBookRoom={(roomId) => openBooking({ roomId })}
      />
      <ReservationFlow
        open={reservationOpen}
        theme="studio"
        prefill={prefill}
        onClose={() => setReservationOpen(false)}
      />
      <Lightbox
        items={GALLERY_ITEMS.slice(0, 12)}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
      <StudioBar currentTheme="studio" onNavigate={onNavigate} />
    </div>
  );
};
