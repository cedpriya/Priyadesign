// Replace any remaining [bracketed] text with your own.

export const profile = {
  name: 'Priya Singh',
  tagline:
    'Senior UX Designer with experience in enterprise solutions, healthcare, logistics and e-commerce, solving complex business problems for users with AI.',
  bio: [
    'Senior UX Designer with 6+ years designing enterprise solutions across logistics, e-commerce, healthcare and automotive, now specialising in AI-assisted and agentic experiences.',
    'At Optym, I design rail maintenance and fleet operations software for global clients including BHP, turning complex data into train graphs, scheduling tools and recommendation-driven workflows. I build design systems and working AI prototypes, and align PMs, engineers and data scientists around clear design rationale.',
  ],
  email: 'mailto:priyasingh.ced@gmail.com',
  linkedin: 'https://www.linkedin.com/in/priya-singh-857670190',
  behance: 'https://www.behance.net/singh_Priya',
  resume: '/Priya_Singh_Resume.pdf',
}

// Work history for the About page, newest first (from the resume)
export const experience = [
  {
    company: 'Optym',
    role: 'Senior UX Designer',
    dates: 'Jan 2024 – Present',
    domains: ['Rail maintenance', 'Fleet operations', 'AI'],
    points: [
      'Own end-to-end UX for rail maintenance and fleet operations products used by global clients, covering equipment tracking, maintenance scheduling and reporting.',
      'Design train graph visualisations and AI-assisted workflows that turn complex operational data into clear, actionable interfaces.',
      'Build and maintain the product design system: semantic tokens, light and dark themes, component states and accessibility, delivered with front-end engineers on MUI.',
      'Partner with PMs, engineers and data scientists to turn AI capabilities into user value, and present trade-offs to senior stakeholders.',
    ],
  },
  {
    company: 'Tata Elxsi',
    role: 'Senior UX Designer',
    dates: 'Nov 2021 – Dec 2023',
    domains: ['Healthcare', 'Automotive'],
    points: [
      'Led end-to-end UX for enterprise healthcare and automotive products across several concurrent initiatives, from discovery to delivery.',
      'Designed Power BI dashboards and data portals that gave non-technical stakeholders clear, self-serve analytics.',
      'Ran user research and heuristic evaluations, and built interactive prototypes to validate designs before development.',
    ],
  },
  {
    company: 'CJ Darcl Logistics',
    role: 'UI/UX Designer',
    dates: 'Apr 2021 – Nov 2021',
    domains: ['Logistics', 'Fleet'],
    points: [
      'Led UX for a logistics driver app that simplified load and unload workflows.',
      'Designed fleet management portals with Power BI dashboards.',
    ],
  },
  {
    company: 'Cedcoss Technologies',
    role: 'UI/Web Designer',
    dates: 'Feb 2019 – Mar 2021',
    domains: ['E-commerce', 'Web'],
    points: [
      'Designed UI/UX for e-commerce platforms and progressive web apps.',
      'Designed landing pages and cross-platform components, working closely with developers.',
    ],
  },
]

// Design courses and certificates for the About page, newest first (images from the Notion portfolio)
export const certifications = [
  { title: 'Introduction to Human-Centered Design', issuer: 'Acumen Academy and IDEO.org', date: 'Jul 2021', img: { src: '/about/certs/ideo-hcd.jpg', w: 933, h: 724 } },
  { title: 'User Research – Methods and Best Practices', issuer: 'Interaction Design Foundation', date: 'Apr 2021', img: { src: '/about/certs/ixdf-user-research.jpg', w: 500, h: 366 } },
  { title: 'Human-Computer Interaction', issuer: 'Interaction Design Foundation', date: 'Apr 2021', img: { src: '/about/certs/ixdf-hci.jpg', w: 500, h: 366 } },
  { title: 'User Experience: The Beginner’s Guide', issuer: 'Interaction Design Foundation', date: 'May 2020', note: 'Top 10% in class', img: { src: '/about/certs/ixdf-ux-beginner.jpg', w: 500, h: 366 } },
  { title: 'Enterprise Design Thinking Practitioner', issuer: 'IBM', img: { src: '/about/certs/ibm-edt.png', w: 352, h: 352 }, badge: true },
]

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

