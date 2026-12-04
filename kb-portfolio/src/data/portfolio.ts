// ============================================================
// Portfolio 2.0 — Source of Truth
// Every item strictly verified from Krishna Bagri's portfolio & resume.
// ============================================================

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  contribution: string;
  developmentNote: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail?: string;
  }[];
  spanClass: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  institution: string;
  metric: string;
  description: string;
  type: 'education' | 'exam';
  active?: boolean;
}

export interface AdditionalHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail';
}

// ── Personal Info ─────────────────────────────────────────────
export const personal = {
  name: 'KRISHNA BAGRI',
  displayName: 'Krishna Bagri',
  monogram: 'KB',
  roles: [
    'Computer Science Student',
    'Aspiring Software Engineer',
    'AI/ML Enthusiast',
  ],
  headlineIntro: 'Driven by curiosity.',
  headlineAccent: 'Building with purpose.',
  bio: `I am an undergraduate pursuing B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Maharaja Agrasen Institute of Technology (MAIT), New Delhi (2025–2029).`,
  bioExtended: `My core technical work centers on mastering C, C++, Python, Data Structures & Algorithms, and Object-Oriented Programming from first principles. Alongside foundational engineering, I actively explore Machine Learning and utilize AI-assisted workflows to rapidly prototype human-centered software concepts.`,
  email: 'bagrikrishna2007@gmail.com',
  phone: '+91 8700759960',
  location: 'New Delhi, India',
  availability: 'Open to software engineering internships, collaborative learning projects, and technical discussions.',
  githubUrl: 'https://github.com/krishnabagri-source',
  linkedinUrl: 'https://www.linkedin.com/in/krishna-bagri-750a87382/',
  resumeUrl: '/resume.pdf',
  stats: {
    cgpa: 9.25,
    graduationYear: 2029,
  },
};

// ── Social Links ──────────────────────────────────────────────
export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    handle: 'github.com/krishnabagri-source',
    url: personal.githubUrl,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'in/krishna-bagri-750a87382',
    url: personal.linkedinUrl,
    icon: 'linkedin',
  },
  {
    label: 'Email',
    handle: personal.email,
    url: `mailto:${personal.email}`,
    icon: 'mail',
  },
];

// ── Projects (CereBro Featured First, Exact Verified Details) ──
export const projects: Project[] = [
  {
    id: 'cerebro',
    index: '01',
    title: 'CereBro',
    tagline: 'Adaptive Learning Platform Prototype',
    category: 'AI-Assisted Education Prototype',
    description:
      'An adaptive education prototype designed around diagnostic assessments, concept mastery tracking, and personalized study recommendations.',
    problem:
      'Conventional educational workflows rely on static, linear lessons that do not adapt to individual conceptual gaps or optimal retention schedules.',
    solution:
      'Designed an adaptive prototype featuring diagnostic entry quizzes, concept mastery state tracking, spaced repetition intervals, and visual learner progress tracking.',
    features: [
      'Diagnostic assessments to identify foundational gaps',
      'Concept mastery tracking & personalized study workflows',
      'Spaced repetition scheduling and progress visualization',
    ],
    contribution:
      'Conceptualized product architecture, learning workflow logic, and adaptive feedback loops using AI-assisted development.',
    developmentNote: 'AI-Assisted Development',
    tags: ['AI-Assisted Development', 'Adaptive Learning', 'Diagnostic Flows', 'Spaced Repetition'],
    githubUrl: undefined,
    liveUrl: undefined,
    featured: true,
  },
  {
    id: 'travelpilot',
    index: '02',
    title: 'TravelPilot',
    tagline: 'AI-Powered Travel Planner Prototype',
    category: 'AI-Assisted Planning Prototype',
    description:
      'A travel planning prototype that generates structured day-wise itineraries from destination, dates, budget, and traveler preferences.',
    problem:
      'Trip planning typically spans disconnected notes, maps, and schedules, increasing the risk of timing conflicts and budget overruns.',
    solution:
      'Built an interactive planning prototype with automated day-by-day itinerary synthesis, itinerary replanning, scheduling conflict checks, and alternative activity suggestions.',
    features: [
      'Day-wise itinerary generation from dates & budget',
      'Automatic scheduling conflict checks',
      'Dynamic itinerary replanning and alternative suggestions',
    ],
    contribution:
      'Designed planning logic, itinerary constraints, and conflict-checking specifications using AI-assisted prototyping.',
    developmentNote: 'AI-Assisted Development',
    tags: ['AI-Assisted Development', 'Itinerary Logic', 'Conflict Validation', 'Prototyping'],
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'solarsim',
    index: '03',
    title: 'SolarSim',
    tagline: 'Solar Energy Analysis & Numerical Simulation',
    category: 'C++ Numerical Methods + Interactive Web',
    description:
      'Applies numerical integration routines in C++ to estimate solar energy yields from discrete generation and consumption readings, paired with an interactive visualizer.',
    problem:
      'Discrete solar generation and load datasets require accurate numerical approximation methods to compute continuous net energy totals.',
    solution:
      'Implemented Composite Simpson’s 1/3 Rule and the Trapezoidal Rule directly in C++ and paired the calculations with an AI-assisted interactive web interface for dataset comparison.',
    features: [
      'Composite Simpson’s 1/3 Rule numerical integration in C++',
      'Trapezoidal Rule comparison against parabolic integration',
      'User-defined inputs, default datasets, and graphical comparisons',
    ],
    contribution:
      'Implemented the C++ numerical integration algorithms independently; built the accompanying interactive web interface with AI assistance.',
    developmentNote: 'C++ Core Algorithms + AI-Assisted Web',
    tags: ['C++', 'Numerical Methods', 'Simpson’s 1/3 Rule', 'Trapezoidal Rule', 'AI-Assisted Web'],
    githubUrl: undefined,
    liveUrl: 'https://solarsim-ruddy.vercel.app',
  },
  {
    id: 'languistic',
    index: '04',
    title: 'Languistic',
    tagline: 'Communication Barrier Solver Prototype',
    category: 'Human-Centered AI Prototype',
    description:
      'A communication-focused prototype that rephrases digital messages for greater empathy, clarity, and accessibility.',
    problem:
      'Text-based digital communication frequently loses emotional nuance, leading to unintended friction and psychological barriers.',
    solution:
      'Explored human-centered AI workflows to reframe blunt or ambiguous phrasing into empathetic, clear alternatives while preserving core intent.',
    features: [
      'Tone-aware message rephrasing for empathy & clarity',
      'Accessibility-minded phrasing refinement',
      'Human-centered AI workflow exploration',
    ],
    contribution:
      'Designed the human-centered message reframing workflow and published the repository using AI-assisted development.',
    developmentNote: 'AI-Assisted Development',
    tags: ['AI-Assisted Development', 'Human-Centered AI', 'Message Reframing', 'Accessibility'],
    githubUrl: 'https://github.com/krishnabagri-source/languistic',
    liveUrl: undefined,
  },
];

