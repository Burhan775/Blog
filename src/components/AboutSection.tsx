import React from 'react';
import { Pencil } from 'lucide-react';
import { ProfileData } from '../types/blog';

interface AboutSectionProps {
  profile: ProfileData;
  onEditAbout: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, onEditAbout }) => {
  return (
    <section
      id="hakkimda"
      className="border-b border-neutral-200 py-16 md:py-24 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Biyografi · Kişisel Bilgiler
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              Hakkımda
            </h2>
          </div>

          <button
            type="button"
            onClick={onEditAbout}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-800 whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:focus-visible:outline-white"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Bilgilerimi Düzenle</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative bio & disciplines */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                Üzerinde Çalıştığım Alanlar
              </h3>

              <div className="mt-4 divide-y divide-neutral-200 border-t border-b border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                {profile.disciplines.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-mono-tabular mr-2 text-xs text-neutral-400 dark:text-neutral-500">
                        {item.index}
                      </span>
                      <span className="text-sm font-semibold text-neutral-950 dark:text-white">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-600 sm:col-span-7 dark:text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Structured Personal Info Table */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#0D0D0D]">
              <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                Kısa Bilgiler
              </h3>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Güncel konum, ilgi alanları ve günlük çalışma düzeni
              </p>

              <dl className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
                {profile.details.map((detail) => (
                  <div
                    key={detail.id}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-neutral-500 shrink-0 dark:text-neutral-400">
                      {detail.label}
                    </dt>
                    <dd className="text-sm font-medium text-neutral-950 sm:text-right dark:text-neutral-100">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
