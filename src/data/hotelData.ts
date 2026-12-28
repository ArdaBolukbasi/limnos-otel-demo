const BASE = import.meta.env.BASE_URL || '/';
export const img = (filename: string) => `${BASE}images/${filename}`;

export type DesignTheme =
  | 'atelier'
  | 'nocturne'
  | 'solis'
  | 'archive'
  | 'villa'
  | 'khora'
  | 'studio';

export interface Room {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  areaSqm: number;
  maxGuests: number;
  bedType: string;
  view: string;
  floor: string;
  basePrice: number;
  remaining: number;
  badge?: string;
  coverImage: string;
  images: string[];
  amenities: string[];
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  perPerson?: boolean;
  tag: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'Mimari & Taş Doku' | 'Havuz & Teras' | 'Odalar & Balkon' | 'Gün Batımı & Ada';
  aspect?: 'wide' | 'tall' | 'square';
}

export interface DesignMeta {
  id: DesignTheme;
  path: string;
  number: string;
  name: string;
  tagline: string;
  styleLabel: string;
  description: string;
  heroImage: string;
  palette: string[];
  fonts: string;
  highlights: string[];
}

export const HOTEL_INFO = {
  name: 'Limnos Otel',
  fullName: 'Limnos Otel Gökçeada',
  location: 'Kaleköy Mevkii, Gökçeada, Çanakkale',
  coordinates: "40°13'48\"N 25°53'42\"E",
  phone: '+90 (286) 887 40 12',
  whatsapp: '+90 532 887 40 12',
  email: 'rezervasyon@limnosotel.demo',
  instagram: '@gokceadalimnosotel',
  checkIn: '14:00',
  checkOut: '11:30',
  rating: '4.9',
  reviewCount: 248,
  logo: img('logo.png'),
  promoCode: 'LIMNOS10',
  promoDiscountPercent: 10,
};

