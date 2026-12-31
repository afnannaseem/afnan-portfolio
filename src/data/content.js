// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Afnan Naseem',
  role: 'Technical program manager',
  tagline: 'many teams move as one.',
  location: 'Islamabad, Pakistan',
  hours: 'Working in US Central hours',
  meta: [
    { label: 'Now', value: 'Cloudelligent, cloud and AI delivery' },
    { label: 'Before', value: 'Cowlar, a YC S17 startup' },
    { label: 'Based', value: 'Islamabad, remote friendly' },
  ],
}

// Leave a value empty to hide its button.
export const contact = {
  linkedin: '',
  github: 'https://github.com/afnannaseem',
  email: '',
}

export const marquee = ['Yembo', 'Al Meera', 'ViaPhoton', 'Talabat', 'Snoonu', 'Rafeeq', 'Komatsu', 'AWS']

export const cases = [
  {
    num: '1,000', unit: 'h', org: 'Yembo', year: '2026',
    caption: 'of AI inference platform on AWS EKS, delivered against a two month deadline',
    glow: ['rgba(255,91,58,.55)', 'rgba(120,140,255,.25)'],
    title: 'AI inference platform for a computer vision company',
    role: 'Project Coordinator, Cloudelligent',
    body: [
      'Yembo needed a production inference platform on AWS EKS in two months. Roughly a thousand hours of work did not fit that window as one release.',
      'I turned it into phased delivery, sequencing the highest value capabilities into the first release so the customer had something real early.',
    ],
    tags: ['AWS EKS', 'Phased delivery', 'GenAI'],
  },
  {
    num: '10', unit: 'x', org: 'Al Meera, Qatar', year: '2025',
    caption: 'faster picker checkout, supporting QAR 50,000+ in daily aggregator transactions',
    glow: ['rgba(255,180,120,.45)', 'rgba(255,91,58,.3)'],
    title: 'Fast Picker Checkout for a Qatari retail chain',
    role: 'Program Manager, Cowlar (YC S17)',
    body: [
      'I ran discovery on site in Doha, watching pickers work the floor, and defined the success metrics before a line of code was written.',
      'Delivery meant one plan across the client, store operations, our engineers and three delivery partners, Talabat, Snoonu and Rafeeq.',
    ],
    tags: ['On-site discovery', '3 delivery partners', 'APIs and webhooks'],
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
    num: '10', unit: '+', org: 'Cloudelligent', year: 'Now',
    caption: 'concurrent cloud, AI, application and migration projects, valued at $1M+',
    glow: ['rgba(255,91,58,.4)', 'rgba(255,220,190,.2)'],
    title: 'A live portfolio of cloud and AI delivery',
    role: 'Project Coordinator, Cloudelligent',
    body: [
      'I bridge customers, solution architects and engineers from planning through UAT, launch and post-launch support.',
      'I wrote a Python automation that turns a Jira backlog into a structured Excel project plan. Plan creation went from hours to minutes.',
    ],
    tags: ['Jira and Confluence', 'RAID logs', 'Python'],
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
  { title: 'Phase it, ship the core first', text: 'When the scope will not fit the date, I split it so the parts the customer values most land first. Yembo is the proof.' },
  { title: 'Go and see the work', text: 'Requirements read differently on a store floor in Doha than in a ticket. I get close to the people who will use the thing.' },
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
  { title: 'BS Software Engineering', text: 'FAST NUCES Islamabad, 2021 to 2025. Database systems, algorithms, applied AI, cloud computing.' },
  { title: 'Certifications', text: 'AWS Certified AI Practitioner, Machine Learning A to Z, Microsoft Power BI.' },
  { title: 'Languages', text: 'English, Urdu and Hindko.' },
]

export const toolkit = [
  { group: 'Program', items: ['Cross-functional delivery', 'Agile and Scrum', 'RAID and dependencies', 'Stakeholder communication', 'KPIs and outcomes', 'Technical documentation'] },
  { group: 'Technical', items: ['SaaS and REST APIs', 'Webhooks and integrations', 'Root cause analysis', 'SQL and Python', 'AWS', 'Node, Vue, MySQL'] },
  { group: 'AI and automation', items: ['AWS AI Practitioner', 'LLMs and MCPs', 'Claude and Claude Code', 'Workflow automation', 'Inference on EKS'] },
  { group: 'Tools', items: ['Jira', 'Confluence', 'Retool', 'Power BI', 'Excel planning'] },
]
