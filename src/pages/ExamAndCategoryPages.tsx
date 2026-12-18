import React from 'react';
import {
  getCategoryBySlug,
  getCountriesForCategory,
  getPublishedCategories,
  getPublishedCountries,
  getPublishedTools,
} from '../data';
import {
  Breadcrumbs,
  CategoryCard,
  CountryCard,
  ToolCard,
} from '../components/SharedUI';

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
  const categories = getPublishedCategories();
  const countries = getPublishedCountries();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Tool Categories' }]} onNavigate={onNavigate} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          Examination &amp; Career Tool Categories
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
          Discover tools and supporting country hubs organized by civil services, government recruitment, academic admissions, and private careers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const count = countries.filter((c) => c.categorySlugs.includes(cat.slug)).length;
          return (
            <CategoryCard
              key={cat.id}
              category={cat}
              itemCountLabel={`${count} Countries`}
              onNavigate={onNavigate}
            />
          );
        })}
      </div>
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
  const category = getCategoryBySlug(slug);
  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101B3D] dark:text-white">Category Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/categories')}
          className="mt-5 rounded-xl bg-[#243B75] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          View All Categories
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Categories', path: '/categories' },
            { label: category.name },
          ]}
          onNavigate={onNavigate}
        />

        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
            {category.sector} · {relevantCountries.length} Countries · {matchingTools.length} Relevant Tools
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#101B3D] dark:text-white">
            {category.name} Tools &amp; Country Hubs
          </h1>
          <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
            {category.shortDescription}
          </p>
        </div>
      </div>

      {matchingTools.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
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
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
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
