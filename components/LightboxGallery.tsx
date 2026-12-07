'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { safeAssetSrc } from '@/lib/utils';

export interface GalleryItem {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxGalleryProps {
  items: GalleryItem[];
}

export default function LightboxGallery({ items }: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length]);

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length]);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, handleClose, handleNext, handlePrev]);

  return (
    <div>
      {/* Thumbnail Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <button
            key={item.src + index}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={item.title}
            className="text-start group relative cursor-pointer overflow-hidden rounded bg-[#1c1c1c] border border-white/5 aspect-4/3 transition-all duration-300 hover:border-[#fab207]/60 hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fab207]"
          >
            <img
              src={safeAssetSrc(item.src)}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
              <div className="w-10 h-10 rounded-full bg-[#fab207] text-[#18191b] flex items-center justify-center mb-3 shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <ZoomIn className="w-5 h-5" />
              </div>
              <h4 className="text-white text-sm font-semibold mb-1 line-clamp-2">
                {item.title}
              </h4>
              {item.subtitle && (
                <p className="text-xs text-[#fab207] font-medium">{item.subtitle}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-10 select-none backdrop-blur-md"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-[#fab207] text-white hover:text-[#18191b] flex items-center justify-center transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Image"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#fab207] text-white hover:text-[#18191b] flex items-center justify-center transition-colors z-50"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Navigation Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Image"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#fab207] text-white hover:text-[#18191b] flex items-center justify-center transition-colors z-50"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          {/* Main Active Image & Caption */}
          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={safeAssetSrc(items[activeIndex].src)}
              alt={items[activeIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded shadow-2xl border border-white/10"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-base sm:text-lg font-bold">
                {items[activeIndex].title}
              </h3>
              {items[activeIndex].subtitle && (
                <p className="text-xs sm:text-sm text-[#fab207] mt-1">
                  {items[activeIndex].subtitle}
                </p>
              )}
              <span className="text-xs text-gray-500 mt-2 block font-mono">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
