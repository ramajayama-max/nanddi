export type RegionGroup =
  | 'Tamil Nadu'
  | 'Puducherry'
  | 'Telangana'
  | 'Andhra Pradesh'
  | 'Kerala'
  | 'Karnataka'
  | 'Nepal';

export type WebsiteStatus =
  | 'verified'
  | 'waf-protected'
  | 'search-confirmed'
  | 'unverified';

export interface PartnerInstitute {
  id: number;
  name: string; // Verbatim from PALS July 2026 official roster slides
  shortCode: string;
  city: string;
  state: RegionGroup;
  palsGroup: 'TAMIL NADU' | 'AP/TG' | 'KERALA' | 'MYSORE/KA' | 'NEPAL';
  region: 'South India' | 'International (Nepal)';
  website: string | null;
  websiteStatus: WebsiteStatus;
  slideSource: string;
  note?: string;
}

export interface AnchorInstitute {
  id: string;
  name: string;
  role: 'Primary Anchor Institute' | 'Regional Anchor Institute';
  location: string;
  website: string;
  supportSummary: string;
}

export const PALS_ROSTER_META = {
  verifiedCount: 80,
  sourceUrl: 'https://palspgm.org/partner-institutes/',
  sourceDate: 'July 2026 official slide images (1.png–9.png)',
  homepageDiscrepancyNote:
    'The PALS homepage animated counter still displays "75+" Partner Institutes, while the dedicated official Partner Institutes page (images uploaded July 2026) reports and lists exactly 80 Partner Institutes. This directory reflects all 80 institutions from the newer official roster.',
  groupBreakdown: [
    { label: 'Tamil Nadu (PALS TN group: 40 incl. 2 in Puducherry)', count: 40 },
    { label: 'Karnataka (MYSORE/KA)', count: 17 },
    { label: 'Kerala', count: 12 },
    { label: 'AP / TG (Telangana: 6, Andhra Pradesh: 4)', count: 10 },
    { label: 'Nepal', count: 1 },
  ],
};

export const ANCHOR_INSTITUTES: AnchorInstitute[] = [
  {
    id: 'iitm',
    name: 'Indian Institute of Technology Madras (IIT Madras)',
    role: 'Primary Anchor Institute',
    location: 'Chennai, Tamil Nadu',
    website: 'https://www.iitm.ac.in/',
    supportSummary:
      'Provides infrastructure, faculty support, technical guidance, and venues for PALS inauguration, Theory to Practice lectures, FDPs, workshops, and Research@IITM, supported by IITM Research Park, RuTAG, RTBI, IC&SR, TLC, Office of Alumni Affairs, and IITM Alumni Association.',
  },
  {
    id: 'iith',
    name: 'Indian Institute of Technology Hyderabad (IIT Hyderabad)',
    role: 'Primary Anchor Institute',
    location: 'Sangareddy, Telangana',
    website: 'https://www.iith.ac.in/',
    supportSummary:
      'Primary anchor institute supporting PALS activities — including the PALSH (Hyderabad) regional hub — through venues, faculty support, technical guidance, and alumni association backing.',
  },
  {
    id: 'nitt',
    name: 'National Institute of Technology Tiruchirappalli (NIT Trichy)',
    role: 'Regional Anchor Institute',
    location: 'Tiruchirappalli, Tamil Nadu',
    website: 'https://www.nitt.edu/',
    supportSummary:
      'Provides venue and regional resources for PALS activities conducted in the Tiruchirappalli region.',
  },
  {
    id: 'psgtech',
    name: 'PSG College of Technology',
    role: 'Regional Anchor Institute',
    location: 'Coimbatore, Tamil Nadu',
    website: 'https://www.psgtech.edu/',
    supportSummary:
      'Provides venue and regional resources for PALS activities conducted in the Coimbatore region.',
  },
  {
    id: 'iitpkd',
    name: 'Indian Institute of Technology Palakkad (IIT Palakkad)',
    role: 'Regional Anchor Institute',
    location: 'Palakkad, Kerala',
    website: 'https://iitpkd.ac.in/',
    supportSummary:
      'Provides venue and regional resources for PALS activities conducted in the Kerala / Palakkad region.',
  },
];

const SRC = 'https://palspgm.org/partner-institutes/';

