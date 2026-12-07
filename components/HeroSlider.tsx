'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import type { Language } from '@/lib/content';

export interface HeroSliderProps {
  lang?: Language;
}

const SLIDER_TEXTS: Record<
  Language,
  {
    subtitle: string;
    title: string;
    labText: string;
    prevLabel: string;
    nextLabel: string;
  }
> = {
  fa: {
    subtitle: 'بهره برداری سالیانه بیش از 200000 تن از تقطیر و تولید',
    title: 'هیدروکربن های سنگین و سبک',
    labText: 'مرجع انجام انواع آزمون بر اساس استاندارهای ملی و بین المللی',
    prevLabel: 'اسلاید قبلی',
    nextLabel: 'اسلاید بعدی',
  },
  'fa-af': {
    subtitle: 'ظرفیت بهره‌برداری سالانه بیش از ۲۰۰,۰۰۰ تُن از تقطیر و تولید',
    title: 'هیدروکاربن‌های سنگین و سبک',
    labText: 'لابراتوار مرجع جهت انجام انواع آزمایش‌ها بر اساس ستندردهای ملی و بین‌المللی',
    prevLabel: 'اسلاید قبلی',
    nextLabel: 'اسلاید بعدی',
  },
  tg: {
    subtitle: 'Истихроҷ ва истеҳсоли солона беш аз 200 000 тонна аз дистиллятсия',
    title: 'Карбогидридҳои вазнин ва сабук',
    labText: 'Озмоишгоҳи маълумотии анҷоми санҷишҳо тибқи стандартҳои миллӣ ва байналмилалӣ',
    prevLabel: 'Слайди қаблӣ',
    nextLabel: 'Слайди навбатӣ',
  },
  uz: {
    subtitle: 'Yiliga 200 000 tonnadan ortiq distillash va kimyoviy ishlab chiqarish quvvati',
    title: 'Ogʻir va yengil uglevodorodlar',
    labText: 'Milliy va xalqaro standartlar asosida sinovlar oʻtkazuvchi akkreditatsiyalangan laboratoriya',
    prevLabel: 'Oldingi slayd',
    nextLabel: 'Keyingi slayd',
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
    labText: 'مختبر مرجعي لإجراء الاختبارات وفقاً للمعايير الوطنية والدولية',
    prevLabel: 'الشريحة السابقة',
    nextLabel: 'الشريحة التالية',
  },
};

const SLIDES = [
  { id: 1, image: '/slider-assets/slide1.jpg', type: 'hero' as const },
  { id: 2, image: '/slider-assets/slide2.jpg', type: 'image' as const },
  { id: 3, image: '/slider-assets/slide3.jpg', type: 'lab' as const },
  { id: 4, image: '/slider-assets/slide4.jpg', type: 'image' as const },
  { id: 5, image: '/slider-assets/slide5.png', type: 'image' as const },
  { id: 6, image: '/slider-assets/slide6.jpg', type: 'hero' as const },
];

const REV_EASE: [number, number, number, number] = [0.645, 0.045, 0.355, 1];
const PARALLAX_EASE: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

