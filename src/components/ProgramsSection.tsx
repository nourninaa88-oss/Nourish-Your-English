import { useState } from 'react';
import { FOUNDER_PORTRAIT } from '../data/tutoringData';
import { SiteTranslation } from '../data/translations';

type LearnerFilter = 'all' | 'young' | 'adult';

interface ProgramsSectionProps {
  about: SiteTranslation['about'];
  lessons: SiteTranslation['lessons'];
}

export function ProgramsSection({ about, lessons }: ProgramsSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [activeFilter, setActiveFilter] = useState<LearnerFilter>('all');

  const showYoung = activeFilter === 'all' || activeFilter === 'young';
  const showAdult = activeFilter === 'all' || activeFilter === 'adult';

  return (
    <>
      {/* About Section with Nour's portrait in signature arched frame */}
      <section id="about" className="py-[72px] md:py-[82px]">
        <div className="w-[min(1120px,90%)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[60px] items-center">
          <div className="bg-[var(--color-lav-soft)] rounded-t-[46%] rounded-b-[18px] overflow-hidden border border-[var(--color-line)] aspect-[4/4.2] max-w-[460px] w-full mx-auto">
            {portraitFailed ? (
              <div
                role="img"
                aria-label={about.portraitAlt}
                className="w-full h-full flex flex-col items-center justify-center p-8 text-center"
              >
                <p className="font-display text-2xl text-[var(--color-sage-dark)]">Nour</p>
                <p className="text-sm text-[var(--color-lav-dark)] mt-1">
                  {about.portraitFallbackRole}
                </p>
              </div>
            ) : (
              <img
                src={FOUNDER_PORTRAIT}
                alt={about.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>

          <div>
            <h2 className="font-display font-semibold text-[clamp(1.85rem,3.4vw,2.35rem)] leading-[1.2] text-[var(--color-sage-dark)] text-balance mb-[18px]">
              {about.heading}
            </h2>
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-[var(--color-muted)] leading-relaxed ${
                  index < about.paragraphs.length - 1 ? 'mb-4' : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: One-to-One Online Lessons for Young and Adult Learners */}
      <section id="lessons" className="bg-[var(--color-services-bg)] py-[72px] md:py-[82px]">
        <div className="w-[min(1120px,90%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <h2 className="font-display font-semibold text-[clamp(2rem,4vw,2.9rem)] leading-[1.2] text-[var(--color-sage-dark)] text-balance">
              {lessons.heading}
            </h2>

            {/* Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label={lessons.heading}
              className="mt-7 inline-flex items-center gap-1 p-1 rounded-full bg-[var(--color-paper)] border border-[var(--color-line)]"
            >
              {(
                [
                  { id: 'all', label: lessons.tabs.all },
                  { id: 'young', label: lessons.tabs.young },
                  { id: 'adult', label: lessons.tabs.adult },
                ] as const
              ).map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sage-dark)] ${
                      isActive
                        ? 'bg-[var(--color-sage-dark)] text-white'
                        : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-12">
            {showYoung && (
              <div>
                <h3 className="font-display font-semibold text-[1.65rem] text-[var(--color-lav-dark)] mb-5">
                  {lessons.youngHeading}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {lessons.youngTopics.map((topic) => (
                    <article
                      key={topic.number}
                      className="bg-[var(--color-paper)] px-[26px] py-[28px] rounded-[18px] border border-[var(--color-line)]"
                    >
                      <span className="font-display font-semibold text-[1.4rem] text-[var(--color-lav)] tabular-nums block mb-2">
                        {topic.number}
                      </span>
                      <h4 className="font-display font-semibold text-[1.25rem] text-[var(--color-sage-dark)] mb-2.5">
                        {topic.title}
                      </h4>
                      <p className="text-[var(--color-muted)] text-[0.93rem] leading-relaxed">
                        {topic.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {showAdult && (
              <div>
                <h3 className="font-display font-semibold text-[1.65rem] text-[var(--color-lav-dark)] mb-5">
                  {lessons.adultHeading}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {lessons.adultTopics.map((topic, index) => (
                    <article
                      key={topic.number}
                      className={`bg-[var(--color-paper)] px-[26px] py-[28px] rounded-[18px] border border-[var(--color-line)] ${
                        index === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <span className="font-display font-semibold text-[1.4rem] text-[var(--color-lav)] tabular-nums block mb-2">
                        {topic.number}
                      </span>
                      <h4 className="font-display font-semibold text-[1.25rem] text-[var(--color-sage-dark)] mb-2.5">
                        {topic.title}
                      </h4>
                      <p className="text-[var(--color-muted)] text-[0.93rem] leading-relaxed">
                        {topic.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
