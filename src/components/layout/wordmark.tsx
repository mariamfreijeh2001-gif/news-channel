import type { Locale } from '@/lib/content/types';

/**
 * The masthead. Set in Newsreader at display size with tight tracking; the
 * Arabic edition uses Noto Kufi. Rendered as text (not an image) so it scales,
 * copies, and is read by assistive technology.
 */
export function Wordmark({ locale, name, size = 'lg' }: { locale: Locale; name: string; size?: 'lg' | 'sm' }) {
  if (locale === 'ar') {
    return (
      <span className={size === 'lg' ? 'block text-5xl font-bold leading-none md:text-6xl' : 'block text-2xl font-bold leading-none'} style={{ fontFamily: 'var(--font-arabic-sans)' }}>
        {name}
      </span>
    );
  }
  return (
    <span
      className={
        size === 'lg'
          ? 'block font-serif text-[2.75rem] font-semibold leading-none tracking-[-0.03em] md:text-[4.25rem]'
          : 'block font-serif text-2xl font-semibold leading-none tracking-[-0.03em]'
      }
      style={{ fontVariationSettings: '"opsz" 72' }}
    >
      {name}
    </span>
  );
}
