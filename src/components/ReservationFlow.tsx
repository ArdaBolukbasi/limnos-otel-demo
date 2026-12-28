import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  Users,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Tag,
  CreditCard,
  Building2,
  ShieldCheck,
  Printer,
  Copy,
  CheckCircle2,
  BedDouble,
  Maximize2,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
} from 'lucide-react';
import {
  ROOMS,
  ADD_ONS,
  HOTEL_INFO,
  DesignTheme,
  formatTRY,
} from '../data/hotelData';

export interface ReservationPrefill {
  roomId?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  startStep?: 1 | 2;
}

interface ReservationFlowProps {
  open: boolean;
  theme: DesignTheme;
  prefill?: ReservationPrefill;
  onClose: () => void;
}

type RatePlanId = 'flexible' | 'early' | 'halfboard';

interface RatePlan {
  id: RatePlanId;
  name: string;
  subtitle: string;
  multiplier: number;
  nightlyExtra: number;
  tag: string;
}

const RATE_PLANS: RatePlan[] = [
  {
    id: 'flexible',
    name: 'Ege Kahvaltısı Dahil • Esnek',
    subtitle: '7 gün öncesine kadar ücretsiz iptal & değişiklik',
    multiplier: 1,
    nightlyExtra: 0,
    tag: 'Ücretsiz İptal',
  },
  {
    id: 'early',
    name: 'Erken Rezervasyon Fırsatı',
    subtitle: 'Ege kahvaltısı dahil, anında %12 avantajlı fiyat',
    multiplier: 0.88,
    nightlyExtra: 0,
    tag: '-%12 Avantaj',
  },
  {
    id: 'halfboard',
    name: 'Yarım Pansiyon (Kahvaltı + Akşam)',
    subtitle: 'Avluda 3 çeşit ada akşam yemeği & gün batımı ikramı',
    multiplier: 1,
    nightlyExtra: 1450,
    tag: 'Gurme Seçim',
  },
];

function addDays(base: Date, days: number): string {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function diffNights(start: string, end: string): number {
  const s = new Date(start);
  const e = new Date(end);
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, isNaN(diff) ? 2 : diff);
}

function formatDateTR(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'short',
    }).format(new Date(dateStr + 'T12:00:00'));
  } catch {
    return dateStr;
  }
}

const THEME_CONFIG: Record<
  DesignTheme,
  {
    bg: string;
    card: string;
    cardActive: string;
    text: string;
    muted: string;
    border: string;
    accentBg: string;
    accentText: string;
    primaryBtn: string;
    secondaryBtn: string;
    heading: string;
    body: string;
    radius: string;
    input: string;
  }
