import React, { useState } from 'react';
import { ArrowRight, Info, Search, X } from 'lucide-react';
import {
  getCategoryBySlug,
  getCountriesForCategory,
  getPublishedToolCategories,
  getPublishedTools,
  getToolCategoryBySlug,
  getToolsForToolCategory,
} from '../data';
import { CategoryCircleIcon3D } from '../components/CategoryIcon3D';
import { Breadcrumbs, CountryCard, ToolCard } from '../components/SharedUI';

const CATEGORY_TO_SEARCH_CATEGORY: Record<string, string[]> = {
  'government-jobs': ['Government Exams'],
  'civil-services': ['Civil Services', 'Government Exams'],
  'administrative-services': ['Government Exams', 'Civil Services'],
  'police-recruitment': ['Police', 'Government Exams'],
  'defence-and-military': ['Defence', 'Government Exams'],
  'banking-and-finance': ['Banking', 'Salary and Finance'],
  'railway-and-transport': ['Railway', 'Government Exams'],
  'teaching-and-education': ['Teaching', 'University Exams'],
  'healthcare-and-medical': ['Competitive Exams', 'Private Careers'],
  'university-entrance-exams': ['University Exams', 'Study Planning'],
  'school-level-examinations': ['Study Planning', 'University Exams'],
  'engineering-entrance-exams': ['Competitive Exams', 'University Exams'],
  'professional-certifications': ['Competitive Exams', 'Private Careers'],
  'language-proficiency-exams': ['Study Planning', 'Competitive Exams'],
  'public-service-recruitment': ['Government Exams', 'Civil Services'],
  'technical-and-it-certifications': ['Private Careers', 'Competitive Exams'],
  'skilled-trades-and-vocational-exams': ['Private Careers', 'Salary and Finance'],
  'private-sector-recruitment': ['Private Careers', 'Salary and Finance'],
};