export const ROOMS: Room[] = [
  {
    id: 'aegean-deluxe',
    code: 'RM-01',
    name: 'Ege Deniz Manzaralı Deluxe',
    subtitle: 'Fransız balkonundan kesintisiz ada ve deniz ufku',
    description:
      'Gökçeada taş mimarisinin serinliğini ahşap tavan vantilatörü ve keten dokularla buluşturan, doğrudan Ege Denizi ve havuz manzarasına açılan ferah çift kişilik oda.',
    areaSqm: 28,
    maxGuests: 2,
    bedType: '1 King Yatak (180×200)',
    view: 'Panoramik Deniz & Havuz',
    floor: 'Üst Kat',
    basePrice: 6400,
    remaining: 3,
    badge: 'En Çok Tercih Edilen',
    coverImage: img('p23.jpg'),
    images: [img('p23.jpg'), img('p19.jpg'), img('p11.jpg'), img('p10.jpg')],
    amenities: [
      'Özel Deniz Manzaralı Balkon',
      'Organik Ege Kahvaltısı Dahil',
      'Klima & Ahşap Tavan Vantilatörü',
      'Yağmur Duşlu Mermer Banyo',
      'Yüksek Hızlı Fiber Wi-Fi',
      'Nespresso & Bitki Çayı Köşesi',
      'Doğal Zeytinyağlı Buklet Seti',
    ],
  },
  {
    id: 'garden-stone',
    code: 'RM-02',
    name: 'Taş Bahçe & Avlu Odası',
    subtitle: 'Palmiye gölgesi ve taş avluya doğrudan açılan huzur',
    description:
      'Zemin katta, doğal taş duvarların serinliğinde konumlanan ve yeşillikler içindeki bahçe ile havuz terasına birkaç adım mesafede sakin bir konaklama deneyimi.',
    areaSqm: 30,
    maxGuests: 3,
    bedType: '1 King + 1 Tekli Sedir',
    view: 'Bahçe & Taş Avlu',
    floor: 'Bahçe Katı',
    basePrice: 5800,
    remaining: 4,
    coverImage: img('p15.jpg'),
    images: [img('p15.jpg'), img('p17.jpg'), img('p09.jpg'), img('p10.jpg')],
    amenities: [
      'Bahçe ve Havuza Doğrudan Erişim',
      'Organik Ege Kahvaltısı Dahil',
      'Doğal Taş Duvar İzolasyonu',
      'Klima & Ahşap Tavan Vantilatörü',
      'Mini Bar & Yerel İkramlar',
      'Mermer Banyo & Pamuklu Bornoz',
    ],
  },
  {
    id: 'panoramic-corner-suite',
    code: 'RM-03',
    name: 'Limnos Panoramik Köşe Süit',
    subtitle: 'Geniş oturma alanı ve çift cepheli ada manzarası',
    description:
      'Çift cepheli doğal ışık alan köşe konumu, konforlu oturma grubu ve gün batımını izleyebileceğiniz ferah balkonuyla uzun ada konaklamaları için tasarlandı.',
    areaSqm: 44,
    maxGuests: 3,
    bedType: '1 King Yatak + L Oturma Alanı',
    view: '180° Deniz & Ada Tepeleri',
    floor: '2. Kat Köşe',
    basePrice: 8900,
    remaining: 2,
    badge: 'Son 2 Süit',
    coverImage: img('p01.jpg'),
    images: [img('p01.jpg'), img('p26.jpg'), img('p21.jpg'), img('p10.jpg')],
    amenities: [
      'Ayrı Oturma Köşesi & Çalışma Alanı',
      '180° Panoramik Deniz Balkonu',
      'Organik Ege Kahvaltısı Dahil',
      'Girişte Gökçeada Şarabı İkramı',
      'Akıllı TV & Bluetooth Hoparlör',
      'Özel Mermer Banyo & Çift Lavabo',
    ],
  },
  {
    id: 'sunset-honeymoon-suite',
    code: 'RM-04',
    name: 'Gün Batımı Balayı Süiti',
    subtitle: 'Ege’nin en özel gün batımına bakan romantik sığınak',
    description:
      'Gökçeada’nın altın saatlerini özel terasınızdan izleyebileceğiniz, yüksek tavanlı, zarif aydınlatmalı ve çiftlere özel ayrıcalıklarla donatılmış imza süit.',
    areaSqm: 48,
    maxGuests: 2,
    bedType: '1 Ekstra Büyük King Yatak',
    view: 'Kesintisiz Gün Batımı & Deniz',
    floor: 'Çatı Teras Katı',
    basePrice: 10200,
    remaining: 1,
    badge: 'İmza Süit',
    coverImage: img('p26.jpg'),
    images: [img('p26.jpg'), img('hero-4.jpg'), img('p04.jpg'), img('p19.jpg')],
    amenities: [
      'Özel Gün Batımı Seyir Balkonu',
      'Odaya Servis Kahvaltı Ayrıcalığı',
      'Hoş Geldiniz Şampanya & Meyve Tabağı',
      '13:00’e Kadar Ücretsiz Geç Çıkış',
      'Keten Nevresim & Kaz Tüyü Yastık Menüsü',
      'Yüksek Hızlı Wi-Fi & Espresso Bar',
    ],
  },
  {
    id: 'family-stone-villa',
    code: 'RM-05',
    name: 'Aile Taş Villa Dubleks',
    subtitle: 'İki bağımsız yatak odası ve özel bahçe keyfi',
    description:
      'Aileler veya arkadaş grupları için tasarlanmış, iki ayrı yatak odası, geniş ortak balkon ve havuz terasına doğrudan bağlantılı taş mimarili dubleks yaşam alanı.',
    areaSqm: 64,
    maxGuests: 4,
    bedType: '1 King + 2 Tek Kişilik Yatak',
    view: 'Deniz, Havuz & Bahçe',
    floor: 'Dubleks Taş Blok',
    basePrice: 13500,
    remaining: 2,
    badge: 'Aileler İçin',
    coverImage: img('p14.jpg'),
    images: [img('p14.jpg'), img('p01.jpg'), img('p23.jpg'), img('p11.jpg')],
    amenities: [
      '2 Ayrı Yatak Odası & Geniş Balkon',
      '4 Kişiye Kadar Ege Kahvaltısı Dahil',
      'Özel Havuz Şezlong Rezervasyonu',
      'Bebek Yatağı & Mama Sandalyesi Desteği',
      'Çift Klima & Ahşap Vantilatör',
      'Ücretsiz Özel Otopark',
    ],
  },
];

