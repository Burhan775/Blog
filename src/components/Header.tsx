import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  brandName: string;
  onOpenEditor: () => void;
}

export const Header: React.FC<HeaderProps> = ({ brandName, onOpenEditor }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#hakkimda', label: 'Hakkımda' },
    { href: '#yazilar', label: 'Yazılar' },
    { href: '#hesaplarim', label: 'Hesaplarım' },
    { href: '#iletisim', label: 'İletişim' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm dark:border-neutral-800 dark:bg-[#050505]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#ust"
          className="font-display text-xl font-semibold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 dark:text-white dark:focus-visible:outline-white"
        >
          {brandName}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600 dark:text-neutral-400"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-neutral-950 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-neutral-950 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 dark:hover:text-white dark:after:bg-white dark:focus-visible:outline-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEditor}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-neutral-950 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
          >
            Siteyi Düzenle
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-950 transition-colors hover:bg-neutral-100 md:hidden dark:border-neutral-800 dark:text-white dark:hover:bg-neutral-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-white px-6 py-4 md:hidden dark:border-neutral-800 dark:bg-[#050505]">
          <nav aria-label="Mobil gezinme" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-neutral-800 transition-colors hover:text-neutral-950 dark:text-neutral-200 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEditor();
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-950"
            >
              Siteyi Düzenle
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
