import React, { useState, useEffect, useCallback } from 'react';
import { ShowcaseHub } from './pages/ShowcaseHub';
import { AtelierDesign } from './designs/AtelierDesign';
import { NocturneDesign } from './designs/NocturneDesign';
import { SolisDesign } from './designs/SolisDesign';
import { ArchiveDesign } from './designs/ArchiveDesign';
import { VillaDesign } from './designs/VillaDesign';
import { KhoraDesign } from './designs/KhoraDesign';
import { StudioDesign } from './designs/StudioDesign';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function getNormalizedRoute(): string {
  const raw = window.location.pathname;
  const stripped = BASE && raw.startsWith(BASE) ? raw.slice(BASE.length) : raw;
  const clean = stripped.replace(/\/+$/, '') || '/';
  return clean.toLowerCase();
}

export function App() {
  const [route, setRoute] = useState<string>(() => getNormalizedRoute());

  useEffect(() => {
    const onPop = () => {
      setRoute(getNormalizedRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Limnos Otel Gökçeada — 7 Demo Tasarım Koleksiyonu',
      '/atelier': 'Atelier Limnos — Sessiz Lüks & Editoryal | Limnos Otel Gökçeada',
      '/nocturne': 'Limnos Nocturne — Sinematik Lüks | Limnos Otel Gökçeada',
      '/solis': 'Solis by Limnos — Güneşli Ege Resort | Limnos Otel Gökçeada',
      '/archive': 'Limnos Archive — Mimari Grid | Limnos Otel Gökçeada',
      '/villa': 'Villa Limnos — Akdeniz Malikanesi & Gündüz/Gece | Limnos Otel Gökçeada',
      '/khora': 'Khora Sanctuary — Biyofilik Sığınak & Karşılaştırma | Limnos Otel Gökçeada',
      '/studio': 'Limnos Studio — Mekansal Uygulama & Kat Planı | Limnos Otel Gökçeada',
    };
    document.title = titles[route] || titles['/'];
  }, [route]);

  const navigate = useCallback((path: string) => {
    const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
    const targetUrl = `${BASE}${normalized === '/' ? '/' : normalized}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  switch (route) {
    case '/atelier':
      return <AtelierDesign onNavigate={navigate} />;
    case '/nocturne':
      return <NocturneDesign onNavigate={navigate} />;
    case '/solis':
      return <SolisDesign onNavigate={navigate} />;
    case '/archive':
      return <ArchiveDesign onNavigate={navigate} />;
    case '/villa':
      return <VillaDesign onNavigate={navigate} />;
    case '/khora':
      return <KhoraDesign onNavigate={navigate} />;
    case '/studio':
      return <StudioDesign onNavigate={navigate} />;
    default:
      return <ShowcaseHub onNavigate={navigate} />;
  }
}

export default App;
