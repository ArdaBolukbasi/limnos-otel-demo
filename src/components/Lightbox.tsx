import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GalleryItem } from '../data/hotelData';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {currentIndex !== null && items[currentIndex] && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
          onClick={onClose}
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between text-white/80 mb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs tracking-widest uppercase px-2.5 py-1 rounded-full bg-white/10">
                {items[currentIndex].category}
              </span>
              <span className="text-sm font-medium text-white">
                {items[currentIndex].title}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-white/60">
                {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          <div
            className="relative w-full max-w-5xl flex-1 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              className="absolute left-2 md:-left-14 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition cursor-pointer"
              aria-label="Önceki"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.img
              key={items[currentIndex].id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              src={items[currentIndex].src}
              alt={items[currentIndex].title}
              className="max-h-[76vh] max-w-full object-contain rounded-lg shadow-2xl"
            />

            <button
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              className="absolute right-2 md:-right-14 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition cursor-pointer"
              aria-label="Sonraki"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="mt-4 flex gap-2 overflow-x-auto max-w-4xl py-1 no-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onNavigate(idx)}
                className={`w-14 h-10 rounded overflow-hidden shrink-0 transition cursor-pointer border-2 ${
                  idx === currentIndex
                    ? 'border-white opacity-100 scale-105'
                    : 'border-transparent opacity-45 hover:opacity-80'
                }`}
              >
                <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
