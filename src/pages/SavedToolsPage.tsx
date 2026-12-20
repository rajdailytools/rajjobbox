import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { getPublishedTools } from '../data';
import { Breadcrumbs, ToolCard } from '../components/SharedUI';

export function SavedToolsPage({
  bookmarks,
  preferredCountry = '',
  onToggleBookmark,
  onClearBookmarks,
  onNavigate,
}: {
  bookmarks: string[];
  preferredCountry?: string;
  onToggleBookmark: (slug: string) => void;
  onClearBookmarks: () => void;
  onNavigate: (path: string) => void;
}) {
  const savedTools = getPublishedTools().filter((t) => bookmarks.includes(t.slug));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div>
        <Breadcrumbs
          items={[{ label: 'Home', path: '/' }, { label: 'Saved Tools' }]}
          onNavigate={onNavigate}
        />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B35F5] dark:text-[#20D9F2]">
              Saved in Your Browser
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#10133F] dark:text-white">
              Saved Exam Tools ({savedTools.length})
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[#5B6488] dark:text-slate-300 max-w-2xl">
              Quickly revisit calculators and planners you bookmarked with the heart icon. Saved locally with zero login required.
            </p>
          </div>

          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={onClearBookmarks}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] px-4 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All Saved</span>
            </button>
          )}
        </div>
      </div>

      {savedTools.length === 0 ? (
        <div className="rounded-3xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-10 sm:p-14 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F0EEFF] dark:bg-white/10 flex items-center justify-center text-[#8B35F5] dark:text-[#20D9F2]">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="font-display text-xl font-extrabold text-[#10133F] dark:text-white">
            No saved tools yet
          </h2>
          <p className="text-sm text-[#5B6488] dark:text-slate-300 max-w-md mx-auto">
            Tap the heart icon on any calculator or planner card to save it here for instant access on your next visit.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="rounded-full bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white px-6 py-2.5 text-sm font-bold shadow-sm hover:brightness-110 cursor-pointer"
            >
              Explore All 18 Tools
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/categories')}
              className="rounded-full border border-[#D9D6FE] dark:border-white/15 px-6 py-2.5 text-sm font-bold text-[#10133F] dark:text-white hover:bg-[#F0EEFF] dark:hover:bg-white/10 cursor-pointer"
            >
              Browse 15 Categories
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              countrySlug={preferredCountry || undefined}
              onNavigate={onNavigate}
              bookmarked
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
}
