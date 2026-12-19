export type SkillCategory = 'Life Skills' | 'Career & Business Skills';

export interface FrameworkLesson {
  number: number;
  title: string; // Verbatim from Framework - PALS.pdf
  skillType: SkillCategory; // Verbatim from Framework - PALS.pdf
  subGroup: 'Life Skills (Core Foundations)' | 'Career & Business Skills' | 'Additional Life Skills';
  hours: number;
  /** Clearly marked editorial interpretation — NOT official trainer-provided lesson plan */
  explanation: string;
  objectives: string[];
  practicalExample: string;
  suggestedActivity: string;
}

export const FRAMEWORK_META = {
  documentTitle: 'Transferable Skills Framework_FY 2027',
  sourceFile: 'Framework - PALS.pdf',
  totalLessons: 20,
  hoursPerLesson: 2,
  totalHours: 40,
  lifeSkillsLessons: 10,
  lifeSkillsHours: 20,
  careerSkillsLessons: 10,
  careerSkillsHours: 20,
  truncatedIntroStatements: [
    'To equip engineering learners with professional communication skills essential for …',
    'To develop cultural awareness and adaptability, enabling learners to work effectively in …',
    'To strengthen foundational professional skills that prepare learners to handle technical, …',
    'To enhance technical and professional language proficiency, enabling learners to …',
  ],
  disclaimer:
    'The official lesson numbers, titles, skill types, and hours below are reproduced verbatim from the supplied one-page document "Transferable Skills Framework_FY 2027". The explanations, learning objectives, practical examples, and suggested activities are independent editorial interpretations prepared for student orientation — they are not official trainer-provided lesson plans.',
};

