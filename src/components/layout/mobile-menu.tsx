'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import type { MenuItem } from '@/lib/content/types';
import { LanguageSwitch } from './language-switch';
import { SearchForm } from './search-form';

/**
 * Mobile navigation: a full-height drawer sliding in from the start side on
 * the dark header colour. Carries every section, the search field, the
 * language switch and the subscribe button. Escape closes it, focus is moved
 * into the panel and kept there while open, and it closes on navigation.
 */
export function MobileMenu({
  items,
  label,
  close,
  searchPlaceholder,
  searchLabel,
  subscribe,
  newsletter,
}: {
  items: MenuItem[];
  label: string;
  close: string;
  searchPlaceholder?: string;
  searchLabel?: string;
  subscribe?: string;
  newsletter?: string;
}) {
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState<string | null>(null);
  const id = useId();
  const locale = useLocale();
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close the drawer when the route changes (state adjusted during render, per React guidance).
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="-ms-2 flex items-center gap-1.5 p-2 font-sans text-[0.75rem] font-bold uppercase tracking-[0.05em] text-ink hover:text-accent"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only xs:not-sr-only">{label}</span>
      </button>
      {open ? (
        <div
          id={id}
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/55"
            aria-label={close}
            onClick={() => setOpen(false)}
            tabIndex={-1}
          />
          <div
            ref={panelRef}
            className="on-dark absolute inset-y-0 start-0 flex w-[min(86vw,22rem)] flex-col overflow-y-auto bg-header text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-sans text-[0.75rem] font-bold uppercase tracking-[0.08em] text-white/70">
                {label}
              </span>
              <button
                type="button"
                className="-me-2 flex items-center gap-1 p-2 font-sans text-xs font-semibold text-white/80 hover:text-white"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" aria-hidden="true" />
                {close}
              </button>
            </div>
            <div className="px-4 pt-4">
              <SearchForm variant="drawer" placeholder={searchPlaceholder} label={searchLabel} />
            </div>
            <ul className="mt-2 flex-1 divide-y divide-white/10 px-4">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-display block py-3 text-[1.05rem] text-white hover:text-accent-soft"
                  >
                    {locale === 'ar' ? item.labelAr || item.label : item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about"
                  className="block py-3 font-sans text-meta text-white/70 hover:text-white"
                >
                  {locale === 'ar' ? 'عن المنصة' : 'About'}
                </Link>
              </li>
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 px-4 py-4">
              <LanguageSwitch className="text-white hover:text-accent-soft" />
              <div className="flex items-center gap-3">
                {newsletter ? (
                  <Link
                    href="/newsletter"
                    className="font-sans text-meta font-semibold text-white/80 hover:text-white"
                  >
                    {newsletter}
                  </Link>
                ) : null}
                {subscribe ? (
                  <Link
                    href="/newsletter"
                    className="bg-accent px-3 py-1.5 font-sans text-meta font-bold text-white hover:bg-accent-deep"
                  >
                    {subscribe}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
