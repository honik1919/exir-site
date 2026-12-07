'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

export interface HeroSliderProps {
  lang?: 'fa' | 'en' | 'tr' | 'ru' | 'ar';
}

const SLIDER_TEXTS = {
  fa: {
    subtitle: 'بهره برداری سالیانه بیش از 200000 تن از تقطیر و تولید',
    title: 'هیدروکربن های سنگین و سبک',
    labText: 'مرجع انجام انواع آزمون بر اساس استاندارهای ملی و بین المللی',
    prevLabel: 'اسلاید قبلی',
    nextLabel: 'اسلاید بعدی',
  },
  en: {
    subtitle: 'Annual operation of more than 200,000 tons of distillation and production',
    title: 'Heavy and Light Hydrocarbons',
    labText: 'Reference laboratory conducting tests according to national and international standards',
    prevLabel: 'Previous Slide',
    nextLabel: 'Next Slide',
  },
  tr: {
    subtitle: '200.000 tondan fazla damıtma ve üretim ile yıllık operasyon',
    title: 'Ağır ve Hafif Hidrokarbonlar',
    labText: 'Ulusal ve uluslararası standartlara göre testler gerçekleştiren referans laboratuvarı',
    prevLabel: 'Önceki Slayt',
    nextLabel: 'Sonraki Slayt',
  },
  ru: {
    subtitle: 'Ежегодная эксплуатация более 200 000 тонн дистилляции и производства',
    title: 'Тяжелые и легкие углеводороды',
    labText: 'Опорная лаборатория, проводящая испытания в соответствии с национальными и международными стандартами',
    prevLabel: 'Предыдущий слайд',
    nextLabel: 'Следующий слайд',
  },
  ar: {
    subtitle: 'تشغيل سنوي لأكثر من 200000 طن من التقطير والإنتاج',
    title: 'الهيدروكربونات الثقيلة والخفيفة',
    labText: 'مختبر مرجعي لإجراء الاختبارات وفقاً للمعايیر الوطنية والدولية',
    prevLabel: 'الشريحة السابقة',
    nextLabel: 'الشريحة التالية',
  },
};

const SLIDES = [
  { id: 1, image: '/slider-assets/slide1.jpg', hasText: true, type: 'hero' },
  { id: 2, image: '/slider-assets/slide2.jpg', hasText: false, type: 'image' },
  { id: 3, image: '/slider-assets/slide3.jpg', hasText: true, type: 'lab' },
  { id: 4, image: '/slider-assets/slide4.jpg', hasText: false, type: 'image' },
  { id: 5, image: '/slider-assets/slide5.png', hasText: false, type: 'image' },
  { id: 6, image: '/slider-assets/slide6.jpg', hasText: true, type: 'hero' },
];