> = {
  atelier: {
    bg: 'bg-[#F6F3EC]',
    card: 'bg-[#FBF9F4]',
    cardActive: 'bg-[#EFE9DC] border-[#1C2320]',
    text: 'text-[#1C2320]',
    muted: 'text-[#6A655C]',
    border: 'border-[#DDD5C7]',
    accentBg: 'bg-[#B5694B]',
    accentText: 'text-[#B5694B]',
    primaryBtn: 'bg-[#1C2320] text-[#F6F3EC] hover:bg-[#B5694B]',
    secondaryBtn: 'border border-[#1C2320]/25 text-[#1C2320] hover:bg-[#1C2320]/5',
    heading: 'font-cormorant',
    body: 'font-jakarta',
    radius: 'rounded-sm',
    input: 'bg-white border-[#D6CEBF] text-[#1C2320] focus:border-[#1C2320]',
  },
  nocturne: {
    bg: 'bg-[#0C1015]',
    card: 'bg-[#141A22]',
    cardActive: 'bg-[#1C2430] border-[#D6B278]',
    text: 'text-[#F3EFE6]',
    muted: 'text-[#96A0AE]',
    border: 'border-white/10',
    accentBg: 'bg-[#D6B278]',
    accentText: 'text-[#D6B278]',
    primaryBtn: 'bg-[#D6B278] text-[#0B0E11] hover:bg-[#E4C693] font-semibold',
    secondaryBtn: 'border border-white/15 text-[#F3EFE6] hover:bg-white/5',
    heading: 'font-bodoni',
    body: 'font-manrope',
    radius: 'rounded-xl',
    input: 'bg-[#0F141B] border-white/15 text-[#F3EFE6] focus:border-[#D6B278]',
  },
  solis: {
    bg: 'bg-[#FAF7F1]',
    card: 'bg-white',
    cardActive: 'bg-[#F0F6FF] border-[#1652A8]',
    text: 'text-[#132238]',
    muted: 'text-[#5C6B82]',
    border: 'border-[#E6DFD3]',
    accentBg: 'bg-[#1652A8]',
    accentText: 'text-[#1652A8]',
    primaryBtn: 'bg-[#1652A8] text-white hover:bg-[#0E3E85] rounded-full',
    secondaryBtn: 'border border-[#1652A8]/25 text-[#1652A8] hover:bg-[#1652A8]/5 rounded-full',
    heading: 'font-fraunces',
    body: 'font-dmsans',
    radius: 'rounded-2xl',
    input: 'bg-white border-[#DCD4C6] text-[#132238] focus:border-[#1652A8]',
  },
  archive: {
    bg: 'bg-[#ECEAE4]',
    card: 'bg-[#F4F2EC]',
    cardActive: 'bg-[#E1DED6] border-[#111111]',
    text: 'text-[#111111]',
    muted: 'text-[#57564F]',
    border: 'border-[#111111]/20',
    accentBg: 'bg-[#2F5D50]',
    accentText: 'text-[#2F5D50]',
    primaryBtn: 'bg-[#111111] text-[#ECEAE4] hover:bg-[#2F5D50]',
    secondaryBtn: 'border border-[#111111] text-[#111111] hover:bg-[#111111]/5',
    heading: 'font-instrument',
    body: 'font-space',
    radius: 'rounded-none',
    input: 'bg-[#F9F8F4] border-[#111111]/30 text-[#111111] focus:border-[#111111]',
  },
  villa: {
    bg: 'bg-[#F9F4EA]',
    card: 'bg-[#FFFDF8]',
    cardActive: 'bg-[#EFE8D8] border-[#18352B]',
    text: 'text-[#18352B]',
    muted: 'text-[#5E6D64]',
    border: 'border-[#D9CEB8]',
    accentBg: 'bg-[#18352B]',
    accentText: 'text-[#A9844F]',
    primaryBtn: 'bg-[#18352B] text-[#F9F4EA] hover:bg-[#A9844F]',
    secondaryBtn: 'border border-[#18352B]/30 text-[#18352B] hover:bg-[#18352B]/5',
    heading: 'font-cormorant',
    body: 'font-manrope',
    radius: 'rounded-sm',
    input: 'bg-white border-[#D9CEB8] text-[#18352B] focus:border-[#18352B]',
  },
  khora: {
    bg: 'bg-[#EDE3D5]',
    card: 'bg-[#F7F0E7]',
    cardActive: 'bg-[#E5D6C4] border-[#A84E2C]',
    text: 'text-[#2B211A]',
    muted: 'text-[#6E5C4F]',
    border: 'border-[#D8C8B4]',
    accentBg: 'bg-[#A84E2C]',
    accentText: 'text-[#A84E2C]',
    primaryBtn: 'bg-[#A84E2C] text-white hover:bg-[#2B211A] rounded-full',
    secondaryBtn: 'border border-[#2B211A]/25 text-[#2B211A] hover:bg-[#2B211A]/5 rounded-full',
    heading: 'font-fraunces',
    body: 'font-jakarta',
    radius: 'rounded-2xl',
    input: 'bg-[#FBF8F3] border-[#D8C8B4] text-[#2B211A] focus:border-[#A84E2C]',
  },
  studio: {
    bg: 'bg-[#F7F7F5]',
    card: 'bg-white',
    cardActive: 'bg-[#EFF6FB] border-[#0E6BA8]',
    text: 'text-[#0F1115]',
    muted: 'text-neutral-500',
    border: 'border-neutral-200',
    accentBg: 'bg-[#0E6BA8]',
    accentText: 'text-[#0E6BA8]',
    primaryBtn: 'bg-[#0F1115] text-white hover:bg-[#0E6BA8] rounded-xl',
    secondaryBtn: 'border border-neutral-300 text-[#0F1115] hover:bg-neutral-100 rounded-xl',
    heading: 'font-cormorant',
    body: 'font-space',
    radius: 'rounded-2xl',
    input: 'bg-white border-neutral-300 text-[#0F1115] focus:border-[#0E6BA8]',
  },
};

const STEPS = [
  { num: 1, label: 'Tarih & Misafir' },
  { num: 2, label: 'Oda & Plan' },
  { num: 3, label: 'Ekstralar' },
  { num: 4, label: 'Bilgiler & Ödeme' },
  { num: 5, label: 'Onay' },
] as const;

