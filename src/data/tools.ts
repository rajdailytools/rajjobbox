import type { ToolRecord } from '../types/content.ts';

export const TOOLS: ToolRecord[] = [
  {
    id: 'tool-1',
    slug: 'exam-age-limit-calculator',
    name: 'Exam Age Limit Calculator',
    category: 'Examination Planning',
    shortDescription: 'Calculate exact age on the official exam cut-off date including custom category or service relaxations.',
    longDescription:
      'Check whether your exact age in years, months, and days meets an examination’s official minimum and maximum age rules on its notified reference date.',
    iconName: 'CalendarCheck',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'How does the Exam Age Limit Calculator handle age relaxation?',
        answer: 'You enter the official base maximum age and any applicable relaxation years from your exam notification; the tool adds them transparently without guessing.',
      },
    ],
    seoTitle: 'Exam Age Limit Calculator – Check Cut-off Date Eligibility | RajJobBox',
    metaDescription: 'Calculate exact age on any competitive exam cut-off date with custom min/max age limits and relaxation support.',
    status: 'published',
  },
  {
    id: 'tool-2',
    slug: 'exam-eligibility-checker',
    name: 'Exam Eligibility Checker',
    category: 'Examination Planning',
    shortDescription: 'Compare your qualifications, age, marks, and attempts against the official exam notification criteria.',
    longDescription:
      'Enter the official notification requirements alongside your personal credentials to evaluate criterion-by-criterion eligibility with zero assumptions.',
    iconName: 'ClipboardCheck',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Does this checker assume universal eligibility rules?',
        answer: 'No. Every country and exam sets distinct requirements, so you input the exact official rules from the notification you are applying for.',
      },
    ],
    seoTitle: 'Exam Eligibility Checker – Verify Official Requirements | RajJobBox',
    metaDescription: 'Check exam eligibility transparently by comparing age, education, minimum score, and attempt limits against official criteria.',
    status: 'published',
  },
  {
    id: 'tool-3',
    slug: 'exam-countdown-calculator',
    name: 'Exam Countdown Calculator',
    category: 'Examination Planning',
    shortDescription: 'Track exact days, weeks, months, and study hours remaining until your examination date.',
    longDescription:
      'Compute the precise time remaining before your upcoming exam or application deadline, complete with weekly milestone intervals.',
    iconName: 'Timer',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Can I copy the countdown summary?',
        answer: 'Yes, click Copy Result to copy the exact remaining days, weeks, and milestone schedule.',
      },
    ],
    seoTitle: 'Exam Countdown Calculator – Days & Weeks Left | RajJobBox',
    metaDescription: 'Calculate exact days, weeks, and hours left until your examination date or application deadline.',
    status: 'published',
  },
  {
    id: 'tool-4',
    slug: 'study-time-calculator',
    name: 'Study Time Calculator',
    category: 'Examination Planning',
    shortDescription: 'Estimate required daily and weekly study hours to complete your syllabus before exam day.',
    longDescription:
      'Balance total syllabus hours against remaining days and rest days to see whether your study plan is comfortable, intensive, or needs adjustment.',
    iconName: 'Clock',
    popular: false,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'How are rest days factored in?',
        answer: 'Rest days per week are subtracted from active study days before computing the required daily study hours.',
      },
    ],
    seoTitle: 'Study Time Calculator – Syllabus Hours & Daily Pacing | RajJobBox',
    metaDescription: 'Calculate daily and weekly study hours required to finish your syllabus on time with rest days included.',
    status: 'published',
  },
  {
    id: 'tool-5',
    slug: 'study-timetable-generator',
    name: 'Study Timetable Generator',
    category: 'Examination Planning',
    shortDescription: 'Generate a balanced weekly study schedule distributed across weighted exam subjects.',
    longDescription:
      'Add your subjects with priority weights, daily available hours, and focus/break durations to create an actionable weekly study timetable.',
    iconName: 'CalendarDays',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'How does subject weighting work?',
        answer: 'Subjects with higher priority weights receive proportionally more weekly study slots across your schedule.',
      },
    ],
    seoTitle: 'Study Timetable Generator – Weekly Exam Schedule Builder | RajJobBox',
    metaDescription: 'Build a structured weekly study timetable with weighted subjects, focus blocks, and break intervals.',
    status: 'published',
  },
  {
    id: 'tool-6',
    slug: 'daily-study-planner',
    name: 'Daily Study Planner',
    category: 'Examination Planning',
    shortDescription: 'Plan, prioritize, and track daily study tasks locally in your browser with automatic saving.',
    longDescription:
      'Organize daily study targets by subject, duration, and priority, and track completion percentage right inside your browser.',
    iconName: 'ListTodo',
    popular: false,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Where are my daily study tasks stored?',
        answer: 'All tasks are stored privately in your browser’s localStorage and never sent to an external server.',
      },
    ],
    seoTitle: 'Daily Study Planner – Track Exam Study Tasks | RajJobBox',
    metaDescription: 'Free browser-based daily study planner to organize subjects, target minutes, and completion progress.',
    status: 'published',
  },
  {
    id: 'tool-7',
    slug: 'exam-percentage-calculator',
    name: 'Exam Percentage Calculator',
    category: 'Marks & Preparation',
    shortDescription: 'Compute overall percentage from single totals or multi-subject score sheets with step-by-step math.',
    longDescription:
      'Quickly calculate exact exam percentages either from total marks obtained or across an unlimited list of individual subjects.',
    iconName: 'Percent',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Does it support multi-subject mark sheets?',
        answer: 'Yes. Switch to Multi-Subject mode to add each subject’s obtained and maximum marks.',
      },
    ],
    seoTitle: 'Exam Percentage Calculator – Single & Multi-Subject | RajJobBox',
    metaDescription: 'Calculate exact exam percentages for single totals or multi-subject mark sheets with step-by-step formulas.',
    status: 'published',
  },
  {
    id: 'tool-8',
    slug: 'marks-calculator',
    name: 'Marks Calculator',
    category: 'Marks & Preparation',
    shortDescription: 'Compute composite exam scores, section totals, and marks needed to reach your target.',
    longDescription:
      'Combine weighted written and interview/practical scores or find out exactly how many marks you need in your remaining papers.',
    iconName: 'Calculator',
    popular: false,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Can I calculate weighted exam + interview scores?',
        answer: 'Yes. Enter each stage’s score, maximum marks, and weight percentage to see the exact composite score.',
      },
    ],
    seoTitle: 'Marks Calculator – Weighted & Target Score Tool | RajJobBox',
    metaDescription: 'Calculate raw, weighted composite, and target exam marks accurately for competitive assessments.',
    status: 'published',
  },
  {
    id: 'tool-9',
    slug: 'grade-calculator',
    name: 'Grade Calculator',
    category: 'Marks & Preparation',
    shortDescription: 'Calculate weighted course grades and required final exam scores across international scales.',
    longDescription:
      'Supports weighted assignments/exams plus US Letter, UK Honours, and 10-point grading mappings along with final-score target calculation.',
    iconName: 'Award',
    popular: false,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Which grading scales are included?',
        answer: 'Choose between US Letter (A–F), UK Honours classification, or 10-Point Grade mapping.',
      },
    ],
    seoTitle: 'Grade Calculator – Weighted & Final Exam Target | RajJobBox',
    metaDescription: 'Compute weighted grades across international grading systems and find the score needed on your final exam.',
    status: 'published',
  },
  {
    id: 'tool-10',
    slug: 'cgpa-to-percentage-converter',
    name: 'CGPA to Percentage Converter',
    category: 'Marks & Preparation',
    shortDescription: 'Convert 10.0, 5.0, or 4.0 CGPA to percentage using standard institutional formulas or custom rules.',
    longDescription:
      'Supports CBSE 9.5 multiplier, direct ×10, engineering offset `(CGPA − 0.75) × 10`, 4.0-scale conversion, and custom formula multipliers.',
    iconName: 'ArrowRightLeft',
    popular: true,
    countryRelevantSlugs: ['india', 'united-states', 'canada', 'singapore'],
    faqs: [
      {
        question: 'Why are multiple CGPA conversion formulas offered?',
        answer: 'Universities and boards use different official conversion formulas. Always select the formula specified by your institution.',
      },
    ],
    seoTitle: 'CGPA to Percentage Converter (10.0, 5.0, 4.0 Scales) | RajJobBox',
    metaDescription: 'Convert CGPA to percentage using 9.5, ×10, offset, or custom institutional formulas accurately.',
    status: 'published',
  },
  {
    id: 'tool-11',
    slug: 'percentage-to-cgpa-converter',
    name: 'Percentage to CGPA Converter',
    category: 'Marks & Preparation',
    shortDescription: 'Convert percentage marks into 10.0, 5.0, or 4.0 CGPA equivalents transparently.',
    longDescription:
      'Reverse-convert exam percentages to CGPA across common university scales with clear formula steps.',
    iconName: 'RefreshCw',
    popular: false,
    countryRelevantSlugs: ['india', 'united-states', 'canada', 'singapore'],
    faqs: [
      {
        question: 'Is Percentage to CGPA exact for foreign applications?',
        answer: 'Credential evaluators (such as WES or university admissions offices) apply institution-specific scales; use this tool with the matching formula.',
      },
    ],
    seoTitle: 'Percentage to CGPA Converter – 10, 5 & 4 Scales | RajJobBox',
    metaDescription: 'Convert percentage marks to CGPA on 10.0, 5.0, or 4.0 scales with transparent formula explanations.',
    status: 'published',
  },
  {
    id: 'tool-12',
    slug: 'negative-marking-calculator',
    name: 'Negative Marking Calculator',
    category: 'Marks & Preparation',
    shortDescription: 'Compute net exam score, deduction penalty, and accuracy for 1/3, 1/4, 1/2, or custom negative marking.',
    longDescription:
      'Essential for UPSC, SSC, banking, and aptitude tests with negative marking. Inspect positive marks, deducted marks, net score, and accuracy rate.',
    iconName: 'MinusCircle',
    popular: true,
    countryRelevantSlugs: ['india', 'france', 'japan'],
    faqs: [
      {
        question: 'Can I enter custom negative mark penalties?',
        answer: 'Yes. Pick 1/4 (0.25), 1/3 (0.333), 1/2 (0.5), or enter any custom deduction ratio.',
      },
    ],
    seoTitle: 'Negative Marking Calculator – Net Exam Score & Accuracy | RajJobBox',
    metaDescription: 'Calculate net competitive exam score after negative marking penalties (1/4, 1/3, 1/2, or custom).',
    status: 'published',
  },
  {
    id: 'tool-13',
    slug: 'salary-calculator',
    name: 'Salary Calculator',
    category: 'Job & Career',
    shortDescription: 'Calculate gross and net take-home pay across 9 international currencies with custom deduction inputs.',
    longDescription:
      'Convert between annual and monthly pay in INR, USD, GBP, CAD, AUD, EUR, JPY, AED, or SGD while factoring in allowances, taxes, and retirement contributions.',
    iconName: 'Wallet',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Does this salary calculator invent tax rates?',
        answer: 'No. Because tax brackets vary by jurisdiction and filing status, you enter your effective tax and retirement deduction percentages.',
      },
    ],
    seoTitle: 'International Salary Calculator – Gross & Take-Home Pay | RajJobBox',
    metaDescription: 'Calculate annual, monthly, weekly, and hourly take-home salary across 9 country currencies.',
    status: 'published',
  },
  {
    id: 'tool-14',
    slug: 'hourly-to-monthly-salary-converter',
    name: 'Hourly to Monthly Salary Converter',
    category: 'Job & Career',
    shortDescription: 'Convert hourly wages with optional overtime into daily, weekly, bi-weekly, monthly, and annual pay.',
    longDescription:
      'Ideal for international hourly roles, contract engagements, and part-time or full-time job offer comparisons across currencies.',
    iconName: 'Banknote',
    popular: false,
    countryRelevantSlugs: ['united-states', 'united-kingdom', 'canada', 'australia', 'germany', 'singapore'],
    faqs: [
      {
        question: 'How is monthly salary calculated from hourly pay?',
        answer: 'Annual earnings (weekly base + weekly overtime × weeks/year) are divided by 12 to give an exact average monthly figure.',
      },
    ],
    seoTitle: 'Hourly to Monthly Salary Converter – Multi-Currency | RajJobBox',
    metaDescription: 'Convert hourly wage to monthly, bi-weekly, weekly, and annual salary with overtime support.',
    status: 'published',
  },
  {
    id: 'tool-15',
    slug: 'work-experience-calculator',
    name: 'Work Experience Calculator',
    category: 'Job & Career',
    shortDescription: 'Calculate exact cumulative work experience across multiple roles in years, months, and days.',
    longDescription:
      'Add multiple job tenures, automatically merge overlapping intervals if desired, and export a formatted experience summary for job applications.',
    iconName: 'Briefcase',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'How are overlapping job dates handled?',
        answer: 'You can toggle interval merging so concurrent roles are not double-counted when calculating official eligibility experience.',
      },
    ],
    seoTitle: 'Work Experience Calculator – Exact Years, Months & Days | RajJobBox',
    metaDescription: 'Calculate total work experience across multiple jobs with overlap handling for resumes and official forms.',
    status: 'published',
  },
  {
    id: 'tool-16',
    slug: 'notice-period-calculator',
    name: 'Notice Period Calculator',
    category: 'Job & Career',
    shortDescription: 'Determine your exact last working day from resignation date, notice duration, and leave offsets.',
    longDescription:
      'Supports notice periods in days, weeks, or months, calculates calendar vs weekday counts, and accounts for optional employer-approved leave offsets.',
    iconName: 'CalendarClock',
    popular: false,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Does the calculator show working days vs calendar days?',
        answer: 'Yes. It displays your Last Working Day along with total calendar days and Monday–Friday working days.',
      },
    ],
    seoTitle: 'Notice Period Calculator – Find Your Last Working Day | RajJobBox',
    metaDescription: 'Calculate your exact last working day from your resignation date and notice period in days, weeks, or months.',
    status: 'published',
  },
  {
    id: 'tool-17',
    slug: 'job-application-tracker',
    name: 'Job Application Tracker',
    category: 'Job & Career',
    shortDescription: 'Organize government exam applications and private-sector job submissions locally in your browser.',
    longDescription:
      'Log roles, organizations, countries, sectors, deadlines, statuses, and official links with instant filtering and CSV export.',
    iconName: 'FolderKanban',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Can I export my tracked applications?',
        answer: 'Yes, export your saved applications directly to a CSV file at any time.',
      },
    ],
    seoTitle: 'Job Application Tracker – Exam & Career Submission Log | RajJobBox',
    metaDescription: 'Track government exam forms and private-sector job applications privately in your browser with CSV export.',
    status: 'published',
  },
  {
    id: 'tool-18',
    slug: 'resume-score-checklist',
    name: 'Resume Score Checklist',
    category: 'Job & Career',
    shortDescription: 'Evaluate your resume against transparent international formatting, clarity, and impact criteria.',
    longDescription:
      'A transparent, checklist-based self-audit covering structure, quantified achievements, role alignment, and international application standards.',
    iconName: 'FileCheck2',
    popular: true,
    countryRelevantSlugs: 'all',
    faqs: [
      {
        question: 'Does a 100% checklist score guarantee ATS selection or an interview?',
        answer: 'No. This checklist measures document completeness against common hiring standards; hiring decisions depend on employer requirements and candidate fit.',
      },
    ],
    seoTitle: 'Resume Score Checklist – Transparent CV Self-Audit | RajJobBox',
    metaDescription: 'Audit your resume with a transparent checklist for international job and public-sector applications.',
    status: 'published',
  },
];
