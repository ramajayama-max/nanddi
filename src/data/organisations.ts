export interface OrgRelationship {
  from: string;
  to: string;
  label: string;
  description: string;
  verified: boolean;
  sourceId: string;
}

export const DOCUMENTED_RELATIONSHIPS: OrgRelationship[] = [
  {
    from: 'Mahindra Group',
    to: 'Mahindra Pride Classroom',
    label: 'CSR support & sponsorship',
    description:
      'Mahindra & Mahindra funds and champions the Mahindra Pride Programme as part of its Corporate Social Responsibility ecosystem, alongside the K. C. Mahindra Education Trust (KCMET).',
    verified: true,
    sourceId: 'src-kcmet-mpc',
  },
  {
    from: 'Naandi Foundation',
    to: 'Mahindra Pride Classroom',
    label: 'Programme implementation',
    description:
      'Naandi Foundation implements the employability and life-skills training model, designs curricula, and deploys trained facilitators through its Job Factory / Mahindra Pride Classroom vertical.',
    verified: true,
    sourceId: 'src-naandi-jobfactory',
  },
  {
    from: 'PALS',
    to: 'Naandi Foundation',
    label: 'Institutional collaboration',
    description:
      'Public institutional announcements document PALS collaborating with Naandi Foundation to bring employability/skilling workshops and educator FDPs to engineering partner colleges.',
    verified: true,
    sourceId: 'src-pals-naandi-doc',
  },
  {
    from: 'PALS',
    to: 'PALS Partner Institutes (80)',
    label: 'Year-long academic network',
    description:
      'PALS connects 80 listed engineering Partner Institutes (July 2026 official roster) with IIT alumni, Anchor Institutes, and industry partners for student, faculty, and leadership programmes.',
    verified: true,
    sourceId: 'src-pals-partners',
  },
  {
    from: 'PALS Partner Institutes (80)',
    to: 'Muthayammal Engineering College',
    label: 'Confirmed roster member',
    description:
      'Muthayammal Engineering College is explicitly listed on Slide 3 of the official July 2026 PALS Partner Institutes roster (Tamil Nadu group).',
    verified: true,
    sourceId: 'src-pals-partners',
  },
  {
    from: 'Muthayammal Engineering College',
    to: 'Engineering Students',
    label: 'Campus hosting & student access',
    description:
      'As the primary institution, MEC provides the campus academic context where students engage with transferable skills training alongside their engineering curriculum and Placement Cell preparation.',
    verified: true,
    sourceId: 'src-mec-placement',
  },
];

export const UNVERIFIED_AND_OMITTED_ITEMS = [
  {
    item: 'Event-specific dates, timetable, venue rooms, and batch schedule at MEC',
    status: 'Not independently verified',
    note: 'The supplied FY 2027 framework document lists topics and hours only — confirm locally with MEC coordinators.',
  },
  {
    item: 'Assigned trainer names, qualifications, and attendance rules',
    status: 'Not independently verified',
    note: 'No trainer roster or attendance policy is included in public sources or the supplied PDF.',
  },
  {
    item: 'Certificate issuer and fee status for the MEC cohort',
    status: 'Not independently verified',
    note: 'While KCMET documents assessments and certification for MPC broadly, local issuance terms for MEC must be confirmed directly.',
  },
  {
    item: 'Guaranteed placement outcomes or placement counts from this workshop',
    status: 'Omitted — unsupported',
    note: 'Public sources document employability preparation, not guaranteed placement offers.',
  },
  {
    item: 'VIT Vellore organising, funding, or administering the PALS–Naandi event at MEC',
    status: 'Not established in reviewed sources',
    note: 'VIT Vellore does not appear in the 80 PALS Partner Institutes list or the 5 Anchor Institutes list. It is presented separately as an independent engineering university context.',
  },
  {
    item: 'Truncated endings of the 4 introductory objective lines in Framework - PALS.pdf',
    status: 'Source PDF cropped at right margin',
    note: 'Displayed verbatim with ellipses rather than guessed.',
  },
  {
    item: 'Student reviews, ratings, and testimonials',
    status: 'None published yet',
    note: 'Zero reviews are fabricated. Real student reviews will be published after backend moderation is activated.',
  },
];

export const DATA_DISCREPANCIES = [
  {
    topic: 'PALS Partner Institute Count (75+ vs. 80)',
    detail:
      'The animated counter on https://palspgm.org/ displays "75+" Partner Institutes, while the dedicated official page https://palspgm.org/partner-institutes/ (July 2026 slide images) reports and lists exactly 80 Partner Institutes. This portal uses the newer 80-institute roster.',
  },
  {
    topic: 'Puducherry Institutions in PALS "Tamil Nadu" Group',
    detail:
      'Two listed institutions — Manakula Vinayakar Institute of Technology (MVIT) and Sri Manakula Vinayakar Engineering College (SMVEC) — are grouped under "TAMIL NADU" in PALS’ 40-college count, but are geographically located in the Union Territory of Puducherry. Both labels are preserved transparently.',
  },
  {
    topic: 'Naandi Foundation Job-Readiness Metrics (300,000 vs. 610,000)',
    detail:
      'Naandi’s homepage highlights "300,000 youth trained for job readiness" in its top metrics strip and "610,000 women job-ready through coaching in English, aptitudes, and digital skills" in its bullet summary, while KCMET reports 8,98,846 youth empowered since inception across Mahindra Pride. These reflect different scopes and reporting snapshots and are NOT attributed to any single college event.',
  },
  {
    topic: 'Dhirajlal Gandhi College of Technology (DGCT) Website Title',
    detail:
      'Listed as "DHIRAJLAL GANDHI COLLEGE OF TECHNOLOGY" in the July 2026 PALS roster; its official domain dgct.ac.in currently renders the title "Hindusthan College of Technology Salem – A Unit of Hindusthan Group".',
  },
  {
    topic: 'Mahindra Pride Classroom Eligibility (All-Women Govt/Aided vs. Engineering Cohorts)',
    detail:
      'KCMET’s official page states MPC evolved into an all-women initiative targeting final-year female students in Government and Government-aided colleges, ITIs, and polytechnics. Separately, PALS–Naandi engineering workshops have been hosted at partner engineering institutions. Exact student eligibility at MEC must be confirmed with college coordinators.',
  },
];
