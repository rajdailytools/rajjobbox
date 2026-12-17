export type PublishStatus = 'published' | 'draft';

export type VerificationTag =
  | 'Confirmed'
  | 'Historical'
  | 'Expected'
  | 'User-provided'
  | 'Not verified yet';

export type SectorType = 'Government' | 'Private' | 'Academic & Licensing';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OfficialLink {
  label: string;
  url: string;
  verification: VerificationTag;
}

export interface CategoryRecord {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  sector: SectorType;
  iconName: string;
  status: PublishStatus;
}

export interface CountryRecord {
  id: string;
  slug: string;
  name: string;
  code: string;
  region: string;
  currencyCode: string;
  currencySymbol: string;
  officialJobsPortalName: string;
  officialJobsPortalUrl: string;
  overview: string;
  systemNotes: string;
  categorySlugs: string[];
  popularQualifications: string[];
  recommendedToolSlugs: string[];
  faqs: FaqItem[];
  seoTitle: string;
  metaDescription: string;
  status: PublishStatus;
}

export interface ExamDetailField {
  value: string;
  verification: VerificationTag;
}

export interface ExamRecord {
  id: string;
  slug: string;
  title: string;
  shortName: string;
  countrySlug: string;
  categorySlug: string;
  sector: SectorType;
  examType: 'Competitive Exam' | 'Recruitment Selection' | 'Licensing & Certification' | 'Entrance Exam';
  qualification: string;
  conductingOrganization: string;
  overview: string;
  eligibility: ExamDetailField;
  educationalQualification: ExamDetailField;
  ageRequirements: ExamDetailField;
  applicationProcess: ExamDetailField;
  examinationPattern: ExamDetailField;
  syllabusSummary: ExamDetailField;
  selectionProcess: ExamDetailField;
  importantDates: ExamDetailField;
  applicationFees: ExamDetailField;
  requiredDocuments: ExamDetailField;
  preparationStrategy: string;
  recommendedToolSlugs: string[];
  officialSources: OfficialLink[];
  faqs: FaqItem[];
  publishedYear?: number;
  seoTitle: string;
  metaDescription: string;
  status: PublishStatus;
}

export interface ToolRecord {
  id: string;
  slug: string;
  name: string;
  category: 'Examination Planning' | 'Marks & Preparation' | 'Job & Career';
  shortDescription: string;
  longDescription: string;
  iconName: string;
  popular: boolean;
  countryRelevantSlugs: string[] | 'all';
  faqs: FaqItem[];
  seoTitle: string;
  metaDescription: string;
  status: PublishStatus;
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleRecord {
  id: string;
  slug: string;
  title: string;
  countrySlug: string;
  categorySlug: string;
  examSlug?: string;
  introduction: string;
  mainContent: string[];
  tables?: ArticleTable[];
  imageUrl?: string;
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  officialSources: OfficialLink[];
  seoTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  publishedAt?: string;
  status: PublishStatus;
}
