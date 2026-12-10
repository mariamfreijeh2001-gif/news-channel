import type { AuthorSummary } from '@/lib/content/types';
import { cn, initial } from '@/lib/utils';

/** Round portrait, or a solid accent disc with the author's initial when there is no photograph. */
export function AuthorAvatar({ author, name, size = 'md', className }: { author: AuthorSummary; name: string; size?: 'md' | 'lg'; className?: string }) {
  const box = size === 'lg' ? 'h-24 w-24 text-3xl md:h-28 md:w-28 md:text-4xl' : 'h-16 w-16 text-2xl';
  if (author.avatarUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={author.avatarUrl} alt={name} className={cn('shrink-0 rounded-full object-cover', box, className)} loading="lazy" />;
  }
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-full bg-accent font-sans font-bold text-white', box, className)} aria-hidden="true">
      {initial(name)}
    </span>
  );
}
