// Single source of site-wide facts.
export const site = {
  name: 'ON',
  legalName: 'ON.',
  domain: 'ion92.cloud',
  url: 'https://ion92.cloud',
  title: 'ON | AI/ML-powered web services, built in Seoul',
  description:
    'ON. is a small product studio in Seoul building AI/ML-powered web services and automation tools. We design, build and run our own services, and build prototypes and MVPs for startups and small teams.',
  ogImage: '/og.png',
  foundedYear: '2026',
  foundedLabel: 'December 2026',
  tagline: 'We build what’s next.',
  intro:
    'ON. is a small product studio in Seoul. We build AI/ML-powered web services and automation tools, from first idea to a running product.',
  session: {
    command: '$ on --start',
    steps: [
      { label: 'shape the idea', status: 'ok' },
      { label: 'build prototype', status: 'ok' },
      { label: 'launch', status: 'ok' },
      { label: 'keep improving', status: 'running' },
    ],
  },
  location: { city: 'Seoul', country: 'Korea', countryCode: 'KR' },
  operating: { label: 'Operating since December 2026 · accepting projects' },
  services: [
    {
      title: 'Web services',
      text: 'Browser-based services that open instantly, designed, developed and operated in-house on cloud infrastructure.',
    },
    {
      title: 'AI/ML features',
      text: 'We add AI/ML to real workflows, such as summarizing, classifying and drafting, so a service does more with less manual work. We plan to run these features on existing large language models, using Anthropic’s Claude through Amazon Bedrock.',
    },
    {
      title: 'Automation tools',
      text: 'Small bots and scheduled jobs that connect tools like Slack and Google Calendar and remove repetitive daily tasks.',
    },
    {
      title: 'Prototype to MVP',
      text: 'Demo-ready prototypes you can show to others, developed step by step up to an MVP and then improved after launch.',
    },
  ],
  audience: {
    lead: 'We build for startups and small teams, and we build our own services too.',
    points: [
      'Founders with an idea who need a working prototype quickly',
      'Small teams that want an AI/ML feature or an automation without hiring a full-time developer',
      'Teams that want a demo-ready MVP before committing to a larger build',
    ],
  },
  steps: [
    { title: 'Shape the idea', text: 'We research the market and structure the idea into a clear plan of what to build first, sped up with AI/ML.' },
    { title: 'Build and launch', text: 'We develop a working prototype, take it up to an MVP and put it online on cloud infrastructure.' },
    { title: 'Keep improving', text: 'Once the service is live we monitor it, fix it and keep improving it with real usage.' },
  ],
  about: {
    lead: 'ON. is a product studio based in Seoul, Korea, founded in December 2026.',
    body: 'ON. is a one-person studio that plans, builds and runs web services. Our services are used through a web browser, and we use AI/ML where it makes them faster or simpler to use. We have been operating since December 2026. We have launched our initial product and are iterating on it, and we are accepting projects.',
    founder: { name: 'Ion', role: 'Founder & CEO', text: 'Ion founded ON. and leads product planning and development.' },
    facts: [
      { label: 'Company', value: 'ON.' },
      { label: 'Founded', value: 'December 2026' },
      { label: 'Location', value: 'Seoul, Korea' },
      { label: 'Team size', value: '1 person' },
      { label: 'Industry', value: 'Software (web services and AI/ML)' },
      { label: 'Customers', value: 'Businesses: startups and small teams' },
      { label: 'Stage', value: 'Launched initial product and iterating' },
      { label: 'Operating since', value: 'December 2026' },
    ],
  },
  industry: 'Software (web services and AI/ML)',
  knowsAbout: ['Web services', 'AI/ML applications', 'Workflow automation', 'Prototyping and MVP development'],
  deliverables: {
    title: 'What we make',
    lead: 'Working software you can use, share, and build on.',
    items: [
      'A web service that runs in the browser and is hosted on the cloud',
      'AI/ML features built into a real workflow',
      'Bots and scheduled automations connected to the tools your team already uses',
      'A demo-ready prototype, developed step by step up to an MVP',
      'Ongoing improvements once the service is live',
    ],
  },
  approach: {
    title: 'Our approach: AI/ML with a person in charge',
    text: 'We use AI/ML to speed up research, drafting and everyday tasks. A person reviews every output and makes the decisions, so the speed of AI/ML never replaces judgment.',
  },
  contact: {
    name: 'Ion',
    role: 'Founder & CEO',
    email: 'me@ion92.cloud',
  },
  nav: [
    { label: 'Portfolio', href: '/#portfolio' },
    { label: 'Services', href: '/#services' },
    { label: 'Process', href: '/#process' },
    { label: 'About', href: '/#about' },
  ],
  footerLinks: [
    { label: 'Portfolio', href: '/#portfolio' },
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Terms of Use', href: '/terms/' },
  ],
  footer: '© 2026 ON.',
  privacyUpdated: 'December 24, 2026',
  legalUpdated: 'December 21, 2026',
};
