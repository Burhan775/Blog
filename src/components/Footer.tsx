import React from 'react';

interface FooterProps {
  brandName: string;
  location: string;
}

export const Footer: React.FC<FooterProps> = ({ brandName, location }) => {
  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 text-xs text-neutral-500 sm:flex-row sm:items-center md:px-10 dark:text-neutral-400">
        <div>
          <span className="font-display text-sm font-medium text-neutral-950 dark:text-white">
            {brandName}
          </span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>
            © {new Date().getFullYear()} · {location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#hakkimda"
            className="transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            Hakkımda
          </a>
          <a
            href="#yazilar"
            className="transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            Yazılar
          </a>
          <a
            href="#hesaplarim"
            className="transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            Hesaplarım
          </a>
          <a
            href="#ust"
            className="transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            Yukarı Dön
          </a>
        </div>
      </div>
    </footer>
  );
};
