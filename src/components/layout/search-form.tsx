import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SearchForm({ placeholder, label, defaultValue, autoFocus, expanded }: { placeholder?: string; label?: string; defaultValue?: string; autoFocus?: boolean; expanded?: boolean }) {
  return (
    <form action="/search" method="get" role="search" className={cn('flex items-center', expanded ? 'w-full border-b border-ink' : 'ms-auto')}>
      <label className="sr-only" htmlFor={expanded ? 'page-search' : 'site-search'}>
        {label ?? 'Search'}
      </label>
      <input
        id={expanded ? 'page-search' : 'site-search'}
        name="q"
        type="search"
        placeholder={placeholder}
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        className={cn(
          'bg-transparent font-sans outline-none placeholder:text-muted',
          expanded ? 'w-full py-2 text-lg' : 'hidden w-44 border-b border-rule py-1 text-sm focus:border-ink lg:block',
        )}
      />
      <button type="submit" className="p-2 text-ink hover:text-accent" aria-label={label ?? 'Search'}>
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
