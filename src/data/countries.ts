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
    officialJobsPortalName: 'National Career Service (NCS)',
    officialJobsPortalUrl: 'https://www.ncs.gov.in',
    overview:
      'India conducts large-scale national and state-level competitive examinations for civil services, public-sector banking, railways, defence commissions, teaching eligibility, and higher-education admissions.',
    systemNotes:
      'Examinations are administered by independent constitutional and statutory bodies including UPSC, SSC, IBPS, RRB, and NTA. Age limits and attempt counts often vary by official reservation category and notification cycle.',
    categorySlugs: [
      'civil-services',
      'government-jobs',
      'banking-and-finance',
      'railway-and-transport',
      'defence-and-military',
      'teaching-and-education',
      'engineering-entrance-exams',
      'healthcare-and-medical',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['10th / Secondary', '12th / Higher Secondary', 'Bachelor Degree', 'Engineering / Technical', 'Postgraduate'],
    recommendedToolSlugs: [
      'exam-age-limit-calculator',
      'negative-marking-calculator',
      'cgpa-to-percentage-converter',
      'salary-calculator',
    ],
    faqs: [
      {
        question: 'Where should candidates verify official Indian government exam notifications?',
        answer:
          'Always verify dates, eligibility, fees, and vacancies directly on the official conducting body portal such as upsc.gov.in, ssc.gov.in, ibps.in, or the Employment News / NCS portal.',
      },
      {
        question: 'Do all Indian competitive exams follow the same negative marking rule?',
        answer:
          'No. Penalties vary by examination and stage (for example, 1/3rd or 1/4th mark deduction, or zero negative marking in select tests). Use our Negative Marking Calculator with the official scheme values.',
      },
    ],
    seoTitle: 'India – Government Exams, Jobs & Recruitment | RajJobBox',
    metaDescription:
      'Explore Indian civil services, SSC, banking, railway, defence, and engineering entrance examinations with official portal links and preparation tools.',
    status: 'published',
  },
  {
    id: 'us',
    slug: 'united-states',
    name: 'United States',
    code: 'US',
    region: 'North America',
    currencyCode: 'USD',
    currencySymbol: '$',
    officialJobsPortalName: 'USAJOBS (U.S. Office of Personnel Management)',
    officialJobsPortalUrl: 'https://www.usajobs.gov',
    overview:
      'Federal and state careers in the United States rely primarily on merit-based job announcements via USAJOBS alongside specialized assessments for Foreign Service, law enforcement, medical licensure, and CPA certification.',
    systemNotes:
      'Unlike centralized civil service entry exams, most U.S. federal roles evaluate structured federal resumes, specialized experience, and occupational assessments, while regulated professions require national board exams.',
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
    popularQualifications: ['High School Diploma', 'Associate Degree', 'Bachelor Degree', 'Master / Doctoral', 'Professional License'],
    recommendedToolSlugs: [
      'hourly-to-monthly-salary-converter',
      'salary-calculator',
      'work-experience-calculator',
      'resume-score-checklist',
    ],
    faqs: [
      {
        question: 'Does the United States use a single national exam for all federal jobs?',
        answer:
          'No. Most federal civil service positions are posted individually on USAJOBS.gov and evaluated against GS-grade qualifications, though roles like the Foreign Service Officer Test (FSOT) have dedicated exams.',
      },
      {
        question: 'How are U.S. professional licenses managed?',
        answer:
          'Credentials such as the USMLE (medicine) and Uniform CPA Exam (accounting) follow national examination standards overseen by state licensing boards.',
      },
    ],
    seoTitle: 'United States – Federal Jobs, Exams & Licensing | RajJobBox',
    metaDescription:
      'Navigate U.S. federal hiring via USAJOBS, Foreign Service assessments, medical and CPA licensing exams, and career calculators on RajJobBox.',
    status: 'published',
  },
  {
    id: 'gb',
    slug: 'united-kingdom',
    name: 'United Kingdom',
    code: 'UK',
    region: 'Europe',
    currencyCode: 'GBP',
    currencySymbol: '£',
    officialJobsPortalName: 'Civil Service Jobs UK',
    officialJobsPortalUrl: 'https://www.civilservicejobs.service.gov.uk',
    overview:
      'United Kingdom public sector hiring centers on the Civil Service Success Profiles framework, Fast Stream graduate pathways, NHS clinical recruitment, and accredited policing entry routes.',
    systemNotes:
      'Recruitment typically combines online situational judgement tests, numerical/verbal reasoning assessments, and competency-based assessment centres rather than single academic entrance exams.',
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
    popularQualifications: ['GCSE / A-Levels', 'Bachelor (Honours)', 'Postgraduate / PGCE', 'Professional Qualification'],
    recommendedToolSlugs: [
      'salary-calculator',
      'notice-period-calculator',
      'grade-calculator',
      'job-application-tracker',
    ],
    faqs: [
      {
        question: 'What is the UK Civil Service Fast Stream?',
        answer:
          'The Fast Stream is the UK government’s accelerated leadership development scheme for graduates and existing civil servants, assessed through online tests and assessment centres.',
      },
      {
        question: 'Where are official NHS and UK government roles listed?',
        answer:
          'Central government roles appear on Civil Service Jobs, while healthcare roles are hosted on NHS Jobs and Health Careers UK.',
      },
    ],
    seoTitle: 'United Kingdom – Civil Service, NHS & Career Guides | RajJobBox',
    metaDescription:
      'Explore UK Civil Service Fast Stream, NHS healthcare recruitment, policing entry routes, and UK career calculators on RajJobBox.',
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
    officialJobsPortalName: 'GC Jobs & Job Bank Canada',
    officialJobsPortalUrl: 'https://www.canada.ca/en/services/jobs/opportunities/government.html',
    overview:
      'Canada combines merit-based federal public service competitions, Red Seal skilled trades certification, regulated provincial licensing, and standardized language assessments for academic and immigration pathways.',
    systemNotes:
      'Federal public service applications emphasize essential and asset merit criteria, official language proficiency (English/French), and standardized Public Service Commission tests.',
    categorySlugs: [
      'public-service-recruitment',
      'government-jobs',
      'skilled-trades-and-vocational-exams',
      'language-proficiency-exams',
      'healthcare-and-medical',
      'professional-certifications',
      'private-sector-recruitment',
    ],
    popularQualifications: ['High School / Trades Diploma', 'College Diploma', 'Bachelor Degree', 'Red Seal Endorsement'],
    recommendedToolSlugs: [
      'hourly-to-monthly-salary-converter',
      'work-experience-calculator',
      'exam-eligibility-checker',
      'resume-score-checklist',
    ],
    faqs: [
      {
        question: 'What is the Red Seal endorsement in Canada?',
        answer:
          'The Red Seal Program sets common interprovincial standards for skilled trades across Canada, allowing certified tradespeople to work across provinces and territories without re-examination.',
      },
    ],
    seoTitle: 'Canada – Public Service Jobs, Red Seal & Exams | RajJobBox',
    metaDescription:
      'Discover Canadian federal public service competitions, Red Seal skilled trades exams, language tests, and career tools on RajJobBox.',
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
    officialJobsPortalName: 'APSJobs (Australian Public Service)',
    officialJobsPortalUrl: 'https://www.apsjobs.gov.au',
    overview:
      'Australia’s career landscape features merit-based Australian Public Service (APS) recruitment, Australian Defence Force selection, graduate medical admissions (GAMSAT), and national vocational training standards.',
    systemNotes:
      'APS vacancies use the Integrated Leadership System and Work Level Standards, evaluating applicants through pitch statements, cognitive assessments, and structured interviews.',
    categorySlugs: [
      'public-service-recruitment',
      'government-jobs',
      'defence-and-military',
      'healthcare-and-medical',
      'skilled-trades-and-vocational-exams',
      'language-proficiency-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['Certificate III / IV (VET)', 'Bachelor Degree', 'Honours / Postgraduate'],
    recommendedToolSlugs: [
      'salary-calculator',
      'notice-period-calculator',
      'study-timetable-generator',
      'job-application-tracker',
    ],
    faqs: [
      {
        question: 'How do candidates apply for Australian Public Service jobs?',
        answer:
          'Official federal openings and graduate programs are published on APSJobs.gov.au alongside agency-specific portals.',
      },
    ],
    seoTitle: 'Australia – APS Government Jobs, Defence & Exams | RajJobBox',
    metaDescription:
      'Explore Australian Public Service (APS) hiring, ADF careers, GAMSAT medical testing, and Australian career calculators on RajJobBox.',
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
    officialJobsPortalName: 'SERVICE.BUND.DE & Bundesagentur für Arbeit',
    officialJobsPortalUrl: 'https://www.service.bund.de',
    overview:
      'Germany features dual-system vocational training (Ausbildung), IHK chamber examinations, public-sector Laufbahn careers (Öffentlicher Dienst), and standardized German language exams for university entry.',
    systemNotes:
      'Academic and vocational pathways in Germany place strong emphasis on recognized formal qualifications, chamber-certified exams (IHK/HWK), and verified language levels (CEFR B2/C1).',
    categorySlugs: [
      'public-service-recruitment',
      'administrative-services',
      'skilled-trades-and-vocational-exams',
      'language-proficiency-exams',
      'technical-and-it-certifications',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['Abitur / Secondary', 'Ausbildung / Vocational', 'Bachelor / Master (Hochschule)', 'Meister Qualification'],
    recommendedToolSlugs: [
      'grade-calculator',
      'notice-period-calculator',
      'salary-calculator',
      'work-experience-calculator',
    ],
    faqs: [
      {
        question: 'Where are German federal public service positions listed?',
        answer:
          'Official federal administrative, technical, and civil service vacancies are listed on SERVICE.BUND.DE.',
      },
    ],
    seoTitle: 'Germany – Public Service, Ausbildung & Exams | RajJobBox',
    metaDescription:
      'Learn about German Öffentlicher Dienst recruitment, IHK vocational exams, TestDaF language certification, and career tools on RajJobBox.',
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
    officialJobsPortalName: 'Choisir le service public',
    officialJobsPortalUrl: 'https://choisirleservicepublic.gouv.fr',
    overview:
      'France recruits civil servants primarily through structured competitive examinations (Concours de la Fonction Publique) across Categories A, B, and C, alongside Grandes Écoles pathways and official DELF/DALF language certifications.',
    systemNotes:
      'Public-sector concours in France are strictly categorized by education level and ministry, with separate internal (interne) and external (externe) candidate tracks.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'administrative-services',
      'teaching-and-education',
      'engineering-entrance-exams',
      'language-proficiency-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['Baccalauréat (Cat. B)', 'Licence / Master (Cat. A)', 'CAP / BEP (Cat. C)'],
    recommendedToolSlugs: [
      'exam-countdown-calculator',
      'study-time-calculator',
      'salary-calculator',
      'exam-age-limit-calculator',
    ],
    faqs: [
      {
        question: 'What are Categories A, B, and C in French civil service exams?',
        answer:
          'French Fonction Publique concours group roles by responsibility and qualification: Category A (management/policy, typically Bachelor/Master), Category B (intermediate/supervisory, Baccalauréat), and Category C (operational/administrative).',
      },
    ],
    seoTitle: 'France – Fonction Publique Concours & Exams | RajJobBox',
    metaDescription:
      'Explore French civil service concours, teaching and engineering tracks, DELF/DALF exams, and career calculators on RajJobBox.',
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
    officialJobsPortalName: 'National Personnel Authority (Jinjiin)',
    officialJobsPortalUrl: 'https://www.jinji.go.jp',
    overview:
      'Japan administers centralized National Public Service Recruitment Examinations (Kokka Komuin), national IT engineering certifications (ITEE/FE), university entrance assessments, and the global JLPT language proficiency test.',
    systemNotes:
      'Both public-sector and major corporate hiring in Japan follow structured annual recruitment cycles alongside nationally recognized technical and language certifications.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'technical-and-it-certifications',
      'language-proficiency-exams',
      'university-entrance-exams',
      'private-sector-recruitment',
    ],
    popularQualifications: ['High School Graduate', 'University Graduate (Shinsotsu)', 'Mid-Career / Certified Engineer'],
    recommendedToolSlugs: [
      'exam-countdown-calculator',
      'study-timetable-generator',
      'salary-calculator',
      'daily-study-planner',
    ],
    faqs: [
      {
        question: 'Who administers Japan’s National Public Service Examinations?',
        answer:
          'The National Personnel Authority (Jinjiin) conducts examinations for national civil service tracks and publishes official eligibility and schedules on jinji.go.jp.',
      },
    ],
    seoTitle: 'Japan – National Civil Service, JLPT & IT Exams | RajJobBox',
    metaDescription:
      'Explore Japan National Public Service exams, JLPT language certification, IPA IT Engineers exams, and career calculators on RajJobBox.',
    status: 'published',
  },
  {
    id: 'ae',
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    code: 'AE',
    region: 'Middle East',
    currencyCode: 'AED',
    currencySymbol: 'AED',
    officialJobsPortalName: 'FAHR & Nafis Federal Careers',
    officialJobsPortalUrl: 'https://www.fahr.gov.ae',
    overview:
      'The United Arab Emirates offers federal and emirate-level government careers, UAE Nationals placement initiatives via Nafis, regulated medical licensing exams (DHA/DOH/MOHAP), and major international finance and tech hiring.',
    systemNotes:
      'Regulated professions—especially healthcare, engineering, and financial services—require credential verification and licensing assessments prior to employment.',
    categorySlugs: [
      'government-jobs',
      'public-service-recruitment',
      'healthcare-and-medical',
      'banking-and-finance',
      'technical-and-it-certifications',
      'private-sector-recruitment',
    ],
    popularQualifications: ['Diploma / Vocational', 'Bachelor Degree', 'Licensed Medical / Professional Credential'],
    recommendedToolSlugs: [
      'salary-calculator',
      'work-experience-calculator',
      'notice-period-calculator',
      'job-application-tracker',
    ],
    faqs: [
      {
        question: 'Which portals list official UAE federal government opportunities?',
        answer:
          'Federal human resources policies and official recruitment frameworks are published by FAHR (fahr.gov.ae), alongside Nafis for UAE nationals and emirate-level portals.',
      },
    ],
    seoTitle: 'United Arab Emirates – Government, Medical & Career Guides | RajJobBox',
    metaDescription:
      'Explore UAE federal careers, DHA/MOHAP medical licensing assessments, banking and private-sector tools on RajJobBox.',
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
    officialJobsPortalName: 'Careers@Gov & MyCareersFuture',
    officialJobsPortalUrl: 'https://www.careers.gov.sg',
    overview:
      'Singapore maintains a unified public-sector hiring gateway (Careers@Gov), national continuing-education standards through SkillsFuture WSQ, and globally benchmarked banking, technology, and education careers.',
    systemNotes:
      'Public service recruitment emphasizes structured competency interviews, analytical assessments, and continuous upskilling credentials recognized across industries.',
    categorySlugs: [
      'civil-services',
      'public-service-recruitment',
      'banking-and-finance',
      'technical-and-it-certifications',
      'teaching-and-education',
      'private-sector-recruitment',
    ],
    popularQualifications: ['Polytechnic Diploma / ITE', 'University Degree', 'SkillsFuture WSQ Credential'],
    recommendedToolSlugs: [
      'salary-calculator',
      'notice-period-calculator',
      'work-experience-calculator',
      'resume-score-checklist',
    ],
    faqs: [
      {
        question: 'What is the official portal for Singapore Public Service jobs?',
        answer:
          'Careers@Gov (careers.gov.sg) is the official central portal for ministries, statutory boards, and Singapore Public Service positions.',
      },
    ],
    seoTitle: 'Singapore – Public Service, WSQ & Career Guides | RajJobBox',
    metaDescription:
      'Explore Singapore Careers@Gov public service recruitment, SkillsFuture WSQ certifications, and Singapore career tools on RajJobBox.',
    status: 'published',
  },
];