export const ADD_ONS: AddOn[] = [
  {
    id: 'ferry-transfer',
    name: 'Kuzu Limanı VIP Karşılama & Transfer',
    description: 'Feribot saatinize göre özel araçla iskeleden otele gidiş-dönüş konforlu ulaşım.',
    price: 1400,
    tag: 'Ulaşım',
    image: img('p20.jpg'),
  },
  {
    id: 'sunset-wine',
    name: 'Gün Batımı Avlu Şarap & Ada Peynir Tabağı',
    description: 'Gökçeada yerel bağlarından seçki şarap ve taş fırın ekşi mayalı eşlikçiler.',
    price: 1850,
    tag: 'Gastronomi',
    image: img('hero-4.jpg'),
  },
  {
    id: 'honeymoon-setup',
    name: 'Kutlama & Balayı Oda Süslemesi',
    description: 'Taze ada çiçekleri, soğutulmuş köpüklü şarap ve el yapımı badem kurabiyeleri.',
    price: 2400,
    tag: 'Özel Anlar',
    image: img('p23.jpg'),
  },
  {
    id: 'late-checkout',
    name: 'Geç Çıkış Garantisi (15:00)',
    description: 'Son gününüzde havuzun ve adanın tadını acele etmeden çıkarın.',
    price: 1200,
    tag: 'Konfor',
    image: img('p03.jpg'),
  },
  {
    id: 'boat-tour',
    name: 'Gizli Koylar & Sualtı Milli Parkı Tekne Turu',
    description: 'Yıldızkoy, Mavi Koy ve Laz Koyu rotasında tam gün öğle yemekli butik tekne.',
    price: 2200,
    perPerson: true,
    tag: 'Deneyim',
    image: img('hero-1.jpg'),
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', src: img('hero-2.jpg'), title: 'Gece Işıklarıyla Taş Bloklar', category: 'Gün Batımı & Ada', aspect: 'wide' },
  { id: 'g2', src: img('hero-1.jpg'), title: 'Teraslardan Ege Kıyılarına Bakış', category: 'Gün Batımı & Ada', aspect: 'wide' },
  { id: 'g3', src: img('cta-1.jpg'), title: 'Limnos Otel Kuş Bakışı Mimari', category: 'Mimari & Taş Doku', aspect: 'wide' },
  { id: 'g4', src: img('hero-4.jpg'), title: 'Palmiyeler Arasından Gün Batımı', category: 'Gün Batımı & Ada', aspect: 'square' },
  { id: 'g5', src: img('p20.jpg'), title: 'Taş Teraslar ve Üç Katlı Mimari', category: 'Mimari & Taş Doku', aspect: 'wide' },
  { id: 'g6', src: img('p23.jpg'), title: 'Deniz Manzaralı Deluxe Oda', category: 'Odalar & Balkon', aspect: 'wide' },
  { id: 'g7', src: img('p03.jpg'), title: 'Turkuaz Havuz ve Mavi Gökyüzü', category: 'Havuz & Teras', aspect: 'wide' },
  { id: 'g8', src: img('p22.jpg'), title: 'İki Taş Bina Arasından Ufuk', category: 'Mimari & Taş Doku', aspect: 'wide' },
  { id: 'g9', src: img('p19.jpg'), title: 'Balkon Kapısından Ege Denizi', category: 'Odalar & Balkon', aspect: 'wide' },
  { id: 'g10', src: img('p06.jpg'), title: 'Palmiye Gölgesinde Havuz Terası', category: 'Havuz & Teras', aspect: 'wide' },
  { id: 'g11', src: img('p01.jpg'), title: 'Limnos Panoramik Köşe Süit', category: 'Odalar & Balkon', aspect: 'wide' },
  { id: 'g12', src: img('p11.jpg'), title: 'Üst Kat Balkondan Sahil Panoraması', category: 'Odalar & Balkon', aspect: 'wide' },
  { id: 'g13', src: img('p05.jpg'), title: 'Ada Papatyaları ve Taş Geçit', category: 'Mimari & Taş Doku', aspect: 'tall' },
  { id: 'g14', src: img('p25.jpg'), title: 'Havuz Başından Taş Cepheler', category: 'Havuz & Teras', aspect: 'wide' },
  { id: 'g15', src: img('p26.jpg'), title: 'Gün Batımı Süit İç Mekan', category: 'Odalar & Balkon', aspect: 'wide' },
  { id: 'g16', src: img('p18.jpg'), title: 'Papatyalar ve Havuz Manzarası', category: 'Havuz & Teras', aspect: 'wide' },
  { id: 'g17', src: img('p24.jpg'), title: 'Simetrik Taş Duvar Koridoru', category: 'Mimari & Taş Doku', aspect: 'wide' },
  { id: 'g18', src: img('p10.jpg'), title: 'Doğal Mermer Banyo Detayı', category: 'Odalar & Balkon', aspect: 'wide' },
  { id: 'g19', src: img('p07.jpg'), title: 'Güneşlenme Terası ve Sonsuzluk Hissi', category: 'Havuz & Teras', aspect: 'wide' },
  { id: 'g20', src: img('p08.jpg'), title: 'Taş Avlu ve Demir Köprü Detayı', category: 'Mimari & Taş Doku', aspect: 'wide' },
  { id: 'g21', src: img('p14.jpg'), title: 'Yeşil Bahçe İçinde Taş Villa', category: 'Mimari & Taş Doku', aspect: 'wide' },
  { id: 'g22', src: img('hero-3.jpg'), title: 'Havuz, Kiremit Çatı ve Kuzey Ege', category: 'Havuz & Teras', aspect: 'square' },
];

export const ISLAND_DISTANCES = [
  { place: 'Yıldızkoy Sualtı Milli Parkı', time: '4 dk', distance: '1.8 km', note: 'Şnorkel & kristal sular' },
  { place: 'Kaleköy Limanı & Gün Batımı', time: '5 dk', distance: '2.2 km', note: 'Sahil restoranları' },
  { place: 'Zeytinliköy Dibek Kahvesi', time: '8 dk', distance: '4.5 km', note: 'Tarihi Rum köyü' },
  { place: 'Aydıncık & Kefaloz Plajı', time: '16 dk', distance: '12 km', note: 'Kitesurf & altın kum' },
  { place: 'Kuzu Limanı Feribot İskelesi', time: '14 dk', distance: '9.6 km', note: 'Ana kara bağlantısı' },
];

export const DAILY_RHYTHM = [
  { time: '08:30', title: 'Taş Avluda Ege Kahvaltısı', desc: 'Gökçeada keçi peyniri, kekik balı, sıcak pişi ve bahçeden taze domateslerle uzun bir sabah.' },
  { time: '12:30', title: 'Havuz & Deniz Serinliği', desc: 'Palmiyelerin gölgesinde turkuaz havuz keyfi ya da 4 dakikalık mesafedeki Yıldızkoy’da yüzme.' },
  { time: '17:30', title: 'Zeytinliköy & Ada Keşfi', desc: 'Tarihi taş sokaklarda sakızlı muhallebi ve dibek kahvesi eşliğinde yavaş ada ritmi.' },
  { time: '19:45', title: 'Altın Saat & Terasta Kadeh', desc: 'Kuzey Ege’ye batan güneşle birlikte yerel bağ şarapları ve hafif ada mezeleri.' },
];

export const GUEST_REVIEWS = [
  {
    name: 'Selin & Mert Karahan',
    stay: 'Gün Batımı Balayı Süiti • Ağustos',
    quote: 'Sabah balkon kapısını açtığınızda doğrudan Ege mavisine uyanmak inanılmaz. Taş mimarinin serinliği ve kahvaltıdaki ev yapımı reçeller tatilin en güzel anıydı.',
    rating: 5,
  },
  {
    name: 'Caner Yılmaz',
    stay: 'Limnos Panoramik Köşe Süit • Temmuz',
    quote: 'Havuzun konumu adaya hakim, kalabalıktan tamamen uzak ama Kaleköy’e 5 dakika. Akşam taş binaların ışıklandırması büyüleyici.',
    rating: 5,
  },
  {
    name: 'Dr. Defne Aksoy',
    stay: 'Ege Deniz Manzaralı Deluxe • Eylül',
    quote: 'Temizlik, sessizlik ve mimari bütünlük açısından Gökçeada’da kaldığım en zarif butik otel. Tekrar gelmek için şimdiden rezervasyon planlıyoruz.',
    rating: 5,
  },
];

export const DESIGNS: DesignMeta[] = [
  {
    id: 'atelier',
    path: '/atelier',
    number: '01',
    name: 'Atelier Limnos',
    tagline: 'Sessiz Lüks & Editoryal Dergi Estetiği',
    styleLabel: 'Quiet Luxury • Kinfolk / Aman',
    description:
      'Kireç taşı tonları, zarif serif tipografi, ince mimari çizgiler ve yüksek editoryal boşluk kullanımıyla dingin, prestijli bir ada manifestosu.',
    heroImage: img('p20.jpg'),
    palette: ['#F6F3EC', '#1C2320', '#B5694B', '#DDD5C7'],
    fonts: 'Cormorant Garamond + Plus Jakarta Sans',
    highlights: [
      'Ken Burns sinematik hero & bölüm indeksleri',
      'Asimetrik mimari oda kataloğu',
      'Alt yüzen mobil rezervasyon kapsülü',
      'Kireç taşı dokulu editoryal rezervasyon akışı',
    ],
  },
  {
    id: 'nocturne',
    path: '/nocturne',
    number: '02',
    name: 'Limnos Nocturne',
    tagline: 'Karanlık Sinematik Lüks & Gece Işıltısı',
    styleLabel: 'Cinematic Luxury • Edition / Six Senses',
    description:
      'Volkanik obsidyen zemin, şampanya altını vurgular, interaktif gece-gündüz film şeridi ve lüks mobil uygulama hissi veren alt navigasyon barı.',
    heroImage: img('hero-2.jpg'),
    palette: ['#0B0E11', '#D6B278', '#171C22', '#F3EFE6'],
    fonts: 'Bodoni Moda + Manrope',
    highlights: [
      'Tam ekran sinematik gece & gün batımı slaytları',
      'İnteraktif deneyim akordeonu & anlık görsel geçişi',
      'Uygulama tarzı cam efektli mobil alt sekme barı',
      'Obsidyen & altın VIP rezervasyon deneyimi',
    ],
  },
  {
    id: 'solis',
    path: '/solis',
    number: '03',
    name: 'Solis by Limnos',
    tagline: 'Güneşli Ege Resort & Akdeniz Kemerleri',
    styleLabel: 'Mediterranean Resort • Casa Cook / Cycladic',
    description:
      'Ege kobalt mavisi, güneş sarısı, kemerli organik fotoğraf çerçeveleri, anlık Gökçeada hava/deniz widget’ı ve hero içi hızlı arama barı.',
    heroImage: img('hero-1.jpg'),
    palette: ['#FFFFFF', '#1652A8', '#E09132', '#FAF6EE'],
    fonts: 'Fraunces + DM Sans',
    highlights: [
      'Hero içinde anında tarih/misafir seçimi & fiyatlama',
      'Canlı ada hava durumu, deniz sıcaklığı & rüzgar kartı',
      'Günün akışı zaman çizelgesi & kategori filtreli galeri',
      'Ferah kobalt mavi adım adım rezervasyon sihirbazı',
    ],
  },
  {
    id: 'archive',
    path: '/archive',
    number: '04',
    name: 'Limnos Archive',
    tagline: 'İsviçre Mimari Grid & İnteraktif Split-Screen',
    styleLabel: 'Architectural Minimal • Design Hotels / Aesop',
    description:
      'Bölünmüş ekran mimari hero, koordinat telemetrisi, interaktif tıklanabilir oda matrisi, canlı fiyat simülatörü ve monospaced teknik estetik.',
    heroImage: img('p22.jpg'),
    palette: ['#ECEAE4', '#111111', '#2F5D50', '#D4D0C7'],
    fonts: 'Space Grotesk + Instrument Serif + JetBrains Mono',
    highlights: [
      'Bölünmüş ekran etkileşimli fotoğraf destesi',
      'Genişleyebilir mimari oda indeksi & plan verileri',
      'Sayfa içi anlık konaklama maliyet hesaplayıcı',
      'Yüksek kontrastlı İsviçre tipi checkout terminali',
    ],
  },
  {
    id: 'villa',
    path: '/villa',
    number: '05',
    name: 'Villa Limnos',
    tagline: 'Klasik Akdeniz Malikanesi • Gündüz/Gece & İnteraktif Harita',
    styleLabel: 'Heritage Estate • Passalacqua / Belmond',
    description:
      'Selvi yeşili ve parşömen zarafeti; sürüklenebilir Gündüz↔Gece mimari karşılaştırma slider’ı, tıklanabilir Gökçeada keşif haritası ve canlı fiyatlı takvim.',
    heroImage: img('p14.jpg'),
    palette: ['#F9F4EA', '#18352B', '#A9844F', '#DAE7EC'],
    fonts: 'Cormorant Garamond + Bodoni Moda + Manrope',
    highlights: [
      'Sürüklenebilir Gündüz ↔ Gece otel atmosfer slider’ı',
      'Tıklanabilir pinli interaktif Gökçeada keşif haritası',
      'Her günde gecelik fiyat gösteren canlı takvim',
      'Selvi yeşili malikane rezervasyon & mobil dock',
    ],
  },
  {
    id: 'khora',
    path: '/khora',
    number: '06',
    name: 'Khora Sanctuary',
    tagline: 'Biyofilik Toprak Sığınak • Rota Eşleştirici & Oda Karşılaştırma',
    styleLabel: 'Biophilic Sanctuary • Habitas / Scorpios',
    description:
      'Pişmiş toprak ve traverten dokular, ruh haline göre 3 günlük tatil & süit öneren concierge, Booking/OTA fiyat kıyaslama ve yan yana oda karşılaştırma matrisi.',
    heroImage: img('hero-4.jpg'),
    palette: ['#EDE3D5', '#2B211A', '#A84E2C', '#5D6B54'],
    fonts: 'Fraunces + Instrument Serif + Plus Jakarta Sans',
    highlights: [
      'Ruh haline göre süit + 3 günlük Gökçeada rota eşleştirici',
      'Direkt vs OTA şeffaf fiyat & vergi dahil geçişi',
      'Favori listesi ve yan yana 3 oda karşılaştırma matrisi',
      'Toprak tonlu mobil story akışı & alt çekmece',
    ],
  },
  {
    id: 'studio',
    path: '/studio',
    number: '07',
    name: 'Limnos Studio',
    tagline: 'Mekansal Uygulama Arayüzü • Kat Planı & Esnek Fiyat Matrisi',
    styleLabel: 'Spatial App-First • Awwwards SOTD / Luxe OS',
    description:
      'Klasik dikey site yerine sol sabit navigasyonlu mekansal uygulama deneyimi; her odada SVG mimari kat planı, ±3 gün en ucuz tarih matrisi ve interaktif harita.',
    heroImage: img('p03.jpg'),
    palette: ['#F7F7F5', '#0F1115', '#0E6BA8', '#E5E2D9'],
    fonts: 'Space Grotesk + Cormorant Garamond + JetBrains Mono',
    highlights: [
      'Sabit sol navigasyonlu mekansal masaüstü uygulama düzeni',
      'Odalar arası fotoğraf + balkon + mimari SVG kat planı geçişi',
      '±3 gün esnek tarih & en avantajlı fiyat matrisi',
      'iOS uygulama hissiyatlı dokunmatik mobil arayüz',
    ],
  },
];

export function formatTRY(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(amount);
}
