import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Waves, Coffee, Anchor, Compass, Sun } from 'lucide-react';
import { img } from '../data/hotelData';

interface Pin {
  id: string;
  name: string;
  category: string;
  x: number; // %
  y: number; // %
  time: string;
  distance: string;
  desc: string;
  image: string;
  isHotel?: boolean;
}

const PINS: Pin[] = [
  {
    id: 'limnos',
    name: 'Limnos Otel Gökçeada',
    category: 'Sizin Sığınağınız',
    x: 48,
    y: 34,
    time: '0 dk',
    distance: 'Merkez Nokta',
    desc: 'Kaleköy sırtlarında, doğrudan Ege Denizi’ne ve gün batımına bakan taş mimarili butik otel.',
    image: img('cta-1.jpg'),
    isHotel: true,
  },
  {
    id: 'yildizkoy',
    name: 'Yıldızkoy Sualtı Milli Parkı',
    category: 'Plaj & Şnorkel',
    x: 34,
    y: 22,
    time: '4 dk',
    distance: '1.8 km',
    desc: 'Türkiye’nin ilk ve tek sualtı milli parkı. Akvaryum berraklığında deniz ve doğal kaya havuzları.',
    image: img('hero-1.jpg'),
  },
  {
    id: 'kalekoy',
    name: 'Kaleköy Limanı & Tepesi',
    category: 'Gastronomi & Gün Batımı',
    x: 61,
    y: 24,
    time: '5 dk',
    distance: '2.2 km',
    desc: 'Tarihi kale kalıntıları, sahil balık restoranları ve Kuzey Ege’nin en meşhur gün batımı noktası.',
    image: img('hero-4.jpg'),
  },
  {
    id: 'zeytinlikoy',
    name: 'Zeytinliköy (Aya Todori)',
    category: 'Tarihi Rum Köyü',
    x: 38,
    y: 54,
    time: '8 dk',
    distance: '4.5 km',
    desc: 'Taş sokakları, yüzyıllık çınarları, dibek kahvesi ve sakızlı muhallebisiyle koruma altındaki köy.',
    image: img('p14.jpg'),
  },
  {
    id: 'kuzulimani',
    name: 'Kuzu Limanı İskelesi',
    category: 'Feribot & Ulaşım',
    x: 80,
    y: 44,
    time: '14 dk',
    distance: '9.6 km',
    desc: 'Kabatepe feribotlarının yanaştığı ana iskele. Otelimizden VIP karşılama transferi mevcuttur.',
    image: img('p20.jpg'),
  },
  {
    id: 'aydincik',
    name: 'Aydıncık & Kefaloz Plajı',
    category: 'Altın Kum & Kitesurf',
    x: 72,
    y: 76,
    time: '16 dk',
    distance: '12 km',
    desc: '1.2 km uzunluğunda ince altın kumlu plaj, Tuz Gölü ve uluslararası kitesurf merkezi.',
    image: img('p03.jpg'),
  },
];

interface IslandInteractiveMapProps {
  variant?: 'villa' | 'studio';
  onBookTransfer?: () => void;
}

