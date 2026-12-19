import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SUCCESS_STORY } from '../data/tutoringData';
import { SiteTranslation } from '../data/translations';

interface SuccessStorySectionProps {
  t: SiteTranslation['successStory'];
  isRtl: boolean;
}

export function SuccessStorySection({ t, isRtl }: SuccessStorySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const photos = SUCCESS_STORY.photos;
  const total = photos.length;
  const current = photos[activeIndex];
  const altText = t.photoAlts[current.id] ?? current.alt;
  const captionText = t.photoCaptions[current.id] ?? t.closing;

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
      id="success-story"
      className="py-[48px] md:py-[56px] bg-[var(--color-paper)] border-b border-[var(--color-line)]"
    >
      <div className="w-[min(1120px,90%)] mx-auto">
        <div className="max-w-[660px] mx-auto text-center mb-7">
          <h2 className="font-display font-semibold text-[clamp(1.75rem,3.4vw,2.35rem)] leading-[1.2] text-[var(--color-sage-dark)] text-balance mb-3.5">
            {t.title}
          </h2>
          <p className="text-[var(--color-muted)] text-sm sm:text-base leading-relaxed mb-3">
            {t.lead}
          </p>
          <p className="font-display italic text-[1.08rem] text-[var(--color-brown)]">
            {t.closing}
          </p>
        </div>

        {/* Compact Slider Card with Both Photos and Unblurred Faces */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="max-w-[600px] mx-auto bg-[var(--color-cream)] rounded-[20px] border border-[var(--color-line)] p-4 sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-[var(--color-line)]">
            <p className="font-display font-semibold text-sm sm:text-base text-[var(--color-sage-dark)] truncate">
              {captionText}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <span
                dir="ltr"
                className="text-xs font-medium text-[var(--color-muted)] tabular-nums mx-1"
              >
                {activeIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.prevLabel}
                className="w-9 h-9 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] hover:bg-[var(--color-sage-soft)] text-[var(--color-sage-dark)] inline-flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
              >
                {isRtl ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={t.nextLabel}
                className="w-9 h-9 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] hover:bg-[var(--color-sage-soft)] text-[var(--color-sage-dark)] inline-flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
              >
                {isRtl ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-[16px] overflow-hidden border border-[var(--color-line)] bg-[var(--color-lav-soft)]/50 h-[260px] sm:h-[320px] flex items-center justify-center p-2">
            {failedIds[current.id] ? (
              <div
                role="img"
                aria-label={altText}
                className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[var(--color-muted)]"
              >
                {altText}
              </div>
            ) : (
              <img
                src={current.src}
                alt={altText}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedIds((prev) => ({ ...prev, [current.id]: true }))
                }
                className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl"
              />
            )}
          </div>

          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label={t.title}
          >
            {photos.map((photo, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${idx + 1}: ${t.photoCaptions[photo.id] ?? photo.id}`}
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