// ── Technical Skills (Strictly Verified Personal Skills & Learning) ──
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages practiced independently',
    items: [
      { name: 'C++', detail: 'Primary DSA & algorithmic problem solving' },
      { name: 'Python', detail: 'Scripting & ML foundations' },
      { name: 'C', detail: 'Procedural programming & memory fundamentals' },
    ],
    spanClass: 'md:col-span-7',
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Daily workflow environment',
    items: [
      { name: 'Git', detail: 'Version control' },
      { name: 'GitHub', detail: 'Repositories & collaboration' },
      { name: 'VS Code', detail: 'Primary code editor' },
    ],
    spanClass: 'md:col-span-5',
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    subtitle: 'Theory & core problem-solving topics',
    items: [
      { name: 'Data Structures & Algorithms', detail: 'Arrays, Strings, Linked Lists, Stacks, Queues, Hashing, Sorting, Searching, Recursion' },
      { name: 'Object-Oriented Programming', detail: 'Classes, abstraction, encapsulation & modular design' },
      { name: 'Numerical Methods', detail: 'Composite Simpson’s 1/3 Rule & Trapezoidal Rule' },
    ],
    spanClass: 'md:col-span-7',
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    subtitle: 'Active academic & exploratory focus',
    items: [
      { name: 'Machine Learning', detail: 'Core concepts & mathematical foundations' },
      { name: 'NumPy', detail: 'Numerical arrays & matrix computation' },
      { name: 'Artificial Intelligence', detail: 'Applied human-centered AI workflows' },
    ],
    spanClass: 'md:col-span-5',
  },
];

// ── Education & Journey (Chronological Order) ───────────────
export const timelineItems: TimelineItem[] = [
  {
    id: 'cbse-10',
    date: '2023',
    title: 'Class 10 — Secondary Education',
    institution: 'Central Board of Secondary Education (CBSE)',
    metric: '88.2%',
    description:
      'Completed Class 10 board examinations with 88.2%, establishing early analytical rigor in mathematics and computer basics.',
    type: 'education',
  },
  {
    id: 'cbse-12',
    date: '2025',
    title: 'Class 12 — Senior Secondary (PCM)',
    institution: 'Central Board of Secondary Education (CBSE)',
    metric: '83.2%',
    description:
      'Completed senior secondary schooling in Physics, Chemistry, and Mathematics with 83.2%, strengthening quantitative reasoning.',
    type: 'education',
  },
  {
    id: 'jee-main',
    date: '2025',
    title: 'JEE Main Examination',
    institution: 'National Testing Agency (NTA)',
    metric: '96.62 Percentile',
    description:
      'Secured 96.62 percentile in JEE Main, qualifying for admission to Maharaja Agrasen Institute of Technology, New Delhi.',
    type: 'exam',
  },
  {
    id: 'mait-btech',
    date: '2025 – 2029',
    title: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'Maharaja Agrasen Institute of Technology (MAIT), New Delhi',
    metric: 'CGPA: 9.25',
    description:
      'Currently pursuing undergraduate engineering degree in CSE (Artificial Intelligence & Machine Learning), maintaining a 9.25 CGPA while building core C++ and DSA mastery.',
    type: 'education',
    active: true,
  },
];

// ── Additional Verified Highlights ────────────────────────────
export const additionalHighlights: AdditionalHighlight[] = [
  {
    id: 'typing',
    label: 'Touch Typing Proficiency',
    value: '70+ WPM',
    detail: 'Verified high-speed touch typing proficiency supporting fast code authoring and terminal efficiency.',
  },
  {
    id: 'dsa-topics',
    label: 'Core DSA Coverage',
    value: '9 Topics',
    detail: 'Arrays, Strings, Linked Lists, Stacks, Queues, Hashing, Sorting, Searching, and Recursion.',
  },
  {
    id: 'branch',
    label: 'Academic Specialization',
    value: 'CSE (AI & ML)',
    detail: 'Pursuing Bachelor of Technology at MAIT, New Delhi (Expected Graduation: May 2029).',
  },
];