// Project cards on the Works page; each opens its Notion write-up.
// A card with a `video` is full width, plays the recording and links to the live prototype.
export const projects = [
  {
    id: 'vibe',
    title: 'VIBE',
    tags: ['Mobile app', 'Social planning', 'Working prototype'],
    body: 'A vibe-matching app that changes with how you feel. Pick a mood and its world appears, with a joke to go with it. Then join an event, host an evening, watch a movie or plan with friends who match, all on a map of who and what is nearby.',
    img: '/media/works/vibe.jpg',
    video: '/media/works/vibe.mp4',
    videoLabel: 'Silent screen recording of VIBE in its green and white theme: the scene changes as moods are picked, a joke is told, an evening is hosted and a friend nudged to join, events open on a map, a film is chosen, the friend wheel spins and photo filters change.',
    href: '/vibe/',
  },
  {
    id: 'diary',
    title: '2027 Digital Diary',
    tags: ['Mobile app', 'Journaling', 'Working prototype'],
    body: 'A scrapbook diary that works like a year-long advent calendar. Each month opens a door to its goals and picture, each week keeps one proud moment and a photo, and vision boards can be printed.',
    img: '/media/works/diary.jpg',
    video: '/media/works/diary.mp4',
    videoLabel: 'Silent screen recording of the diary: pages turn, a goal is ticked, the March door opens, a week is written with a photo and turned into a picture to share.',
    href: '/diary/',
  },
  {
    id: 'fleet',
    title: 'Fleet Management System',
    tags: ['Logistics', 'Data visualisation'],
    body: 'Maintenance and fleet-operations tool for logistics teams, with a fleet control dashboard and maintenance ticketing.',
    img: '/media/works/fleet.jpg',
    href: 'https://opaque-blossom-298.notion.site/Fleet-Management-System-9b175bcdff0749a0a4b4f721e8b31277',
  },
  {
    id: 'battery',
    title: 'Battery power mode in vehicle',
    tags: ['Automotive', 'Mobile app'],
    body: 'A power-saving mode for an electric-vehicle companion app, across low, saving and charged states, designed with driving safety in mind.',
    img: '/media/works/battery.jpg',
    href: 'https://opaque-blossom-298.notion.site/Battery-power-mode-In-Vehicle-c27d51c0e4824b579034c79db8bb5b79',
  },
  {
    id: 'byb',
    title: 'BYB Service App',
    tags: ['Marketplace', 'Website'],
    body: 'Service-provider marketplace connecting businesses such as hospitals with vendors. Research, flows, visual language and prototypes tested with users.',
    img: '/media/works/byb.jpg',
    href: 'https://opaque-blossom-298.notion.site/BYB-Service-App-72dc0a9c2f584567bd40784ee45420da',
  },
  {
    id: 'dashboard',
    title: 'Logistics Tracking Dashboard',
    tags: ['Logistics', 'Data visualisation'],
    body: 'Shipment-tracking dashboard: research and flows, visual language, and prototypes validated through online usability testing.',
    img: '/media/works/dashboard.jpg',
    href: 'https://opaque-blossom-298.notion.site/Dashboard-Design-1c7a00c2cacc40f5b0ee7236fc44a8e3',
  },
  {
    id: 'website',
    title: 'Website Designing',
    tags: ['Websites', 'Landing pages'],
    body: 'Company websites that convey each business’s services and vision, including CedCommerce, a SaaS product site and CJ Darcl.',
    img: '/media/works/website.jpg',
    href: 'https://opaque-blossom-298.notion.site/Website-Designing-e86d2232bd504083aef46617f462cec6',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce App',
    tags: ['E-commerce', 'Mobile app'],
    body: 'Shopping app for a health brand: browsing, cart and checkout, plus a profile with progress tracking and daily insights.',
    img: '/media/works/ecommerce.jpg',
    href: 'https://opaque-blossom-298.notion.site/E-commerce-App-cf7d2cb7c02445b29e3b4394783d2a4f',
  },
]

