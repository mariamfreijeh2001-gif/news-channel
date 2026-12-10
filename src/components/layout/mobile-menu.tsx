'use client';
import { useEffect, useId, useState } from 'react';
import { useLocale } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import type { MenuItem } from '@/lib/content/types';

export function MobileMenu({ items, label, close }: { items: MenuItem[]; label: string; close: string }) {
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState<string | null>(null);
  const id = useId();
  const locale = useLocale();
  const pathname = usePathname();

  // Close the drawer when the route changes (state adjusted during render, per React guidance).
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="flex items-center gap-2 py-2.5 font-sans text-meta font-semibold uppercase tracking-kicker"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        {open ? close : label}
      </button>
      {open ? (
        <div id={id} className="fixed inset-x-0 bottom-0 top-[var(--menu-top,10rem)] z-50 overflow-y-auto border-t border-ink bg-paper">
          <ul className="container-site divide-y divide-rule py-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-serif text-xl">
                  {locale === 'ar' ? item.labelAr || item.label : item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/companies" className="block py-3 font-sans text-meta uppercase tracking-kicker text-muted">
                {locale === 'ar' ? 'الشركات والمنتجات' : 'Companies & products'}
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="block py-3 font-sans text-meta uppercase tracking-kicker text-muted">
                {locale === 'ar' ? 'التقييمات والرسائل' : 'Reviews & letters'}
              </Link>
            </li>
            <li>
              <Link href="/about" className="block py-3 font-sans text-meta uppercase tracking-kicker text-muted">
                {locale === 'ar' ? 'عن المنصة' : 'About'}
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </div>
  );
}
