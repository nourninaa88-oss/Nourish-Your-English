import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/tutoringData';
import { Language, SiteTranslation } from '../data/translations';

interface BookingSectionProps {
  t: SiteTranslation['contact'];
  language: Language;
}

export function BookingSection({ t, language }: BookingSectionProps) {
  return (
    <section id="contact" className="bg-[var(--color-paper)] py-[72px] md:py-[82px]">
      <div className="w-[min(1120px,90%)] mx-auto">
        <div className="bg-[var(--color-sage-soft)] rounded-[24px] px-6 py-10 sm:p-[52px] text-center max-w-[850px] mx-auto">
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full max-w-[320px] sm:w-auto sm:max-w-none items-center justify-center gap-2.5 px-[26px] py-3.5 min-h-11 rounded-full bg-[var(--color-sage-dark)] hover:bg-[var(--color-sage-hover)] text-white text-[0.92rem] font-semibold text-center leading-snug transition-all duration-150 hover:-translate-y-px whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {language === 'fr' ? (
              <span>
                <span className="block sm:hidden">Réservez votre séance</span>
                <span className="block sm:hidden">d’essai gratuite</span>
                <span className="hidden sm:inline">{t.cta}</span>
              </span>
            ) : (
              <span>{t.cta}</span>
            )}
          </a>

          <div className="flex justify-center gap-x-6 gap-y-3 flex-wrap mt-6 text-[0.94rem]">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--color-sage-dark)] hover:text-[var(--color-lav-dark)] font-semibold border-b border-[#b7c4b0] pb-0.5 transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.whatsappLabel}</span>
              <span dir="ltr" className="inline-block">
                {CONTACT_INFO.whatsappDisplay}
              </span>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-2 text-[var(--color-sage-dark)] hover:text-[var(--color-lav-dark)] font-semibold border-b border-[#b7c4b0] pb-0.5 transition-colors duration-150"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.emailLabel}</span>
              <span dir="ltr" className="inline-block">
                {CONTACT_INFO.email}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