export const caseStudies = [
  {
    slug: 'workflow-builder',
    n: '01',
    title: 'Workflow Builder',
    tags: ['Enterprise', 'Desktop'],
    color: '#E4D6C6',
    role: 'Senior UX Designer',
    tools: 'Figma',
    summary:
      'Designing a workflow builder for rail operations: admins set the rules for when a possession or change request needs attention, and the product raises a notification and an approval for the right people, without anyone watching every record.',
    links: [{ label: 'Try the prototype', href: '/workflow/' }],
    hero: {
      src: '/case-studies/workflow/banner.jpg', w: 1440, h: 900, alt: 'Workflow Builder on a desktop monitor: a new change request workflow with its first trigger step on the canvas.',
      video: '/case-studies/workflow/adding-a-trigger.mp4', videoLabel: 'Silent screen recording of Workflow Builder on a desktop monitor: a trigger is added to a new workflow by describing it and ticking the changes it should watch for.',
    },
    problem:
      'Possessions and change requests are created all day, and some of them need a second look, such as a change request on a possession or a bundle that doesn’t meet certain criteria. Spotting those depended on someone noticing, and the rules for what needed review lived in people’s heads, not in the product.',
    goal:
      'Let admins build trigger-based workflows themselves: pick the entity and operation that start a workflow, narrow it with filters and criteria, add steps and approval levels, and have every triggered workflow land as a notification and an approval for the right group.',
    responsibilities: [],
    metrics: [],
    researchSub: 'What shaped the design, from the operations rules the builder had to capture.',
    research: [
      { title: 'Triggers have to be precise', body: 'A workflow should fire only for an exact case, such as a change request whose operation is a possession or a bundle, so filters and criteria had to be part of the core flow, not an advanced setting.' },
      { title: 'One trigger, many hands', body: 'A single trigger can need several steps, and each step can need more than one level of approval from a different group, in order.' },
      { title: 'Alerts need a home', body: 'Whatever a workflow raises has to appear where planners already work: the notification panel, with the approval one click away.' },
    ],
    insight: 'A workflow reads like a sentence: when this happens, and it matches these criteria, run these steps, in this order.',
    processSub: 'From the rules operations teams follow to a builder they can use without help.',
    process: [
      { title: 'Map the rules', body: 'Listed the entities, operations and criteria that should start a workflow, with the people who act on them.' },
      { title: 'Model the workflow', body: 'Broke every workflow into the same parts: a trigger, filters and criteria, steps, and levels within each step.' },
      { title: 'Design the builder', body: 'Turned that model into a step-by-step builder, so admins add one piece at a time and always see the whole flow.' },
      { title: 'Close the loop', body: 'Connected triggered workflows to the notification panel and a workflow approval screen.' },
    ],
    processImages: [
      { src: '/case-studies/workflow/approval.jpg', w: 954, h: 535, alt: 'Workflow screen listing requests by entity and workflow type, each with a status and a step tracker, and a side panel to approve or reject a change request.', caption: 'Workflows in action: every request shows its type, status and how many steps it has passed.' },
    ],
    solutions: [
      {
        title: 'Start from a trigger',
        body: 'Admins build workflows in the Admin Console under Workflow Creation. They pick a workflow type, such as Change Request, and add the first step. Add Workflow Step asks for the step type, a short description and the entities to watch. For a trigger, they choose Possession and Bundle and tick the operations that should start the workflow, like Add Possession or Add Bundle.',
        img: { src: '/case-studies/workflow/addstep.jpg', w: 600, h: 400, alt: 'Add Workflow Step panel with step type Trigger, a description, Possession and Bundle selected as entities, and Add Possession and Add Bundle ticked.', caption: 'One panel per step: type, description, and which entities and operations it applies to.' },
      },
      {
        title: 'Branch on conditions, level by level',
        body: 'Each step appears on the canvas as a card, and the workflow grows as a tree. A Filters & Condition step checks the record, for example status Locked and a duration over 30 minutes, then splits into Condition met and Condition not met. Branches lead to an endorsement, an impact assessment, an approval or a notification, and the approve and reject paths add the next level, so a change request can pass through several groups in order.',
        img: { src: '/case-studies/workflow/tree.jpg', w: 795, h: 726, alt: 'Workflow canvas for a change request: a trigger, a filters and condition step, condition met and not met branches, then endorsement, impact assessment, approval and notification steps on approve and reject paths.', caption: 'A complete change request workflow, from trigger to final notification.' },
      },
      {
        title: 'A notification, then an approval',
        body: 'When a record matches a workflow, the right people get a notification in the panel, sorted into Information, Warning, Actions and Approval, with View Details and Make Changes on the card itself. Approvers then work from the Workflow screen, shown under Process: each request shows its type, status and a step tracker, and the side panel shows the requested change and its impact, with Approve and Reject.',
        img: { src: '/case-studies/workflow/notification.jpg', w: 955, h: 535, alt: 'Schematic and possession table with the notification panel open, listing overlap warnings and a request to move a possession, with View Details and Make Changes buttons.', caption: 'Triggered workflows land in the notification panel, next to the schematic planners already use.' },
      },
    ],
    results: [],
    quote: null,
    reflections: [
      'Describing workflows in the team’s own words (trigger, criteria, step, level) made a rule engine feel approachable.',
      'Building one step at a time, with the whole flow always visible, kept complex workflows easy to check.',
      'A rule is only useful if its result shows up where people already work, so the notification panel was part of the design from day one.',
    ],
  },
  {
    slug: 'wear-it-right',
    n: '02',
    title: 'Wear it Right',
    tags: ['Healthcare', 'Mobile', 'Tablet'],
    color: '#C9BCEB',
    role: 'UX Designer',
    tools: 'Figma',
    summary:
      'An iPad and mobile app that guides fit testers through respirator fit tests, so workers entering contaminated zones can trust that their mask is sealed and protecting them.',
    links: [
      { label: 'Try the prototype', href: '/try-on/' },
      { label: 'See it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.x3m.cswira&hl=en_IN' },
    ],
    hero: { src: '/case-studies/wear-it-right/banner.jpg', w: 1440, h: 900, alt: 'Virtual try on in the 3M Wear it Right iPad app: a wearer shown in a 3M respirator, next to a list of suggested models.', video: '/case-studies/wear-it-right/try-on.mp4', videoLabel: 'Silent screen recording of the virtual try on: the iPad scans a face, suggests 3M respirators, shows the wearer in one, and compares three.', credit: { label: 'Portrait by drobotdean on Magnific', href: 'https://www.magnific.com/free-photo/close-up-portrait-young-bearded-man-white-shirt-jacket-posing-camera-with-broad-smile-isolated-gray_6514170.htm' } },
    problem:
      "Workers in hazardous environments rely on respirators to keep out contaminants that can kill or cause serious illness. Even a small gap between the face and the facepiece lets them in, and inhalation is one of the most common ways hazardous substances enter the body. That's why fit testing is mandatory under OSHA's respiratory protection standard, and why the instructions testers follow on site have to be easy to get right.",
    goal:
      "Stakeholders wanted to ship the app quickly and have it predict high-quality respirator fit. It needed to test both the client's own respirators and other brands, and to offer full guidance for testers who need it, plus a minimal guidance mode for experts.",
    responsibilities: [
      'Created the user experience for the iPad and mobile interfaces.',
      'Simplified complex test instructions into user-friendly interfaces.',
      'Analysed requirements.',
      'Set the design direction for the team.',
      'Created low- and high-fidelity mockups.',
      'Implemented feedback after user testing.',
    ],
    metrics: [],
    researchSub: 'Who takes part in a fit test, what each of them needs, and how often they use the app.',
    research: [
      { title: 'Fit testers', body: 'Trained experts who run fit test programmes on site. They use the app most, on iOS and Android tablets (mainly iOS).' },
      { title: 'Wearers', body: 'Wear the respirator and perform the test exercises. They never use the app themselves; they follow the fit tester.' },
      { title: 'Support', body: 'Help fit testers with technical or registration problems on site, and manage the whole test process. Medium use, on tablets.' },
      { title: 'Employers', body: 'Schedule fit test programmes for companies that partner with the organisation on safety compliance. Low use, on tablets.' },
      { title: 'Compliance team', body: 'IT and legal make sure testers follow ISO and OSHA standards in every country. They work outside the app, through email, calls and documents.' },
    ],
    insight: 'Wearers never touch the app. The fit tester runs every session, so design for the tester.',
    processSub: 'A five-phase design thinking process, from interviews to usability testing.',
    process: [
      { title: 'Empathize', body: 'User interviews and user surveys.' },
      { title: 'Define', body: 'Affinity mapping and user personas.' },
      { title: 'Ideate', body: 'Brainstorming and user flows.' },
      { title: 'Prototype', body: 'Wireframes, then visual design.' },
      { title: 'Test', body: 'Usability testing, including quantitative usability testing.' },
    ],
    processImages: [
      { src: '/case-studies/wear-it-right/cover.jpg', w: 1920, h: 1080, alt: 'Collage of Wear it Right mobile screens: fit test exercises with timers, wearer lists, sensitivity tests and a results dashboard.', caption: 'The mobile app: guided exercises, wearers, sensitivity tests and results.' },
      { src: '/case-studies/wear-it-right/user-flow.jpg', w: 2800, h: 903, alt: 'User flow: a new user creates an organisation, then facilities and wearers, then starts a fit test session that leads to reports, a dashboard and test history.', caption: 'User flow: create an organisation once, add facilities and wearers, then run fit test sessions.' },
      { src: '/case-studies/wear-it-right/wireframes.jpg', w: 2400, h: 1040, alt: 'iPad wireframes for initiating a fit test, adding a new organisation in three steps, and test history.', caption: 'Wireframes: initiate a fit test, add an organisation, test history.' },
    ],
    solutions: [
      {
        title: 'Set up once, in three steps',
        body: 'A new fit tester creates a profile, then adds the organisation, facility and wearers in one stepped flow, with wearers added one by one or imported in bulk. After that, every visit starts straight from a fit test session.',
        img: { src: '/case-studies/wear-it-right/ipad-onboarding.jpg', w: 1920, h: 1247, alt: 'iPad screens: add a fit tester profile, add an organisation in three steps, a guided breathing exercise, and a fit test result marked Pass.' },
      },
      {
        title: 'Full or minimal guidance',
        body: "Full guidance walks the tester through each exercise with instructions, images and a timer. Minimal guidance lets experts test several wearers at once and record pass or fail for each. Testers choose the standard, the qualitative or quantitative method, and whether it's the client's respirator or another brand.",
        img: { src: '/case-studies/wear-it-right/minimal-guidance.jpg', w: 1743, h: 1884, alt: 'iPad screens for minimal guidance mode: choosing wearers, confirming sensitivity scores, and running one exercise for five wearers at once.' },
      },
      {
        title: 'Results and records',
        body: 'The tester enters results based on how the wearer responds, and the app produces a fit test result that can be emailed or printed as a PDF. Test history and a dashboard keep every past record in one place.',
        img: { src: '/case-studies/wear-it-right/results-history.jpg', w: 1920, h: 946, alt: 'iPad screens: test history table with pass, fail and cancelled results, and a fit test result certificate.' },
      },
    ],
    results: [],
    quote: null,
    reflections: [],
  },
  {
    slug: 'trackmax',
    n: '03',
    title: 'Trackmax',
    tags: ['Logistics', 'Desktop'],
    color: '#C6E4DE',
    role: 'Senior UX Designer',
    tools: 'Figma, Miro, UserTesting.com',
    summary:
      'How I designed the Gantt view in Trackmax, a rail maintenance planning platform, so planners can see possessions, work and conflicts on one timeline instead of comparing dates across spreadsheets.',
    links: [{ label: 'Try the prototype', href: '/trackmax/' }],
    hero: { src: '/case-studies/trackmax/banner.jpg', w: 1440, h: 900, alt: 'Trackmax on a desktop monitor: track possessions and the work inside them on one timeline, with the possessions table below.' },
    problem:
      'Rail maintenance happens in possessions: approved windows when a section of track is closed. Planners coordinate them across dozens of locations, machines and crews, under hard safety rules. Before the Gantt they worked from list views, exported spreadsheets and memory, so conflicts and double-booked machines often surfaced only at pre-work briefings.',
    goal:
      'Give planners one conflict-aware canvas to place, review and adjust possession work across time without leaving the screen, and surface problems before they go looking for them.',
    responsibilities: [],
    metrics: [],
    researchSub: 'Interviews, job shadowing and card sorting with rail network planners.',
    research: [
      { title: 'Already thinking in bars', body: 'When the system failed them, planners sketched possession timelines on paper. Their mental model was already Gantt-shaped.' },
      { title: 'A spreadsheet on the side', body: 'Most planners we observed kept a personal spreadsheet just to have a visual version of the schedule.' },
      { title: 'Three things at once', body: 'Card sorting showed planners need time window, track location and machine together, on the same screen.' },
    ],
    insight: 'The possession is the container; the work lives inside it. The Gantt had to show exactly that.',
    processSub: 'Why a Gantt, and how it took shape over four rounds with planners.',
    process: [
      { title: 'Empathise', body: 'Contextual interviews, job shadowing, a legacy system audit and card sorting.' },
      { title: 'Define', body: 'One brief: a conflict-aware canvas that stays readable with 50 to 150+ items.' },
      { title: 'Ideate', body: 'Compared calendar, Kanban, map and table views. Only a Gantt shows time, overlap and resources together.' },
      { title: 'Prototype and test', body: 'Four rounds with planners: readability, conflicts, machine allocation, then zoom and filters.' },
    ],
    processImages: [
      { src: '/case-studies/trackmax/gantt-light.jpg', w: 1916, h: 995, alt: 'Trackmax Gantt view: corridor possessions in the top rows, location work bars underneath on an hourly timeline, and the possessions table below.', caption: 'The Gantt view in the product. Names and references are blurred for confidentiality.' },
    ],
    solutions: [
      {
        title: 'Possessions above, work below',
        body: 'Corridor-level possessions sit in the top rows, and location-level work sits underneath on the same time axis. Because the work lines up under its possession, a job outside its window stands out without opening a record.',
        img: { src: '/case-studies/trackmax/canvas.jpg', w: 1250, h: 380, alt: 'Gantt canvas: a corridor outage bar across the top rows, with RG3, MFBW and RTP Project bars on location rows below.' },
      },
      {
        title: 'Colour and filters for dense schedules',
        body: 'Each type of work has its own colour, so planners scan the canvas instead of reading every bar. The toolbar filters match how planners slice a schedule: possession limit, asset category and shut category. Hide Empty Rows drops idle locations, and zoom moves between a single day and the whole period. Light and dark themes are both supported.',
        img: { src: '/case-studies/trackmax/gantt-dark.jpg', w: 1916, h: 995, alt: 'Trackmax Gantt view in the dark theme, with the filter toolbar, Hide Empty Rows and the 1D zoom control.' },
      },
      {
        title: 'Timeline and records together',
        body: 'The possessions table sits under the canvas on the same screen. Planners spot something on the timeline, then check the exact record (work group, times, reference ID) without switching screens. Possessions can be selected straight from the Gantt, grouped into bundles, and opened in a detailed Gantt of their own.',
        img: { src: '/case-studies/trackmax/table.jpg', w: 1100, h: 470, alt: 'Possessions table with start date, work centre, work group, description, duration, start and end time, and reference ID.' },
      },
    ],
    results: [],
    quote: null,
    reflections: [],
  },
  {
    slug: 'rail-maintenance-tool',
    n: '04',
    title: 'Rail Maintenance Tool',
    tags: ['Enterprise', 'Desktop'],
    color: '#D3DDCB',
    role: 'Senior UX Designer',
    tools: 'Figma, Miro, UserTesting.com, Jira',
    summary:
      'Redesigning a rail operator’s maintenance planning tool into one web workspace where planners add and manage track possessions, see conflicts early, and keep the impact on train schedules to a minimum.',
    links: [],
    hero: { src: '/case-studies/rmt/schematic.jpg', w: 1916, h: 995, alt: 'RMT schematic view: a track network diagram with possessions highlighted in green, a timeline player below it, and the possessions table underneath.' },
    problem:
      'Rail networks run on tightly coupled schedules, so one unplanned track closure can ripple into service disruptions and safety risks. Planners and field crews worked in silos, across spreadsheets, a legacy system and email. There was no single source of truth for what was scheduled, who owned it, or what had changed, and the old interface was built for data entry, not for decisions under time pressure.',
    goal:
      'Bring possession planning into one web-based system, give planners a visual, conflict-aware view of the network, and cut unplanned possession conflicts by 40%, while making long-range planning possible.',
    responsibilities: [],
    metrics: [],
    researchSub: '14 contextual interviews, five days of shadowing, a two-week diary study and an audit of the legacy system.',
    research: [
      { title: 'Too many places to look', body: 'The legacy audit found 23 separate screens that users touched to build a single schedule.' },
      { title: 'Two users, two mental models', body: 'Planners work 4 to 12 weeks ahead and think in timelines. Field crews work on the day and think in tasks.' },
      { title: 'Conflicts found too late', body: 'Double-booked crews and machines often surfaced only at pre-work safety briefings, hours before the job.' },
    ],
    insight: 'Make the invisible visible: conflicts, gaps and changes should show by default, not on request.',
    processSub: 'Design thinking with planners and field crews, over three rounds of prototypes.',
    process: [
      { title: 'Empathize', body: 'Interviews, shadowing, a diary study and stakeholder workshops.' },
      { title: 'Define', body: 'Personas, How Might We statements and five design principles, starting with one source of truth.' },
      { title: 'Ideate', body: 'Crazy 8s, affinity mapping and an impact vs. feasibility matrix with engineering and operations.' },
      { title: 'Prototype', body: 'Three rounds, from lo-fi wireframes to a hi-fi prototype, each tested before moving on.' },
      { title: 'Test', body: 'Moderated usability testing with planners and field leads, with think-aloud and SUS scoring.' },
    ],
    solutions: [
      {
        title: 'A workspace planners arrange themselves',
        body: 'Every screen is built from view panes. Planners split the workspace into up to four panes and fill each one from the same list of views: possession Gantt, possessions, work orders, requirements, switch clamps, bundling, impact assessment, fixed plant shuts, approvals and endorsements. Modules sit on the vertical bar and actions on the horizontal bar, and light or dark theme and the user’s current role are remembered.',
        img: { src: '/case-studies/rmt/panes.jpg', w: 1920, h: 1080, alt: 'RMT workspace in the dark theme with a schematic above and a possession table below, and the Add More menu listing views to add to a pane.' },
      },
      {
        title: 'Every possession on one timeline',
        body: 'The possession Gantt lays out every possession on one timeline: corridor possessions in the top rows, location-level work underneath, and each type of work in its own colour. Filters for possession limit, asset category and shut category, plus Hide Empty Rows, keep dense schedules readable, and zoom moves from a single day to the whole period. Fixed plant shuts and track maintenance machines can be switched on in the same view, to check that work lines up with shuts.',
        img: { src: '/case-studies/rmt/gantt.jpg', w: 1916, h: 995, alt: 'RMT Gantt view: a corridor outage bar in the top rows, colour-coded work bars on location rows below on an hourly timeline, with filters above and the possessions table underneath.' },
      },
      {
        title: 'Approvals that come to you',
        body: 'Approval and endorsement requests are generated automatically from time constraints and sent to the right user group. Anyone in the group can act, including in bulk, and everyone is notified of the outcome. A single notification panel sorts approvals, endorsements, warnings and information, and opening a change request moves the schematic to the possession it affects.',
        img: { src: '/case-studies/rmt/approvals.jpg', w: 1920, h: 1080, alt: 'Approvals view with a column of approve checkmarks, and the notification panel open on the Approvals tab.' },
      },
    ],
    resultsSub: 'Final usability testing with 12 participants: 6 planners and 6 field leads, across two sites.',
    results: [
      { value: '92%', label: 'Task completion, up from 61%' },
      { value: '4.4×', label: 'Faster schedule build, from about 47 to 11 minutes' },
      { value: '78', label: 'SUS usability score, up from 41' },
      { value: '0', label: 'Conflict oversights, down from 8 on average' },
    ],
    quote: null,
    reflections: [
      'Two very different users in one system need a role-based structure, not a compromise.',
      'The biggest wins came from making hidden information visible, not from adding features.',
      'Colour-blind safe conflict indicators came out of testing with real users, not a checklist.',
    ],
  },
]