export default function HeroSlider({ lang = 'fa' }: HeroSliderProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [animCycle, setAnimCycle] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sliderRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isRtl = lang === 'fa' || lang === 'fa-af' || lang === 'ar';
  const sliderFontFamily = isRtl
    ? "'IRANSansWeb', 'shabnam', 'vazir', Tahoma, sans-serif"
    : "'Montserrat', 'Open Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
  const texts = SLIDER_TEXTS[lang] || SLIDER_TEXTS.fa;

  const changeSlide = useCallback((dir: number) => {
    setCurrentIdx((prev) => (prev + dir + SLIDES.length) % SLIDES.length);
    setAnimCycle((prev) => prev + 1);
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
  }, [resetTimer]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const xNorm = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yNorm = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({
      x: Math.max(-1, Math.min(1, xNorm)),
      y: Math.max(-1, Math.min(1, yNorm)),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <div
      ref={sliderRef}
      id="exir-hero-slider"
      dir={isRtl ? 'rtl' : 'ltr'}
      data-active-slide={currentIdx + 1}
      style={{ fontFamily: sliderFontFamily }}
      className="exir-slider-container relative w-full h-screen min-h-[620px] bg-[#1c1c1c] overflow-hidden select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <style jsx global>{`
        #exir-hero-slider .exir-slide-bg-vignette::after {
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

        #exir-hero-slider .exir-layers-box {
          position: absolute;
          top: 50%;
          left: max(360px, calc(50% - 320px));
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          max-width: min(540px, 78vw);
          z-index: 10;
        }

        #exir-hero-slider .exir-layer-logo {
          width: 410px;
          max-width: 85vw;
          height: auto;
          margin-bottom: 6px;
          pointer-events: none;
          display: block;
          filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.45));
        }

        #exir-hero-slider .exir-layer-sub {
          display: inline-block;
          background: rgba(0, 0, 0, 0.65) !important;
          color: #ffffff !important;
          padding: 8px 18px !important;
          border-radius: 3px !important;
          font-size: 20px;
          font-weight: 500;
          line-height: 28px;
          margin-bottom: 8px;
          letter-spacing: -0.015em;
          text-align: center;
          max-width: 100%;
          font-family: inherit;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
        }

        #exir-hero-slider .exir-layer-title {
          display: inline-block;
          background: rgba(0, 0, 0, 0.70) !important;
          color: #ffffff !important;
          padding: 16px 26px !important;
          border-radius: 3px !important;
          font-size: 30px;
          font-weight: 700;
          line-height: 38px;
          margin: 0;
          letter-spacing: -0.02em;
          text-align: center;
          max-width: 100%;
          font-family: inherit;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.42);
        }

        #exir-hero-slider .exir-layer-lab-wrap {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 10;
          max-width: 90%;
          text-align: center;
        }

        #exir-hero-slider .exir-layer-lab {
          display: inline-block;
          background: rgba(0, 0, 0, 0.68) !important;
          color: #ffffff !important;
          padding: 18px 30px !important;
          border-radius: 4px;
          font-size: 24px;
          font-weight: 600;
          line-height: 1.5;
          text-align: center;
          font-family: inherit;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.42);
        }

        #exir-hero-slider .exir-arrow {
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

        #exir-hero-slider .exir-arrow:hover {
          background: rgba(255, 255, 255, 0.43);
        }

        #exir-hero-slider .exir-arrow svg {
          width: 22px;
          height: 22px;
          fill: #ffffff;
        }

        #exir-hero-slider .exir-arrow-left {
          left: 20px;
        }

        #exir-hero-slider .exir-arrow-right {
          right: 20px;
        }

        @media (max-width: 1100px) {
          #exir-hero-slider .exir-layers-box {
            left: 50%;
            width: 82%;
          }
          #exir-hero-slider .exir-layer-logo {
            width: 260px;
          }
          #exir-hero-slider .exir-layer-sub {
            font-size: 15px;
            white-space: normal;
            text-align: center;
          }
          #exir-hero-slider .exir-layer-title {
            font-size: 20px;
            padding: 14px;
            white-space: normal;
            text-align: center;
          }
          #exir-hero-slider .exir-layer-lab {
            font-size: 18px;
          }
          #exir-hero-slider .exir-arrow-left {
            left: 8px;
          }
          #exir-hero-slider .exir-arrow-right {
            right: 8px;
          }
        }
      `}</style>

      {/* Render 6 Slides with Motion Cross-fade & Ken Burns */}
      {SLIDES.map((slide, idx) => {
        const isActive = idx === currentIdx;
        const cycleKey = isActive ? `active-${slide.id}-${animCycle}` : `idle-${slide.id}`;

        return (
          <motion.div
            key={slide.id}
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 1.0, ease: REV_EASE }}
            style={{
              zIndex: isActive ? 2 : 1,
              pointerEvents: isActive ? 'auto' : 'none',
            }}
            className="absolute inset-0"
            aria-hidden={!isActive}
          >
            {/* Ken Burns Background Image (1.0 -> 1.13 over 14s linear; reset immediately on exit) */}
            <motion.div
              key={cycleKey}
              className="exir-slide-bg-vignette absolute inset-0 bg-cover bg-center will-change-transform"
              style={{ backgroundImage: `url('${slide.image}')` }}
              initial={{ scale: 1.0 }}
              animate={{ scale: isActive ? 1.13 : 1.0 }}
              transition={
                isActive
                  ? { duration: 14.0, ease: 'linear' }
                  : { duration: 0 }
              }
            />

            {/* Slide 1 & 6: Staggered Layers + Multi-Depth Mouse Parallax */}
            {slide.type === 'hero' && isActive && (
              <div key={`layers-${slide.id}-${animCycle}`} className="exir-layers-box">
                {/* Logo: Delay 2.14s, Duration 0.59s, Parallax 24px */}
                <motion.div
                  className="max-w-full will-change-transform"
                  animate={{
                    x: parallax.x * 24,
                    y: parallax.y * 24,
                  }}
                  transition={{ duration: 0.4, ease: PARALLAX_EASE }}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.14, duration: 0.59, ease: REV_EASE }}
                  >
                    <img
                      src="/slider-assets/logo.png"
                      alt="Exir Pouyan Chemical Co."
                      className="exir-layer-logo"
                    />
                  </motion.div>
                </motion.div>

                {/* Subtitle Box: Delay 2.63s, Duration 1.00s, Parallax 16px */}
                <motion.div
                  className="max-w-full will-change-transform"
                  animate={{
                    x: parallax.x * 16,
                    y: parallax.y * 16,
                  }}
                  transition={{ duration: 0.4, ease: PARALLAX_EASE }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.63, duration: 1.0, ease: REV_EASE }}
                    className="exir-layer-sub"
                  >
                    {texts.subtitle}
                  </motion.div>
                </motion.div>

                {/* Main Title Box: Delay 3.60s, Duration 1.00s, Parallax 12px */}
                <motion.div
                  className="max-w-full will-change-transform"
                  animate={{
                    x: parallax.x * 12,
                    y: parallax.y * 12,
                  }}
                  transition={{ duration: 0.4, ease: PARALLAX_EASE }}
                >
                  <motion.h1
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 3.6, duration: 1.0, ease: REV_EASE }}
                    className="exir-layer-title"
                  >
                    {texts.title}
                  </motion.h1>
                </motion.div>
              </div>
            )}

            {/* Slide 3: Centered Laboratory Text Box (Delay 1.5s, Duration 1.0s) */}
            {slide.type === 'lab' && isActive && (
              <div key={`lab-${slide.id}-${animCycle}`} className="exir-layer-lab-wrap">
                <motion.div
                  className="will-change-transform"
                  animate={{
                    x: parallax.x * 18,
                    y: parallax.y * 18,
                  }}
                  transition={{ duration: 0.4, ease: PARALLAX_EASE }}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1.0, ease: 'easeOut' }}
                    className="exir-layer-lab"
                  >
                    {texts.labText}
                  </motion.div>
                </motion.div>
              </div>
            )}
          </motion.div>
        );
      })}

      {/* Navigation Arrows: Geometric Left/Right SVGs never flipped in RTL */}
      <div dir="ltr">
        <button
          type="button"
          className="exir-arrow exir-arrow-left"
          onClick={() => {
            changeSlide(-1);
            resetTimer();
          }}
          aria-label={texts.prevLabel}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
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
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
