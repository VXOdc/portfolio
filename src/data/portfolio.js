import physicsOneImage from '../physicsone.png';

export const PROFILE = {
  name: 'Noah Ly',
  location: 'San Francisco Bay Area',
  email: 'noahly18@gmail.com',
  github: 'https://github.com/VXOdc',
  credly: 'https://www.credly.com/users/noah-ly/badges',
  tagline: 'Student · Web Developer · Robotics Enthusiast',
  bio: 'Building AI platforms, embedded systems, and web applications from Cupertino, California. Focused on intentional engineering and clean execution.',
};

export const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#certs', label: 'Credentials' },
  { href: '#awards', label: 'Awards' },
  { href: '#leadership', label: 'Community' },
];

export const PROJECTS = [
  {
    id: 'still-good',
    title: 'Still Good',
    date: 'November 2026',
    description: 'Flagship project.',
    url: 'https://stillgoodfood.vercel.app/',
    image: '/https://i.ibb.co/tT9q9477/Screenshot-2026-12-06-at-8-27-40-PM.png" alt="Screenshot-2026-12-06-at-8-27-40-PM',
    imageAlt: '',
    artLabel: 'Still Good',
    artKicker: 'Flagship project',
    artStyle: 'still-good',
    flagship: true,
    tags: [],
  },
  {
    id: 'nookorgni-labs',
    title: 'Nookorgni Labs',
    date: 'December 2026',
    description: 'A home for products and experiments under the Nookorgni Labs name.',
    url: 'https://nookorgni.vercel.app/',
    image: '/projects/nookorgni-labs-logo.png',
    imageAlt: 'Nookorgni Labs wordmark',
    tags: ['Product studio'],
  },
  {
    id: 'nookorgni-notch',
    title: 'Nookorgni Notch',
    date: 'December 2026',
    description: 'A macOS utility built around the MacBook notch.',
    url: 'https://nookorgni.vercel.app/',
    image: '/projects/nookorgni-notch-icon.png',
    imageAlt: 'Nookorgni Notch app icon',
    imageTone: 'dark',
    tags: ['macOS'],
  },
  {
    id: 'aion-linux',
    title: 'Aion Linux',
    date: 'October 2026',
    description: 'A Linux desktop project.',
    url: 'https://github.com/VXOdc/aion-linux',
    image: '/projects/aion-linux.svg',
    imageAlt: 'Aion Linux mark',
    tags: ['Linux'],
  },
  {
    id: 'vibeprompt',
    title: 'VibePrompt',
    date: 'August 2026',
    description: 'An AI prompt-building tool.',
    url: 'https://vibeprompt.runs-on.dev//',
    artLabel: 'VibePrompt',
    artKicker: 'Prompt builder',
    artStyle: 'vibeprompt',
    tags: ['AI', 'Web app'],
  },
  {
    id: 'perceptacompute',
    title: 'PerceptaCompute',
    date: 'May 2026',
    description: 'A multimodal AI platform with real-time analysis, structured reasoning, and workflow automation.',
    url: 'https://perceptacomputeai.vercel.app/',
    artLabel: 'PerceptaCompute',
    artKicker: 'Multimodal AI',
    artStyle: 'percepta',
    tags: ['AI', 'Automation'],
  },
  {
    id: 'neurocompute',
    title: 'NeuroCompute',
    date: 'May 2026',
    description: 'A browser-based live vision system using webcam input, Mistral Pixtral vision models, and Web Speech API voice output.',
    url: 'https://neurocompute.vercel.app/',
    artLabel: 'NeuroCompute',
    artKicker: 'Live AI vision',
    artStyle: 'neurocompute',
    tags: ['Computer vision', 'AI'],
  },
  {
    id: 'physicsone',
    title: 'PhysicsOne',
    date: 'May 2026',
    description: 'A browser-based 2D physics sandbox with a custom rigid-body simulation, live controls, and debugging tools.',
    url: 'https://physicsone.vercel.app/',
    image: physicsOneImage,
    imageAlt: 'PhysicsOne 2D sandbox interface',
    tags: ['Physics', 'Simulation'],
  },
  {
    id: 'syllastudy-ai',
    title: 'SyllaStudy AI',
    date: 'May 2026',
    description: 'An AI-powered study platform featuring SmartNotes, QuizGen, and TaskFlow.',
    url: 'https://syllastudyai.vercel.app/',
    artLabel: 'SyllaStudy AI',
    artKicker: 'Study platform',
    artStyle: 'syllastudy',
    tags: ['AI', 'Education'],
  },
 ];

export const CERTS = [
  { title: 'Claude with Anthropic API', issuer: 'Anthropic', date: 'May 2026' },
  { title: 'Ethical Hacker', issuer: 'Cisco', date: 'May 2026' },
  { title: 'HTML Essentials', issuer: 'Cisco', date: 'May 2026' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'May 2026' },
  { title: 'Linux Unhatched', issuer: 'Cisco', date: 'April 2026' },
  { title: 'Quantum Enigmas', issuer: 'IBM SkillsBuild', date: 'January 2026' },
  { title: 'AI Literacy', issuer: 'IBM SkillsBuild', date: 'January 2026' },
  { title: 'AI Fundamentals', issuer: 'IBM SkillsBuild', date: 'January 2026' },
];

export const AWARDS = [
  {
    title: 'Hack Club Open-Source Certificate Qualification',
    year: 'November 2026',
    context: 'Qualified to earn Hack Club’s certificate recognizing a deployed, open-source student project. The email describes eligibility; certificate submission requires a public GitHub project and a gallery pull request.',
  },
  { title: 'Best Coding Award — Robotics Competition', year: '2023', context: 'Recognized for coding at a robotics competition.' },
  { title: 'Teamwork Award — Sacred Heart Invitational', year: '2022', context: 'Recognized for teamwork at the Sacred Heart Invitational.' },
  { title: 'Best Design Award — Robotics Competition', year: '2020', context: 'Recognized for design at a robotics competition.' },
];

export const LEADERSHIP = [
  {
    role: 'Vice President',
    org: 'Prove Me Wrong — Socratic Debate, Philosophy & Economics Club',
    period: 'August 2025 — Present',
    desc: 'Co-leads a 60+ member club at Santa Clara High School focused on debate, philosophy, economics, and critical thinking.',
    skills: ['Leadership', 'Debate', 'Community'],
  },
   {
    role: 'President & Founder',
    org: 'Cybersecurity Club ',
    period: 'August 2026 — Present',
    desc: 'Co-leads a 50+ member club at Santa Clara High School that promotes awareness and understanding of cybersecurit ',
    skills: ['Leadership', 'Cybersecurity', 'Community'],
  },
];

export const MARQUEE_ITEMS = [
  'AI Platforms',
  'Web Development',
  'Embedded Systems',
  'Robotics',
  'React',
  'Python',
  'C/C++',
];