export const IslandInteractiveMap: React.FC<IslandInteractiveMapProps> = ({
  variant = 'villa',
  onBookTransfer,
}) => {
  const [selectedId, setSelectedId] = useState<string>('limnos');
  const activePin = PINS.find((p) => p.id === selectedId) || PINS[0];

  const isVilla = variant === 'villa';

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 border overflow-hidden ${
        isVilla
          ? 'border-[#D9CEB8] bg-[#FFFDF8] text-[#18352B]'
          : 'border-neutral-200 bg-white text-neutral-950 rounded-2xl shadow-sm'
      }`}
    >
      {/* Interactive Illustrated Map Canvas */}
      <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[430px] overflow-hidden bg-[#DAE7EC]">
        {/* Stylized Gökçeada Coastline SVG */}
        <svg
          viewBox="0 0 800 520"
          className="w-full h-full object-cover absolute inset-0"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="aegeanSea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isVilla ? '#C8DCE0' : '#CFE6F5'} />
              <stop offset="100%" stopColor={isVilla ? '#A9C7CE' : '#A9D2EE'} />
            </linearGradient>
            <linearGradient id="islandLand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isVilla ? '#ECE4D2' : '#F4F3EE'} />
              <stop offset="100%" stopColor={isVilla ? '#DFD4BC' : '#E7E5DC'} />
            </linearGradient>
          </defs>

          {/* Sea background */}
          <rect width="800" height="520" fill="url(#aegeanSea)" />

          {/* Subtle nautical grid lines */}
          {[100, 200, 300, 400, 500, 600, 700].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="520" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
          ))}
          {[100, 200, 300, 400].map((y) => (
            <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
          ))}

          {/* Gökçeada stylized island silhouette */}
          <path
            d="M 45 310 Q 95 210 215 150 Q 320 105 450 120 Q 570 110 660 195 Q 725 255 680 355 Q 635 455 510 445 Q 370 430 230 455 Q 110 460 55 385 Z"
            fill="url(#islandLand)"
            stroke={isVilla ? '#B7A78B' : '#C8C5B9'}
            strokeWidth="2.5"
          />

          {/* Topographic contour lines */}
          <path
            d="M 160 280 Q 260 190 420 200 Q 560 210 595 315 Q 540 390 380 375 Q 220 370 160 280 Z"
            fill="none"
            stroke={isVilla ? '#C8B99D' : '#D5D2C6'}
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Dashed scenic road paths from Limnos Otel */}
          <path
            d="M 384 176 Q 320 140 272 114 M 384 176 Q 440 145 488 125 M 384 176 Q 345 235 304 281 M 384 176 Q 520 210 640 229 M 384 176 Q 515 295 576 395"
            fill="none"
            stroke={isVilla ? '#18352B' : '#0E6BA8'}
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {/* Sea Label */}
          <text
            x="90"
            y="80"
            fill={isVilla ? '#4D6B73' : '#2C678F'}
            fontSize="12"
            letterSpacing="6"
            fontFamily="monospace"
            opacity="0.7"
          >
            KUZEY EGE DENİZİ
          </text>
        </svg>

        {/* Interactive Pins */}
        {PINS.map((pin) => {
          const active = pin.id === selectedId;
          return (
            <button
              key={pin.id}
              onClick={() => setSelectedId(pin.id)}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer"
              aria-label={pin.name}
            >
              {pin.isHotel && (
                <span className="absolute inset-0 rounded-full animate-ping bg-amber-500/45" />
              )}
              <div
                className={`relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full shadow-lg border transition-transform ${
                  active
                    ? isVilla
                      ? 'bg-[#18352B] text-[#F9F4EA] border-[#A9844F] scale-110 z-20'
                      : 'bg-[#0E6BA8] text-white border-white scale-110 z-20'
                    : pin.isHotel
                    ? 'bg-[#A9844F] text-white border-white hover:scale-105'
                    : 'bg-white/95 text-neutral-900 border-black/15 hover:scale-105'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[11px] font-semibold whitespace-nowrap hidden sm:inline">
                  {pin.isHotel ? 'Limnos Otel' : pin.name.split(' ')[0]}
                </span>
              </div>
            </button>
          );
        })}

        {/* Compass Badge */}
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-mono text-neutral-700 flex items-center gap-1.5 shadow-sm">
          <Compass className="w-3.5 h-3.5" /> Gökçeada İnteraktif Harita • Noktalara Dokunun
        </div>
      </div>

      {/* Selected Location Detail Card */}
      <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between">
        <div>
          <div className="h-44 sm:h-52 overflow-hidden mb-5 relative bg-black/5 rounded-lg">
            <img
              src={activePin.image}
              alt={activePin.name}
              className="w-full h-full object-cover transition duration-500"
            />
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-widest font-semibold ${
                isVilla ? 'bg-[#18352B] text-[#F9F4EA]' : 'bg-[#0E6BA8] text-white rounded-full'
              }`}
            >
              {activePin.category}
            </span>
          </div>

          <h4 className="text-2xl font-semibold leading-tight">{activePin.name}</h4>
          <p className="text-sm opacity-75 leading-relaxed mt-2">{activePin.desc}</p>

          <div className="grid grid-cols-2 gap-3 mt-5 py-4 border-y border-current/15 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 opacity-60" />
              <div>
                <span className="block opacity-60">Sürüş Süresi</span>
                <strong className="text-sm">{activePin.time}</strong>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 opacity-60" />
              <div>
                <span className="block opacity-60">Mesafe</span>
                <strong className="text-sm">{activePin.distance}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Pin Pills + Transfer CTA */}
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {PINS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`px-2.5 py-1 text-[11px] border transition cursor-pointer ${
                  !isVilla ? 'rounded-full' : ''
                } ${
                  p.id === selectedId
                    ? isVilla
                      ? 'bg-[#18352B] text-[#F9F4EA] border-[#18352B]'
                      : 'bg-[#0E6BA8] text-white border-[#0E6BA8]'
                    : 'border-current/20 opacity-70 hover:opacity-100'
                }`}
              >
                {p.name.split(' ')[0]}
              </button>
            ))}
          </div>

          {onBookTransfer && (
            <button
              onClick={onBookTransfer}
              className={`w-full py-3 text-xs uppercase tracking-wider font-semibold transition cursor-pointer ${
                isVilla
                  ? 'bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F]'
                  : 'bg-[#0F1115] text-white hover:bg-[#0E6BA8] rounded-xl'
              }`}
            >
              Konaklama & VIP Transfer Planla
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
