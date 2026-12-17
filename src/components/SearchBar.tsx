import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { buildSearchIndex, SearchResultItem } from '../utils/search';

export function GlobalSearchBar({
  onNavigate,
  initialQuery = '',
  placeholder = 'Search countries, exams, categories, or 18 career tools...',
  compact = false,
}: {
  onNavigate: (path: string) => void;
  initialQuery?: string;
  placeholder?: string;
  compact?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const suggestions: SearchResultItem[] = (() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return buildSearchIndex()
      .filter((item) => {
        const hay = `${item.title.toLowerCase()} ${item.subtitle.toLowerCase()} ${item.keywords}`;
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 7);
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    const trimmed = query.trim();
    onNavigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        role="search"
        className={`flex items-center gap-2 rounded-2xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] shadow-sm focus-within:ring-2 focus-within:ring-[#06B6D4] transition-shadow ${
          compact ? 'p-1.5 pl-3.5' : 'p-2 pl-4'
        }`}
      >
        <Search className="w-5 h-5 text-[#243B75] dark:text-[#06B6D4] shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          aria-label="Global Search"
          className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-[#172554] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Clear search"
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#172554] dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:hover:bg-cyan-500 text-white dark:text-[#0B1020] px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      {open && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] shadow-lg overflow-hidden text-left">
          {suggestions.length === 0 ? (
            <div className="p-4 text-sm text-[#64748B] dark:text-slate-400">
              No instant matches for &ldquo;{query}&rdquo;. Press Search to browse filters.
            </div>
          ) : (
            <ul className="divide-y divide-[#DCE4F2] dark:divide-slate-700/70">
              {suggestions.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <a
                    href={item.url}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      onNavigate(item.url);
                    }}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F4F7FF] dark:hover:bg-slate-800/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#101B3D] dark:text-white truncate">{item.title}</p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                        {item.type} · {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#243B75] dark:text-[#06B6D4] shrink-0" />
                  </a>
                </li>
              ))}
              <li className="bg-[#F4F7FF] dark:bg-slate-900/70">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate(`/search?q=${encodeURIComponent(query.trim())}`);
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline cursor-pointer"
                >
                  View all filtered results for &ldquo;{query}&rdquo; →
                </button>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
