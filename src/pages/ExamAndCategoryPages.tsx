import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  getCategoryBySlug,
  getCountriesForCategory,
  getCountryBySlug,
  getExamBySlug,
  getPublishedCategories,
  getPublishedCountries,
  getPublishedExams,
  getPublishedTools,
} from '../data';
import {
  Breadcrumbs,
  CategoryCard,
  CountryCard,
  ExamCard,
  FaqAccordion,
  ToolCard,
  VerificationText,
} from '../components/SharedUI';

export function CategoriesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const categories = getPublishedCategories();
  const countries = getPublishedCountries();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Exam Categories' }]} onNavigate={onNavigate} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          International Exam &amp; Job Categories
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
          Dynamic categories mapped accurately to each country’s public-sector, licensing, academic, and private-sector recruitment system.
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
  onNavigate,
}: {
  slug: string;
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
  const exams = getPublishedExams().filter((e) => e.categorySlug === category.slug);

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
            {category.sector} · {relevantCountries.length} Countries
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#101B3D] dark:text-white">
            {category.name}
          </h1>
          <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
            {category.shortDescription}
          </p>
        </div>
      </div>

      {exams.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
            Published Examinations in {category.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {exams.map((ex) => {
              const cname = relevantCountries.find((c) => c.slug === ex.countrySlug)?.name || '';
              return <ExamCard key={ex.id} exam={ex} countryName={cname} onNavigate={onNavigate} />;
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          Countries Supporting {category.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {relevantCountries.map((c) => (
            <CountryCard key={c.id} country={c} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function ExamDetailPage({
  slug,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  slug: string;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const exam = getExamBySlug(slug);
  if (!exam) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101B3D] dark:text-white">Examination Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/search?type=Examination')}
          className="mt-5 rounded-xl bg-[#243B75] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Browse Examinations
        </button>
      </div>
    );
  }

  const country = getCountryBySlug(exam.countrySlug);
  const category = getCategoryBySlug(exam.categorySlug);
  const allTools = getPublishedTools();
  const recommendedTools = exam.recommendedToolSlugs
    .map((s) => allTools.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const detailRows = [
    { label: 'Conducting Organization', value: exam.conductingOrganization, verification: 'Confirmed' as const },
    { label: 'Country', value: country?.name || exam.countrySlug, verification: 'Confirmed' as const },
    { label: 'Eligibility Overview', ...exam.eligibility },
    { label: 'Educational Qualification', ...exam.educationalQualification },
    { label: 'Age Requirements', ...exam.ageRequirements },
    { label: 'Application Process', ...exam.applicationProcess },
    { label: 'Examination Pattern', ...exam.examinationPattern },
    { label: 'Syllabus Summary', ...exam.syllabusSummary },
    { label: 'Selection Process', ...exam.selectionProcess },
    { label: 'Important Dates', ...exam.importantDates },
    { label: 'Application Fees', ...exam.applicationFees },
    { label: 'Required Documents', ...exam.requiredDocuments },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            ...(country ? [{ label: country.name, path: `/country/${country.slug}` }] : []),
            ...(category ? [{ label: category.name, path: `/category/${category.slug}` }] : []),
            { label: exam.shortName },
          ]}
          onNavigate={onNavigate}
        />

        {/* Header Overview */}
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
            {country?.name} · {category?.name} · {exam.examType}
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#101B3D] dark:text-white">
            {exam.title}
          </h1>
          <p className="mt-3 text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
            {exam.overview}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {exam.officialSources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-4 py-2 text-xs font-semibold transition-colors"
              >
                <span>{src.label}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Verification Legend */}
      <div className="rounded-xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] px-5 py-3.5 text-xs text-[#64748B] dark:text-slate-300 flex flex-wrap items-center gap-4">
        <span className="font-semibold text-[#101B3D] dark:text-white">Information Verification Key:</span>
        <span><strong className="text-[#16A34A]">Confirmed</strong> = Official permanent portal/rule</span>
        <span><strong className="text-[#243B75] dark:text-[#06B6D4]">Historical</strong> = Previous standard pattern</span>
        <span><strong className="text-[#DC2626] dark:text-red-400">Not verified yet</strong> = Verify active cycle on official site</span>
      </div>

      {/* Structured 17-point Verification Table */}
      <section className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DCE4F2] dark:border-slate-800">
          <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
            Official Examination Specifications
          </h2>
        </div>
        <div className="divide-y divide-[#DCE4F2] dark:divide-slate-800">
          {detailRows.map((row) => (
            <div key={row.label} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 text-sm">
              <div className="md:col-span-4 flex flex-col">
                <span className="font-semibold text-[#101B3D] dark:text-white">{row.label}</span>
                <VerificationText status={row.verification} />
              </div>
              <div className="md:col-span-8 text-[#172554] dark:text-slate-200 leading-relaxed">
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preparation Strategy */}
      <section className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">Preparation Strategy</h2>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
          {exam.preparationStrategy}
        </p>
      </section>

      {/* Recommended Tools */}
      {recommendedTools.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
            Recommended Tools for {exam.shortName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendedTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {exam.faqs.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={exam.faqs} />
        </section>
      )}
    </div>
  );
}
