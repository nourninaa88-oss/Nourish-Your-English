import { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { HeroSection } from './components/HeroSection';
import { MethodAndOutcomes } from './components/MethodAndOutcomes';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import { SuccessStorySection } from './components/SuccessStorySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Language, TRANSLATIONS } from './data/translations';

const STORAGE_KEY = 'nourish_english_lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const isRtl = language === 'ar';
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = t.metaTitle;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access issues
    }
  }, [language, t.metaTitle]);

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)]"
    >
      <Navbar t={t.nav} onContactClick={scrollToContact} />
      <main id="home">
        <HeroSection
          t={t.hero}
          language={language}
          onLanguageChange={setLanguage}
        />
        <ProgramsSection about={t.about} lessons={t.lessons} />
        <TestimonialsSection t={t.testimonials} isRtl={language === 'ar'} />
        <SuccessStorySection t={t.successStory} isRtl={language === 'ar'} />
        <MethodAndOutcomes t={t.whyNourish} />
        <BookingSection t={t.contact} language={language} />
      </main>
      <FaqAndFooter
        t={t.footer}
        language={language}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}
