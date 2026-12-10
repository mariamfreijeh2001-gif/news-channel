import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Site search. A plain GET form to /search so it works without JavaScript.
 * - default (header): a compact input with an icon button that grows on focus
 * - `drawer`: full-width field for the dark mobile drawer
 * - `expanded`: the large field on the search results page
 */
export function SearchForm({
  placeholder,
  label,
  defaultValue,
  autoFocus,
  expanded,
  variant,
}: {
  placeholder?: string;
  label?: string;
  defaultValue?: string;
  autoFocus?: boolean;
  expanded?: boolean;
  variant?: 'header' | 'drawer';
}) {
  const id = expanded ? 'page-search' : variant === 'drawer' ? 'drawer-search' : 'site-search';
  const drawer = variant === 'drawer';
  return (
    <form
      action="/search"
      method="get"
      role="search"
      className={cn(
        'flex items-center',
        expanded && 'w-full border-b border-ink',
        drawer && 'w-full border border-white/25 bg-white/5 focus-within:border-white/60',
        !expanded &&
          !drawer &&
          'ms-auto border border-rule bg-paper-deep focus-within:border-ink focus-within:bg-paper',
      )}
    >
      <label className="sr-only" htmlFor={id}>
        {label ?? 'Search'}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder={placeholder}
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        className={cn(
          'min-w-0 bg-transparent font-sans outline-none placeholder:text-muted',
          expanded && 'w-full py-2 text-lg',
          drawer && 'w-full px-3 py-2.5 text-base text-white placeholder:text-white/50',
          !expanded &&
            !drawer &&
            'w-36 px-3 py-1.5 text-sm transition-[width] duration-200 focus:w-56 lg:w-44 lg:focus:w-64',
        )}
      />
      <button
        type="submit"
        className={cn(
          'flex-none p-2',
          drawer ? 'text-white/80 hover:text-white' : 'text-ink hover:text-accent',
        )}
        aria-label={label ?? 'Search'}
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
