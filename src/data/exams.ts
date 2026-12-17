import type { ExamRecord } from '../types/content.ts';

export const EXAMS: ExamRecord[] = [
  {
    id: 'exam-upsc-cse',
    slug: 'upsc-civil-services-examination-india',
    title: 'UPSC Civil Services Examination (CSE)',
    shortName: 'UPSC CSE',
    countrySlug: 'india',
    categorySlug: 'civil-services',
    sector: 'Government',
    examType: 'Competitive Exam',
    qualification: 'Bachelor Degree',
    conductingOrganization: 'Union Public Service Commission (UPSC)',
    overview:
      'The Civil Services Examination is conducted annually by the Union Public Service Commission (UPSC) for recruitment to All India Services and Central Civil Services including IAS, IPS, IFS, and allied services.',
    eligibility: {
      value: 'Citizenship and category/attempt conditions are published annually in the official UPSC CSE Notification.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Must hold a degree from a recognized university or equivalent qualification as specified by UPSC.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Check the active official UPSC CSE notification for exact minimum/maximum age limits, cut-off date, and category-wise relaxations.',
      verification: 'Not verified yet',
    },
    applicationProcess: {
      value: 'Online application via UPSC One Time Registration (OTR) portal at upsconline.nic.in / upsc.gov.in.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Three-stage selection: Preliminary Examination (Objective), Main Examination (Written), and Personality Test (Interview).',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Prelims covers General Studies and CSAT aptitude; Mains covers Essay, four General Studies papers, two Optional Subject papers, and qualifying language papers.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'Prelims is screening-only; final merit list is determined by Mains written marks plus Personality Test marks.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — confirm active notification, application window, and exam dates on upsc.gov.in.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — check the latest official UPSC notification for fee amounts and exemptions.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Valid photo ID, educational degree/marksheets, photograph/signature in prescribed dimensions, and applicable category certificates.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Build conceptual clarity across core subjects before timed mock practice. Use the Exam Age Limit Calculator and Study Timetable Generator to plan revision blocks.',
    recommendedToolSlugs: [
      'exam-age-limit-calculator',
      'negative-marking-calculator',
      'study-timetable-generator',
      'exam-countdown-calculator',
    ],
    officialSources: [
      { label: 'Union Public Service Commission (Official)', url: 'https://upsc.gov.in', verification: 'Confirmed' },
      { label: 'UPSC Online Application Portal', url: 'https://upsconline.nic.in', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Where can I check verified UPSC CSE dates and vacancies?',
        answer: 'Official examination calendars, notifications, and vacancy counts are published solely at upsc.gov.in.',
      },
    ],
    seoTitle: 'UPSC Civil Services Examination (CSE) – India Exam Guide | RajJobBox',
    metaDescription:
      'Official overview, selection stages, and preparation tools for the UPSC Civil Services Examination (CSE) in India.',
    status: 'published',
  },
  {
    id: 'exam-ssc-cgl',
    slug: 'ssc-cgl-examination-india',
    title: 'SSC Combined Graduate Level (CGL) Examination',
    shortName: 'SSC CGL',
    countrySlug: 'india',
    categorySlug: 'government-jobs',
    sector: 'Government',
    examType: 'Competitive Exam',
    qualification: 'Bachelor Degree',
    conductingOrganization: 'Staff Selection Commission (SSC)',
    overview:
      'SSC CGL recruits graduates into Group B and Group C non-gazetted posts across Ministries, Departments, and Organizations of the Government of India.',
    eligibility: {
      value: 'Nationality, post-specific qualifications, and physical/medical standards are detailed in the official SSC CGL notification.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Bachelor Degree from a recognized university (some specialized posts require specific quantitative or statistics subjects).',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Not verified yet — post-wise age brackets and cut-off dates vary by notification cycle on ssc.gov.in.',
      verification: 'Not verified yet',
    },
    applicationProcess: {
      value: 'Online registration and application submission through the official SSC portal (ssc.gov.in).',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Computer-Based Examination conducted in Tier-I and Tier-II stages covering Quantitative Aptitude, Reasoning, English, and General Awareness.',
      verification: 'Historical',
    },
    syllabusSummary: {
      value: 'General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, English Comprehension, Computer Knowledge, and Data Entry Speed Test where applicable.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'Merit-based selection based on Tier-II performance and post preference, followed by document verification by user departments.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — refer to the official SSC Examination Calendar at ssc.gov.in.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — verify current fee and exemption rules in the active SSC notice.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Matriculation certificate, graduation degree/provisional certificate, valid ID proof, and category/PwBD certificates if applicable.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Focus on calculation speed, accuracy under negative marking, and mock analysis using our Negative Marking Calculator.',
    recommendedToolSlugs: [
      'negative-marking-calculator',
      'exam-percentage-calculator',
      'exam-age-limit-calculator',
      'daily-study-planner',
    ],
    officialSources: [
      { label: 'Staff Selection Commission (Official)', url: 'https://ssc.gov.in', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Where does SSC publish official CGL notices and admit cards?',
        answer: 'All official notifications, calendars, and application updates are released on ssc.gov.in.',
      },
    ],
    seoTitle: 'SSC CGL Examination – Official Guide & Tools | RajJobBox',
    metaDescription:
      'Verified structure, official SSC portal links, and preparation calculators for India’s SSC Combined Graduate Level Examination.',
    status: 'published',
  },
  {
    id: 'exam-ibps-po',
    slug: 'ibps-po-banking-recruitment-india',
    title: 'IBPS Probationary Officer (CRP PO/MT)',
    shortName: 'IBPS PO',
    countrySlug: 'india',
    categorySlug: 'banking-and-finance',
    sector: 'Government',
    examType: 'Recruitment Selection',
    qualification: 'Bachelor Degree',
    conductingOrganization: 'Institute of Banking Personnel Selection (IBPS)',
    overview:
      'Common Recruitment Process conducted by IBPS for selecting Probationary Officers / Management Trainees across participating public-sector banks in India.',
    eligibility: {
      value: 'Subject to participating bank criteria and annual CRP PO/MT official notification.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'A Degree (Graduation) in any discipline from a University recognized by the Government of India.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Not verified yet — confirm cut-off date and age limits in the official IBPS CRP notification.',
      verification: 'Not verified yet',
    },
    applicationProcess: {
      value: 'Online registration and fee payment exclusively via ibps.in.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Three-phase selection: Preliminary Exam, Main Exam (Objective + Descriptive), and Common Interview.',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Reasoning Ability, Quantitative Aptitude, English Language, General/Economy/Banking Awareness, and Descriptive Essay/Letter.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'Combined score of Online Main Examination and Interview for provisional allotment.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — check the official IBPS calendar and current CRP notice.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — refer to the official IBPS CRP advertisement.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Degree marksheets, photo ID, scanned photograph/signature, left thumb impression, and handwritten declaration.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Practice sectional timing and track mock accuracy. Convert university CGPA to percentage accurately before filling forms.',
    recommendedToolSlugs: [
      'cgpa-to-percentage-converter',
      'negative-marking-calculator',
      'exam-eligibility-checker',
    ],
    officialSources: [
      { label: 'IBPS Official Portal', url: 'https://www.ibps.in', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Is CGPA accepted during IBPS online application?',
        answer: 'Applicants with CGPA/OGPA must convert it into percentage using their university’s official conversion rule or IBPS notification instructions.',
      },
    ],
    seoTitle: 'IBPS PO (CRP PO/MT) – Banking Recruitment Guide | RajJobBox',
    metaDescription:
      'Explore the IBPS PO recruitment process, official ibps.in links, and percentage/negative marking calculators on RajJobBox.',
    status: 'published',
  },
  {
    id: 'exam-usajobs-fsot',
    slug: 'us-foreign-service-officer-test-fsot',
    title: 'U.S. Foreign Service Officer Test (FSOT)',
    shortName: 'FSOT',
    countrySlug: 'united-states',
    categorySlug: 'government-jobs',
    sector: 'Government',
    examType: 'Recruitment Selection',
    qualification: 'No specific degree mandated; merit & citizenship criteria apply',
    conductingOrganization: 'U.S. Department of State',
    overview:
      'The Foreign Service Officer Test (FSOT) is an assessment step in the U.S. Department of State selection process for generalist Foreign Service Officer careers worldwide.',
    eligibility: {
      value: 'U.S. citizenship on the date the candidate submits the registration package, plus official age and suitability requirements.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'No specific academic degree is strictly required to sit the FSOT, though broad knowledge and strong writing are assessed.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Official minimum and maximum appointment age rules are maintained by the U.S. Department of State at careers.state.gov.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Online registration and Personal Narratives submission through the official State Department / Pearson VUE scheduling workflow.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Multiple-choice sections (Job Knowledge, English Expression, Situational Judgment) plus an essay and Qualifications Evaluation Panel review.',
      verification: 'Historical',
    },
    syllabusSummary: {
      value: 'U.S. government, history, economics, management, world affairs, communication, and situational judgment.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'FSOT + Qualifications Evaluation Panel (QEP), followed by the Foreign Service Oral Assessment (FSOA), medical/security clearances, and Final Suitability Review.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — check current testing windows directly on careers.state.gov.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — confirm current registration deposit/fee rules on careers.state.gov.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Valid government-issued photo identification for testing and Personal Narratives documentation.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Schedule steady reading in international affairs and timed writing drills using the Study Time Calculator.',
    recommendedToolSlugs: [
      'study-time-calculator',
      'exam-countdown-calculator',
      'job-application-tracker',
    ],
    officialSources: [
      { label: 'U.S. Department of State Careers', url: 'https://careers.state.gov', verification: 'Confirmed' },
      { label: 'USAJOBS Federal Portal', url: 'https://www.usajobs.gov', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Where do I register for the FSOT?',
        answer: 'Registration instructions, testing windows, and official study guides are published on careers.state.gov.',
      },
    ],
    seoTitle: 'U.S. Foreign Service Officer Test (FSOT) Guide | RajJobBox',
    metaDescription:
      'Overview of the U.S. Department of State Foreign Service Officer Test (FSOT), selection stages, and official links.',
    status: 'published',
  },
  {
    id: 'exam-usmle',
    slug: 'usmle-united-states-medical-licensing',
    title: 'United States Medical Licensing Examination (USMLE)',
    shortName: 'USMLE',
    countrySlug: 'united-states',
    categorySlug: 'healthcare-and-medical',
    sector: 'Academic & Licensing',
    examType: 'Licensing & Certification',
    qualification: 'MD / DO Medical Student or Graduate',
    conductingOrganization: 'FSMB & National Board of Medical Examiners (NBME)',
    overview:
      'The USMLE is a three-step examination program for medical licensure in the United States, jointly sponsored by the Federation of State Medical Boards and NBME.',
    eligibility: {
      value: 'Eligibility varies by Step (Step 1, Step 2 CK, Step 3) and medical school accreditation status (LCME, AOA, or ECFMG for IMGs).',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Enrolled in or graduated from an accredited MD/DO program or ECFMG-eligible international medical school.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'No specific upper age limit; state medical boards set individual licensure requirements.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Apply via NBME, FSMB, or ECFMG depending on Step and medical school location.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Step 1 (Foundational Science, Pass/Fail), Step 2 CK (Clinical Knowledge, Scored), Step 3 (Unassisted Clinical Practice, 2-day exam).',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Basic biomedical sciences, clinical diagnosis, patient management, biostatistics, ethics, and ambulatory/inpatient care.',
      verification: 'Confirmed',
    },
    selectionProcess: {
      value: 'Successful completion of all Steps supports state medical board licensure and residency matching (NRMP).',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Continuous Prometric scheduling within approved eligibility periods; confirm windows on usmle.org.',
      verification: 'Confirmed',
    },
    applicationFees: {
      value: 'Not verified yet — check current NBME/ECFMG/FSMB fee schedules on usmle.org.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Enrollment verification or medical diploma, passport/ID, and ECFMG certification records where applicable.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Map dedicated study blocks for Step 1 and Step 2 CK using our Daily Study Planner and Study Timetable Generator.',
    recommendedToolSlugs: [
      'study-timetable-generator',
      'daily-study-planner',
      'exam-countdown-calculator',
    ],
    officialSources: [
      { label: 'USMLE Official Website', url: 'https://www.usmle.org', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Is USMLE Step 1 Pass/Fail?',
        answer: 'Yes. USMLE Step 1 transitions to Pass/Fail score reporting, while Step 2 CK and Step 3 report numeric scores.',
      },
    ],
    seoTitle: 'USMLE – U.S. Medical Licensing Exam Overview | RajJobBox',
    metaDescription:
      'Structured guide to USMLE Steps 1, 2 CK, and 3, official NBME/FSMB links, and study planning tools on RajJobBox.',
    status: 'published',
  },
  {
    id: 'exam-uk-fast-stream',
    slug: 'uk-civil-service-fast-stream',
    title: 'UK Civil Service Fast Stream',
    shortName: 'Fast Stream',
    countrySlug: 'united-kingdom',
    categorySlug: 'civil-services',
    sector: 'Government',
    examType: 'Recruitment Selection',
    qualification: 'Bachelor Degree (or existing Civil Servant)',
    conductingOrganization: 'UK Cabinet Office / Civil Service',
    overview:
      'The UK Civil Service Fast Stream is an accelerated leadership development programme offering specialized schemes across policy, finance, digital, diplomatic, and operational delivery.',
    eligibility: {
      value: 'UK Civil Service Nationality Rules and right-to-work criteria apply; degree requirements vary slightly by specialist scheme.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Typically a 2:2 or 2:1 honours degree depending on the chosen Fast Stream scheme (check official scheme pages).',
      verification: 'Historical',
    },
    ageRequirements: {
      value: 'No upper age limit; candidates must meet minimum working-age and nationality rules.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Online application through faststream.gov.uk during the annual autumn/spring recruitment window.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Online behavioural and situational judgement tests, Work Based Scenarios, video interview, and Virtual Assessment Centre.',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Civil Service Behaviours, Strengths, analytical casework, leadership judgment, and scheme-specific assessments.',
      verification: 'Confirmed',
    },
    selectionProcess: {
      value: 'Multi-stage pass/fail screening leading to Final Selection Board for specialist streams and department placement.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — confirm current application opening and closing dates on faststream.gov.uk.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'No application fee for Civil Service recruitment.',
      verification: 'Confirmed',
    },
    requiredDocuments: {
      value: 'Proof of right to work in the UK, nationality verification, academic transcripts, and security clearance forms if offered.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Familiarize yourself with the Civil Service Success Profiles framework and track application stages with Job Application Tracker.',
    recommendedToolSlugs: [
      'job-application-tracker',
      'salary-calculator',
      'resume-score-checklist',
    ],
    officialSources: [
      { label: 'UK Civil Service Fast Stream', url: 'https://www.faststream.gov.uk', verification: 'Confirmed' },
      { label: 'Civil Service Jobs UK', url: 'https://www.civilservicejobs.service.gov.uk', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Does the UK Fast Stream charge an application fee?',
        answer: 'No. Applying to the UK Civil Service Fast Stream is free of charge via faststream.gov.uk.',
      },
    ],
    seoTitle: 'UK Civil Service Fast Stream – Guide & Official Links | RajJobBox',
    metaDescription:
      'Explore the UK Civil Service Fast Stream selection stages, official faststream.gov.uk links, and career tools on RajJobBox.',
    status: 'published',
  },
  {
    id: 'exam-canada-red-seal',
    slug: 'canada-red-seal-skilled-trades-exam',
    title: 'Red Seal Interprovincial Skilled Trades Examination',
    shortName: 'Red Seal Exam',
    countrySlug: 'canada',
    categorySlug: 'skilled-trades-and-vocational-exams',
    sector: 'Academic & Licensing',
    examType: 'Licensing & Certification',
    qualification: 'Apprenticeship Completion / Trade Hours',
    conductingOrganization: 'Canadian Council of Directors of Apprenticeship (CCDA)',
    overview:
      'The Red Seal endorsement verifies that a skilled tradesperson meets the national interprovincial standard across more than 50 designated trades in Canada.',
    eligibility: {
      value: 'Completion of an accredited apprenticeship program or verified equivalent trade experience approved by a provincial/territorial authority.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Apprenticeship technical training and documented on-the-job hours as required by the provincial apprenticeship body.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Determined by provincial/territorial apprenticeship registration standards.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Apply through your provincial or territorial apprenticeship and trades certification authority.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Multiple-choice examination aligned with the Red Seal Occupational Standard (RSOS) for the specific trade.',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Trade-specific Major Work Activities (MWAs) and safety/technical competencies published in each RSOS outline.',
      verification: 'Confirmed',
    },
    selectionProcess: {
      value: 'Passing score (typically 70% across provinces—confirm locally) earns the Red Seal endorsement on your provincial certificate.',
      verification: 'Historical',
    },
    importantDates: {
      value: 'Not verified yet — exam sittings are scheduled by each provincial/territorial office.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — exam fees vary by province or territory.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Apprenticeship logbook/verified work hours, government ID, and provincial trade qualification approval.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Verify your total work experience hours accurately using our Work Experience Calculator before submitting trade hours.',
    recommendedToolSlugs: [
      'work-experience-calculator',
      'hourly-to-monthly-salary-converter',
      'study-time-calculator',
    ],
    officialSources: [
      { label: 'Red Seal Program Canada', url: 'https://www.red-seal.ca', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Where can I find the occupational outline for my trade?',
        answer: 'Official Red Seal Occupational Standards (RSOS) and sample questions are published at red-seal.ca.',
      },
    ],
    seoTitle: 'Canada Red Seal Skilled Trades Exam Guide | RajJobBox',
    metaDescription:
      'Understand Canada’s Red Seal interprovincial trades certification, official red-seal.ca links, and experience calculators.',
    status: 'published',
  },
  {
    id: 'exam-australia-gamsat',
    slug: 'australia-gamsat-medical-admissions',
    title: 'GAMSAT (Graduate Medical School Admissions Test)',
    shortName: 'GAMSAT',
    countrySlug: 'australia',
    categorySlug: 'healthcare-and-medical',
    sector: 'Academic & Licensing',
    examType: 'Entrance Exam',
    qualification: 'Bachelor Degree (or penultimate/final year)',
    conductingOrganization: 'Australian Council for Educational Research (ACER)',
    overview:
      'GAMSAT is developed by ACER to assess analytical reasoning and scientific problem-solving for admission to graduate-entry medical, dental, and health programs in Australia and partner institutions.',
    eligibility: {
      value: 'Open to candidates who have completed or are in the penultimate/final year of an undergraduate degree (verify institution-specific rules).',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Bachelor degree in any discipline (participating universities set specific GPA thresholds).',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'No upper age limit set by ACER.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Online registration via the ACER GAMSAT candidate account during March or September sitting windows.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Three sections: Reasoning in Humanities and Social Sciences, Written Communication, and Reasoning in Biological and Physical Sciences.',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Critical reading, essay argumentation, general chemistry, organic chemistry, biology, and introductory physics concepts.',
      verification: 'Confirmed',
    },
    selectionProcess: {
      value: 'Weighted GAMSAT overall score combined with GPA and university interviews (MMI) as defined by GEMSAS/individual universities.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — confirm current March/September testing dates at gamsat.acer.edu.au.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — confirm current registration fee on gamsat.acer.edu.au.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Accepted government-issued photo ID matching ACER registration details.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Balance science reasoning drills with timed essay writing and track weighted section scores.',
    recommendedToolSlugs: [
      'study-timetable-generator',
      'exam-countdown-calculator',
      'marks-calculator',
    ],
    officialSources: [
      { label: 'GAMSAT Official Portal (ACER)', url: 'https://gamsat.acer.edu.au', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'How long are GAMSAT scores valid?',
        answer: 'Check the current ACER GAMSAT Information Booklet and participating university admissions guides for exact score validity periods.',
      },
    ],
    seoTitle: 'GAMSAT Australia – Medical Admissions Test Guide | RajJobBox',
    metaDescription:
      'Overview of GAMSAT sections, eligibility, official ACER links, and preparation planning tools on RajJobBox.',
    status: 'published',
  },
  {
    id: 'exam-germany-testdaf',
    slug: 'germany-testdaf-language-examination',
    title: 'TestDaF (Test Deutsch als Fremdsprache)',
    shortName: 'TestDaF',
    countrySlug: 'germany',
    categorySlug: 'language-proficiency-exams',
    sector: 'Academic & Licensing',
    examType: 'Licensing & Certification',
    qualification: 'B2–C1 German Language Readiness',
    conductingOrganization: 'TestDaF-Institut (g.a.s.t.)',
    overview:
      'TestDaF is an internationally recognized German language proficiency examination designed for international students and professionals seeking university admission or academic recognition in Germany.',
    eligibility: {
      value: 'Open to candidates worldwide with intermediate-to-advanced German proficiency (typically CEFR B2 to C1).',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'No formal degree required to register; university admission depends on separate academic credentials.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'No specific upper age restriction.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Online registration via the TestDaF candidate portal for paper-based or digital test centers.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Four assessed modules: Reading Comprehension, Listening Comprehension, Written Expression, and Oral Expression (graded TDN 3, 4, or 5).',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Academic texts, university lectures, argumentative essays, and structured spoken tasks.',
      verification: 'Confirmed',
    },
    selectionProcess: {
      value: 'Most German universities require TDN 4 across all four sections for direct admission (verify university-specific requirements).',
      verification: 'Historical',
    },
    importantDates: {
      value: 'Not verified yet — view global test dates on testdaf.de.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — fees vary by test center country on testdaf.de.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Valid passport or national identity card.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Organize daily reading, listening, and speaking blocks using the Daily Study Planner.',
    recommendedToolSlugs: [
      'daily-study-planner',
      'exam-countdown-calculator',
      'grade-calculator',
    ],
    officialSources: [
      { label: 'TestDaF-Institut Official Portal', url: 'https://www.testdaf.de', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Can TestDaF be taken digitally?',
        answer: 'Yes, TestDaF is offered in both digital and paper-based formats at accredited centers worldwide; availability varies by location.',
      },
    ],
    seoTitle: 'TestDaF Germany – Language Certification Guide | RajJobBox',
    metaDescription:
      'Official guide to Germany’s TestDaF language examination, scoring levels (TDN 3–5), and testdaf.de links.',
    status: 'published',
  },
  {
    id: 'exam-france-concours',
    slug: 'france-concours-fonction-publique',
    title: 'Concours de la Fonction Publique (Category A, B, C)',
    shortName: 'Concours FP',
    countrySlug: 'france',
    categorySlug: 'civil-services',
    sector: 'Government',
    examType: 'Competitive Exam',
    qualification: 'CAP/BEP, Baccalauréat, or Licence/Master by Category',
    conductingOrganization: 'Ministère de la Transformation et de la Fonction publiques',
    overview:
      'French public service recruitment operates through competitive examinations (concours) across State, Territorial, and Hospital civil services.',
    eligibility: {
      value: 'French or EU/EEA citizenship (for sovereign roles) and category-specific diploma or internal service tenure.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Category A (Bac+3/Master), Category B (Baccalauréat), Category C (CAP/BEP/Brevet or equivalent).',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Most age limits have been abolished for general civil service concours, except specific active-duty roles (police/armed services).',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Calendar listings and ministry portals linked via fonction-publique.gouv.fr / SCORE.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Two phases: Admissibility (written essays, administrative notes, or technical papers) and Admission (oral jury interviews).',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Public law, administrative synthesis (note de synthèse), general culture, economics, or role-specific technical tests.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'Ranked merit list based on written admissibility and oral admission coefficients.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — consult the official SCORE calendar at fonction-publique.gouv.fr.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Public service concours registrations in France generally carry no registration fee (confirm per ministry notice).',
      verification: 'Confirmed',
    },
    requiredDocuments: {
      value: 'Identity document, diploma copies, and citizenship/service declarations.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Use weighted score planning in Marks Calculator to prioritize high-coefficient written and oral subjects.',
    recommendedToolSlugs: [
      'marks-calculator',
      'study-timetable-generator',
      'exam-countdown-calculator',
    ],
    officialSources: [
      { label: 'Fonction Publique France', url: 'https://www.fonction-publique.gouv.fr', verification: 'Confirmed' },
      { label: 'Choisir le service public', url: 'https://choisirleservicepublic.gouv.fr', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Where are all French civil service concours dates published?',
        answer: 'Official calendars are centralized on fonction-publique.gouv.fr and individual ministry portals.',
      },
    ],
    seoTitle: 'France Concours de la Fonction Publique – Guide | RajJobBox',
    metaDescription:
      'Overview of France civil service concours (Categories A, B, C), official portals, and study tools on RajJobBox.',
    status: 'published',
  },
  {
    id: 'exam-japan-jlpt',
    slug: 'japan-jlpt-language-proficiency',
    title: 'Japanese-Language Proficiency Test (JLPT N5–N1)',
    shortName: 'JLPT',
    countrySlug: 'japan',
    categorySlug: 'language-proficiency-exams',
    sector: 'Academic & Licensing',
    examType: 'Licensing & Certification',
    qualification: 'Open to all non-native Japanese learners',
    conductingOrganization: 'The Japan Foundation & JEES',
    overview:
      'The JLPT is the official global standard for certifying Japanese language proficiency across five levels from N5 (basic) to N1 (advanced) for education, employment, and immigration points.',
    eligibility: {
      value: 'Open to all non-native speakers of Japanese globally.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'No academic degree prerequisite.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'No age restriction.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'In Japan via JEES MyJLPT; outside Japan through designated local host institutions listed on jlpt.jp.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Multiple-choice sections assessing Language Knowledge (Vocabulary/Grammar), Reading, and Listening.',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Kanji, vocabulary, grammar structures, reading comprehension, and spoken listening across levels N5 through N1.',
      verification: 'Confirmed',
    },
    selectionProcess: {
      value: 'Candidates must meet both the overall pass mark and individual sectional minimum pass thresholds.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Typically held twice yearly (July and December); verify exact local registration deadlines on jlpt.jp.',
      verification: 'Historical',
    },
    applicationFees: {
      value: 'Not verified yet — fees depend on country and local administering center.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Test voucher and valid official photo identification.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Track daily kanji, grammar, and listening minutes using the Study Time Calculator and Daily Study Planner.',
    recommendedToolSlugs: [
      'daily-study-planner',
      'study-time-calculator',
      'exam-countdown-calculator',
    ],
    officialSources: [
      { label: 'JLPT Official Worldwide Site', url: 'https://www.jlpt.jp', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Does JLPT include a speaking test?',
        answer: 'No. The JLPT tests Language Knowledge, Reading, and Listening through multiple-choice sections.',
      },
    ],
    seoTitle: 'JLPT Japan – N5 to N1 Exam Guide & Study Tools | RajJobBox',
    metaDescription:
      'Complete overview of the Japanese-Language Proficiency Test (JLPT), official jlpt.jp links, and study planners.',
    status: 'published',
  },
  {
    id: 'exam-uae-dha',
    slug: 'uae-dha-healthcare-licensing-exam',
    title: 'Dubai Health Authority (DHA) Licensing Assessment',
    shortName: 'DHA Exam',
    countrySlug: 'united-arab-emirates',
    categorySlug: 'healthcare-and-medical',
    sector: 'Academic & Licensing',
    examType: 'Licensing & Certification',
    qualification: 'Medical / Nursing / Allied Health Degree + Experience',
    conductingOrganization: 'Dubai Health Authority (DHA)',
    overview:
      'Healthcare professionals seeking licensure to practice in Dubai undergo credential verification (Primary Source Verification) and computer-based licensing assessments regulated by DHA.',
    eligibility: {
      value: 'Recognized clinical degree, active license/good standing, and minimum post-qualification experience per Unified Healthcare Professional Qualification Requirements (PQR).',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Accredited MBBS/MD, Nursing, Pharmacy, or Allied Health qualification.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'Subject to UAE labor and professional fitness-to-practice standards.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Submit eligibility and Primary Source Verification (PSV) through the official DHA Sheryan portal.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Computer-based Prometric specialty licensing assessment for eligible categories (exemptions apply for select recognized boards).',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Specialty-specific clinical knowledge, patient safety, ethics, and UAE healthcare practice standards.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'PSV verification + passing assessment + employer license activation.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Not verified yet — continuous scheduling via Sheryan eligibility approval.',
      verification: 'Not verified yet',
    },
    applicationFees: {
      value: 'Not verified yet — check official DHA Sheryan fee schedule at dha.gov.ae.',
      verification: 'Not verified yet',
    },
    requiredDocuments: {
      value: 'Passport, degree certificates, transcripts, clinical experience letters, and Certificate of Good Standing.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Use our Work Experience Calculator to verify exact post-qualification clinical duration before submitting PSV.',
    recommendedToolSlugs: [
      'work-experience-calculator',
      'exam-eligibility-checker',
      'salary-calculator',
    ],
    officialSources: [
      { label: 'Dubai Health Authority (Official)', url: 'https://www.dha.gov.ae', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Where do healthcare applicants start DHA licensing?',
        answer: 'Applications and credential checks are submitted through DHA’s official Sheryan portal linked on dha.gov.ae.',
      },
    ],
    seoTitle: 'UAE DHA Healthcare Licensing Assessment Guide | RajJobBox',
    metaDescription:
      'Learn about UAE Dubai Health Authority (DHA) licensing steps, official portal links, and experience verification tools.',
    status: 'published',
  },
  {
    id: 'exam-singapore-careers-gov',
    slug: 'singapore-public-service-careers-gov',
    title: 'Singapore Public Service Recruitment (Careers@Gov)',
    shortName: 'Careers@Gov',
    countrySlug: 'singapore',
    categorySlug: 'public-service-recruitment',
    sector: 'Government',
    examType: 'Recruitment Selection',
    qualification: 'ITE / Polytechnic Diploma / University Degree',
    conductingOrganization: 'Public Service Division (PSD), Singapore',
    overview:
      'Careers@Gov is the central recruitment platform for Singapore’s ministries and statutory boards, including management associate programs, specialist roles, and civil service tracks.',
    eligibility: {
      value: 'Eligibility varies by ministry, scheme of service, and citizenship/PR requirements listed on each official posting.',
      verification: 'Confirmed',
    },
    educationalQualification: {
      value: 'Varies by appointment grade from ITE/Diploma through Honours/Postgraduate degrees.',
      verification: 'Confirmed',
    },
    ageRequirements: {
      value: 'No general upper age limit; complies with Singapore fair employment guidelines.',
      verification: 'Confirmed',
    },
    applicationProcess: {
      value: 'Direct online application with Singpass / MyCareersFuture profile on careers.gov.sg.',
      verification: 'Confirmed',
    },
    examinationPattern: {
      value: 'Role-dependent analytical tests, written policy exercises, and competency-based panel interviews.',
      verification: 'Confirmed',
    },
    syllabusSummary: {
      value: 'Public policy reasoning, numerical/verbal analysis, domain competencies, and public service values.',
      verification: 'Historical',
    },
    selectionProcess: {
      value: 'Shortlisting, online/in-person assessments, multi-panel interviews, and medical/background clearance.',
      verification: 'Confirmed',
    },
    importantDates: {
      value: 'Rolling vacancy openings throughout the year; confirm deadlines per job posting on careers.gov.sg.',
      verification: 'Confirmed',
    },
    applicationFees: {
      value: 'No application fee.',
      verification: 'Confirmed',
    },
    requiredDocuments: {
      value: 'Resume/CV, academic transcripts, employment history, and NRIC/identity verification.',
      verification: 'Confirmed',
    },
    preparationStrategy:
      'Audit your CV against international standards with Resume Score Checklist and track submissions in Job Application Tracker.',
    recommendedToolSlugs: [
      'resume-score-checklist',
      'job-application-tracker',
      'salary-calculator',
      'notice-period-calculator',
    ],
    officialSources: [
      { label: 'Careers@Gov Singapore', url: 'https://www.careers.gov.sg', verification: 'Confirmed' },
      { label: 'SkillsFuture Singapore', url: 'https://www.skillsfuture.gov.sg', verification: 'Confirmed' },
    ],
    faqs: [
      {
        question: 'Are all Singapore government agencies listed on Careers@Gov?',
        answer: 'Yes, Careers@Gov aggregates vacancies across ministries, organs of state, and statutory boards.',
      },
    ],
    seoTitle: 'Singapore Public Service (Careers@Gov) Guide | RajJobBox',
    metaDescription:
      'Explore Singapore Public Service recruitment via Careers@Gov, SkillsFuture WSQ credentials, and career calculators.',
    status: 'published',
  },
];
