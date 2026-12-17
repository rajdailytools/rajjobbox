import type { ArticleRecord } from '../types/content.ts';

/**
 * Initial 4 editorial article slots are intentionally kept as 'draft'
 * until content is reviewed and approved for publication by Raj Singh Sengar.
 * Draft articles do not appear publicly or in sitemap.xml.
 */
export const ARTICLES: ArticleRecord[] = [
  {
    id: 'art-1',
    slug: 'how-to-prepare-for-government-exams-beginners-guide',
    title: "How to Prepare for Government Exams: Complete Beginner's Guide",
    countrySlug: 'india',
    categorySlug: 'government-jobs',
    introduction:
      'Draft editorial outline covering official syllabus analysis, exam stages, and disciplined study planning.',
    mainContent: [
      'Draft placeholder awaiting approved editorial content.',
    ],
    faqs: [],
    relatedToolSlugs: ['exam-age-limit-calculator', 'study-timetable-generator', 'negative-marking-calculator'],
    officialSources: [],
    seoTitle: "How to Prepare for Government Exams: Complete Beginner's Guide | RajJobBox",
    metaDescription: 'Step-by-step beginner framework for approaching government and competitive examinations.',
    canonicalUrl: 'https://rajjobbox.online/article/how-to-prepare-for-government-exams-beginners-guide',
    status: 'draft',
  },
  {
    id: 'art-2',
    slug: 'how-to-check-eligibility-for-international-competitive-examinations',
    title: 'How to Check Your Eligibility for International Competitive Examinations',
    countrySlug: 'united-states',
    categorySlug: 'civil-services',
    introduction:
      'Draft editorial outline explaining age cut-off dates, credential equivalency, nationality, and official notification verification.',
    mainContent: [
      'Draft placeholder awaiting approved editorial content.',
    ],
    faqs: [],
    relatedToolSlugs: ['exam-eligibility-checker', 'exam-age-limit-calculator', 'cgpa-to-percentage-converter'],
    officialSources: [],
    seoTitle: 'How to Check Your Eligibility for International Competitive Examinations | RajJobBox',
    metaDescription: 'Learn how to verify age limits, academic qualifications, and official criteria across international exams.',
    canonicalUrl: 'https://rajjobbox.online/article/how-to-check-eligibility-for-international-competitive-examinations',
    status: 'draft',
  },
  {
    id: 'art-3',
    slug: 'how-to-build-an-effective-study-timetable',
    title: 'How to Build an Effective Study Timetable',
    countrySlug: 'united-kingdom',
    categorySlug: 'teaching-and-education',
    introduction:
      'Draft editorial outline on subject weighting, revision spacing, mock test review, and sustainable rest days.',
    mainContent: [
      'Draft placeholder awaiting approved editorial content.',
    ],
    faqs: [],
    relatedToolSlugs: ['study-timetable-generator', 'study-time-calculator', 'daily-study-planner'],
    officialSources: [],
    seoTitle: 'How to Build an Effective Study Timetable | RajJobBox',
    metaDescription: 'Practical framework for designing a realistic and sustainable examination study timetable.',
    canonicalUrl: 'https://rajjobbox.online/article/how-to-build-an-effective-study-timetable',
    status: 'draft',
  },
  {
    id: 'art-4',
    slug: 'how-to-prepare-a-professional-resume-for-international-job-applications',
    title: 'How to Prepare a Professional Resume for International Job Applications',
    countrySlug: 'canada',
    categorySlug: 'private-sector-recruitment',
    introduction:
      'Draft editorial outline covering regional CV conventions, quantified achievements, work experience calculations, and formatting standards.',
    mainContent: [
      'Draft placeholder awaiting approved editorial content.',
    ],
    faqs: [],
    relatedToolSlugs: ['resume-score-checklist', 'work-experience-calculator', 'job-application-tracker'],
    officialSources: [],
    seoTitle: 'How to Prepare a Professional Resume for International Job Applications | RajJobBox',
    metaDescription: 'Key conventions and checklist standards for preparing international job and public-sector resumes.',
    canonicalUrl: 'https://rajjobbox.online/article/how-to-prepare-a-professional-resume-for-international-job-applications',
    status: 'draft',
  },
];