export const ReservationFlow: React.FC<ReservationFlowProps> = ({
  open,
  theme,
  prefill,
  onClose,
}) => {
  const s = THEME_CONFIG[theme];

  const today = useMemo(() => new Date(), []);
  const defaultCheckIn = useMemo(() => addDays(today, 14), [today]);
  const defaultCheckOut = useMemo(() => addDays(today, 17), [today]);

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomCount, setRoomCount] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS[0].id);
  const [ratePlanId, setRatePlanId] = useState<RatePlanId>('flexible');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Guest info
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [arrivalTime, setArrivalTime] = useState('14:00 - 16:00');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'hotel' | 'card'>('hotel');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8841');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('429');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [formError, setFormError] = useState('');
  const [bookingCode, setBookingCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  useEffect(() => {
    if (open) {
      if (prefill?.checkIn) setCheckIn(prefill.checkIn);
      if (prefill?.checkOut) setCheckOut(prefill.checkOut);
      if (prefill?.adults) setAdults(prefill.adults);
      if (prefill?.children !== undefined) setChildren(prefill.children);
      if (prefill?.roomId) setSelectedRoomId(prefill.roomId);
      setStep(prefill?.startStep || 1);
      setFormError('');
      setMobileSummaryOpen(false);
    }
  }, [open, prefill]);

  const nights = useMemo(() => diffNights(checkIn, checkOut), [checkIn, checkOut]);
  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0],
    [selectedRoomId]
  );
  const selectedRate = useMemo(
    () => RATE_PLANS.find((p) => p.id === ratePlanId) || RATE_PLANS[0],
    [ratePlanId]
  );

  const totalGuests = adults + children;

  const pricing = useMemo(() => {
    const nightlyRate = Math.round(selectedRoom.basePrice * selectedRate.multiplier) + selectedRate.nightlyExtra;
    const roomSubtotal = nightlyRate * nights * roomCount;

    const addOnsSubtotal = selectedAddOns.reduce((sum, id) => {
      const addon = ADD_ONS.find((a) => a.id === id);
      if (!addon) return sum;
      return sum + (addon.perPerson ? addon.price * totalGuests : addon.price);
    }, 0);

    const promoDiscount = promoApplied
      ? Math.round((roomSubtotal + addOnsSubtotal) * (HOTEL_INFO.promoDiscountPercent / 100))
      : 0;

    const subtotalAfterPromo = roomSubtotal + addOnsSubtotal - promoDiscount;
    const accommodationTax = Math.round(subtotalAfterPromo * 0.02);
    const grandTotal = subtotalAfterPromo + accommodationTax;

    return {
      nightlyRate,
      roomSubtotal,
      addOnsSubtotal,
      promoDiscount,
      accommodationTax,
      grandTotal,
    };
  }, [selectedRoom, selectedRate, nights, roomCount, selectedAddOns, totalGuests, promoApplied]);

  const applyPromo = () => {
    const clean = promoInput.trim().toUpperCase();
    if (clean === HOTEL_INFO.promoCode) {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError(`Geçersiz kod. Demo kodu: ${HOTEL_INFO.promoCode}`);
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmBooking = () => {
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setFormError('Lütfen ad soyad, e-posta ve telefon alanlarını doldurun.');
      return;
    }
    if (!acceptedTerms) {
      setFormError('Devam etmek için rezervasyon ve iptal koşullarını onaylayın.');
      return;
    }
    setFormError('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setBookingCode(`LMN-2026-${randomNum}`);
    setStep(5);
  };

  const applyPreset = (nightCount: number) => {
    const start = checkIn || defaultCheckIn;
    setCheckOut(addDays(new Date(start + 'T12:00:00'), nightCount));
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(bookingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[85] flex items-end md:items-center justify-center bg-black/75 backdrop-blur-md md:p-5"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 36 }}
          transition={{ type: 'spring', damping: 28, stiffness: 260 }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-6xl h-[96dvh] md:h-[90vh] flex flex-col overflow-hidden shadow-2xl border ${s.bg} ${s.text} ${s.border} ${s.body} ${
            theme === 'solis' ? 'rounded-t-3xl md:rounded-3xl' : theme === 'nocturne' ? 'rounded-t-2xl md:rounded-2xl' : ''
          }`}
        >
          {/* Top Header */}
          <div className={`px-4 md:px-8 py-4 border-b ${s.border} flex items-center justify-between gap-4 shrink-0`}>
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-9 h-9 flex items-center justify-center shrink-0 ${s.accentBg} text-white ${theme === 'solis' ? 'rounded-full' : ''}`}>
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className={`text-[10px] uppercase tracking-[0.2em] ${s.muted}`}>
                  {HOTEL_INFO.fullName} • Direkt Rezervasyon
                </p>
                <h2 className={`text-lg md:text-2xl font-medium truncate ${s.heading}`}>
                  {step === 5 ? 'Rezervasyonunuz Onaylandı' : 'Konaklamanızı Planlayın'}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className={`w-9 h-9 flex items-center justify-center border ${s.border} hover:opacity-70 transition cursor-pointer shrink-0 ${
                theme === 'solis' ? 'rounded-full' : ''
              }`}
              aria-label="Kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Stepper Bar */}
          <div className={`px-4 md:px-8 py-3 border-b ${s.border} overflow-x-auto no-scrollbar shrink-0`}>
            <div className="flex items-center gap-2 md:gap-3 pr-4 min-w-max">
              {STEPS.map((st, idx) => {
                const isActive = step === st.num;
                const isDone = step > st.num;
                const canClick = st.num < step && step !== 5;
                return (
                  <React.Fragment key={st.num}>
                    <button
                      disabled={!canClick}
                      onClick={() => canClick && setStep(st.num)}
                      className={`flex items-center gap-2 text-xs md:text-sm transition ${
                        canClick ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
                      } ${isActive ? 'font-semibold' : isDone ? 'opacity-90' : 'opacity-45'}`}
                    >
                      <span
                        className={`w-6 h-6 text-[11px] font-mono flex items-center justify-center border transition ${
                          theme === 'solis' ? 'rounded-full' : ''
                        } ${
                          isDone
                            ? `${s.accentBg} text-white border-transparent`
                            : isActive
                            ? `border-current font-bold`
                            : `${s.border}`
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : st.num}
                      </span>
                      <span>{st.label}</span>
                    </button>
                    {idx < STEPS.length - 1 && (
                      <div className={`w-6 md:w-10 h-px ${isDone ? s.accentBg : 'bg-current opacity-15'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Main Scrollable Content + Desktop Sidebar */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
            {/* Left Main Panel */}
            <div ref={scrollBodyRef} className="flex-1 overflow-y-auto p-4 md:p-8 pb-32 lg:pb-8">
              {/* STEP 1: DATES & GUESTS */}
              {step === 1 && (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h3 className={`text-2xl md:text-3xl font-medium ${s.heading}`}>
                      Geliş ve Ayrılış Tarihleri
                    </h3>
                    <p className={`text-sm mt-1 ${s.muted}`}>
                      En iyi direkt fiyat garantisi ve anında müsaitlik onayı.
                    </p>
                  </div>

                  {/* Quick duration pills */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Hafta Sonu (2 Gece)', n: 2 },
                      { label: 'Ada Kaçamağı (3 Gece)', n: 3 },
                      { label: 'Uzun Mola (5 Gece)', n: 5 },
                      { label: 'Haftalık Tatil (7 Gece)', n: 7 },
                    ].map((preset) => (
                      <button
                        key={preset.n}
                        onClick={() => applyPreset(preset.n)}
                        className={`px-3.5 py-2 text-xs font-medium border transition cursor-pointer ${
                          nights === preset.n ? s.cardActive : `${s.card} ${s.border}`
                        } ${theme === 'solis' ? 'rounded-full' : s.radius}`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {/* Date Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`p-4 border ${s.card} ${s.border} ${s.radius}`}>
                      <label className={`text-[11px] uppercase tracking-wider font-semibold block mb-2 ${s.muted}`}>
                        Giriş Tarihi (Check-in {HOTEL_INFO.checkIn})
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        min={addDays(today, 0)}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCheckIn(val);
                          if (val >= checkOut) {
                            setCheckOut(addDays(new Date(val + 'T12:00:00'), 2));
                          }
                        }}
                        className={`w-full px-3 py-2.5 text-sm border outline-none ${s.input} ${s.radius}`}
                      />
                      <p className={`text-xs mt-2 ${s.muted}`}>{formatDateTR(checkIn)}</p>
                    </div>

                    <div className={`p-4 border ${s.card} ${s.border} ${s.radius}`}>
                      <label className={`text-[11px] uppercase tracking-wider font-semibold block mb-2 ${s.muted}`}>
                        Çıkış Tarihi (Check-out {HOTEL_INFO.checkOut})
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        min={addDays(new Date(checkIn + 'T12:00:00'), 1)}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className={`w-full px-3 py-2.5 text-sm border outline-none ${s.input} ${s.radius}`}
                      />
                      <p className={`text-xs mt-2 ${s.muted}`}>
                        {formatDateTR(checkOut)} • <strong>{nights} Gece</strong>
                      </p>
                    </div>
                  </div>

                  {/* Guest Steppers */}
                  <div className={`p-5 border ${s.card} ${s.border} ${s.radius} space-y-4`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 opacity-70" />
                      <span className="text-sm font-semibold">Misafir & Oda Sayısı</span>
                    </div>

                    {[
                      { label: 'Yetişkin', sub: '13 yaş ve üzeri', value: adults, set: setAdults, min: 1, max: 6 },
                      { label: 'Çocuk', sub: '0–12 yaş (0–6 yaş ücretsiz)', value: children, set: setChildren, min: 0, max: 4 },
                      { label: 'Oda Sayısı', sub: 'Aynı tarihlerde', value: roomCount, set: setRoomCount, min: 1, max: 3 },
                    ].map((row) => (
                      <div key={row.label} className={`flex items-center justify-between py-2 border-b last:border-b-0 ${s.border}`}>
                        <div>
                          <p className="text-sm font-medium">{row.label}</p>
                          <p className={`text-xs ${s.muted}`}>{row.sub}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => row.set(Math.max(row.min, row.value - 1))}
                            className={`w-8 h-8 flex items-center justify-center border ${s.border} hover:opacity-70 transition cursor-pointer ${
                              theme === 'solis' ? 'rounded-full' : ''
                            }`}
                            aria-label={`${row.label} azalt`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center font-semibold text-sm">{row.value}</span>
                          <button
                            onClick={() => row.set(Math.min(row.max, row.value + 1))}
                            className={`w-8 h-8 flex items-center justify-center border ${s.border} hover:opacity-70 transition cursor-pointer ${
                              theme === 'solis' ? 'rounded-full' : ''
                            }`}
                            aria-label={`${row.label} artır`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo Code */}
                  <div className={`p-4 border ${s.card} ${s.border} ${s.radius}`}>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5" /> Promosyon Kodu
                      </label>
                      <button
                        onClick={() => {
                          setPromoInput(HOTEL_INFO.promoCode);
                          setPromoApplied(true);
                          setPromoError('');
                        }}
                        className={`text-xs underline cursor-pointer ${s.accentText}`}
                      >
                        Demo Kodu Uygula ({HOTEL_INFO.promoCode} • -%10)
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Örn: LIMNOS10"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className={`flex-1 px-3 py-2 text-sm border outline-none uppercase ${s.input} ${s.radius}`}
                      />
                      <button
                        onClick={applyPromo}
                        className={`px-4 py-2 text-xs font-semibold transition cursor-pointer ${s.secondaryBtn}`}
                      >
                        Uygula
                      </button>
                    </div>
                    {promoApplied && (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {HOTEL_INFO.promoCode} uygulandı — toplamda %{HOTEL_INFO.promoDiscountPercent} indirim!
                      </p>
                    )}
                    {promoError && <p className="text-xs text-rose-500 mt-2">{promoError}</p>}
                  </div>
                </div>
              )}

              {/* STEP 2: ROOM & RATE SELECTION */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h3 className={`text-2xl md:text-3xl font-medium ${s.heading}`}>
                        Müsait Odalar & Süitler
                      </h3>
                      <p className={`text-sm mt-1 ${s.muted}`}>
                        {nights} gece • {adults} yetişkin{children > 0 ? `, ${children} çocuk` : ''} için müsait seçenekler
                      </p>
                    </div>
                  </div>

                  {/* Rate Plan Selector */}
                  <div>
                    <p className={`text-xs uppercase tracking-widest font-semibold mb-2.5 ${s.muted}`}>
                      Konaklama & Fiyat Planı
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {RATE_PLANS.map((plan) => {
                        const active = ratePlanId === plan.id;
                        return (
                          <button
                            key={plan.id}
                            onClick={() => setRatePlanId(plan.id)}
                            className={`text-left p-3.5 border transition cursor-pointer ${s.radius} ${
                              active ? s.cardActive : `${s.card} ${s.border} hover:opacity-90`
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 ${s.accentBg} text-white ${theme === 'solis' ? 'rounded-full' : ''}`}>
                                {plan.tag}
                              </span>
                              {active && <Check className="w-4 h-4" />}
                            </div>
                            <p className="text-sm font-semibold mt-1.5">{plan.name}</p>
                            <p className={`text-xs mt-0.5 ${s.muted}`}>{plan.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Room Cards */}
                  <div className="space-y-4">
                    {ROOMS.map((room) => {
                      const active = selectedRoomId === room.id;
                      const roomNightly =
                        Math.round(room.basePrice * selectedRate.multiplier) + selectedRate.nightlyExtra;
                      const fitsGuests = room.maxGuests * roomCount >= totalGuests;

                      return (
                        <div
                          key={room.id}
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`border transition cursor-pointer overflow-hidden grid grid-cols-1 sm:grid-cols-12 ${s.radius} ${
                            active ? `${s.cardActive} ring-1 ring-current` : `${s.card} ${s.border} hover:opacity-95`
                          }`}
                        >
                          <div className="sm:col-span-4 relative h-44 sm:h-auto">
                            <img
                              src={room.coverImage}
                              alt={room.name}
                              className="w-full h-full object-cover"
                            />
                            {room.badge && (
                              <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold bg-black/75 text-white backdrop-blur-sm">
                                {room.badge}
                              </span>
                            )}
                          </div>

                          <div className="sm:col-span-8 p-4 md:p-5 flex flex-col justify-between gap-3">
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className={`text-[11px] uppercase tracking-wider ${s.muted}`}>
                                    {room.view} • {room.floor}
                                  </p>
                                  <h4 className={`text-xl font-medium mt-0.5 ${s.heading}`}>{room.name}</h4>
                                </div>
                                <span
                                  className={`text-xs px-2.5 py-1 border shrink-0 ${s.border} ${
                                    room.remaining <= 2 ? 'text-amber-600 font-semibold' : s.muted
                                  }`}
                                >
                                  Son {room.remaining} oda
                                </span>
                              </div>
                              <p className={`text-xs mt-2 leading-relaxed ${s.muted}`}>{room.description}</p>
                              <div className={`flex flex-wrap gap-3 mt-3 text-xs ${s.muted}`}>
                                <span className="inline-flex items-center gap-1">
                                  <Maximize2 className="w-3.5 h-3.5" /> {room.areaSqm} m²
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Users className="w-3.5 h-3.5" /> Maks. {room.maxGuests} kişi
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <BedDouble className="w-3.5 h-3.5" /> {room.bedType}
                                </span>
                              </div>
                              {!fitsGuests && (
                                <p className="text-[11px] text-amber-600 mt-2">
                                  Not: {totalGuests} misafir için oda sayısını artırmanız veya daha geniş bir süit seçmeniz önerilir.
                                </p>
                              )}
                            </div>

                            <div className={`pt-3 border-t ${s.border} flex items-center justify-between gap-3`}>
                              <div>
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-xl font-semibold">{formatTRY(roomNightly)}</span>
                                  <span className={`text-xs ${s.muted}`}>/ gece</span>
                                </div>
                                <p className={`text-[11px] ${s.muted}`}>
                                  {nights} gece toplam: {formatTRY(roomNightly * nights * roomCount)}
                                </p>
                              </div>

                              <span
                                className={`px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                                  active ? s.primaryBtn : s.secondaryBtn
                                }`}
                              >
                                {active ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" /> Seçildi
                                  </>
                                ) : (
                                  'Odayı Seç'
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: ADD-ONS */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className={`text-2xl md:text-3xl font-medium ${s.heading}`}>
                      Konaklamanızı Kişiselleştirin
                    </h3>
                    <p className={`text-sm mt-1 ${s.muted}`}>
                      Gökçeada deneyiminizi zenginleştirecek isteğe bağlı ayrıcalıklar.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ADD_ONS.map((addon) => {
                      const active = selectedAddOns.includes(addon.id);
                      const addonTotal = addon.perPerson ? addon.price * totalGuests : addon.price;
                      return (
                        <div
                          key={addon.id}
                          onClick={() => toggleAddOn(addon.id)}
                          className={`border transition cursor-pointer overflow-hidden flex flex-col ${s.radius} ${
                            active ? `${s.cardActive} ring-1 ring-current` : `${s.card} ${s.border}`
                          }`}
                        >
                          <div className="h-32 relative overflow-hidden">
                            <img src={addon.image} alt={addon.name} className="w-full h-full object-cover" />
                            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider bg-black/70 text-white">
                              {addon.tag}
                            </span>
                            <div
                              className={`absolute top-2.5 right-2.5 w-6 h-6 flex items-center justify-center border ${
                                theme === 'solis' ? 'rounded-full' : ''
                              } ${active ? `${s.accentBg} border-transparent text-white` : 'bg-black/40 border-white/50 text-white'}`}
                            >
                              {active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            </div>
                          </div>
                          <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-semibold text-sm">{addon.name}</h4>
                              <p className={`text-xs mt-1 leading-relaxed ${s.muted}`}>{addon.description}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-current/10 flex items-center justify-between">
                              <span className="font-semibold text-sm">{formatTRY(addonTotal)}</span>
                              <span className={`text-[11px] ${s.muted}`}>
                                {addon.perPerson ? `${formatTRY(addon.price)} × ${totalGuests} kişi` : 'Konaklama başına'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: GUEST DETAILS & PAYMENT */}
              {step === 4 && (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h3 className={`text-2xl md:text-3xl font-medium ${s.heading}`}>
                      Misafir Bilgileri & Ödeme Tercihi
                    </h3>
                    <p className={`text-sm mt-1 ${s.muted}`}>
                      Demo rezervasyon akışıdır — gerçek kart çekimi yapılmaz.
                    </p>
                  </div>

                  <div className={`p-5 border ${s.card} ${s.border} ${s.radius} space-y-4`}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold block mb-1.5">Ad Soyad *</label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Örn: Deniz Yılmaz"
                          className={`w-full px-3.5 py-2.5 text-sm border outline-none ${s.input} ${s.radius}`}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1.5">E-posta *</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ornek@eposta.com"
                          className={`w-full px-3.5 py-2.5 text-sm border outline-none ${s.input} ${s.radius}`}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1.5">Telefon *</label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+90 532 000 00 00"
                          className={`w-full px-3.5 py-2.5 text-sm border outline-none ${s.input} ${s.radius}`}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1.5">Tahmini Varış Saati</label>
                        <select
                          value={arrivalTime}
                          onChange={(e) => setArrivalTime(e.target.value)}
                          className={`w-full px-3.5 py-2.5 text-sm border outline-none ${s.input} ${s.radius}`}
                        >
                          <option>12:00 - 14:00 (Erken Giriş Talebi)</option>
                          <option>14:00 - 16:00</option>
                          <option>16:00 - 18:00</option>
                          <option>18:00 - 21:00</option>
                          <option>21:00 Sonrası (Geç Feribot)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold block mb-1.5">Özel İstekler (Opsiyonel)</label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Yüksek kat, bebek yatağı, glutensiz kahvaltı, balayı notu..."
                        className={`w-full px-3.5 py-2.5 text-sm border outline-none resize-none ${s.input} ${s.radius}`}
                      />
                    </div>
                  </div>

                  {/* Payment Preference */}
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-widest font-semibold opacity-70">Ödeme Yöntemi</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        onClick={() => setPaymentMethod('hotel')}
                        className={`p-4 border text-left transition cursor-pointer ${s.radius} ${
                          paymentMethod === 'hotel' ? s.cardActive : `${s.card} ${s.border}`
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Building2 className="w-5 h-5" />
                          {paymentMethod === 'hotel' && <Check className="w-4 h-4" />}
                        </div>
                        <p className="font-semibold text-sm mt-2">Otelde Ödeme</p>
                        <p className={`text-xs mt-0.5 ${s.muted}`}>Ön ödeme yok, girişte kart veya nakit</p>
                      </button>

                      <button
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 border text-left transition cursor-pointer ${s.radius} ${
                          paymentMethod === 'card' ? s.cardActive : `${s.card} ${s.border}`
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <CreditCard className="w-5 h-5" />
                          {paymentMethod === 'card' && <Check className="w-4 h-4" />}
                        </div>
                        <p className="font-semibold text-sm mt-2">Kredi Kartı (Demo Önizleme)</p>
                        <p className={`text-xs mt-0.5 ${s.muted}`}>256-bit SSL güvenli ödeme arayüzü</p>
                      </button>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className={`p-4 border ${s.card} ${s.border} ${s.radius} grid grid-cols-1 sm:grid-cols-12 gap-3`}>
                        <div className="sm:col-span-6">
                          <label className="text-[11px] uppercase tracking-wider block mb-1 opacity-70">Kart Numarası (Demo)</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className={`w-full px-3 py-2 text-sm font-mono border outline-none ${s.input} ${s.radius}`}
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="text-[11px] uppercase tracking-wider block mb-1 opacity-70">SKT</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className={`w-full px-3 py-2 text-sm font-mono border outline-none ${s.input} ${s.radius}`}
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="text-[11px] uppercase tracking-wider block mb-1 opacity-70">CVC</label>
                          <input
                            type="text"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className={`w-full px-3 py-2 text-sm font-mono border outline-none ${s.input} ${s.radius}`}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Terms */}
                  <label className="flex items-start gap-2.5 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 accent-current"
                    />
                    <span className={s.muted}>
                      Limnos Otel rezervasyon, ücretsiz iptal ve KVKK aydınlatma metnini okudum ve onaylıyorum. (Bu bir demo rezervasyondur.)
                    </span>
                  </label>

                  {formError && (
                    <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/30 text-rose-500">
                      {formError}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: CONFIRMATION VOUCHER */}
              {step === 5 && (
                <div className="max-w-2xl mx-auto space-y-6 py-2">
                  <div className="text-center space-y-3">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`w-16 h-16 mx-auto flex items-center justify-center ${s.accentBg} text-white rounded-full`}
                    >
                      <Check className="w-8 h-8" />
                    </motion.div>
                    <p className={`text-xs uppercase tracking-[0.25em] ${s.muted}`}>Dijital Rezervasyon Belgesi</p>
                    <h3 className={`text-3xl md:text-4xl font-medium ${s.heading}`}>
                      Gökçeada’da Görüşmek Üzere, {fullName.split(' ')[0]}!
                    </h3>
                    <p className={`text-sm ${s.muted}`}>
                      Ön onay belgeniz <strong>{email}</strong> adresine gönderildi (demo).
                    </p>
                  </div>

                  {/* Voucher Card */}
                  <div className={`border ${s.card} ${s.border} ${s.radius} overflow-hidden`}>
                    <div className={`p-4 md:p-5 border-b ${s.border} flex flex-wrap items-center justify-between gap-3`}>
                      <div>
                        <span className={`text-[11px] uppercase tracking-widest block ${s.muted}`}>
                          Rezervasyon Kodu
                        </span>
                        <span className="text-xl font-mono font-bold tracking-wider">{bookingCode}</span>
                      </div>
                      <button
                        onClick={handleCopyCode}
                        className={`px-3 py-1.5 text-xs inline-flex items-center gap-1.5 cursor-pointer ${s.secondaryBtn}`}
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Kopyalandı' : 'Kodu Kopyala'}
                      </button>
                    </div>

                    <div className="p-4 md:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5">
                      <div className="sm:col-span-4">
                        <img
                          src={selectedRoom.coverImage}
                          alt={selectedRoom.name}
                          className={`w-full h-36 object-cover ${s.radius}`}
                        />
                      </div>
                      <div className="sm:col-span-8 space-y-2 text-sm">
                        <h4 className={`text-xl font-medium ${s.heading}`}>{selectedRoom.name}</h4>
                        <p className={`text-xs ${s.muted}`}>{selectedRate.name}</p>
                        <div className={`grid grid-cols-2 gap-3 pt-2 text-xs border-t ${s.border}`}>
                          <div>
                            <span className={`block ${s.muted}`}>Giriş</span>
                            <strong>{formatDateTR(checkIn)}</strong>
                            <span className={`block ${s.muted}`}>{HOTEL_INFO.checkIn} sonrası</span>
                          </div>
                          <div>
                            <span className={`block ${s.muted}`}>Çıkış</span>
                            <strong>{formatDateTR(checkOut)}</strong>
                            <span className={`block ${s.muted}`}>{HOTEL_INFO.checkOut} öncesi</span>
                          </div>
                        </div>
                        <div className={`pt-2 border-t ${s.border} flex items-center justify-between`}>
                          <span className={`text-xs ${s.muted}`}>
                            {nights} Gece • {roomCount} Oda • {adults} Yetişkin{children > 0 ? `, ${children} Çocuk` : ''}
                          </span>
                          <span className="text-lg font-bold">{formatTRY(pricing.grandTotal)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => window.print()}
                      className={`px-5 py-3 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${s.secondaryBtn}`}
                    >
                      <Printer className="w-4 h-4" />
                      Belgeyi Yazdır / PDF
                    </button>
                    <button
                      onClick={onClose}
                      className={`px-6 py-3 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${s.primaryBtn}`}
                    >
                      Otel Sayfasına Dön
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Summary Sidebar */}
            {step !== 5 && (
              <aside className={`hidden lg:flex w-88 xl:w-96 border-l ${s.border} ${s.card} flex-col justify-between p-6 overflow-y-auto shrink-0`}>
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-70">
                      Rezervasyon Özeti
                    </h4>
                    <span className={`text-xs font-medium ${s.accentText}`}>{nights} Gece</span>
                  </div>

                  {/* Room Preview */}
                  <div className={`overflow-hidden border ${s.border} ${s.radius}`}>
                    <img
                      src={selectedRoom.coverImage}
                      alt={selectedRoom.name}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-3.5">
                      <p className={`text-base font-medium ${s.heading}`}>{selectedRoom.name}</p>
                      <p className={`text-xs mt-0.5 ${s.muted}`}>{selectedRate.name}</p>
                    </div>
                  </div>

                  {/* Dates & Guests */}
                  <div className={`space-y-2 text-xs py-3 border-y ${s.border}`}>
                    <div className="flex justify-between">
                      <span className={s.muted}>Giriş</span>
                      <span className="font-medium">{formatDateTR(checkIn)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={s.muted}>Çıkış</span>
                      <span className="font-medium">{formatDateTR(checkOut)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={s.muted}>Misafir / Oda</span>
                      <span className="font-medium">
                        {adults} Yetişkin{children > 0 ? `, ${children} Çocuk` : ''} • {roomCount} Oda
                      </span>
                    </div>
                  </div>

                  {/* Itemized Breakdown */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className={s.muted}>
                        {formatTRY(pricing.nightlyRate)} × {nights} gece{roomCount > 1 ? ` × ${roomCount} oda` : ''}
                      </span>
                      <span>{formatTRY(pricing.roomSubtotal)}</span>
                    </div>

                    {selectedAddOns.length > 0 && (
                      <div className="flex justify-between">
                        <span className={s.muted}>Ekstra Deneyimler ({selectedAddOns.length})</span>
                        <span>{formatTRY(pricing.addOnsSubtotal)}</span>
                      </div>
                    )}

                    {promoApplied && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                        <span>{HOTEL_INFO.promoCode} İndirimi (-%10)</span>
                        <span>-{formatTRY(pricing.promoDiscount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span className={s.muted}>Konaklama Vergisi (%2)</span>
                      <span>{formatTRY(pricing.accommodationTax)}</span>
                    </div>

                    <div className={`pt-3 mt-2 border-t ${s.border} flex items-baseline justify-between`}>
                      <span className="text-sm font-semibold">Genel Toplam</span>
                      <span className="text-2xl font-bold">{formatTRY(pricing.grandTotal)}</span>
                    </div>
                    <p className={`text-[11px] ${s.muted}`}>KDV ve organik Ege kahvaltısı dahildir.</p>
                  </div>

                  <div className={`p-3 border ${s.border} flex items-center gap-2 text-xs ${s.muted}`}>
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>En iyi direkt fiyat & ücretsiz iptal koruması</span>
                  </div>
                </div>

                {/* Desktop Nav Buttons */}
                <div className="pt-5 mt-5 border-t border-current/10 flex items-center gap-2.5">
                  {step > 1 && (
                    <button
                      onClick={() => setStep((step - 1) as 1 | 2 | 3 | 4)}
                      className={`px-4 py-3.5 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${s.secondaryBtn}`}
                    >
                      <ChevronLeft className="w-4 h-4" /> Geri
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (step < 4) setStep((step + 1) as 2 | 3 | 4);
                      else handleConfirmBooking();
                    }}
                    className={`flex-1 py-3.5 px-5 text-xs uppercase tracking-wider font-semibold inline-flex items-center justify-center gap-2 transition cursor-pointer ${s.primaryBtn}`}
                  >
                    {step === 1 && 'Odaları Gör'}
                    {step === 2 && 'Ekstraları Seç'}
                    {step === 3 && 'Bilgilere Geç'}
                    {step === 4 && 'Rezervasyonu Tamamla'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </aside>
            )}
          </div>

          {/* Mobile Sticky Bottom Folio & Action Bar */}
          {step !== 5 && (
            <div className={`lg:hidden border-t ${s.border} ${s.card} shrink-0 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]`}>
              {mobileSummaryOpen && (
                <div className={`px-4 py-3 border-b ${s.border} space-y-1.5 text-xs`}>
                  <div className="flex justify-between font-medium">
                    <span>{selectedRoom.name} ({nights} gece)</span>
                    <span>{formatTRY(pricing.roomSubtotal)}</span>
                  </div>
                  {selectedAddOns.length > 0 && (
                    <div className="flex justify-between">
                      <span className={s.muted}>Ekstralar ({selectedAddOns.length})</span>
                      <span>{formatTRY(pricing.addOnsSubtotal)}</span>
                    </div>
                  )}
                  {promoApplied && (
                    <div className="flex justify-between text-emerald-600">
                      <span>{HOTEL_INFO.promoCode} (-%10)</span>
                      <span>-{formatTRY(pricing.promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className={s.muted}>Vergi (%2)</span>
                    <span>{formatTRY(pricing.accommodationTax)}</span>
                  </div>
                </div>
              )}

              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <button
                  onClick={() => setMobileSummaryOpen((v) => !v)}
                  className="text-left flex items-center gap-2 cursor-pointer"
                >
                  <div>
                    <span className={`text-[10px] uppercase tracking-wider block ${s.muted}`}>
                      Toplam ({nights} Gece)
                    </span>
                    <span className="text-lg font-bold">{formatTRY(pricing.grandTotal)}</span>
                  </div>
                  {mobileSummaryOpen ? (
                    <ChevronDown className="w-4 h-4 opacity-60" />
                  ) : (
                    <ChevronUp className="w-4 h-4 opacity-60" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  {step > 1 && (
                    <button
                      onClick={() => setStep((step - 1) as 1 | 2 | 3 | 4)}
                      className={`p-3 text-xs font-semibold cursor-pointer ${s.secondaryBtn}`}
                      aria-label="Geri"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (step < 4) setStep((step + 1) as 2 | 3 | 4);
                      else handleConfirmBooking();
                    }}
                    className={`px-5 py-3 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${s.primaryBtn}`}
                  >
                    {step === 4 ? (
                      <>
                        <Sparkles className="w-3.5 h-3.5" /> Onayla
                      </>
                    ) : (
                      <>
                        Devam <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
