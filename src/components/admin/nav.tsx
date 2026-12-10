'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Role } from '@/lib/admin/session';
import { atLeast } from '@/lib/admin/session-shared';

const ITEMS: { href: string; label: string; min: Role; group: string }[] = [
  { href: '/admin', label: 'Dashboard', min: 'contributor', group: 'Content' },
  { href: '/admin/articles', label: 'Articles', min: 'contributor', group: 'Content' },
  { href: '/admin/media', label: 'Media library', min: 'contributor', group: 'Content' },
  { href: '/admin/pages', label: 'Pages', min: 'editor', group: 'Content' },
  { href: '/admin/homepage', label: 'Homepage', min: 'editor', group: 'Content' },
  { href: '/admin/newsletters', label: 'Newsletters', min: 'editor', group: 'Content' },
  { href: '/admin/companies', label: 'Companies', min: 'writer', group: 'Directory' },
  { href: '/admin/authors', label: 'Authors', min: 'editor', group: 'Directory' },
  { href: '/admin/categories', label: 'Categories', min: 'editor', group: 'Directory' },
  { href: '/admin/tags', label: 'Tags', min: 'writer', group: 'Directory' },
  { href: '/admin/reviews', label: 'Reviews & letters', min: 'editor', group: 'Community' },
  { href: '/admin/submissions', label: 'Submissions', min: 'editor', group: 'Community' },
  { href: '/admin/subscribers', label: 'Subscribers', min: 'editor', group: 'Community' },
  { href: '/admin/social', label: 'Social', min: 'editor', group: 'Community' },
  { href: '/admin/analytics', label: 'Analytics', min: 'writer', group: 'Site' },
  { href: '/admin/redirects', label: 'Redirects', min: 'editor', group: 'Site' },
  { href: '/admin/settings', label: 'Settings', min: 'admin', group: 'Site' },
  { href: '/admin/users', label: 'Users & roles', min: 'admin', group: 'Site' },
  { href: '/admin/activity', label: 'Activity log', min: 'editor', group: 'Site' },
];

export function AdminNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const groups = Array.from(new Set(ITEMS.map((i) => i.group)));
  return (
    <nav className="px-2 py-3 text-sm">
      {groups.map((g) => (
        <div key={g} className="mb-3">
          <p className="px-2 text-[0.7rem] font-semibold uppercase tracking-kicker text-muted">{g}</p>
          <ul className="mt-1">
            {ITEMS.filter((i) => i.group === g && atLeast(role, i.min)).map((i) => {
              const active = i.href === '/admin' ? pathname === '/admin' : pathname.startsWith(i.href);
              return (
                <li key={i.href}>
                  <Link href={i.href} className={`block px-2 py-1 ${active ? 'bg-ink text-paper' : 'hover:bg-paper-deep'}`}>
                    {i.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
