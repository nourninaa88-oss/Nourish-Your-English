import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/tutoringData';
import { Language, SiteTranslation } from '../data/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeroSectionProps {
  t: SiteTranslation['hero'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function HeroSection({ t, language, onLanguageChange }: HeroSectionProps) {
  return (
    <>
      <section className="relative overflow-hidden py-[56px] md:py-[84px]">
        {/* Subtle organic botanical circles matching attached design */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[245px] -left-[170px] w-[390px] h-[390px] rounded-full bg-[#e9e0ed] opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[210px] -right-[170px] w-[330px] h-[330px] rounded-full bg-[#e1e8dc] opacity-70"
        />

        <div className="relative z-10 w-[min(1120px,90%)] mx-auto">
          <div className="max-w-[880px] mx-auto text-center">
            <div className="mb-7 flex justify-center">
              <LanguageSwitcher language={language} onChange={onLanguageChange} />
            </div>

            <h1 className="font-display font-semibold text-[clamp(2.45rem,5.4vw,4.5rem)] leading-[1.14] text-[var(--color-sage-dark)] text-balance mb-[20px]">
              {t.titleTop}
              <br />
              <span className="text-[var(--color-lav-dark)]">{t.titleHighlight}</span>
            </h1>

            <p className="max-w-[650px] mx-auto mb-[30px] text-[#6d7069] text-[1.06rem] leading-relaxed">
              {t.description}
            </p>

            <div className="flex items-center justify-center">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-[26px] py-3.5 min-h-11 rounded-full bg-[var(--color-sage-dark)] hover:bg-[var(--color-sage-hover)] text-white text-[0.92rem] font-semibold transition-all duration-150 hover:-translate-y-px whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.cta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <div className="bg-[var(--color-paper)] border-t border-b border-[var(--color-line)]">
        <div className="w-[min(1120px,90%)] mx-auto grid grid-cols-1 md:grid-cols-3 py-7 text-center gap-4 md:gap-0">
          {t.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={
                index > 0
                  ? 'pt-4 md:pt-0 border-t md:border-t-0 md:border-s border-[var(--color-line)]'
                  : ''
              }
            >
              <strong className="block font-display font-semibold text-[1.8rem] text-[var(--color-sage-dark)] tabular-nums">
                {stat.value}
              </strong>
              <span className="text-[0.84rem] text-[var(--color-muted)]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
