import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SiteTranslation } from '../data/translations';

interface NavbarProps {
  t: SiteTranslation['nav'];
  onContactClick: () => void;
}

export function Navbar({ t, onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.about, href: '#about' },
    { label: t.lessons, href: '#lessons' },
    { label: t.testimonials, href: '#testimonials' },
    { label: t.whyNourish, href: '#why-nourish' },
    { label: t.contact, href: '#contact' },
  ];

  const handleAction = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-cream)]/95 backdrop-blur-md border-b border-[var(--color-lav)]/25">
      <div className="w-[min(1120px,90%)] mx-auto h-[78px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          className="font-display text-[1.25rem] font-semibold tracking-[0.02em] text-[var(--color-sage-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-sage-dark)] rounded-sm"
        >
          Nourish Your English
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-[26px] text-[0.88rem] font-medium text-[#64685f]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[var(--color-lav-dark)] hover:underline underline-offset-4 decoration-[var(--color-lav)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-sage-dark)] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary pill CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAction}
            className="hidden sm:inline-flex items-center justify-center px-[22px] py-3 min-h-10 rounded-full bg-[var(--color-sage-dark)] hover:bg-[var(--color-sage-hover)] text-white text-[0.88rem] font-semibold transition-all duration-150 hover:-translate-y-px whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
          >
            {t.cta}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--color-line)] text-[var(--color-sage-dark)] bg-[var(--color-paper)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--color-line)] bg-[var(--color-paper)] px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-lav-dark)] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleAction}
            className="mt-2 w-full py-3 px-5 text-sm font-semibold text-white bg-[var(--color-sage-dark)] hover:bg-[var(--color-sage-hover)] rounded-full cursor-pointer"
          >
            {t.cta}
          </button>
        </div>
      )}
    </header>
  );
}