export const PARTNER_INSTITUTES: PartnerInstitute[] = [
  // Slide 1 (TN 1–10)
  { id: 1, name: 'AARUPADAI VEEDU INSTITUTE OF TECHNOLOGY', shortCode: 'AVIT', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://avit.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 2, name: 'ALPHA COLLEGE OF ENGINEERING', shortCode: 'ALPHA', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://alphagroup.edu/engineering/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 3, name: 'ARASU ENGINEERING COLLEGE', shortCode: 'AEC', city: 'Kumbakonam', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://aec.org.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 4, name: 'ARUNACHALA COLLEGE OF ENGINEERING FOR WOMEN', shortCode: 'ACEW', city: 'Kanyakumari', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://acew.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 5, name: 'CK COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'CKCET', city: 'Cuddalore', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://ckcet.edu.in/', websiteStatus: 'waf-protected', slideSource: `${SRC} (Slide 1)`, note: 'Protected by Sucuri proxy (HTTP 307 in automated checks).' },
  { id: 6, name: 'DHANALAKSHMI COLLEGE OF ENGINEERING', shortCode: 'DCE', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://dce.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 7, name: 'DHIRAJLAL GANDHI COLLEGE OF TECHNOLOGY', shortCode: 'DGCT', city: 'Salem', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.dgct.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)`, note: 'Official domain dgct.ac.in currently displays the title "Hindusthan College of Technology Salem" (rebranding note).' },
  { id: 8, name: 'DR.M.G.R.EDUCATIONAL AND RESEARCH INSTITUTE', shortCode: 'DRMGR', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://drmgrdu.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 9, name: 'GRT INSTITUTE OF ENGINEERING AND TECHNOLOGY', shortCode: 'GRTIET', city: 'Tiruttani', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://grt.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },
  { id: 10, name: 'HINDUSTAN INSTITUTE OF TECHNOLOGY AND SCIENCE', shortCode: 'HITS', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.hindustanuniv.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 1)` },

  // Slide 2 (TN 11–20)
  { id: 11, name: 'JEPPIAAR INSTITUTE OF TECHNOLOGY', shortCode: 'JIT', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.jeppiaarinstitute.org/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 12, name: 'JERUSALEM COLLEGE OF ENGINEERING', shortCode: 'JCE', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://jerusalemengg.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 13, name: 'K.S.RANGASAMY COLLEGE OF TECHNOLOGY', shortCode: 'KSRCT', city: 'Tiruchengode', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.ksrct.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 14, name: 'KCG COLLEGE OF TECHNOLOGY', shortCode: 'KCG', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://kcgcollege.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 15, name: 'KIT - KALAIGNAR KARUNANIDHI INSTITUTE OF TECHNOLOGY', shortCode: 'KIT', city: 'Coimbatore', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://kitcbe.com/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 16, name: 'KPR INSTITUTE OF ENGINEERING AND TECHNOLOGY', shortCode: 'KPRIET', city: 'Coimbatore', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.kpriet.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 17, name: 'LOYOLA-ICAM COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'LICET', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://licet.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 18, name: 'M.A.M COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'MAMCET', city: 'Siruganur, Tiruchirappalli', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://mamcet.edu.in/', websiteStatus: 'search-confirmed', slideSource: `${SRC} (Slide 2)` },
  { id: 19, name: 'MAHENDRA ENGINEERING COLLEGE', shortCode: 'MAHENDRA', city: 'Namakkal', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://mahendra.info/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)` },
  { id: 20, name: 'MANAKULA VINAYAKAR INSTITUTE OF TECHNOLOGY', shortCode: 'MVIT', city: 'Puducherry', state: 'Puducherry', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://mvit.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 2)`, note: 'Grouped under "TAMIL NADU" in PALS official slides; physically located in the Union Territory of Puducherry.' },

  // Slide 3 (TN 21–30)
  { id: 21, name: 'MEPCO SCHLENK ENGINEERING COLLEGE', shortCode: 'MEPCO', city: 'Sivakasi', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.mepcoeng.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },
  { id: 22, name: 'MUTHYAMMAL ENGINEERING COLLEGE', shortCode: 'MEC', city: 'Rasipuram, Namakkal', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://mec.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)`, note: 'Primary institution of this portal — confirmed on PALS July 2026 official Partner Institutes roster.' },
  { id: 23, name: 'NANDHA ENGINEERING COLLEGE (AUTONOMOUS)', shortCode: 'NANDHA', city: 'Erode', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://nandhaengg.org/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },
  { id: 24, name: 'PRATHYUSHA ENGINEERING COLLEGE', shortCode: 'PEC', city: 'Tiruvallur', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://prathyusha.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },
  { id: 25, name: 'PSNA COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'PSNA', city: 'Dindigul', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://psnacet.edu.in/', websiteStatus: 'waf-protected', slideSource: `${SRC} (Slide 3)`, note: 'Protected by Cloudflare challenge (HTTP 403 in automated checks).' },
  { id: 26, name: 'RAJALAKSHMI ENGINEERING COLLEGE', shortCode: 'REC', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.rajalakshmi.org/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },
  { id: 27, name: 'RAJALAKSHMI INSTITUTE OF TECHNOLOGY', shortCode: 'RIT', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://ritchennai.org/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },
  { id: 28, name: 'RAMCO INSTITUTE OF TECHNOLOGY', shortCode: 'RAMCO', city: 'Rajapalayam', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.ritrjpm.ac.in/', websiteStatus: 'search-confirmed', slideSource: `${SRC} (Slide 3)`, note: 'Timed out in automated check environment; official domain confirmed via institutional records.' },
  { id: 29, name: 'SAIRAM GROUP OF INSTITUTIONS', shortCode: 'SAIRAM', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://sairam.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },
  { id: 30, name: 'SAVEETHA ENGINEERING COLLEGE', shortCode: 'SEC', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://saveetha.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 3)` },

  // Slide 4 (TN 31–40)
  { id: 31, name: 'SRI CHANDRASEKHARENDRA SARASWATHI VISWA MAHAVIDYALAYA', shortCode: 'SCSVMV', city: 'Kanchipuram', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.kanchiuniv.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 32, name: 'SRI ESHWAR COLLEGE OF ENGINEERING', shortCode: 'SECE', city: 'Coimbatore', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://sece.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 33, name: 'SRI MANAKULA VINAYAKAR ENGINEERING COLLEGE', shortCode: 'SMVEC', city: 'Puducherry', state: 'Puducherry', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://smvec.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)`, note: 'Grouped under "TAMIL NADU" in PALS official slides; physically located in the Union Territory of Puducherry.' },
  { id: 34, name: 'SRI VENKATESWARA COLLEGE OF ENGINEERING', shortCode: 'SVCE', city: 'Sriperumbudur', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.svce.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 35, name: 'SRM INSTITUTE OF SCIENCE AND TECHNOLOGY-KATTANKULATHUR', shortCode: 'SRMKTR', city: 'Kattankulathur, Chengalpattu', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.srmist.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 36, name: "ST PETER'S INSTITUTE FOR HIGHER EDUCATION AND RESEARCH", shortCode: 'SPIHER', city: 'Avadi, Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://spiher.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 37, name: 'TAGORE ENGINEERING COLLEGE', shortCode: 'TEC', city: 'Chennai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://tagore-engg.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 38, name: 'THIAGARAJAR COLLEGE OF ENGINEERING', shortCode: 'TCE', city: 'Madurai', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.tce.edu/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 39, name: 'VELALAR COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'VCET', city: 'Erode', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://www.velalarengg.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },
  { id: 40, name: 'VIVEKANANDHA COLLEGE OF ENGINEERING FOR WOMEN', shortCode: 'VCEW', city: 'Tiruchengode', state: 'Tamil Nadu', palsGroup: 'TAMIL NADU', region: 'South India', website: 'https://vcenggw.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 4)` },

  // Slide 5 (AP/TG 41–50)
  { id: 41, name: 'ACE ENGINEERING COLLEGE', shortCode: 'ACE', city: 'Hyderabad', state: 'Telangana', palsGroup: 'AP/TG', region: 'South India', website: 'https://www.aceec.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 42, name: 'B. V. RAJU INSTITUTE OF TECHNOLOGY', shortCode: 'BVRAJU', city: 'Narsapur', state: 'Telangana', palsGroup: 'AP/TG', region: 'South India', website: 'https://bvrit.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 43, name: 'BVRIT HYDERABAD COLLEGE OF ENGINEERING FOR WOMEN', shortCode: 'BVRITH', city: 'Hyderabad', state: 'Telangana', palsGroup: 'AP/TG', region: 'South India', website: 'https://bvrithyderabad.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 44, name: 'G NARAYANAMMA INSTITUTE OF TECHNOLOGY AND SCIENCE', shortCode: 'GNITS', city: 'Hyderabad', state: 'Telangana', palsGroup: 'AP/TG', region: 'South India', website: 'https://gnits.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 45, name: 'G PULLA REDDY ENGINEERING COLLEGE', shortCode: 'GPREC', city: 'Kurnool', state: 'Andhra Pradesh', palsGroup: 'AP/TG', region: 'South India', website: 'https://www.gprec.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 46, name: 'KG REDDY COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'KGRCET', city: 'Hyderabad', state: 'Telangana', palsGroup: 'AP/TG', region: 'South India', website: 'https://kgr.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 47, name: 'LORDS INSTITUTE OF ENGINEERING & TECHNOLOGY', shortCode: 'LIET', city: 'Hyderabad', state: 'Telangana', palsGroup: 'AP/TG', region: 'South India', website: 'https://www.lords.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 48, name: 'NARAYANA ENGINEERING COLLEGE', shortCode: 'NECN', city: 'Nellore', state: 'Andhra Pradesh', palsGroup: 'AP/TG', region: 'South India', website: 'https://necn.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 49, name: 'NARAYANA ENGINEERING COLLEGE,GUDUR(NECG)', shortCode: 'NECG', city: 'Gudur', state: 'Andhra Pradesh', palsGroup: 'AP/TG', region: 'South India', website: 'https://www.necg.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },
  { id: 50, name: 'VISWAM ENGINEERING COLLEGE', shortCode: 'VEC', city: 'Madanapalle', state: 'Andhra Pradesh', palsGroup: 'AP/TG', region: 'South India', website: 'https://viswam.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 5)` },

  // Slide 6 (Kerala 51–59)
  { id: 51, name: 'FEDERAL INSTITUTE OF SCIENCE AND TECHNOLOGY', shortCode: 'FISAT', city: 'Angamaly, Ernakulam', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://www.fisat.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 52, name: 'JAWAHARLAL COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'JCET', city: 'Lakkidi, Palakkad', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://www.jawaharlalcolleges.com/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 53, name: 'JYOTHI ENGINEERING COLLEGE', shortCode: 'JEC', city: 'Cheruthuruthy, Thrissur', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://www.jecc.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 54, name: 'KMEA ENGINEERING COLLEGE', shortCode: 'KMEA', city: 'Edathala, Ernakulam', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://www.kmeacollege.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 55, name: 'MUTHOOT INSTITUTE OF TECHNOLOGY AND SCIENCE', shortCode: 'MITS', city: 'Varikoli, Ernakulam', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://mgmits.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 56, name: 'NEHRU COLLEGE OF ENGINEERING & RESEARCH CENTRE', shortCode: 'NCRC', city: 'Pampady, Thrissur', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://ncerc.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 57, name: 'ROYAL COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'RCET', city: 'Akkikavu, Thrissur', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://royalcet.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 58, name: 'SAHRDAYA COLLEGE OF ENGINEERING & TECHNOLOGY', shortCode: 'SAHRDAYA', city: 'Kodakara, Thrissur', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://sahrdaya.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },
  { id: 59, name: 'SREEPATHY INSTITUTE OF MANAGEMENT & TECHNOLOGY', shortCode: 'SIMAT', city: 'Vavanoor, Palakkad', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://simat.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 6)` },

  // Slide 7 (Kerala 60–62)
  { id: 60, name: "ST. JOSEPH'S COLLEGE OF ENGINEERING AND TECHNOLOGY", shortCode: 'SJCET', city: 'Palai, Kottayam', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://www.sjcetpalai.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 7)` },
  { id: 61, name: 'VIDYA ACADEMY OF SCIENCE AND TECHNOLOGY', shortCode: 'VAST', city: 'Thalakottukara, Thrissur', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://www.vidyaacademy.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 7)` },
  { id: 62, name: 'YOUNUS COLLEGE OF ENGINEERING AND TECHNOLOGY', shortCode: 'YCET', city: 'Vadakkevila, Kollam', state: 'Kerala', palsGroup: 'KERALA', region: 'South India', website: 'https://ycet.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 7)` },

  // Slide 8 (Karnataka 63–71)
  { id: 63, name: 'ADICHUNCHANAGIRI INSTITUTE OF TECHNOLOGY', shortCode: 'AIT', city: 'Chikkamagaluru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://aitckm.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 64, name: 'BMS INSTITUTE OF TECHNOLOGY AND MANAGEMENT', shortCode: 'BMS', city: 'Bengaluru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://bmsit.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 65, name: 'CAMBRIDGE INSTITUTE OF TECHNOLOGY', shortCode: 'CIT', city: 'Bengaluru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://engg.cambridge.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 66, name: 'GURU NANAK DEV ENGINEERING COLLEGE,BIDAR', shortCode: 'GNDECB', city: 'Bidar', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://gndecb.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 67, name: 'LINGARAJ APPA ENGINEERING COLLEGE, BIDAR', shortCode: 'LAEC', city: 'Bidar', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'http://www.lingaraj-appaec.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 68, name: 'MAHARAJA INST OF TECHNOLOGY', shortCode: 'MITT', city: 'Thandavapura, Mysuru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://mitt.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 69, name: 'MYSURU ROYAL INSTITUTE OF TECHNOLOGY', shortCode: 'MRIT', city: 'Mandya', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://mysururoyal.org/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 70, name: 'NITTE MEENAKSHI INSTITUTE OF TECHNOLOGY', shortCode: 'NITTE', city: 'Bengaluru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://www.nmit.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },
  { id: 71, name: 'PRESIDENCY UNIVERSITY, BANGALORE', shortCode: 'PU', city: 'Bengaluru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://presidencyuniversity.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 8)` },

  // Slide 9 (Karnataka 72–79 + Nepal 80)
  { id: 72, name: 'SHARNBASVA UNIVERSITY, KALABURAGI', shortCode: 'SUK', city: 'Kalaburagi', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://sharnbasvauniversity.edu.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)` },
  { id: 73, name: 'THE NATIONAL INSTITUTE OF ENGINEERING', shortCode: 'NIE', city: 'Mysuru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://nie.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)` },
  { id: 74, name: 'VIDYVARDHAKA COLLEGE OF ENGINEERING', shortCode: 'VVCE', city: 'Mysuru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://vvce.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)` },
  { id: 75, name: 'VTU CONSTITUENT COLLEGE-UNIVERSITY BDT COLLEGE OF ENGINEERING (UBDTCE), DAVANAGERE', shortCode: 'VTU D', city: 'Davanagere', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'http://ubdtce.org/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)` },
  { id: 76, name: 'VTU-CENTRE FOR PG STUDIES, BELAGAVI - VTU-CFPB', shortCode: 'VTU B', city: 'Belagavi', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://vtu.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)`, note: 'Links to parent Visvesvaraya Technological University official portal.' },
  { id: 77, name: 'VTU-CENTRE FOR PG STUDIES, KALABURAGI - VTU-CFPK', shortCode: 'VTU K', city: 'Kalaburagi', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://vtu.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)`, note: 'Links to parent Visvesvaraya Technological University official portal.' },
  { id: 78, name: 'VTU-CENTRE FOR PG STUDIES, MUDDENAHALLI - VTU-CFPM', shortCode: 'VTU M', city: 'Muddenahalli', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://vtu.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)`, note: 'Links to parent Visvesvaraya Technological University official portal.' },
  { id: 79, name: 'VTU-CENTRE FOR PG STUDIES, MYSURU - VTU-CFPMYS', shortCode: 'VTU MY', city: 'Mysuru', state: 'Karnataka', palsGroup: 'MYSORE/KA', region: 'South India', website: 'https://vtu.ac.in/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)`, note: 'Links to parent Visvesvaraya Technological University official portal.' },
  { id: 80, name: 'KATHMANDU ENGINEERING COLLEGE', shortCode: 'KEC', city: 'Kathmandu', state: 'Nepal', palsGroup: 'NEPAL', region: 'International (Nepal)', website: 'https://www.kecktm.edu.np/', websiteStatus: 'verified', slideSource: `${SRC} (Slide 9)` },
];
