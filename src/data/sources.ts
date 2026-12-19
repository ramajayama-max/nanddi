export const LAST_VERIFIED_DATE = '19 December 2026';

export interface ResearchSource {
  id: string;
  title: string;
  publisher: string;
  category:
    | 'Muthayammal Engineering College'
    | 'VIT Vellore'
    | 'PALS'
    | 'Naandi Foundation'
    | 'Mahindra & KCMET'
    | 'Framework Document';
  url?: string;
  localRef?: string;
  publicationDate?: string;
  accessDate: string;
  supports: string;
  note?: string;
}

export const RESEARCH_SOURCES: ResearchSource[] = [
  // Framework PDF
  {
    id: 'src-framework-pdf',
    title: 'Transferable Skills Framework_FY 2027 (Framework - PALS.pdf)',
    publisher: 'Supplied Project Document (Naandi header)',
    category: 'Framework Document',
    localRef: '/images/framework-pals-fy2027.png',
    publicationDate: 'FY 2027 (document title)',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Exact 20 lesson titles, 2 hours per lesson (40 hours total), Skill type classifications (Life Skills vs. Career & Business Skills), and 4 introductory objective fragments.',
    note: 'The right margin of the supplied one-page PDF truncates the end of the four introductory objective lines. Missing endings are not guessed.',
  },

  // MEC
  {
    id: 'src-mec-home',
    title: 'Muthayammal Engineering College — Official Homepage',
    publisher: 'Muthayammal Engineering College',
    category: 'Muthayammal Engineering College',
    url: 'https://mec.edu.in/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'TNEA code 2610, campus address (Kakkaveri, Rasipuram, Namakkal District, Tamil Nadu - 637 408), UG/PG/Ph.D. programmes list, phone number (+91 94422 26737), professional societies, MoUs, and recent campus events (2026).',
  },
  {
    id: 'src-mec-glance',
    title: 'MEC At Glance',
    publisher: 'Muthayammal Engineering College',
    category: 'Muthayammal Engineering College',
    url: 'https://mec.edu.in/about-us/mec-at-glance/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Establishment in 2000 under Muthayammal Educational Trust and Research Foundation, autonomous status, Anna University affiliation, TCS & Wipro accreditations, Technology Learning Group (TLeG), EDC, and research centres.',
  },
  {
    id: 'src-mec-vision',
    title: 'Vision, Mission & Motto',
    publisher: 'Muthayammal Engineering College',
    category: 'Muthayammal Engineering College',
    url: 'https://mec.edu.in/about-us/vision-mission/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Official Vision, Mission statements, and motto: "Rural upliftment through Technical Education."',
  },
  {
    id: 'src-mec-accred',
    title: 'Accreditation, Autonomy, AICTE & Affiliation Details',
    publisher: 'Muthayammal Engineering College',
    category: 'Muthayammal Engineering College',
    url: 'https://mec.edu.in/about-us/accreditation/',
    publicationDate: 'Updated through 15 April 2025',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'NAAC 2nd Cycle A Grade (5 years, 18 Oct 2022), NBA accreditation letters (09 Jun 2017 & 15 Apr 2025), UGC Autonomous extension (June 2022), AICTE EOA (02 Jun 2023), Anna University affiliation (25 Jul 2023) and Permanent Affiliation grants.',
  },
  {
    id: 'src-mec-placement',
    title: 'Training and Placement Cell — About Placement',
    publisher: 'Muthayammal Engineering College',
    category: 'Muthayammal Engineering College',
    url: 'https://mec.edu.in/placement/about-placement/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Year-wise placement preparation structure (First to Final Year), soft skills, aptitude, verbal, logical reasoning, technical modules, interview desks, GD corridors, and Corporate Relations contact.',
  },

  // VIT Vellore
  {
    id: 'src-vit-home',
    title: 'Vellore Institute of Technology — Official Portal',
    publisher: 'Vellore Institute of Technology (VIT)',
    category: 'VIT Vellore',
    url: 'https://vit.ac.in/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Official university identity, Career Development Centre portal, announcements, research highlights, and anti-fraud official domain verification.',
  },
  {
    id: 'src-vit-about',
    title: 'About VIT — Overview & History',
    publisher: 'Vellore Institute of Technology (VIT)',
    category: 'VIT Vellore',
    url: 'https://vit.ac.in/about-vit',
    publicationDate: 'Last Updated: June 2025',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Founded 1984 as Vellore Engineering College; conferred university status under Section 3 of UGC Act 1956 in 2001; Founder & Chancellor Dr. G. Viswanathan; Vice-Presidents, Vice-Chancellor Dr. V. S. Kanchana Bhaaskaran, and Pro-Vice Chancellor Dr. Partha Sharathi Mallick.',
  },
  {
    id: 'src-vit-nirf',
    title: 'NIRF Rankings Portal (2024–2026)',
    publisher: 'Vellore Institute of Technology (VIT)',
    category: 'VIT Vellore',
    url: 'https://vit.ac.in/national-institutional-ranking-framework-nirf',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Official listing of VIT participation in NIRF 2024, 2025, and 2026 across Overall, Innovation, Engineering, Law, and SDG Institution categories.',
  },
  {
    id: 'src-vit-research',
    title: 'Research Overview',
    publisher: 'Vellore Institute of Technology (VIT)',
    category: 'VIT Vellore',
    url: 'https://vit.ac.in/research',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Office of Academic Research objectives, Ph.D. / Deep Tech / Industry doctoral programmes, sponsored research, IPR & Technology Transfer Cell, and undergraduate research culture.',
  },
  {
    id: 'src-vit-placement',
    title: 'Career Development Centre — Placement Process',
    publisher: 'Vellore Institute of Technology (VIT)',
    category: 'VIT Vellore',
    url: 'https://vit.ac.in/placement-process',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Unified Career Development Centre (CDC) spanning 4 campuses (Vellore, Chennai, AP, Bhopal) and structured internship/placement workflow.',
  },

  // PALS
  {
    id: 'src-pals-home',
    title: 'PALS Official Homepage',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Mission, Vision, PALS Educational Trust (PET) support, IIT alumni volunteer model, 2026–27 as the 15th year of PALS, collaboration with IIT Research Park / TLC / RuTAG, and animated counter snapshot (75+ PI, 30+ Industry Partners, 150,000+ Students, 20,000+ Faculty).',
    note: 'Homepage counter shows 75+ Partner Institutes, whereas the dedicated July 2026 Partner Institutes page reports and lists 80 Partner Institutes. This portal uses the newer 80-institute primary roster.',
  },
  {
    id: 'src-pals-partners',
    title: 'PALS Partner Institutes Directory (July 2026 Roster Slides)',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/partner-institutes/',
    publicationDate: 'Images uploaded July 2026',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Official count of 80 Partner Institutes and the complete list of 80 institutions across slides 1.png–9.png and PALSFOOTPRINT.pptx.png (TN/Puducherry group: 40, AP/TG: 10, Kerala: 12, Karnataka: 17, Nepal: 1). Confirms Muthayammal Engineering College is listed as a current Partner Institute.',
  },
  {
    id: 'src-pals-anchors',
    title: 'PALS Anchor Institutes',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/anchor-institutes/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'IIT Madras Alumni Charitable Trust (IITMACT) and IIT Alumni Industry Interaction Centre (IITAIIC) background; Anchor Institutes (IIT Madras, IIT Hyderabad) and Regional Anchor Institutes (NIT Trichy, PSG College of Technology, IIT Palakkad).',
  },
  {
    id: 'src-pals-coreteam',
    title: 'PALS Champion / Core Team',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/coreteam/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Leadership roles: C N Chandrasekaran (Chairperson since 2024–25), Vijayalakshmi Sankar (Co-Chairperson since 2024–25), N Alamelu (Co-Founder & First Chairperson; Secretary of IITMACT), and volunteer alumni leaders.',
  },
  {
    id: 'src-pals-industry',
    title: 'PALS Industry Partners',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/industry-partners/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Role of Industry Partners (IPs) in projects, internships, campus lectures, industrial visits, and mentoring/judging for innoWAH!.',
  },
  {
    id: 'src-pals-news',
    title: 'PALS In News (Annual Day 2024–25 & Cyber Edge)',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/pals-in-news/',
    publicationDate: '20 June 2025',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'PALS Annual Day 2024–25 at IIT Madras, panel of 5 IIT Directors, 51+ honoured institutions, 79 events reported for 2024–25, and PALS–ECU Cyber Edge 2024.',
  },
  {
    id: 'src-pals-other-events',
    title: 'PALS Recent Key Events (PALSH, ACDC Hackathon, Leadership Conclave)',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/other-events/',
    publicationDate: 'March–April 2025',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'PALSH (Hyderabad regional hub), CII IWN One Day FDP Salem (98 participants), ACDC Hackathon Finals (8 April 2025 at IITM Discovery Campus), and Leadership Conclave 2025 (13 March 2025, 40 partner institutions, 80 academic leaders).',
  },
  {
    id: 'src-pals-annual',
    title: 'PALS Annual Reports Archive',
    publisher: 'PALS (Enhancing Engineering Education)',
    category: 'PALS',
    url: 'https://palspgm.org/annual-report/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Public archive of PALS Annual Reports from 2021–22 through 2025–26 and Overall Awards lists.',
  },
  {
    id: 'src-pals-naandi-doc',
    title: 'PALS Partner Institutional Records of Naandi Workshops & FDPs',
    publisher: 'GPREC / IIT Tirupati / Dr. MGR / VCEW',
    category: 'PALS',
    url: 'https://www.gprec.ac.in/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Multiple public institutional pages corroborate PALS–Naandi collaboration on employability/skilling workshops and educator FDPs (e.g., AI for Educators involving Naandi trainers; Think2Impact / skilling workshops at partner institutes).',
    note: 'Specific Muthayammal event dates, trainers, and local collaboration circular are not yet published online and should be verified with MEC.',
  },

  // Naandi Foundation
  {
    id: 'src-naandi-home',
    title: 'Naandi Foundation — Official Homepage',
    publisher: 'Naandi Foundation',
    category: 'Naandi Foundation',
    url: 'https://naandi.org/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Organisation-wide impact figures (438 districts across 21 states, 220 full-time staff, 10,000+ community-based team members, 610,000 women job-ready, 300,000 youth trained for job readiness headline metric, 3M tribal lives, 1B nutritious meals, 47.5M trees, Araku Coffee / Arakunomics). Headquarters: Banjara Hills, Hyderabad.',
    note: 'Naandi homepage displays both "300,000 youth trained for job readiness" in its top highlight strip and "610,000 women job-ready" in its bullet summary. These organisation-wide metrics must NOT be attributed solely to the Muthayammal programme.',
  },
  {
    id: 'src-naandi-board',
    title: 'Naandi Foundation — Board of Directors',
    publisher: 'Naandi Foundation',
    category: 'Naandi Foundation',
    url: 'https://naandi.org/the-board/',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Founding Chairman Dr. K. Anji Reddy (1941–2013, founded 1998); Chairman & Life Trustee Anand Mahindra (also Trustee of KCMET); Life Trustees Senapathy "Kris" Gopalakrishnan and Satish Reddy.',
  },
  {
    id: 'src-naandi-jobfactory',
    title: 'Where Fear ends and the Future Begins: Naandi’s Job Factory',
    publisher: 'Naandi Foundation',
    category: 'Naandi Foundation',
    url: 'https://naandi.org/2025/12/15/where-fear-ends-and-the-future-begins-naandis-job-factory/',
    publicationDate: '15 December 2025',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Official description of Naandi’s 40-hour Employability & Life-Skills pedagogy: conversational classrooms, psychological safety, confidence building, self-assessment exercises, mock interviews, group discussions, presentations, career planning, and time/finance management.',
  },

  // Mahindra Group & KCMET
  {
    id: 'src-mahindra-about',
    title: 'Mahindra Group — About Us',
    publisher: 'Mahindra & Mahindra Ltd.',
    category: 'Mahindra & KCMET',
    url: 'https://www.mahindra.com/about-us',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Group profile, core behaviours (Bold, Agile, Collaborative), Rise philosophy, leadership programmes, Annual Report 2025–2026 reference, and Sustainability Reports & Policies.',
  },
  {
    id: 'src-kcmet-mpc',
    title: 'Livelihood Training — Mahindra Pride Classrooms',
    publisher: 'K. C. Mahindra Education Trust (KCMET)',
    category: 'Mahindra & KCMET',
    url: 'https://kcmet.org/what-we-do-Livelihood-Training.aspx',
    accessDate: LAST_VERIFIED_DATE,
    supports:
      'Cumulative 8,98,846 youth empowered since inception; evolution into an all-women skilling initiative for formal economy participation; 40–120 hour modules covering digital literacy and life skills; assessments and certification; distinction from the 90-day Mahindra Pride School (MPS) centres.',
    note: 'KCMET describes MPC targeting female students in Government/aided colleges, ITIs, and polytechnics. Eligibility rules for specific PALS–Naandi engineering-college cohorts must be confirmed locally.',
  },
];

export const SOURCE_BY_ID: Record<string, ResearchSource> = Object.fromEntries(
  RESEARCH_SOURCES.map((s) => [s.id, s])
);
