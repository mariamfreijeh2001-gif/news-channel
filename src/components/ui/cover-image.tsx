import Image from 'next/image';
import type { MediaAsset } from '@/lib/content/types';
import { cn } from '@/lib/utils';

type Props = {
  media: MediaAsset | null | undefined;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  aspect?: '3/2' | '16/9' | '1/1' | '4/3' | 'auto';
};

/**
 * Renders a cover. SVG covers (our typographic artwork) are served as-is;
 * raster images go through next/image. Every image has a real alt text.
 */
export function CoverImage({ media, alt, sizes = '(min-width: 1024px) 50vw, 100vw', priority, className, aspect = '3/2' }: Props) {
  if (!media?.url) return null;
  const isSvg = media.url.endsWith('.svg');
  const aspectClass = aspect === 'auto' ? '' : aspect === '16/9' ? 'aspect-[16/9]' : aspect === '1/1' ? 'aspect-square' : aspect === '4/3' ? 'aspect-[4/3]' : 'aspect-[3/2]';
  const label = alt ?? media.alt ?? '';
  return (
    <div className={cn('relative overflow-hidden bg-paper-deep', aspectClass, className)}>
      {isSvg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.url} alt={label} className="h-full w-full object-cover" loading={priority ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <Image
          src={media.url}
          alt={label}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          quality={82}
        />
      )}
    </div>
  );
}