export default function HeroSlider({ lang = 'fa' }: HeroSliderProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sliderRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const texts = SLIDER_TEXTS[lang] || SLIDER_TEXTS.fa;

  const changeSlide = useCallback((dir: number) => {
    setCurrentIdx((prev) => (prev + dir + SLIDES.length) % SLIDES.length);
    setAnimKey((prev) => prev + 1);
  }, []);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      changeSlide(1);
    }, 12000);
  }, [changeSlide]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer, currentIdx]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const xNorm = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yNorm = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: xNorm, y: yNorm });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <div
      ref={sliderRef}
      id="exir-hero-slider"
      className="exir-slider-container relative w-full h-screen min-h-[620px] bg-[#1c1c1c] overflow-hidden select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <style jsx>{`
        .exir-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
          transition: opacity 1s cubic-bezier(0.645, 0.045, 0.355, 1), visibility 1s ease;
          z-index: 1;
          pointer-events: none;
        }

        .exir-slide.active {
          opacity: 1;
          visibility: visible;
          z-index: 2;
          pointer-events: auto;
        }

        .exir-slide-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center center;
          transform: scale(1);
        }

        .exir-slide-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(10, 22, 38, 0.28) 0%,
            rgba(0, 0, 0, 0.14) 50%,
            rgba(0, 0, 0, 0.34) 100%
          );
          pointer-events: none;
        }

        .exir-slide.active .exir-slide-bg {
          animation: exirKenBurns 14s linear forwards;
        }

        @keyframes exirKenBurns {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.13);
          }
        }

        .exir-layers-box {
          position: absolute;
          top: 50%;
          left: clamp(320px, calc(50% - 356px), 46%);
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          max-width: min(680px, 88vw);
          z-index: 10;
        }

        .exir-parallax-item {
          transition: transform 0.4s cubic-bezier(0.215, 0.61, 0.355, 1);
          will-change: transform;
          max-width: 100%;
        }

        .exir-layer-logo {
          width: 410px;
          max-width: 85vw;
          height: auto;
          opacity: 0;
          margin-bottom: 6px;
          pointer-events: none;
          display: block;
          filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.45));
        }

        .exir-layer-sub {
          background: rgba(0, 0, 0, 0.58);
          color: #ffffff;
          font-size: 20px;
          font-weight: 400;
          line-height: 28px;
          padding: 10px 14px;
          letter-spacing: -0.025em;
          text-align: center;
          max-width: 100%;
          border-radius: 2px;
          opacity: 0;
          transform: translateX(-50px);
        }

        .exir-layer-title {
          background: rgba(0, 0, 0, 0.62);
          color: #ffffff;
          font-size: 30px;
          font-weight: 400;
          line-height: 36px;
          padding: 20px 24px;
          letter-spacing: -0.025em;
          text-align: center;
          max-width: 100%;
          border-radius: 2px;
          opacity: 0;
          transform: translateX(-50px);
        }

        .exir-layer-lab-wrap {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 10;
          max-width: 90%;
        }

        .exir-layer-lab {
          background: rgba(0, 0, 0, 0.6);
          color: #ffffff;
          font-size: 24px;
          line-height: 1.5;
          padding: 18px 28px;
          text-align: center;
          opacity: 0;
          border-radius: 2px;
        }

        .exir-slide.active .exir-layer-logo {
          animation: exirFadeIn 0.59s cubic-bezier(0.645, 0.045, 0.355, 1) 2.14s forwards;
        }

        .exir-slide.active .exir-layer-sub {
          animation: exirSlideIn 1s cubic-bezier(0.645, 0.045, 0.355, 1) 2.63s forwards;
        }

        .exir-slide.active .exir-layer-title {
          animation: exirSlideIn 1s cubic-bezier(0.645, 0.045, 0.355, 1) 3.60s forwards;
        }

        .exir-slide.active .exir-layer-lab {
          animation: exirFadeIn 1s ease 1.5s forwards;
        }

        @keyframes exirFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes exirSlideIn {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .exir-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.19);
          color: #ffffff;
          border: none;
          cursor: pointer;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
          padding: 0;
          outline: none;
        }

        .exir-arrow:hover {
          background: rgba(255, 255, 255, 0.43);
        }

        .exir-arrow svg {
          width: 22px;
          height: 22px;
          fill: #ffffff;
        }

        .exir-arrow-left {
          left: 20px;
        }

        .exir-arrow-right {
          right: 20px;
        }

        @media (max-width: 1100px) {
          .exir-layers-box {
            left: 50%;
            width: 82%;
          }
          .exir-layer-logo {
            width: 260px;
          }
          .exir-layer-sub {
            font-size: 15px;
            white-space: normal;
            text-align: center;
          }
          .exir-layer-title {
            font-size: 20px;
            padding: 14px;
            white-space: normal;
            text-align: center;
          }
          .exir-layer-lab {
            font-size: 18px;
          }
          .exir-arrow-left {
            left: 8px;
          }
          .exir-arrow-right {
            right: 8px;
          }
        }
      `}</style>

      {/* Render 6 Slides */}
      {SLIDES.map((slide, idx) => {
        const isActive = idx === currentIdx;

        return (
          <div
            key={`${slide.id}-${idx === currentIdx ? animKey : 'idle'}`}
            className={`exir-slide ${isActive ? 'active' : ''}`}
            aria-hidden={!isActive}
          >
            {/* Background image with Ken Burns */}
            <div
              className="exir-slide-bg"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />

            {/* Slide 1 & 6: Staggered Layers (Logo, Subtitle, Main Title) */}
            {slide.type === 'hero' && (
              <div className="exir-layers-box">
                <div
                  className="exir-parallax-item"
                  style={{
                    transform: `translate3d(${(parallax.x * 24).toFixed(1)}px, ${(parallax.y * 24).toFixed(1)}px, 0)`,
                  }}
                >
                  <img
                    src="/slider-assets/logo.png"
                    alt="Exir Pouyan Chemical Co."
                    className="exir-layer-logo"
                  />
                </div>

                <div
                  className="exir-parallax-item"
                  style={{
                    transform: `translate3d(${(parallax.x * 16).toFixed(1)}px, ${(parallax.y * 16).toFixed(1)}px, 0)`,
                  }}
                >
                  <div className="exir-layer-sub">{texts.subtitle}</div>
                </div>

                <div
                  className="exir-parallax-item"
                  style={{
                    transform: `translate3d(${(parallax.x * 12).toFixed(1)}px, ${(parallax.y * 12).toFixed(1)}px, 0)`,
                  }}
                >
                  <h1 className="exir-layer-title">{texts.title}</h1>
                </div>
              </div>
            )}

            {/* Slide 3: Centered Laboratory Box */}
            {slide.type === 'lab' && (
              <div className="exir-layer-lab-wrap">
                <div
                  className="exir-parallax-item"
                  style={{
                    transform: `translate3d(${(parallax.x * 18).toFixed(1)}px, ${(parallax.y * 18).toFixed(1)}px, 0)`,
                  }}
                >
                  <div className="exir-layer-lab">{texts.labText}</div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Navigation Arrows: Left and Right (Unflipped by RTL) */}
      <button
        type="button"
        className="exir-arrow exir-arrow-left"
        onClick={() => {
          changeSlide(-1);
          resetTimer();
        }}
        aria-label={texts.prevLabel}
      >
        <svg viewBox="0 0 24 24">
          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
        </svg>
      </button>

      <button
        type="button"
        className="exir-arrow exir-arrow-right"
        onClick={() => {
          changeSlide(1);
          resetTimer();
        }}
        aria-label={texts.nextLabel}
      >
        <svg viewBox="0 0 24 24">
          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
        </svg>
      </button>
    </div>
  );
}
