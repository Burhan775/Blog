import React from 'react';
import { ArrowDownRight, Moon, Sun } from 'lucide-react';
import { ProfileData } from '../types/blog';
import { MonochromeImage } from './MonochromeImage';

interface HeroSectionProps {
  profile: ProfileData;
  postCount: number;
  portraitUrl: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenEditor: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  postCount,
  portraitUrl,
  isDark,
  onToggleTheme,
  onOpenEditor,
}) => {
  return (
    <section id="ust" className="border-b border-neutral-200 dark:border-neutral-800">
      {/* Subtle below-header theme & view bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-b border-neutral-100 px-6 py-3 text-xs text-neutral-500 md:px-10 dark:border-neutral-900 dark:text-neutral-400">
        <p className="truncate">
          <span>{profile.role}</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>{profile.location}</span>
        </p>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
          className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          <span>{isDark ? 'Açık Tema' : 'Koyu Tema'}</span>
        </button>
      </div>

      {/* Split-screen Hero */}
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
                <span>Kişisel Günlük</span>
                <span className="mx-2" aria-hidden="true">
                  /
                </span>
                <span>Monokrom Arşiv</span>
              </p>

              <h1 className="font-display mt-5 max-w-2xl text-4xl leading-[1.12] font-semibold tracking-tight text-neutral-950 [text-wrap:balance] sm:text-5xl lg:text-[3.5rem] dark:text-white">
                {profile.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                {profile.shortBio}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#yazilar"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
              >
                <span>Yazıları Keşfet</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#hesaplarim"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900 dark:focus-visible:outline-white"
              >
                Hesaplarım
              </a>

              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-neutral-500 underline decoration-neutral-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 hover:decoration-neutral-950 dark:text-neutral-400 dark:decoration-neutral-700 dark:hover:text-white dark:hover:decoration-white"
              >
                Profili Özelleştir
              </button>
            </div>
          </div>

          {/* Right column: Full-height monochrome portrait */}
          <div className="flex flex-col lg:col-span-5">
            <div className="group flex-1 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              <MonochromeImage
                src={portraitUrl}
                alt={`${profile.name} siyah beyaz portre fotoğrafı`}
                aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
                fallbackTitle={profile.name}
              />
            </div>
            <p className="mt-3 text-right text-xs text-neutral-500 dark:text-neutral-400">
              {profile.portraitCaption}
            </p>
          </div>
        </div>

        {/* Full-width 4-column Monograph Strip below split */}
        <dl className="mt-12 grid grid-cols-2 border-y border-neutral-200 sm:grid-cols-4 dark:border-neutral-800">
          <div className="border-b border-r border-neutral-200 py-5 pr-4 sm:border-b-0 dark:border-neutral-800">
            <dt className="text-xs text-neutral-500 dark:text-neutral-400">Deneyim</dt>
            <dd className="font-mono-tabular mt-1.5 text-xl font-medium text-neutral-950 dark:text-white">
              {profile.experienceYears}
            </dd>
          </div>

          <div className="border-b border-neutral-200 py-5 pl-4 sm:border-b-0 sm:border-r sm:px-6 dark:border-neutral-800">
            <dt className="text-xs text-neutral-500 dark:text-neutral-400">Yayınlanan Yazı</dt>
            <dd className="font-mono-tabular mt-1.5 text-xl font-medium text-neutral-950 dark:text-white">
              {postCount} Makale
            </dd>
          </div>

          <div className="border-r border-neutral-200 py-5 pr-4 sm:px-6 dark:border-neutral-800">
            <dt className="text-xs text-neutral-500 dark:text-neutral-400">Bulunduğum Şehir</dt>
            <dd className="mt-1.5 text-xl font-medium text-neutral-950 dark:text-white">
              {profile.location}
            </dd>
          </div>

          <div className="py-5 pl-4 sm:pl-6">
            <dt className="text-xs text-neutral-500 dark:text-neutral-400">Odak Alanı</dt>
            <dd className="mt-1.5 text-xl font-medium text-neutral-950 dark:text-white">
              {profile.focusArea}
            </dd>
          </div>
        </dl>
      </div>

      {/* Subtle animated editorial marquee divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-neutral-200 bg-neutral-50 py-3 text-xs tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
      >
        <div className="animate-marquee gap-8">
          <span>
            kişisel yazılar · tasarım notları · siyah beyaz kareler · yazılım mimarisi · okuma günlüğü ·{' '}
          </span>
          <span>
            kişisel yazılar · tasarım notları · siyah beyaz kareler · yazılım mimarisi · okuma günlüğü ·{' '}
          </span>
          <span>
            kişisel yazılar · tasarım notları · siyah beyaz kareler · yazılım mimarisi · okuma günlüğü ·{' '}
          </span>
          <span>
            kişisel yazılar · tasarım notları · siyah beyaz kareler · yazılım mimarisi · okuma günlüğü ·{' '}
          </span>
        </div>
      </div>
    </section>
  );
};
