import Image from 'next/image';
import type { MediaAsset } from '@/lib/content/types';
import { cn } from '@/lib/utils';

export type CoverAspect = '3/2' | '16/9' | '1/1' | '4/3' | '4/5' | 'auto';

type Props = {
  media: MediaAsset | null | undefined;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Box ratio. Defaults to the 16:9 news thumbnail. */
  aspect?: CoverAspect;
  /**
   * `fill` makes the image cover its positioned parent instead of creating its
   * own aspect box (used by overlay cards where text sits on top).
   */
  fill?: boolean;
  /** Adds the dark bottom gradient that keeps white text legible. */
  overlay?: boolean;
  /** When there is no image, render a flat grey placeholder box instead of nothing. */
  placeholder?: boolean;
};

const ASPECT: Record<Exclude<CoverAspect, 'auto'>, string> = {
  '3/2': 'aspect-[3/2]',
  '16/9': 'aspect-[16/9]',
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
};

/**
 * Renders a cover. SVG covers (our typographic artwork) are served as-is;
 * raster images go through next/image. Every image has a real alt text.
 */
export function CoverImage({ media, alt, sizes = '(min-width: 1024px) 50vw, 100vw', priority, className, aspect = '16/9', fill, overlay, placeholder }: Props) {
  const aspectClass = fill ? 'absolute inset-0' : aspect === 'auto' ? '' : ASPECT[aspect];
  if (!media?.url) {
    if (!placeholder) return null;
    return <div className={cn('relative overflow-hidden bg-paper-deep', aspectClass, className)} aria-hidden="true" />;
  }
  const isSvg = media.url.endsWith('.svg');
  const label = alt ?? media.alt ?? '';
  return (
    <div className={cn('relative overflow-hidden bg-paper-deep', aspectClass, className)}>
      {isSvg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.url} alt={label} className="h-full w-full object-cover" loading={priority ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <Image src={media.url} alt={label} fill sizes={sizes} priority={priority} className="object-cover" />
      )}
      {overlay ? <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" aria-hidden="true" /> : null}
    </div>
  );
}
