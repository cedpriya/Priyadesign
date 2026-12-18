// All copy is dummy data. Replace the [bracketed] text with your own.

export const profile = {
  name: 'Priya Singh',
  tagline:
    'Senior UX Designer for enterprise AI and agentic experiences, making complex data clear.',
  bio: [
    'Senior UX Designer with 6+ years designing enterprise solutions across logistics, e-commerce, healthcare and automotive, now specialising in AI-assisted and agentic experiences.',
    'At Optym, I design rail maintenance and fleet operations software for global clients including BHP, turning complex data into train graphs, scheduling tools and recommendation-driven workflows. I build design systems and working AI prototypes, and align PMs, engineers and data scientists around clear design rationale.',
  ],
  email: 'mailto:priyasingh.ced@gmail.com',
  linkedin: 'https://www.linkedin.com/in/priya-singh-857670190',
  behance: 'https://www.behance.net/singh_Priya',
  resume: '/Priya_Singh_Resume.pdf',
}

export const services = [
  { title: 'AI experience design', body: 'AI-assisted workflows, recommendation and predictive-insight UX, and copilot patterns, with human-in-the-loop approval, explainability and trust built in.' },
  { title: 'Enterprise UX', body: 'End-to-end UX for B2B SaaS: interaction design, information architecture, workflow automation, data visualisation and role-based operational dashboards.' },
  { title: 'Design systems', body: 'Semantic tokens, light and dark themes, component states and accessibility standards (WCAG 2.2), delivered with front-end engineers.' },
  { title: 'Research and testing', body: 'User research, usability testing and heuristic evaluation, with interactive prototypes that validate designs before development.' },
]

export const fit = {
  good: ['[Early-stage product with ambiguity]', '[Teams that value research]', '[0-to-1 work]'],
  poor: ['[Pixel-pushing without context]', '[Projects with no access to users]'],
}

export const testimonials = [
  { text: '[A testimonial from a colleague about working with you.]', by: '[Name, Role]' },
  { text: '[A testimonial from a client about the outcome.]', by: '[Name, Role]' },
]

export const works = [
  { id: 'choice', title: 'Choice mechanic', project: '[Project name]', body: 'Click the page to turn it and reveal choices. Picking one animates the decision into the next line.' },
  { id: 'grid', title: 'Reveal grid', project: '[Project name]', body: 'A hidden grid shows up under your cursor and fades as you move away.' },
  { id: 'edit', title: 'Focused editing', project: '[Project name]', body: 'Click a section to open an editing drawer with a live preview and a published view.' },
]

const base = {
  role: '[Your role]',
  timeline: '[Months, Year]',
  team: '[Team size and roles]',
  tools: 'Figma, [Tool], [Tool]',
  summary: '[One sentence on what this project is, who it is for, and the change it made.]',
  problem: '[Describe the problem users or the business faced. What was broken, who felt it, and why it mattered.]',
  goal: '[State the goal you set out to hit and how success would be measured.]',
  metrics: [
    { value: '[00%]', label: '[Headline metric]' },
    { value: '[0x]', label: '[Second metric]' },
    { value: '[0 wks]', label: '[Third metric]' },
  ],
  research: [
    { title: '[Method one]', body: '[Interviews, surveys, audits. Who you spoke to and how many.]' },
    { title: '[Method two]', body: '[What you observed or tested, and what surprised you.]' },
    { title: '[Method three]', body: '[Competitive or analytics work that shaped the direction.]' },
  ],
  insight: '[Key insight, written like a sticky note.]',
  process: [
    { title: 'Discover', body: '[What happened in this phase.]' },
    { title: 'Define', body: '[What happened in this phase.]' },
    { title: 'Design', body: '[What happened in this phase.]' },
    { title: 'Deliver', body: '[What happened in this phase.]' },
  ],
  solutions: [
    { title: '[Feature one]', body: '[Explain the design decision, the options you weighed, and why this one won.]' },
    { title: '[Feature two]', body: '[Explain how this feature supports inclusive, research-driven design.]' },
  ],
  results: [
    { value: '[00%]', label: '[Result one]' },
    { value: '[0x]', label: '[Result two]' },
    { value: '[00]', label: '[Result three]' },
  ],
  quote: { text: '[A testimonial from a teammate or client about this project.]', by: '[Name, Role]' },
  reflections: ['[Reflection one]', '[Reflection two]', '[What I would do next]'],
}

export const caseStudies = [
  { ...base, slug: 'case-study-one', n: '01', title: '[Case study one]', tag: '[Role · Year]', color: '#B66DFF' },
  { ...base, slug: 'case-study-two', n: '02', title: '[Case study two]', tag: '[Role · Year]', color: '#FFD83A' },
  { ...base, slug: 'case-study-three', n: '03', title: '[Case study three]', tag: '[Role · Year]', color: '#EBBC72' },
]