export function CategoriesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const toolCategories = getPublishedToolCategories();
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? toolCategories.filter((tc) => {
        const hay = `${tc.name} ${tc.description} ${tc.examTypes.join(' ')}`.toLowerCase();
        return hay.includes(query.trim().toLowerCase());
      })
    : toolCategories;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <Breadcrumbs
        items={[{ label: 'Home', path: '/' }, { label: 'All 15 Categories' }]}
        onNavigate={onNavigate}
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B35F5] dark:text-[#20D9F2]">
            15 Exam &amp; Career Tool Categories
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#10133F] dark:text-white">
            Browse All Exam Tool Categories
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6488] dark:text-slate-300 max-w-2xl">
            Every category shows its actual available calculators and utilities—no fake counts or broken links.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#8B35F5] dark:text-[#20D9F2] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter exam tool categories"
            className="w-full rounded-full border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] pl-10 pr-9 py-2.5 text-sm text-[#10133F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8B35F5]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear category filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#10133F] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] p-8 text-center">
          <p className="font-bold text-[#10133F] dark:text-white">
            No categories matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 rounded-full bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white px-5 py-2 text-xs font-bold cursor-pointer"
          >
            Show All 15 Categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cat) => {
            const count = getToolsForToolCategory(cat.slug).length;
            return (
              <a
                key={cat.id}
                href={`/category/${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/category/${cat.slug}`);
                }}
                className="group relative rounded-3xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(40,54,201,0.22)] hover:-translate-y-0.5 hover:border-[#8B35F5]/60 dark:hover:border-[#20D9F2]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <CategoryCircleIcon3D
                      iconName={cat.iconName}
                      gradient={cat.iconGradient}
                      size="md"
                    />
                    <span
                      className={`text-xs font-extrabold font-mono-num px-2.5 py-1 rounded-full ${
                        count > 0
                          ? 'bg-[#F0EEFF] dark:bg-white/10 text-[#8B35F5] dark:text-[#20D9F2]'
                          : 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {count > 0 ? `${count} ${count === 1 ? 'Tool' : 'Tools'}` : 'Coming Soon'}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-extrabold text-[#10133F] dark:text-white group-hover:text-[#8B35F5] dark:group-hover:text-[#20D9F2] leading-snug transition-colors">
                    {cat.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5B6488] dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#EDE9FE] dark:border-white/10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2836C9] dark:text-[#20D9F2]">
                    <span>Explore Category</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function CategoryDetailPage({
  slug,
  preferredCountry = '',
  bookmarks,
  onToggleBookmark,
  onNavigate,
}: {
  slug: string;
  preferredCountry?: string;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
  onNavigate: (path: string) => void;
}) {
  const [innerQuery, setInnerQuery] = useState('');
  const toolCategory = getToolCategoryBySlug(slug);
  const allToolCategories = getPublishedToolCategories();

  // Primary handler for the 15 main tool categories
  if (toolCategory) {
    const tools = getToolsForToolCategory(toolCategory.slug);
    const filtered = innerQuery.trim()
      ? tools.filter((t) => {
          const hay = `${t.name} ${t.shortDescription} ${t.keywords.join(' ')}`.toLowerCase();
          return hay.includes(innerQuery.trim().toLowerCase());
        })
      : tools;

    const related = toolCategory.relatedSlugs
      .map((rs) => allToolCategories.find((tc) => tc.slug === rs))
      .filter((tc): tc is NonNullable<typeof tc> => Boolean(tc));

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        <div>
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Categories', path: '/categories' },
              { label: toolCategory.name },
            ]}
            onNavigate={onNavigate}
          />

          <div
            className={`relative rounded-3xl bg-gradient-to-br ${toolCategory.cardGradient} ${toolCategory.glowShadow} p-6 sm:p-8 text-white overflow-hidden border border-white/25`}
          >
            <span className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/15 blur-2xl" />
            <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
              <CategoryCircleIcon3D
                iconName={toolCategory.iconName}
                gradient={toolCategory.iconGradient}
                size="lg"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FFE066]">
                  {tools.length > 0
                    ? `${tools.length} Available ${tools.length === 1 ? 'Tool' : 'Tools'}`
                    : 'Planned Category · Coming Soon'}
                </p>
                <h1 className="mt-1 font-display text-2xl sm:text-4xl font-extrabold leading-tight">
                  {toolCategory.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-white/90 max-w-3xl leading-relaxed">
                  {toolCategory.description}
                </p>
              </div>
            </div>
          </div>

          {toolCategory.note && (
            <div className="mt-4 rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#5B6488] dark:text-slate-300">
              <Info className="w-4 h-4 text-[#8B35F5] dark:text-[#20D9F2] shrink-0 mt-0.5" />
              <span>{toolCategory.note}</span>
            </div>
          )}
        </div>

        {/* Search within category */}
        {tools.length > 0 && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#10133F] dark:text-white">
                Tools in {toolCategory.name} ({filtered.length})
              </h2>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#8B35F5] dark:text-[#20D9F2] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={innerQuery}
                  onChange={(e) => setInnerQuery(e.target.value)}
                  placeholder="Search within category..."
                  className="w-full rounded-full border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] pl-9 pr-8 py-2 text-xs sm:text-sm text-[#10133F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8B35F5]"
                />
                {innerQuery && (
                  <button
                    type="button"
                    onClick={() => setInnerQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] p-8 text-center">
                <p className="text-sm font-semibold text-[#10133F] dark:text-white">
                  No tools match &ldquo;{innerQuery}&rdquo; in this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    countrySlug={preferredCountry || undefined}
                    onNavigate={onNavigate}
                    bookmarked={bookmarks.includes(tool.slug)}
                    onToggleBookmark={onToggleBookmark}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {tools.length === 0 && (
          <div className="rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] p-8 text-center space-y-3">
            <h2 className="font-display text-lg font-extrabold text-[#10133F] dark:text-white">
              Dedicated Tools Are Planned Here
            </h2>
            <p className="text-sm text-[#5B6488] dark:text-slate-300 max-w-lg mx-auto">
              We only display verified, working calculators. Explore our related categories or browse all 18 live tools in the meantime.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="rounded-full bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
            >
              Browse All 18 Tools
            </button>
          </div>
        )}

        {/* Related Categories */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-extrabold text-[#10133F] dark:text-white mb-4">
              Related Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((rc) => {
                const count = getToolsForToolCategory(rc.slug).length;
                return (
                  <a
                    key={rc.slug}
                    href={`/category/${rc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/category/${rc.slug}`);
                    }}
                    className="rounded-2xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-4 flex items-center gap-3.5 hover:border-[#8B35F5] transition-colors"
                  >
                    <CategoryCircleIcon3D iconName={rc.iconName} gradient={rc.iconGradient} size="sm" />
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#10133F] dark:text-white truncate">
                        {rc.name}
                      </p>
                      <p className="text-xs text-[#8B35F5] dark:text-[#20D9F2] font-semibold font-mono-num">
                        {count > 0 ? `${count} Tools` : 'Coming Soon'}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Fallback for legacy sector category URLs so zero existing links break
  const category = getCategoryBySlug(slug);
  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#10133F] dark:text-white">Category Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/categories')}
          className="mt-5 rounded-full bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
        >
          View All 15 Categories
        </button>
      </div>
    );
  }

  const relevantCountries = getCountriesForCategory(category.slug);
  const mappedTags = CATEGORY_TO_SEARCH_CATEGORY[category.slug] || ['Competitive Exams'];
  const allTools = getPublishedTools();
  const matchingTools = allTools.filter((t) =>
    t.searchCategories.some((sc) => mappedTags.includes(sc))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Categories', path: '/categories' },
            { label: category.name },
          ]}
          onNavigate={onNavigate}
        />

        <div className="rounded-3xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B35F5] dark:text-[#20D9F2]">
            {category.sector} · {relevantCountries.length} Countries · {matchingTools.length} Relevant Tools
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#10133F] dark:text-white">
            {category.name} Tools &amp; Country Hubs
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6488] dark:text-slate-300 max-w-3xl">
            {category.shortDescription}
          </p>
        </div>
      </div>

      {matchingTools.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-extrabold text-[#10133F] dark:text-white mb-4">
            Recommended Tools for {category.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchingTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                countrySlug={preferredCountry || undefined}
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="font-display text-2xl font-extrabold text-[#10133F] dark:text-white mb-4">
          Countries Supporting {category.name}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {relevantCountries.map((c) => (
            <CountryCard
              key={c.id}
              country={c}
              isSelected={preferredCountry === c.slug}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
