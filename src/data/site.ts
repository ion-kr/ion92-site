// Single source of site-wide facts. Legal name is used only in metadata (JSON-LD), not shown on the page.
export const site = {
  name: 'ON',
  legalName: 'ON.',
  domain: 'ion92.cloud',
  url: 'https://ion92.cloud',
  title: 'ON | Service Planner',
  description:
    'ON is a service planner. We shape ideas, build demo‑ready prototypes up to an MVP, and keep collaborating.',
  ogImage: '/og.png',
  foundedYear: '2026',
  tagline: 'Service Planner',
  about:
    'We turn ideas into concrete plans, build demo‑ready prototypes up to an MVP, and keep collaborating after launch.',
  steps: [
    { title: 'Shape the idea', text: 'Market research and planning documents, sped up with AI/ML.' },
    { title: 'Build the MVP', text: 'Develop a prototype you can demo.' },
    { title: 'Keep collaborating', text: 'Iterate together, continuously.' },
  ],
  contact: {
    name: 'Ion',
    email: 'me@ion92.cloud',
  },
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  footer: '© 2026 ON',
};
