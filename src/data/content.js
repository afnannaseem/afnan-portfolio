// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Afnan Naseem',
  role: 'Technical project manager',
  tagline: 'many teams move as one.',
  location: 'Islamabad, Pakistan',
  hours: 'Working in US Central hours',
  meta: [
    { label: 'Now', value: 'Cloudelligent, AWS Premier Tier Partner' },
    { label: 'Before', value: 'Cowlar, a YC backed startup' },
    { label: 'Based', value: 'Islamabad, remote friendly' },
  ],
}

// Leave a value empty to hide its button.
export const contact = {
  linkedin: 'https://www.linkedin.com/in/afnan-naseem/',
  github: 'https://github.com/afnannaseem',
  email: 'afnannaseem837@gmail.com',
}

export const about = {
  paragraphs: [
    'I started as a software engineer and moved into delivery six months into Cowlar, a YC backed startup. Since then I have run customer platforms and factory software, worked on site in Doha as a forward deployed engineer, and successfully delivered 10+ cloud and AI projects at Cloudelligent.',
  ],
  stats: [
    { value: '10+', label: 'cloud and AI projects delivered' },
    { value: '$1M+', label: 'portfolio value' },
    { value: '3', label: 'countries delivered for' },
  ],
}

// Logos are single-colour PNGs in src/assets/logos. An entry without a logo shows as text.
// h is the display height in px, tuned so each mark looks the same optical size.
export const marquee = [
  { name: 'Cloudelligent', logo: 'cloudelligent', h: 30 },
  { name: 'Al Meera', logo: 'almeera', h: 62 },
  { name: 'ViaPhoton', logo: 'viaphoton', h: 30 },
  { name: 'Talabat', logo: 'talabat', h: 32 },
  { name: 'Snoonu', logo: 'snoonu', h: 30 },
  { name: 'Rafeeq', logo: 'rafeeq', h: 44 },
  { name: 'Komatsu', logo: 'komatsu', h: 26 },
  { name: 'AWS', logo: 'aws', h: 44 },
]

export const cases = [
  {
    num: '10', unit: '+', org: 'Cloudelligent', year: 'Now',
    caption: 'cloud, AI, application and migration projects, valued at $1M+',
    glow: ['rgba(255,91,58,.4)', 'rgba(255,220,190,.2)'],
    title: 'A live portfolio of cloud and AI delivery',
    role: 'Project Coordinator, Cloudelligent',
    body: [
      'I bridge customers, solution architects and engineers from planning through UAT, launch and post-launch support, turning recurring customer issues into clear technical guidance.',
      'Every project runs on clear status reporting in Jira and Confluence, so engineering, leadership and customers see the same progress and the same risks.',
    ],
    tags: ['Jira and Confluence', 'Status reporting', 'UAT to launch'],
  },
  {
    num: '10', unit: 'x', org: 'Al Meera, Doha', year: '2025',
    caption: 'faster picker checkout, supporting QAR 50,000+ in daily aggregator transactions',
    glow: ['rgba(255,180,120,.45)', 'rgba(255,91,58,.3)'],
    title: 'Fast Picker Checkout for the largest retailer in Qatar',
    role: 'Forward deployed engineer in Doha, then Program Manager, Cowlar (YC S17)',
    body: [
      'Cowlar deployed me to Doha as a forward deployed engineer. I worked on site with the store teams, watched pickers work the floor, and defined the success metrics before a line of code was written.',
      'Delivery meant one plan across the client, store operations, our engineers and three delivery partners, Talabat, Snoonu and Rafeeq.',
    ],
    tags: ['Forward deployed in Doha', '3 delivery partners', 'APIs and webhooks'],
  },
  {
    num: '40', unit: 'x', org: 'ViaPhoton, US', year: '2025',
    caption: 'production capacity on the platform, with KPIs and alerting built in',
    glow: ['rgba(140,200,255,.35)', 'rgba(255,255,255,.12)'],
    title: 'FactoryOS for a fiber optics manufacturer',
    role: 'Program Manager, Cowlar (YC S17)',
    body: [
      'I managed a five person engineering team across on-site and remote work, balancing client requests against where the platform needed to go.',
      'For FOS Dashboard 2.0 I defined the KPIs and alerting that let the client catch production issues early.',
    ],
    tags: ['Team of 5', 'Manufacturing', 'KPIs and alerting'],
  },
  {
    num: '5,000', unit: '+', org: 'Komatsu Pakistan Soft', year: '2024',
    caption: 'users on the Komatsu Parts Portal modules I built as an intern',
    glow: ['rgba(200,200,190,.25)', 'rgba(255,91,58,.2)'],
    title: 'Komatsu Parts Portal',
    role: 'Web Development Intern',
    body: [
      'Where it started. I built the Sales Order, Depot Inquiry, Call Registration and Roles and Rights modules in ASP.NET MVC 5 and SQL.',
      'It taught me what engineers need from a plan, which is still how I write one.',
    ],
    tags: ['ASP.NET MVC 5', 'SQL'],
  },
]

export const habits = [
  { title: 'Phase it, ship the core first', text: 'When the scope will not fit the date, I split it so the parts the customer values most land first, and everyone knows what ships when.' },
  { title: 'Go and see the work', text: 'I was deployed to Doha as a forward deployed engineer, and requirements read very differently on a store floor than in a ticket. I get close to the people who will use the thing.' },
  { title: 'Make risk visible early', text: 'RAID logs, dependency maps and KPI alerting, so nobody hears about a problem for the first time in a status meeting.' },
  { title: 'Automate the paperwork', text: 'If a plan or report takes hours every week, I script it. That time goes back to the team and the customer.' },
]

// Months counted from July 2024. The axis spans 30 months.
export const timeline = {
  span: 30,
  axis: ['Jul 2024', '2025', '2026', 'Now'],
  roles: [
    { org: 'Komatsu Pakistan Soft', role: 'Web development intern', start: 0, end: 7, label: 'Intern' },
    { org: 'Cowlar (YC S17)', role: 'Polyglot engineer', start: 7, end: 13, label: 'Engineer' },
    { org: 'Cowlar (YC S17)', role: 'Program manager, promoted', start: 13, end: 19, label: 'Program manager' },
    { org: 'Cloudelligent', role: 'Project coordinator', start: 19, end: 30, label: 'Now', now: true },
  ],
}

export const education = [
  { title: 'BS Software Engineering', text: 'FAST NUCES Islamabad, 2021 to 2025. Database systems, algorithms, applied AI, cloud computing, web engineering.' },
  { title: 'Certifications', text: 'AWS Certified AI Practitioner, Claude Associate Foundations, Machine Learning A to Z, Microsoft Power BI.' },
  { title: 'Languages', text: 'English, Urdu and Hindko.' },
]

export const toolkit = [
  { group: 'Delivery', items: ['Cross-functional delivery', 'Agile and Scrum', 'RAID and dependencies', 'Stakeholder communication', 'KPIs and outcomes', 'Technical documentation'] },
  { group: 'Technical', items: ['SaaS and REST APIs', 'Webhooks and integrations', 'Root cause analysis', 'SQL and Python', 'AWS', 'Node, Vue, MySQL'] },
  { group: 'AI and automation', items: ['AWS AI Practitioner', 'LLMs and MCPs', 'Claude and Claude Code', 'Workflow automation'] },
  { group: 'Tools', items: ['Jira', 'Confluence', 'GitHub', 'Retool', 'Power BI', 'Excel planning'] },
]
