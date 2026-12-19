import { Check } from 'lucide-react';
import { SiteTranslation } from '../data/translations';

interface MethodAndOutcomesProps {
  t: SiteTranslation['whyNourish'];
}

export function MethodAndOutcomes({ t }: MethodAndOutcomesProps) {
  return (
    <section
      id="why-nourish"
      className="py-[72px] md:py-[82px] bg-[var(--color-services-bg)] border-b border-[var(--color-line)]"
    >
      <div className="w-[min(1120px,90%)] mx-auto">
        <div className="max-w-[760px] mx-auto text-center">
          <h2 className="font-display font-semibold text-[clamp(2rem,4vw,2.9rem)] leading-[1.2] text-[var(--color-sage-dark)] text-balance mb-5">
            {t.heading}
          </h2>
          {t.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`text-[var(--color-muted)] text-base sm:text-[1.04rem] leading-relaxed ${
                index < t.paragraphs.length - 1 ? 'mb-4' : ''
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Learn Your Way, From Anywhere in Canada */}
        <div className="mt-12 max-w-[880px] mx-auto bg-[var(--color-paper)] rounded-[24px] border border-[var(--color-line)] p-7 sm:p-10">
          <h3 className="font-display font-semibold text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.25] text-[var(--color-lav-dark)] text-center text-balance mb-7">
            {t.canadaHeading}
          </h3>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {t.canadaPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 p-4 rounded-[14px] bg-[var(--color-cream)] border border-[var(--color-line)]"
              >
                <span className="w-6 h-6 rounded-full bg-[var(--color-sage-circle)] text-[var(--color-sage-dark)] inline-flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className="text-sm sm:text-[0.95rem] text-[var(--color-ink)] leading-relaxed">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
