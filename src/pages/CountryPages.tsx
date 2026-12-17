import React from 'react';
import { ExternalLink, Globe2 } from 'lucide-react';
import {
  getCategoriesForCountry,
  getCountryBySlug,
  getExamsByCountry,
  getPublishedArticles,
  getPublishedCountries,
  getToolsForCountry,
} from '../data';
import { CountryFlag } from '../components/CountryFlag';
import {
  Breadcrumbs,
  CategoryCard,
  CountryCard,
  ExamCard,
  FaqAccordion,
  ToolCard,
} from '../components/SharedUI';

export function CountriesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const countries = getPublishedCountries();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Countries' }]} onNavigate={onNavigate} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          Countries Covered on RajJobBox
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
          Browse {countries.length} country-specific hubs tailored to national civil service exams, public-sector portals, licensing assessments, and career tools.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {countries.map((country) => (
          <CountryCard key={country.id} country={country} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

export function CountryDetailPage({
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
  const country = getCountryBySlug(slug);
  if (!country) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101B3D] dark:text-white">Country Not Found</h1>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          This country section is not published yet.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/countries')}
          className="mt-5 rounded-xl bg-[#243B75] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Browse All Countries
        </button>
      </div>
    );
  }

  const categories = getCategoriesForCountry(country.slug);
  const exams = getExamsByCountry(country.slug);
  const tools = getToolsForCountry(country.slug).slice(0, 6);
  const articles = getPublishedArticles().filter((a) => a.countrySlug === country.slug);
  const otherCountries = getPublishedCountries().filter((c) => c.slug !== country.slug).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Countries', path: '/countries' },
            { label: country.name },
          ]}
          onNavigate={onNavigate}
        />

        {/* Country Overview Header */}
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-4">
            <CountryFlag code={country.code} className="w-12 h-8" />
            <div>
              <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
                {country.region} · Currency: {country.currencyCode} ({country.currencySymbol.trim()})
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101B3D] dark:text-white mt-0.5">
                {country.name} – Jobs, Government Exams and Recruitment
              </h1>
            </div>
          </div>

          <p className="mt-4 text-base text-[#172554] dark:text-slate-200 leading-relaxed max-w-4xl">
            {country.overview}
          </p>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed max-w-4xl">
            {country.systemNotes}
          </p>

          <div className="mt-6 pt-5 border-t border-[#DCE4F2] dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#64748B] dark:text-slate-300">
              Official Jobs Gateway:{' '}
              <span className="font-semibold text-[#101B3D] dark:text-white">{country.officialJobsPortalName}</span>
            </div>
            <a
              href={country.officialJobsPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-4 py-2 text-xs font-semibold transition-colors"
            >
              <span>Visit Official {country.name} Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Country-Specific Examination & Recruitment Categories */}
      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          {country.name} Examination &amp; Job Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              itemCountLabel={cat.sector}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* Competitive & Licensing Examinations in Country */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white">
            Featured Examinations &amp; Recruitment Tracks in {country.name}
          </h2>
          <a
            href={`/search?country=${country.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/search?country=${country.slug}`);
            }}
            className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
          >
            Filter {country.name} in Search →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {exams.map((ex) => (
            <ExamCard key={ex.id} exam={ex} countryName={country.name} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* Qualification Pathways */}
      <section className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          Qualification-Based Pathways in {country.name}
        </h2>
        <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
          Filter opportunities by recognized credential level in {country.name}:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {country.popularQualifications.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onNavigate(`/search?country=${country.slug}&q=${encodeURIComponent(q.split('/')[0].trim())}`)}
              className="rounded-lg border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#172554] dark:text-slate-200 hover:border-[#243B75] dark:hover:border-[#06B6D4] cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </section>

      {/* Country-Specific Tools */}
      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          Recommended Tools for {country.name} Applicants
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((t) => (
            <ToolCard
              key={t.id}
              tool={t}
              onNavigate={onNavigate}
              bookmarked={bookmarks.includes(t.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Country-Specific Articles */}
      <section className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
        <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
          {country.name} Career &amp; Exam Articles
        </h2>
        {articles.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((art) => (
              <a
                key={art.id}
                href={`/article/${art.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/article/${art.slug}`);
                }}
                className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 p-4 hover:border-[#243B75]"
              >
                <p className="font-semibold text-[#101B3D] dark:text-white">{art.title}</p>
                <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">{art.introduction}</p>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
            Country-specific articles for {country.name} are queued in editorial draft. Verify live recruitment announcements directly on{' '}
            <a
              href={country.officialJobsPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
            >
              {country.officialJobsPortalName}
            </a>
            .
          </p>
        )}
      </section>

      {/* FAQs */}
      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          {country.name} Recruitment FAQs
        </h2>
        <FaqAccordion faqs={country.faqs} />
      </section>

      {/* Related Countries */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Globe2 className="w-5 h-5 text-[#243B75] dark:text-[#06B6D4]" />
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">Explore Other Country Hubs</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherCountries.map((c) => (
            <CountryCard key={c.id} country={c} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}
