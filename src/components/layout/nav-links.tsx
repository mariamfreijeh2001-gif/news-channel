'use client';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { MenuItem } from '@/lib/content/types';
import { cn } from '@/lib/utils';

/**
 * Section links for the sticky nav row. A client component only so the
 * current section can be marked (aria-current + 3px accent underline).
 * Items past `mobileCount` are hidden below md; the drawer carries the rest.
 */
export function NavLinks({ items, mobileCount = 3 }: { items: MenuItem[]; mobileCount?: number }) {
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <ul className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 xl:gap-x-5">
      {items.map((item, i) => {
        const base = item.href.split(/[?#]/)[0];
        const active = base !== '/' && (pathname === base || pathname.startsWith(`${base}/`));
        return (
          <li key={item.href} className={cn('shrink-0', i >= mobileCount && 'hidden md:block')}>
            <Link href={item.href} className="nav-link" aria-current={active ? 'page' : undefined}>
              {locale === 'ar' ? item.labelAr || item.label : item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
