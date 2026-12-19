import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BlurRegion, WHATSAPP_TESTIMONIALS } from '../data/tutoringData';
import { SiteTranslation } from '../data/translations';

interface TestimonialsSectionProps {
  t: SiteTranslation['testimonials'];
  isRtl: boolean;
}

function getBlurVariantClass(variant: BlurRegion['variant']) {
  switch (variant) {
    case 'bubble-green':
      return 'bg-[#005c4b]/88 backdrop-blur-md';
    case 'bubble-grey':
      return 'bg-[#202c33]/88 backdrop-blur-md';
    case 'pill':
      return 'bg-[#182229]/90 backdrop-blur-md';
    case 'canvas':
    default:
      return 'bg-[#0b141a]/92 backdrop-blur-md';
  }
}

export function TestimonialsSection({ t, isRtl }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const total = WHATSAPP_TESTIMONIALS.length;
  const current = WHATSAPP_TESTIMONIALS[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="testimonials"
      className="py-[72px] md:py-[82px] bg-[var(--color-cream)] border-b border-[var(--color-line)]"
    >
      <div className="w-[min(1120px,90%)] mx-auto">
        <div className="text-center max-w-[700px] mx-auto mb-10">
          <p className="text-[0.8rem] tracking-[0.14em] font-semibold text-[var(--color-lav-dark)]">
            {t.eyebrow}
          </p>
          <h2 className="font-display font-semibold text-[clamp(2rem,4vw,3rem)] leading-[1.2] text-[var(--color-sage-dark)] text-balance mt-2.5 mb-3">
            {t.heading}
          </h2>
          <p className="text-[var(--color-muted)] text-sm sm:text-base m-0">
            {t.subtitle}
          </p>
        </div>

        {/* Light Paper & Cream Frame Around Real WhatsApp Screenshots */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="max-w-[760px] mx-auto bg-[var(--color-paper)] rounded-[24px] border border-[var(--color-line)] p-5 sm:p-8"
        >
          {/* Top Bar: Counter & Slide Controls */}
          <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--color-line)]">
            <span dir="ltr" className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
              {activeIndex + 1} / {total}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.prevLabel}
                className="w-10 h-10 rounded-full border border-[var(--color-line)] bg-[var(--color-cream)] hover:bg-[var(--color-sage-soft)] text-[var(--color-sage-dark)] inline-flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
              >
                {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={t.nextLabel}
                className="w-10 h-10 rounded-full border border-[var(--color-line)] bg-[var(--color-cream)] hover:bg-[var(--color-sage-soft)] text-[var(--color-sage-dark)] inline-flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
              >
                {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Original Privacy-Blurred WhatsApp Message Screenshot */}
          <div className="rounded-[18px] bg-[var(--color-cream)] border border-[var(--color-line)] p-3 sm:p-6 flex items-center justify-center min-h-[240px] sm:min-h-[300px]">
            {failedIds[current.id] ? (
              <div className="text-center p-6 text-[var(--color-muted)] max-w-md">
                <p className="text-sm leading-relaxed">{current.alt}</p>
              </div>
            ) : (
              <div
                dir="ltr"
                className="relative w-full max-w-[600px] rounded-[14px] overflow-hidden border border-[var(--color-line)] shadow-[0_8px_24px_rgba(39,34,30,0.08)]"
              >
                <img
                  src={current.imageSrc}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [current.id]: true }))
                  }
                  className="w-full h-auto block select-none"
                />
                {current.blurRegions.map((region, idx) => (
                  <div
                    key={`${current.id}-blur-${idx}`}
                    aria-hidden="true"
                    className={`absolute pointer-events-none ${region.positionClass} ${getBlurVariantClass(
                      region.variant
                    )} ${region.rounded ?? 'rounded-md'}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Slide Indicators */}
          <div
            className="mt-5 flex items-center justify-center gap-2"
            role="tablist"
            aria-label={t.heading}
          >
            {WHATSAPP_TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${idx + 1} / ${total}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)] ${
                    isSelected
                      ? 'w-7 bg-[var(--color-sage-dark)]'
                      : 'w-2.5 bg-[var(--color-lav)]/55 hover:bg-[var(--color-lav-dark)]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
