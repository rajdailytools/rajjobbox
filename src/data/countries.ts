import type { CountryRecord } from '../types/content.ts';

export const COUNTRIES: CountryRecord[] = [
  {
    id: 'in',
    slug: 'india',
    name: 'India',
    code: 'IN',
    region: 'South Asia',
    currencyCode: 'INR',
    currencySymbol: '₹',
    defaultGradeScale: 'in',
    defaultCgpaFormula: 'cbse95',
    officialJobsPortalName: 'National Career Service (NCS)',
    officialJobsPortalUrl: 'https://www.ncs.gov.in',
    overview:
      'Calculators, planners, and score converters tailored for Indian competitive examinations, public-sector applications, university CGPA transcripts, and INR compensation planning.',
    systemNotes:
      'Supports INR (₹) currency, customizable age limits and relaxation inputs, negative marking deductions, and 10-point CGPA-to-percentage formulas.',
    categorySlugs: [
      'civil-services',
      'government-jobs',
      'banking-and-finance',
      'railway-and-transport',
      'defence-and-military',
      'teaching-and-education',
      'engineering-entrance-exams',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'exam-age-limit-calculator',
      'negative-marking-calculator',
      'cgpa-to-percentage-converter',
      'salary-calculator',
    ],
    faqs: [
      {
        question: 'Which currency and grading defaults apply on the India tools page?',
        answer:
          'Salary tools pre-select INR (₹) and CGPA converters default to the 10-point scale (including 9.5×, ×10, and custom formulas), all adjustable manually.',
      },
      {
        question: 'Do the eligibility and age calculators assume Indian exam rules?',
        answer:
          'No. You enter the exact official cut-off date, age bounds, and relaxation years from the official notification you are applying for.',
      },
    ],
    seoTitle: 'Job and Exam Calculators in India | RajJobBox',
    metaDescription:
      'Use free Indian job and exam calculators: age limit, negative marking, CGPA to percentage, eligibility checker, study planner, and INR salary tools.',
    status: 'published',
  },
  {
    id: 'us',
    slug: 'usa',
    aliases: ['united-states'],
    name: 'United States',
    displayName: 'USA',
    code: 'US',
    region: 'North America',
    currencyCode: 'USD',
    currencySymbol: '$',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'USAJOBS (U.S. Office of Personnel Management)',
    officialJobsPortalUrl: 'https://www.usajobs.gov',
    overview:
      'Career, compensation, and academic tools configured for United States federal hiring, licensing preparation, hourly-to-annual wage conversions, and 4.0 GPA scales.',
    systemNotes:
      'Includes USD ($) defaults, hourly-to-monthly/annual pay period conversions, US letter grade mapping (A–F), and work experience verification.',
    categorySlugs: [
      'government-jobs',
      'administrative-services',
      'defence-and-military',
      'police-recruitment',
      'healthcare-and-medical',
      'professional-certifications',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'hourly-to-monthly-salary-converter',
      'salary-calculator',
      'work-experience-calculator',
      'resume-score-checklist',
    ],
    faqs: [
      {
        question: 'Which salary and GPA defaults are available for USA?',
        answer:
          'Compensation tools support USD ($) with hourly, weekly, bi-weekly, monthly, and annual pay views, while academic calculators support 4.0 GPA and US A–F letter scales.',
      },
    ],
    seoTitle: 'Career and Examination Tools in USA | RajJobBox',
    metaDescription:
      'Free USA career and exam tools including USD salary and hourly converters, work experience calculator, 4.0 GPA tools, and resume checklist.',
    status: 'published',
  },
  {
    id: 'gb',
    slug: 'uk',
    aliases: ['united-kingdom'],
    name: 'United Kingdom',
    displayName: 'UK',
    code: 'UK',
    region: 'Europe',
    currencyCode: 'GBP',
    currencySymbol: '£',
    defaultGradeScale: 'uk',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'Civil Service Jobs UK',
    officialJobsPortalUrl: 'https://www.civilservicejobs.service.gov.uk',
    overview:
      'Job and examination preparation tools tailored for United Kingdom Civil Service, NHS, university degree classifications, GBP salary estimates, and notice period calculations.',
    systemNotes:
      'Supports GBP (£) compensation planning, UK Honours degree classification mapping (1st, 2:1, 2:2, 3rd), and customizable notice period timelines.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'healthcare-and-medical',
      'teaching-and-education',
      'police-recruitment',
      'professional-certifications',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'salary-calculator',
      'notice-period-calculator',
      'grade-calculator',
      'job-application-tracker',
    ],
    faqs: [
      {
        question: 'Does the Grade Calculator support UK Honours classifications?',
        answer:
          'Yes. Select UK Honours Classification inside the Grade Calculator to map weighted coursework scores to 1st, 2:1, 2:2, and 3rd thresholds.',
      },
    ],
    seoTitle: 'Job and Exam Tools in UK | RajJobBox',
    metaDescription:
      'Explore UK job and exam tools: GBP salary calculator, notice period calculator, UK Honours grade tool, and application tracker on RajJobBox.',
    status: 'published',
  },
  {
    id: 'ca',
    slug: 'canada',
    name: 'Canada',
    code: 'CA',
    region: 'North America',
    currencyCode: 'CAD',
    currencySymbol: 'C$',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'GC Jobs & Job Bank Canada',
    officialJobsPortalUrl: 'https://www.canada.ca/en/services/jobs/opportunities/government.html',
    overview:
      'Examination, skilled-trades experience, and CAD compensation utilities built for Canadian public-service competitions, hourly/salaried roles, and academic evaluations.',
    systemNotes:
      'Pre-configures CAD (C$) pay calculators, cumulative work experience tracking (with overlap merging), and 4.0 GPA / percentage conversions.',
    categorySlugs: [
      'public-service-recruitment',
      'government-jobs',
      'skilled-trades-and-vocational-exams',
      'language-proficiency-exams',
      'healthcare-and-medical',
      'professional-certifications',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'hourly-to-monthly-salary-converter',
      'work-experience-calculator',
      'exam-eligibility-checker',
      'resume-score-checklist',
    ],
    faqs: [
      {
        question: 'Can I calculate non-overlapping work experience for Canadian applications?',
        answer:
          'Yes. The Work Experience Calculator merges overlapping employment dates when enabled so cumulative duration is counted accurately.',
      },
    ],
    seoTitle: 'Career and Exam Tools in Canada | RajJobBox',
    metaDescription:
      'Free Canadian career and exam utilities: CAD hourly and salary calculators, work experience calculator, eligibility checker, and resume audit.',
    status: 'published',
  },
  {
    id: 'au',
    slug: 'australia',
    name: 'Australia',
    code: 'AU',
    region: 'Oceania',
    currencyCode: 'AUD',
    currencySymbol: 'A$',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'APSJobs (Australian Public Service)',
    officialJobsPortalUrl: 'https://www.apsjobs.gov.au',
    overview:
      'Interactive salary, notice period, study planning, and application tracking tools adapted for Australian public-service, medical/academic, and private-sector applicants.',
    systemNotes:
      'Pre-selects AUD (A$) across compensation tools alongside flexible study timetable and assessment score calculators.',
    categorySlugs: [
      'public-service-recruitment',
      'government-jobs',
      'defence-and-military',
      'healthcare-and-medical',
      'skilled-trades-and-vocational-exams',
      'language-proficiency-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'salary-calculator',
      'notice-period-calculator',
      'study-timetable-generator',
      'job-application-tracker',
    ],
    faqs: [
      {
        question: 'Can Australian hourly rates be converted to annual and monthly pay?',
        answer:
          'Yes. Use the Hourly to Monthly Salary Converter with AUD (A$) selected and enter your weekly hours and overtime.',
      },
    ],
    seoTitle: 'Job and Exam Tools in Australia | RajJobBox',
    metaDescription:
      'Use free Australian job and exam tools: AUD salary & hourly converters, notice period calculator, study planner, and application tracker.',
    status: 'published',
  },
  {
    id: 'de',
    slug: 'germany',
    name: 'Germany',
    code: 'DE',
    region: 'Europe',
    currencyCode: 'EUR',
    currencySymbol: '€',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'SERVICE.BUND.DE & Bundesagentur für Arbeit',
    officialJobsPortalUrl: 'https://www.service.bund.de',
    overview:
      'Euro-denominated compensation calculators, notice period timelines, work experience tools, and study planners designed for careers and exams in Germany.',
    systemNotes:
      'Pre-selects EUR (€) currency and supports customizable notice periods in months, weeks, or days as well as weighted grade calculations.',
    categorySlugs: [
      'public-service-recruitment',
      'administrative-services',
      'skilled-trades-and-vocational-exams',
      'language-proficiency-exams',
      'technical-and-it-certifications',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'grade-calculator',
      'notice-period-calculator',
      'salary-calculator',
      'work-experience-calculator',
    ],
    faqs: [
      {
        question: 'Can I calculate multi-month notice periods common in Germany?',
        answer:
          'Yes. The Notice Period Calculator accepts calendar months, weeks, or days and displays your exact Last Working Day.',
      },
    ],
    seoTitle: 'Job and Career Tools in Germany | RajJobBox',
    metaDescription:
      'Explore free career and exam tools for Germany: EUR salary calculator, monthly notice period calculator, work experience, and study planners.',
    status: 'published',
  },
  {
    id: 'fr',
    slug: 'france',
    name: 'France',
    code: 'FR',
    region: 'Europe',
    currencyCode: 'EUR',
    currencySymbol: '€',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'Choisir le service public',
    officialJobsPortalUrl: 'https://choisirleservicepublic.gouv.fr',
    overview:
      'Competitive examination countdowns, study time planners, weighted marks calculators, and EUR salary tools for candidates preparing in France.',
    systemNotes:
      'Supports weighted multi-stage exam scoring (written + oral), EUR (€) compensation, and custom exam age checks.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'administrative-services',
      'teaching-and-education',
      'engineering-entrance-exams',
      'language-proficiency-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'exam-countdown-calculator',
      'study-time-calculator',
      'marks-calculator',
      'salary-calculator',
    ],
    faqs: [
      {
        question: 'How can I calculate combined written and oral exam weights?',
        answer:
          'Use our Marks Calculator to assign percentage weights to written and oral stages and compute your composite score.',
      },
    ],
    seoTitle: 'Job and Exam Tools in France | RajJobBox',
    metaDescription:
      'Free exam and career tools for France: weighted marks calculator, exam countdown, study planner, and EUR salary calculator.',
    status: 'published',
  },
  {
    id: 'ae',
    slug: 'uae',
    aliases: ['united-arab-emirates'],
    name: 'United Arab Emirates',
    displayName: 'UAE',
    code: 'AE',
    region: 'Middle East',
    currencyCode: 'AED',
    currencySymbol: 'AED',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'FAHR & Nafis Federal Careers',
    officialJobsPortalUrl: 'https://www.fahr.gov.ae',
    overview:
      'AED salary calculators, cumulative clinical/work experience calculators, notice period timelines, and application trackers built for UAE government and private-sector professionals.',
    systemNotes:
      'Defaults to AED currency, supports zero-tax or custom-deduction take-home pay modeling, and merges multi-employer experience durations.',
    categorySlugs: [
      'government-jobs',
      'public-service-recruitment',
      'healthcare-and-medical',
      'banking-and-finance',
      'technical-and-it-certifications',
      'private-sector-recruitment',
    ],
    popularQualifications: ['Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'salary-calculator',
      'work-experience-calculator',
      'notice-period-calculator',
      'job-application-tracker',
    ],
    faqs: [
      {
        question: 'Does the UAE Salary Calculator allow 0% income tax settings?',
        answer:
          'Yes. You control both income tax and pension/social deduction percentages manually, including 0% tax.',
      },
    ],
    seoTitle: 'Job and Career Tools in UAE | RajJobBox',
    metaDescription:
      'Use free UAE job and career calculators: AED salary calculator, work experience verification, notice period tool, and application tracker.',
    status: 'published',
  },
  {
    id: 'sg',
    slug: 'singapore',
    name: 'Singapore',
    code: 'SG',
    region: 'Southeast Asia',
    currencyCode: 'SGD',
    currencySymbol: 'S$',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'Careers@Gov & MyCareersFuture',
    officialJobsPortalUrl: 'https://www.careers.gov.sg',
    overview:
      'SGD compensation calculators, GPA/percentage converters, notice period schedulers, and resume checklists for Singapore public-service and corporate applicants.',
    systemNotes:
      'Pre-selects SGD (S$) currency with customizable CPF/deduction percentages and 4.0/5.0 GPA scale options.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'banking-and-finance',
      'technical-and-it-certifications',
      'teaching-and-education',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'salary-calculator',
      'notice-period-calculator',
      'work-experience-calculator',
      'resume-score-checklist',
    ],
    faqs: [
      {
        question: 'Can I factor CPF contributions into the Singapore Salary Calculator?',
        answer:
          'Yes. Enter your applicable employee contribution percentage in the Pension / PF / Social Deduction field to model monthly take-home SGD pay.',
      },
    ],
    seoTitle: 'Job and Exam Tools in Singapore | RajJobBox',
    metaDescription:
      'Free Singapore job and career tools: SGD salary calculator, notice period calculator, GPA converters, and resume checklist.',
    status: 'published',
  },
  {
    id: 'jp',
    slug: 'japan',
    name: 'Japan',
    code: 'JP',
    region: 'East Asia',
    currencyCode: 'JPY',
    currencySymbol: '¥',
    defaultGradeScale: 'us',
    defaultCgpaFormula: 'scale4',
    officialJobsPortalName: 'National Personnel Authority (Jinjiin)',
    officialJobsPortalUrl: 'https://www.jinji.go.jp',
    overview:
      'Examination countdowns, weekly study timetable generators, negative marking calculators, and JPY salary calculators tailored for Japan’s public-service, IT, and language test candidates.',
    systemNotes:
      'Supports JPY (¥) currency and structured study planning tools for long-cycle annual examinations.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'technical-and-it-certifications',
      'language-proficiency-exams',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['School', 'Undergraduate', 'Graduate', 'Postgraduate', 'Professional'],
    recommendedToolSlugs: [
      'exam-countdown-calculator',
      'study-timetable-generator',
      'salary-calculator',
      'daily-study-planner',
    ],
    faqs: [
      {
        question: 'Can I plan long-term exam prep in Japan with these tools?',
        answer:
          'Yes. Combine the Exam Countdown Calculator, Study Time Calculator, and Daily Study Planner to manage multi-month preparation.',
      },
    ],
    seoTitle: 'Job and Exam Tools in Japan | RajJobBox',
    metaDescription:
      'Explore free exam and career tools for Japan: JPY salary calculator, exam countdown, study timetable generator, and daily planner.',
    status: 'published',
  },
];