export const FRAMEWORK_LESSONS: FrameworkLesson[] = [
  // LIFE SKILLS (1–6)
  {
    number: 1,
    title: 'Self Awareness',
    skillType: 'Life Skills',
    subGroup: 'Life Skills (Core Foundations)',
    hours: 2,
    explanation:
      'Understanding personal strengths, growth areas, values, interests, triggers, and working style so engineering students can make realistic academic and career choices.',
    objectives: [
      'Identify core technical and interpersonal strengths alongside development gaps.',
      'Connect personal values and habits to workplace expectations.',
      'Articulate a grounded self-profile without exaggeration or self-doubt.',
    ],
    practicalExample:
      'A third-year student noticing strong debugging skills but hesitation when explaining logic aloud, then planning targeted speaking practice before placements.',
    suggestedActivity: 'Complete a one-page personal SWOT matrix and share two concrete takeaways in pairs.',
  },
  {
    number: 2,
    title: 'Body Language and Professional Grooming',
    skillType: 'Life Skills',
    subGroup: 'Life Skills (Core Foundations)',
    hours: 2,
    explanation:
      'Examining non-verbal communication — posture, eye contact, facial expressions, gestures, handshake etiquette, and neat workplace attire — during academic and corporate interactions.',
    objectives: [
      'Recognise how posture, voice steadiness, and eye contact influence first impressions.',
      'Differentiate casual campus habits from formal interview and office etiquette.',
      'Adjust non-verbal cues for in-person and video-call interactions.',
    ],
    practicalExample:
      'Maintaining upright posture, steady camera framing, and calm hand gestures during a virtual technical screening interview.',
    suggestedActivity: 'Two-minute silent walk-in and introduction drill with constructive peer observation.',
  },
  {
    number: 3,
    title: 'Greetings and Small Talks',
    skillType: 'Life Skills',
    subGroup: 'Life Skills (Core Foundations)',
    hours: 2,
    explanation:
      'Building ease with professional greetings, introductions, polite conversation openers, and respectful networking etiquette with peers, faculty, recruiters, and alumni.',
    objectives: [
      'Deliver a concise, polite self-introduction suited to formal and semi-formal settings.',
      'Sustain brief, appropriate workplace small talk before meetings or interviews.',
      'Close conversations cleanly and respectfully.',
    ],
    practicalExample:
      'Opening a brief conversation with a visiting alumnus during an industry lecture or pre-placement talk.',
    suggestedActivity: 'Timed 60-second networking rotation practicing introductions and one relevant follow-up question.',
  },
  {
    number: 4,
    title: 'Goal Setting & Time Management',
    skillType: 'Life Skills',
    subGroup: 'Life Skills (Core Foundations)',
    hours: 2,
    explanation:
      'Turning broad ambitions into actionable targets and prioritising semester coursework, labs, mini-projects, aptitude preparation, and personal commitments.',
    objectives: [
      'Break long-term career goals into measurable short-term milestones.',
      'Distinguish urgent tasks from high-impact preparation tasks.',
      'Build realistic weekly study and project schedules to reduce last-minute stress.',
    ],
    practicalExample:
      'Mapping a 6-week placement preparation calendar balancing final-year project reviews, DSA practice, and semester exams.',
    suggestedActivity: 'Draft one SMART academic/career goal and sort the current week’s tasks using a priority matrix.',
  },
  {
    number: 5,
    title: 'Art of speaking',
    skillType: 'Life Skills',
    subGroup: 'Life Skills (Core Foundations)',
    hours: 2,
    explanation:
      'Developing clarity, confidence, logical structure, pacing, and voice modulation when speaking in front of peers, faculty panels, or recruiters.',
    objectives: [
      'Organise spoken points with a clear opening, body, and takeaway.',
      'Manage filler words, pacing, and speaking anxiety.',
      'Use volume and pauses deliberately to keep listeners engaged.',
    ],
    practicalExample:
      'Delivering a clear 90-second explanation of an engineering mini-project without reading slides word for word.',
    suggestedActivity: 'Impromptu two-minute speaking circle with one focused strength and one growth tip per speaker.',
  },
  {
    number: 6,
    title: 'Professional Communication',
    skillType: 'Life Skills',
    subGroup: 'Life Skills (Core Foundations)',
    hours: 2,
    explanation:
      'Practising clear, courteous, and structured verbal and written workplace communication — active listening, formal tone, concise emails, and clarifying questions.',
    objectives: [
      'Write clear, concise emails with informative subject lines and polite closings.',
      'Practice active listening and confirm understanding before acting on instructions.',
      'Adapt message tone and technical depth for peers, mentors, or managers.',
    ],
    practicalExample:
      'Sending a well-structured internship follow-up or project status email to a faculty guide or recruiter.',
    suggestedActivity: 'Rewrite an overly casual chat message into a crisp, professional email.',
  },

  // CAREER & BUSINESS SKILLS (7–16)
  {
    number: 7,
    title: 'Resume Preparation',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Structuring education, technical skills, projects, internships, certifications, and verifiable achievements into a clean, readable, recruiter-friendly resume.',
    objectives: [
      'Choose a clean, consistent layout free of clutter and unverifiable claims.',
      'Describe engineering projects using problem, role, tools, and measurable/honest outcomes.',
      'Tailor key skills and summaries to specific job descriptions.',
    ],
    practicalExample:
      'Converting a vague line ("Did IoT project") into a clear summary specifying sensors, microcontroller, communication protocol, and tested functionality.',
    suggestedActivity: 'Peer review of a one-page draft resume using a readability and accuracy checklist.',
  },
  {
    number: 8,
    title: 'Preparing for an Interview -I',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Understanding recruitment stages and interview formats, researching prospective employers, and preparing structured answers for foundational questions.',
    objectives: [
      'Understand typical campus screening rounds (aptitude, technical, HR, managerial).',
      'Research a company’s core business, role expectations, and recent work.',
      'Prepare a concise "Tell me about yourself" response aligned to the role.',
    ],
    practicalExample:
      'Comparing a product-company JD versus a core manufacturing JD to anticipate which fundamentals to revise first.',
    suggestedActivity: 'Select one real entry-level job description and prepare a role briefing sheet plus a 60-second opener.',
  },
  {
    number: 9,
    title: 'Preparing for an Interview -II',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Deepening readiness for behavioural, situational, project-probe, and challenging questions using structured storytelling and honest reflection.',
    objectives: [
      'Structure behavioural answers clearly (situation, task, action, result).',
      'Explain trade-offs, bugs, and limitations encountered during academic projects.',
      'Handle difficult questions (e.g., knowledge gaps, setbacks, relocation) calmly.',
    ],
    practicalExample:
      'Explaining how a team resolved a failed prototype test one day before a department demo instead of blaming teammates.',
    suggestedActivity: 'Draft two STAR-format stories based on real lab, hackathon, or team-project experiences.',
  },
  {
    number: 10,
    title: 'Interview Practice',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Putting preparation into action through simulated interviews to build composure, clarity, listening accuracy, and responsiveness to feedback.',
    objectives: [
      'Apply introduction, technical, and behavioural frameworks under realistic time pressure.',
      'Receive and act on specific feedback covering content, structure, and delivery.',
      'Identify final gaps to revise before actual placement drives.',
    ],
    practicalExample:
      'A 10-minute panel simulation mixing one project question, one behavioural question, and one question for the interviewer.',
    suggestedActivity: 'Triad mock interviews (interviewer, candidate, observer) with rotating roles and structured feedback notes.',
  },
  {
    number: 11,
    title: 'Group Discussion',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Participating constructively in timed group discussions — contributing relevant points, listening actively, building on peers’ ideas, and avoiding aggressive interruptions.',
    objectives: [
      'Enter a group discussion smoothly with clear, evidence-backed reasoning.',
      'Balance speaking time while encouraging quieter teammates.',
      'Summarise key viewpoints neutrally when wrapping up a discussion.',
    ],
    practicalExample:
      'Discussing engineering ethics in AI deployment while acknowledging both innovation benefits and privacy risks.',
    suggestedActivity: '8-minute mock GD in groups of 6–8 followed by a 2-minute reflection on participation balance.',
  },
  {
    number: 12,
    title: 'Job Opportunity',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Mapping career pathways across software, core engineering, operations, analytics, public sector, and higher studies while understanding recruitment channels and eligibility.',
    objectives: [
      'Compare campus drives, off-campus portals, internships, and referral channels.',
      'Read eligibility criteria, bond clauses, and role responsibilities carefully.',
      'Align personal skill-building with realistic entry-level roles.',
    ],
    practicalExample:
      'Comparing a core mechanical design role, a graduate engineer trainee (GET) programme, and an IT services analyst track.',
    suggestedActivity: 'Build a personal three-pathway opportunity sheet listing required skills and next actions for each.',
  },
  {
    number: 13,
    title: 'Workplace Ethics',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Exploring integrity, accountability, punctuality, confidentiality, respect, attribution of credit, and ethical decision-making in engineering workplaces.',
    objectives: [
      'Recognise common ethical dilemmas involving data privacy, plagiarism, or safety.',
      'Understand professional accountability for deadlines, mistakes, and shared work.',
      'Respect diversity, inclusion, and workplace boundaries.',
    ],
    practicalExample:
      'Declining to copy proprietary code from a previous internship into a new project repository.',
    suggestedActivity: 'Analyse two short workplace ethical scenarios in small groups and defend a principled action.',
  },
  {
    number: 14,
    title: 'Participation In Meetings',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Learning how to prepare for meetings, stick to an agenda, contribute concisely, listen without multitasking, and confirm action items professionally.',
    objectives: [
      'Prepare relevant updates and questions before joining a meeting.',
      'Communicate blockers, timelines, and suggestions clearly and respectfully.',
      'Distinguish useful contributions from off-topic discussions.',
    ],
    practicalExample:
      'Giving a crisp 2-minute weekly progress update during a capstone project stand-up meeting.',
    suggestedActivity: 'Simulate a 12-minute project review meeting with assigned roles (chair, presenter, note-taker, reviewer).',
  },
  {
    number: 15,
    title: 'MOM and Report Writing',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Preparing concise Minutes of Meeting (MOM) capturing decisions, action owners, and deadlines, along with structured factual technical or project reports.',
    objectives: [
      'Record key discussions, decisions, responsible owners, and target dates accurately.',
      'Structure short reports with purpose, method, findings, and next steps.',
      'Use neutral, verifiable language free of vague statements.',
    ],
    practicalExample:
      'Turning a lab-review meeting discussion into a one-page MOM sent to faculty and team members the same day.',
    suggestedActivity: 'Write a clean one-page MOM immediately after the mock meeting exercise.',
  },
  {
    number: 16,
    title: 'Presenting a Project',
    skillType: 'Career & Business Skills',
    subGroup: 'Career & Business Skills',
    hours: 2,
    explanation:
      'Communicating an engineering project end-to-end — problem statement, objective, design approach, implementation, results, limitations, and future scope.',
    objectives: [
      'Build uncluttered visual slides that support rather than duplicate spoken points.',
      'Explain architecture, trade-offs, and test limitations honestly.',
      'Respond calmly and accurately to Q&A from technical and non-technical evaluators.',
    ],
    practicalExample:
      'Presenting a final-year prototype to an evaluation panel and clearly answering why a particular sensor or algorithm was chosen.',
    suggestedActivity: 'Deliver a 5-minute project pitch (max 5 slides) followed by 2 minutes of structured panel Q&A.',
  },

  // ADDITIONAL LIFE SKILLS (17–20)
  {
    number: 17,
    title: 'Money Management',
    skillType: 'Life Skills',
    subGroup: 'Additional Life Skills',
    hours: 2,
    explanation:
      'Building practical personal finance habits — budgeting, differentiating needs from wants, understanding savings, emergency reserves, payslips, and basic financial discipline.',
    objectives: [
      'Track monthly income/allowance and expenses clearly.',
      'Understand basic components of a first salary (CTC vs. in-hand pay).',
      'Recognise common financial pitfalls such as impulse debt and unverified schemes.',
    ],
    practicalExample:
      'Estimating realistic monthly living costs (rent, transport, food, savings) when evaluating a job offer in a new city.',
    suggestedActivity: 'Create a simple sample monthly budget for a first-year graduate working away from home.',
  },
  {
    number: 18,
    title: 'Problem Solving',
    skillType: 'Life Skills',
    subGroup: 'Additional Life Skills',
    hours: 2,
    explanation:
      'Applying structured thinking to define a problem precisely, investigate root causes, generate practical options, weigh constraints, and test solutions.',
    objectives: [
      'Separate visible symptoms from underlying root causes.',
      'Generate multiple candidate solutions before committing to the first idea.',
      'Evaluate alternatives using cost, time, feasibility, and impact.',
    ],
    practicalExample:
      'Diagnosing why a team prototype consistently misses its deadline rather than simply working longer hours.',
    suggestedActivity: 'Use a "5 Whys" root-cause analysis on a recurring campus or project bottleneck.',
  },
  {
    number: 19,
    title: 'Critical Thinking',
    skillType: 'Life Skills',
    subGroup: 'Additional Life Skills',
    hours: 2,
    explanation:
      'Questioning unexamined assumptions, verifying evidence, spotting bias or logical gaps, and making reasoned, well-supported judgements.',
    objectives: [
      'Distinguish verified facts, informed opinions, and unsupported claims.',
      'Check source reliability before quoting statistics or passing on information.',
      'Consider counter-arguments before reaching a conclusion.',
    ],
    practicalExample:
      'Evaluating whether a sensational placement claim or viral tech headline comes from a traceable primary source.',
    suggestedActivity: 'Audit three short statements as a team, classifying each as verified fact, opinion, or unverified claim.',
  },
  {
    number: 20,
    title: 'Conflict Management',
    skillType: 'Life Skills',
    subGroup: 'Additional Life Skills',
    hours: 2,
    explanation:
      'Navigating disagreements constructively — listening to differing viewpoints, staying calm under tension, clarifying shared goals, and negotiating workable resolutions.',
    objectives: [
      'Recognise common sources of friction in student teams and workplaces.',
      'Focus discussion on issues and outcomes rather than personal blame.',
      'Apply calm, respectful negotiation to reach fair compromises.',
    ],
    practicalExample:
      'Resolving an uneven workload disagreement inside a final-year project team before the internal review.',
    suggestedActivity: 'Role-play a calm two-person conversation addressing a missed deadline with shared ground rules.',
  },
];
