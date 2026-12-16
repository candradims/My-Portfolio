'use client';

import { useState } from 'react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { NAV_ITEMS, PRIMARY_CONTACT_CTA, Z_INDEX } from '@/constants/layout';
import { PROFILE } from '@/data/profile';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

export function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useBodyScrollLock(menuOpen, () => setMenuOpen(false));

  return (
    <header
      className={`sticky top-0 ${Z_INDEX.navbar} border-b border-slate-200/80 bg-[#f8fafc]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b101b]/90`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="whitespace-nowrap text-base font-semibold tracking-tight text-slate-900 transition-colors hover:text-[#be1e2d] dark:text-slate-50 dark:hover:text-[#e03e4c]"
        >
          {PROFILE.shortName}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#fcfdfe] text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun size={18} weight="regular" /> : <Moon size={18} weight="regular" />}
          </button>

          <a
            href="#contact"
            className="hidden whitespace-nowrap rounded-lg bg-[#be1e2d] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] md:inline-flex dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
          >
            {PRIMARY_CONTACT_CTA}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#fcfdfe] text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {menuOpen ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          className={`border-t border-slate-200 bg-[#f8fafc] px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0b101b] ${Z_INDEX.drawer}`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#be1e2d] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
            >
              {PRIMARY_CONTACT_CTA}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
