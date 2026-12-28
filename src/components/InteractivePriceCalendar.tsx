import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Sparkles } from 'lucide-react';
import { formatTRY } from '../data/hotelData';

interface InteractivePriceCalendarProps {
  basePrice?: number;
  variant?: 'villa' | 'khora' | 'studio';
  onSelectRange: (checkIn: string, checkOut: string) => void;
}

const MONTHS_TR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];
const DAYS_TR = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];

function toISO(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export const InteractivePriceCalendar: React.FC<InteractivePriceCalendarProps> = ({
  basePrice = 5800,
  variant = 'villa',
  onSelectRange,
}) => {
  const now = useMemo(() => new Date(), []);
  // Start on a sunny upcoming season month (current month or next)
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState((now.getMonth() + 1) % 12);
  const [startISO, setStartISO] = useState<string | null>(null);
  const [endISO, setEndISO] = useState<string | null>(null);

  const styles = {
    villa: {
      wrap: 'bg-[#FFFDF8] border-[#D9CEB8] text-[#18352B]',
      muted: 'text-[#6A756B]',
      cell: 'border-[#EAE2D2] hover:border-[#18352B]',
      selected: 'bg-[#18352B] text-[#F9F4EA] border-[#18352B]',
      inRange: 'bg-[#18352B]/12 text-[#18352B]',
      cheap: 'text-emerald-700',
      cta: 'bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F]',
    },
    khora: {
      wrap: 'bg-[#F6EFE6] border-[#D8C9B6] text-[#2B211A]',
      muted: 'text-[#736255]',
      cell: 'border-[#E3D6C6] hover:border-[#A84E2C]',
      selected: 'bg-[#A84E2C] text-white border-[#A84E2C]',
      inRange: 'bg-[#A84E2C]/14 text-[#2B211A]',
      cheap: 'text-[#5D6B54]',
      cta: 'bg-[#2B211A] text-[#F6EFE6] hover:bg-[#A84E2C]',
    },
    studio: {
      wrap: 'bg-white border-neutral-200 text-neutral-950',
      muted: 'text-neutral-500',
      cell: 'border-neutral-100 hover:border-[#0E6BA8]',
      selected: 'bg-[#0E6BA8] text-white border-[#0E6BA8]',
      inRange: 'bg-[#0E6BA8]/12 text-[#0E6BA8]',
      cheap: 'text-emerald-600',
      cta: 'bg-[#0F1115] text-white hover:bg-[#0E6BA8]',
    },
  }[variant];

  const daysData = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Monday = 0 ... Sunday = 6
    const offset = (firstDay.getDay() + 6) % 7;
    const cells: Array<{
      day: number;
      iso: string;
      price: number;
      soldOut: boolean;
      isBest: boolean;
      isWeekend: boolean;
    } | null> = [];

    for (let i = 0; i < offset; i++) cells.push(null);

    for (let d = 1; d <= totalDays; d++) {
      const dt = new Date(viewYear, viewMonth, d);
      const dow = dt.getDay();
      const isWeekend = dow === 5 || dow === 6;
      const seed = (d * 7 + viewMonth * 13) % 19;
      const soldOut = seed === 2 || seed === 11;
      const isBest = !isWeekend && !soldOut && (d % 4 === 1 || d % 4 === 2);
      const mult = isWeekend ? 1.18 : isBest ? 0.92 : 1.0;
      const price = Math.round((basePrice * mult) / 100) * 100;
      cells.push({
        day: d,
        iso: toISO(viewYear, viewMonth, d),
        price,
        soldOut,
        isBest,
        isWeekend,
      });
    }
    return cells;
  }, [viewYear, viewMonth, basePrice]);

  const handleDayClick = (iso: string, soldOut: boolean) => {
    if (soldOut) return;
    if (!startISO || (startISO && endISO)) {
      setStartISO(iso);
      setEndISO(null);
    } else if (iso <= startISO) {
      setStartISO(iso);
      setEndISO(null);
    } else {
      setEndISO(iso);
    }
  };

  const selectedSummary = useMemo(() => {
    if (!startISO || !endISO) return null;
    const s = new Date(startISO + 'T12:00:00');
    const e = new Date(endISO + 'T12:00:00');
    const nights = Math.max(1, Math.round((e.getTime() - s.getTime()) / 86400000));
    const estTotal = nights * basePrice;
    return { nights, estTotal };
  }, [startISO, endISO, basePrice]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className={`border p-4 sm:p-6 ${styles.wrap} ${variant === 'studio' ? 'rounded-2xl shadow-sm' : variant === 'khora' ? 'rounded-3xl' : 'rounded-sm'}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className={`text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center gap-1.5 ${styles.muted}`}>
            <Calendar className="w-3.5 h-3.5" /> Canlı Fiyatlı Takvim
          </p>
          <h4 className="text-xl sm:text-2xl font-semibold mt-0.5">
            {MONTHS_TR[viewMonth]} {viewYear}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-3 text-[11px] mr-3">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Avantajlı
            </span>
            <span className="inline-flex items-center gap-1 opacity-55">
              <span className="w-2 h-2 rounded-full bg-neutral-400" /> Dolu
            </span>
          </div>
          <button
            onClick={prevMonth}
            className={`w-9 h-9 border flex items-center justify-center cursor-pointer transition ${styles.cell}`}
            aria-label="Önceki ay"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextMonth}
            className={`w-9 h-9 border flex items-center justify-center cursor-pointer transition ${styles.cell}`}
            aria-label="Sonraki ay"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Day Headers */}
      <div className={`grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold uppercase mb-2 ${styles.muted}`}>
        {DAYS_TR.map((d) => (
          <span key={d} className="py-1">{d}</span>
        ))}
      </div>

      {/* Day Cells with Price inside each cell */}
      <div className="grid grid-cols-7 gap-1.5">
        {daysData.map((cell, idx) => {
          if (!cell) return <div key={`e-${idx}`} />;
          const isStart = cell.iso === startISO;
          const isEnd = cell.iso === endISO;
          const inRange = startISO && endISO && cell.iso > startISO && cell.iso < endISO;

          return (
            <button
              key={cell.iso}
              disabled={cell.soldOut}
              onClick={() => handleDayClick(cell.iso, cell.soldOut)}
              className={`py-2 px-1 border text-center transition flex flex-col items-center justify-center min-h-[54px] sm:min-h-[62px] ${
                variant === 'studio' ? 'rounded-xl' : variant === 'khora' ? 'rounded-xl' : ''
              } ${
                cell.soldOut
                  ? 'opacity-30 line-through cursor-not-allowed border-transparent bg-black/5'
                  : isStart || isEnd
                  ? `${styles.selected} cursor-pointer shadow-sm`
                  : inRange
                  ? `${styles.inRange} border-transparent cursor-pointer`
                  : `${styles.cell} cursor-pointer`
              }`}
            >
              <span className="text-xs sm:text-sm font-semibold leading-none">{cell.day}</span>
              <span
                className={`text-[9px] sm:text-[10px] font-mono mt-1 leading-none ${
                  isStart || isEnd
                    ? 'text-white/90'
                    : cell.isBest
                    ? `${styles.cheap} font-semibold`
                    : 'opacity-65'
                }`}
              >
                {cell.soldOut ? 'Dolu' : `₺${(cell.price / 1000).toFixed(1)}k`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer Action */}
      <div className="mt-5 pt-4 border-t border-current/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {selectedSummary && startISO && endISO ? (
          <>
            <div className="text-xs sm:text-sm">
              <span className="font-semibold">{startISO} → {endISO}</span>
              <span className={`block text-xs ${styles.muted}`}>
                {selectedSummary.nights} gece • Başlangıç toplamı ~{formatTRY(selectedSummary.estTotal)}
              </span>
            </div>
            <button
              onClick={() => onSelectRange(startISO, endISO)}
              className={`px-5 py-3 text-xs uppercase tracking-wider font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${styles.cta} ${
                variant === 'studio' || variant === 'khora' ? 'rounded-full' : ''
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Bu Tarihlerle Oda Seç
            </button>
          </>
        ) : (
          <p className={`text-xs ${styles.muted}`}>
            {startISO
              ? `Giriş: ${startISO} seçildi — şimdi çıkış gününü seçin.`
              : 'Takvimden giriş ve çıkış tarihine dokunarak anlık gecelik fiyatları karşılaştırın.'}
          </p>
        )}
      </div>
    </div>
  );
};
