import { Globe } from 'lucide-react';
import { Language } from '../data/translations';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
];

export function LanguageSwitcher({ language, onChange }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--color-paper)] border border-[var(--color-line)]"
    >
      <Globe
        className="w-3.5 h-3.5 text-[var(--color-lav-dark)] ms-2.5 me-1 shrink-0"
        aria-hidden="true"
      />
      {LANGUAGES.map((item) => {
        const isActive = language === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            aria-pressed={isActive}
            lang={item.code}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)] ${
              isActive
                ? 'bg-[var(--color-sage-dark)] text-white'
                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
