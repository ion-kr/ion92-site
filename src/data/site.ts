// Single source of site-wide facts.
export const site = {
  name: 'ON',
  legalName: 'ON.',
  domain: 'ion92.cloud',
  url: 'https://ion92.cloud',
  title: 'ON | Service Planning with AI/ML',
  description:
    'ON. is a Seoul-based freelance service-planning studio. We use AI/ML to speed up market research and planning documents, build demo-ready prototypes up to an MVP, and keep iterating after launch.',
  ogImage: '/og.png',
  foundedYear: '2026',
  foundedLabel: 'December 2026',
  tagline: 'Service Planning',
  intro:
    'ON. helps startups and small teams turn ideas into clear plans and working prototypes, using AI/ML to move faster from research to MVP.',
  location: { city: 'Seoul', country: 'Korea', countryCode: 'KR' },
  launch: { label: 'Web service launching February 5, 2027', date: '2027-02-05' },
  services: [
    {
      title: 'Market research',
      text: 'AI/ML-assisted research that gathers and organizes market information so you can see the landscape quickly.',
    },
    {
      title: 'Idea structuring',
      text: 'We turn rough ideas into a structured concept: who it is for, what it does, and what to build first.',
    },
    {
      title: 'Planning documents',
      text: 'Clear, usable planning documents prepared faster with AI/ML support and reviewed by a person.',
    },
    {
      title: 'Prototype to MVP',
      text: 'Demo-ready prototypes you can show to others, developed step by step up to an MVP.',
    },
  ],
  audience: {
    lead: 'We collaborate with startups and small teams on project planning.',
    points: [
      'Founders with an idea who need it shaped into a plan',
      'Small teams that need planning support without hiring a full-time planner',
      'Teams that want a demo-ready prototype before committing to a full build',
    ],
  },
  steps: [
    { title: 'Shape the idea', text: 'We research the market and structure your idea into planning documents, sped up with AI/ML.' },
    { title: 'Build the prototype', text: 'We develop a demo-ready prototype and take it up to an MVP.' },
    { title: 'Keep iterating', text: 'After launch we keep improving the service together with your team.' },
  ],
  about: {
    lead: 'ON. is a freelance service-planning studio based in Seoul, Korea, founded in December 2026.',
    body: 'We are a small team of one to ten people. Our service is used through a web browser, and its launch is planned for February 5, 2027. We work in marketing and advertising and API-related projects.',
    founder: { name: 'Ion', role: 'Founder & CEO', text: 'Ion founded ON. and leads its service planning work.' },
    facts: [
      { label: 'Company', value: 'ON.' },
      { label: 'Founded', value: 'December 2026' },
      { label: 'Location', value: 'Seoul, Korea' },
      { label: 'Team size', value: '1–10' },
      { label: 'Industry', value: 'Marketing & advertising, APIs' },
    ],
  },
  contact: {
    name: 'Ion',
    role: 'Founder & CEO',
    email: 'me@ion92.cloud',
  },
  nav: [
    { label: 'Home', href: '/#home' },
    { label: 'Services', href: '/#services' },
    { label: 'Process', href: '/#process' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],
  footerLinks: [
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Terms of Use', href: '/terms/' },
  ],
  footer: '© 2026 ON.',
  legalUpdated: 'December 21, 2026',
};
