import { Language, SiteTranslation } from '../data/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FaqAndFooterProps {
  t: SiteTranslation['footer'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function FaqAndFooter({ t, language, onLanguageChange }: FaqAndFooterProps) {
  return (
    <footer className="py-[30px] text-[#77766f] text-[0.8rem] border-t border-[var(--color-line)]">
      <div className="w-[min(1120px,90%)] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <strong className="font-display font-semibold text-[1.1rem] text-[var(--color-sage-dark)]">
          Nourish Your English
        </strong>
        <LanguageSwitcher language={language} onChange={onLanguageChange} />
        <span>
          © {new Date().getFullYear()} Nourish Your English · {t.rights}
        </span>
      </div>
    </footer>
  );
}
