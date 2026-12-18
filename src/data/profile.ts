/**
 * Everything the site says about Adarsh lives here, so updating the portfolio
 * means editing this file, not the components. Source: CV, December 2026.
 */

export type FlagTone = 'blue' | 'white' | 'red' | 'green' | 'yellow'

/** The five lungta colours, in the order prayer flags always hang. */
export const FLAG_ORDER: FlagTone[] = ['blue', 'white', 'red', 'green', 'yellow']

export interface Link {
  label: string
  href: string
}

export interface Stat {
  value: string
  label: string
}

export const person = {
  name: 'Adarsh Thapa',
  firstName: 'Adarsh',
  lastName: 'Thapa',
  nameDeva: 'आदर्श थापा',
  role: 'Full Stack Engineer',
  location: 'Kathmandu, Nepal',
  hometown: 'Tamghas, Gulmi',
  timeZone: 'Asia/Kathmandu',
  email: 'thapaadarsh880@gmail.com',
  photo: '/images/adarsh.webp',
  /** Square head-and-shoulders crop, for round portraits. */
  avatar: '/images/adarsh-avatar.webp',
  links: {
    github: 'https://github.com/adarshthapa111',
    linkedin: 'https://www.linkedin.com/in/adarshthapa/',
    careerkyt: 'https://careerkyt.com',
  },
  /** Made from scripts/cv/cv.html with `npm run cv`. */
  cv: '/Adarsh_Thapa_CV.pdf',
}

/** The first screen: who, what, and where, in one glance. */
export const hero = {
  kicker: 'Full stack engineer in Kathmandu',
  role: 'Full Stack Engineer.',
  intro: 'I build integrations, APIs and web products people use every day, mostly in TypeScript.',
  facts: [
    { label: 'Now', value: 'Breadcrumb Technologies' },
    { label: 'Building', value: 'CareerKyt', href: 'https://careerkyt.com' },
    { label: 'From', value: 'Tamghas, Gulmi' },
  ] as Array<{ label: string; value: string; href?: string }>,
}

/** Home, as told in the About section. Figures checked against DHM station data and published sources. */
export const home = {
  title: 'Tamghas, Gulmi',
  deva: 'तम्घास, गुल्मी',
  photo: {
    src: '/images/resunga.webp',
    srcSet: '/images/resunga-720.webp 720w, /images/resunga.webp 1200w',
    alt: 'The pagoda temple on Resunga hill, Gulmi, in thick fog, with strings of orange flags and tall palms around it.',
    caption: 'Resunga, Gulmi · 2,347 m',
  },
  facts: [
    { label: 'Tamghas', value: '1,547 m · home, the district headquarters' },
    { label: 'Resunga', value: '2,347 m · the hill above town, with Dhaulagiri on the horizon' },
    { label: 'Coffee', value: 'Nepal’s first coffee was planted in Aapchaur, Gulmi, in 1938' },
  ],
}

export const about = {
  title: 'From the hills of Gulmi to the web.',
  paragraphs: [
    'I’m a full stack engineer from Tamghas, Gulmi, now based in Kathmandu. For two years at Breadcrumb Technologies I’ve built the integrations, APIs and rendering features behind an email design product that runs inside Figma.',
    'Outside work I build and run careerkyt.com, a free career and documents platform for Nepal. I work in TypeScript across Node.js, Express, React and Next.js, with PostgreSQL, Supabase, AWS S3 and DynamoDB, and I guard every release with automated tests.',
  ],
  facts: [
    { label: 'Based in', value: 'Kathmandu, Nepal' },
    { label: 'Now', value: 'Full Stack Engineer at Breadcrumb Technologies' },
    { label: 'Building', value: 'CareerKyt, my own product' },
    { label: 'Speaks', value: 'Nepali (native) · English (professional)' },
  ],
  stats: [
    { value: '2+', label: 'years shipping production software' },
    { value: '30+', label: 'third-party platforms integrated' },
    { value: '10,769', label: 'CareerKyt visitors in the last 28 days' },
    { value: '492', label: 'automated checks on every release' },
  ] satisfies Stat[],
}

/** A role told as a short case study: how the product works, then what I built in it. */
export interface CaseStudy {
  /** The product, step by step, as a pipeline. */
  flow: Array<{ title: string; detail: string }>
  built: Array<{ title: string; detail: string }>
  /** Platforms the product sends to. */
  platforms: string[]
  /** e.g. "and 20+ more", after the named platforms. */
  platformsMore?: string
}

export interface Campaign {
  role: string
  org: string
  orgHref?: string
  place: string
  period: string
  summary: string
  /** Shown as a list when there's no case study. */
  highlights: string[]
  caseStudy?: CaseStudy
  stack: string[]
}

export const work = {
  title: 'Conquests',
  lead: 'Chhetri tradition remembers the Gorkhali campaigns: march in, take the hard ground, then hold it. That’s how I like to work. I take on the hard problem, ship it, and keep it running.',
  campaigns: [
    {
      role: 'Full Stack Engineer',
      org: 'Breadcrumb Technologies',
      place: 'Kupondole, Lalitpur',
      period: 'Oct 2024 – Present',
      summary:
        'Breadcrumb makes an email design product that runs inside Figma. Designers lay out an email in Figma; the plugin turns it into production-ready HTML email and sends it to the team’s email platform. I build the plugin, the integrations and the AI tools around it.',
      caseStudy: {
        flow: [
          { title: 'Design in Figma', detail: 'Designers lay out the email with their own components.' },
          { title: 'The plugin', detail: 'React, TypeScript and Redux-Saga, running inside Figma.' },
          { title: 'MJML to HTML', detail: 'Responsive email HTML, with dark mode, minified.' },
          { title: 'Send anywhere', detail: 'Uploaded to 30+ email platforms over OAuth or API keys.' },
        ],
        built: [
          {
            title: 'Rendering engine',
            detail:
              'Tables, raw HTML, dividers, navbars, custom CSS, spacing, minification, dark mode and mobile-responsive output.',
          },
          {
            title: 'Platform integrations',
            detail:
              'OAuth flows, API-key management, and template upload and update for 30+ email and marketing platforms.',
          },
          {
            title: 'AI Studio, end to end',
            detail:
              'Design systems, synced assets, AI-generated campaigns and an Asana integration with real-time updates over WebSockets.',
          },
          {
            title: 'Component Sync',
            detail:
              'Links Figma components to templates with hash-based change detection, sync badges and bulk updates, on S3 and DynamoDB.',
          },
          {
            title: 'AI Copilot',
            detail:
              'Lints and fixes MJML templates in a guided flow, with errors grouped by category and one-click fixes.',
          },
          {
            title: 'Asset structure',
            detail: 'The S3 layout behind it all: lazy-loaded JSON templates and hierarchical design-system folders.',
          },
        ],
        /** The best known of them; the rest are summed up after the list. */
        platformsMore: 'and 20+ more',
        platforms: [
          'HubSpot',
          'Marketo',
          'Customer.io',
          'Braze',
          'Campaign Monitor',
          'Zoho Campaigns',
          'Blueshift',
          'Dotdigital',
        ],
      },
      highlights: [
        'Build and maintain the Figma-to-MJML email design plugin (React, TypeScript, Redux-Saga, Figma Plugin API).',
        'Integrated 30+ email and marketing platforms, including HubSpot, Marketo, Customer.io, Braze, Campaign Monitor, Zoho Campaigns, Blueshift and Dotdigital, with OAuth flows, API-key management and template upload and update.',
        'Delivered AI Studio end to end: design-system management, synced assets, AI-generated campaigns and an Asana integration with real-time updates over WebSockets.',
        'Engineered Component Sync, linking Figma components to plugin templates with hash-based change detection, sync-status badges and bulk updates, stored on AWS S3 with metadata in DynamoDB.',
        'Built an AI Copilot that lints and fixes MJML templates through a guided flow, with errors grouped by category and one-click fixes.',
        'Built core rendering features (tables, raw HTML, dividers, navbar, custom CSS, minification, dark mode, mobile-responsive output) and designed the S3 asset structure.',
      ],
      stack: [
        'React',
        'TypeScript',
        'Redux-Saga',
        'Figma Plugin API',
        'MJML',
        'Node.js',
        'WebSockets',
        'AWS S3',
        'DynamoDB',
      ],
    },
    {
      role: 'Founder & Full Stack Developer',
      org: 'CareerKyt',
      orgHref: 'https://careerkyt.com',
      place: 'Kathmandu',
      period: 'Aug 2026 – Present',
      summary: 'My own product: a free platform for work and paperwork in Nepal, built, shipped and run by me.',
      highlights: [
        'Built a CV builder with 18 designs, 37 legal and office document generators, a daily jobs feed, Lok Sewa deadlines, a Nepali calendar and 29 calculators and tools.',
        'Wrote daily data pipelines on GitHub Actions that read jobs from 36 employers’ careers pages, each behind a health check so a broken parser never expires a listing.',
        'Every release passes 492 automated checks and 16 verification suites, most of them driving the site in headless Chrome with Puppeteer.',
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'GitHub Actions', 'Puppeteer'],
    },
  ] satisfies Campaign[],
}

export interface Schooling {
  title: string
  school: string
  note: string
}

export const education = {
  title: 'Learning',
  lead: 'Two schools in Tamghas, then a degree in Kathmandu. The first steps of the journey, stacked like the tiers of a stupa.',
  /** Highest tier first, like a stupa. */
  tiers: [
    {
      title: 'Bachelor in Information Technology',
      school: 'Herald College Kathmandu',
      note: 'Undergraduate degree · Kathmandu',
    },
    {
      title: 'Secondary education',
      school: 'Shree Siddhababa Secondary School',
      note: 'Secondary level · Tamghas, Gulmi',
    },
    {
      title: 'School education',
      school: 'Reader’s Public High School',
      note: 'Lower level · Tamghas, Gulmi',
    },
  ] satisfies Schooling[],
}

export interface Project {
  name: string
  tagline: string
  year: string
  description: string
  stack: string[]
  /** Where it's hosted, if it's online. Shown as the card's main button. */
  live?: string
  /** Source code and other links. */
  links: Link[]
  image?: string
  imageAlt?: string
  /** First builds, listed compactly under "Early builds" instead of as cards. */
  early?: boolean
}

export interface Metric {
  value: string
  label: string
  note?: string
}

export interface Screen {
  label: string
  src: string
  /** The address shown in the browser frame. */
  path: string
  alt: string
}

/**
 * CareerKyt, the flagship. Traffic figures are the site's own Google Analytics
 * and Search Console numbers as published at careerkyt.com/advertise. Refresh
 * them from that page (all of `traffic`) when you update the portfolio.
 */
export const careerkyt = {
  name: 'CareerKyt',
  url: 'https://careerkyt.com',
  tagline: 'One place for work and paperwork in Nepal',
  period: 'Aug 2026 – now',
  role: 'Founder · designed, built and run by me',
  description:
    'A CV, a rent agreement, a job, the patro, today’s gold rate, your salary tax, a mock test: the everyday paperwork of working life in Nepal, free, in English and नेपाली.',
  promises: ['Free', 'No sign-up', 'Nothing uploaded', 'Works offline'],
  /** The live counter on the CareerKyt home page, 17 Dec 2026. */
  usage: [
    { value: '16,000+', label: 'people' },
    { value: '340+', label: 'CVs made' },
    { value: '1,900+', label: 'files downloaded' },
    { value: '240+', label: 'mock tests taken' },
  ] satisfies Metric[],
  screens: [
    {
      label: 'Home',
      src: '/images/projects/careerkyt/home.webp',
      path: 'careerkyt.com',
      alt: 'CareerKyt home page: "One place for work and paperwork in Nepal", with today’s date, the gold rate and buttons to make a CV or a document.',
    },
    {
      label: 'CV builder',
      src: '/images/projects/careerkyt/cv-builder.webp',
      path: 'careerkyt.com/builder',
      alt: 'The builder’s first screen: make a CV in one of 18 designs, find one of 99 open jobs, or write a Nepali document.',
    },
    {
      label: 'Job match',
      src: '/images/projects/careerkyt/job-match.webp',
      path: 'careerkyt.com/match',
      alt: 'Job match: paste a job posting next to a live preview of your CV to get a match score.',
    },
    {
      label: 'Jobs',
      src: '/images/projects/careerkyt/jobs.webp',
      path: 'careerkyt.com/jobs',
      alt: 'The jobs board: 99 openings read from 36 employers’ own careers pages, updated 17 December 2026.',
    },
    {
      label: 'Documents',
      src: '/images/projects/careerkyt/documents.webp',
      path: 'careerkyt.com/tools/rent-agreement',
      alt: 'House rent agreement generator with a Nepali sample, ready to download as PDF or Word.',
    },
    {
      label: 'Calendar',
      src: '/images/projects/careerkyt/calendar.webp',
      path: 'careerkyt.com/nepali-calendar',
      alt: 'Nepali calendar 2083 open on Poush 2, with festivals, holidays and the tithi.',
    },
    {
      label: 'Tax calculator',
      src: '/images/projects/careerkyt/tax-calculator.webp',
      path: 'careerkyt.com/income-tax-calculator',
      alt: 'Income tax calculator for FY 2083/84 showing monthly take-home pay after tax.',
    },
  ] satisfies Screen[],
  features: [
    { title: 'CV builder', detail: '18 designs, PDF and Word, no watermark, and it keeps working offline.' },
    { title: 'Job match', detail: 'Paste a posting to get a match score and the words it wants that your CV lacks.' },
    { title: 'Jobs', detail: 'Read every morning from 36 employers’ own careers pages. No reposts, no account.' },
    { title: 'Lok Sewa', detail: 'Government notices, what each post pays, and the deadlines and double-fee dates.' },
    {
      title: 'Documents',
      detail: '37 agreements, letters and certificates, filled in and downloaded in Nepali or English.',
    },
    { title: 'Nepali calendar', detail: 'The patro with festivals and holidays, plus a BS–AD date converter.' },
    {
      title: 'Money tools',
      detail: 'Income tax, SIP, dividends, EMI, the gold rate and Nepal Rastra Bank exchange rates.',
    },
    { title: 'Exam practice', detail: 'Mock tests for CEE, the driving Likhit exam and Lok Sewa.' },
  ],
  engineering: [
    {
      title: 'Static first, fast everywhere',
      detail:
        'Next.js 16 App Router renders 500+ pages ahead of time; GitHub Actions deploys them to Cloudflare Pages. Core Web Vitals are all “good”, which matters when 66% of visitors are on a phone.',
    },
    {
      title: 'Private by design',
      detail:
        'PDF and Word files are generated in the browser with react-pdf, pdf-lib and docx, so nothing a user types is uploaded. Supabase sign-in is only there to sync work across devices.',
    },
    {
      title: 'Data pipelines every morning',
      detail:
        'Scheduled jobs read openings from employers’ careers pages and Lok Sewa notices, and each source sits behind a health check, so a broken parser never expires a live listing.',
    },
    {
      title: 'Tested on every release',
      detail:
        '492 automated checks on calculators and content and 16 verification suites, most driving the site in headless Chrome with Puppeteer. Every defect is logged with its cause, fix and measured result.',
    },
  ],
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind CSS',
    'Zustand',
    'Supabase',
    'Cloudflare Pages',
    'GitHub Actions',
    'Puppeteer',
  ],
  traffic: {
    period: '19 Nov – 16 Dec 2026',
    source: 'Google Analytics and Search Console, as published on careerkyt.com',
    sourceUrl: 'https://careerkyt.com/advertise/',
    headline: [
      { value: '10,769', label: 'visitors in 28 days', note: '8,269 of them in Nepal' },
      { value: '9,137', label: 'clicks from Google search', note: '3× the 28 days before (3,104)' },
      { value: '733,811', label: 'times shown in Google', note: 'search impressions in 28 days' },
      { value: '18,057', label: 'pages read', note: 'data-centre bots left out' },
    ] satisfies Metric[],
    more: [
      { value: '232', label: 'citations by Microsoft Copilot', note: 'in three months, to 24 Oct 2026' },
      { value: '99', label: 'open jobs from 36 employers', note: 'rebuilt every morning' },
      { value: '66%', label: 'of visitors on a phone', note: '34% on a computer' },
      { value: '1m 6s', label: 'average visit from Nepal' },
    ] satisfies Metric[],
    /** Clicks from Google search per day, 21 Oct – 15 Dec 2026 (Search Console). */
    googleDaily: {
      start: '2026-10-21',
      values: [
        26, 46, 42, 50, 68, 103, 102, 135, 137, 94, 111, 116, 155, 162, 165, 120, 89, 82, 82, 87, 62, 78, 136, 146, 119,
        131, 233, 227, 353, 307, 237, 269, 287, 330, 367, 341, 280, 264, 260, 342, 330, 329, 375, 323, 276, 273, 358,
        420, 466, 441, 357, 274, 287, 324, 334, 333,
      ],
      /** Index ranges of the festival weeks, when Nepal stops searching. */
      festivals: [
        { from: 0, to: 4, label: 'Dashain' },
        { from: 17, to: 21, label: 'Tihar' },
      ],
      /** Where the last 28 days begin. */
      splitAt: 28,
    },
    countries: [
      { label: 'Nepal', value: 8269 },
      { label: 'India', value: 596 },
      { label: 'United States', value: 372 },
      { label: 'United Arab Emirates', value: 185 },
      { label: 'Malaysia', value: 136 },
      { label: 'Indonesia', value: 135 },
      { label: 'Qatar', value: 121 },
      { label: 'Other countries', value: 955 },
    ],
    sections: [
      { label: 'Documents', value: 3777 },
      { label: 'Jobs', value: 2180 },
      { label: 'Salary and career guides', value: 2032 },
      { label: 'CV maker', value: 1498 },
      { label: 'Exam practice', value: 1431 },
      { label: 'Work abroad', value: 982 },
    ],
  },
}

export const projects = {
  title: 'Expeditions',
  lead: 'Things I’ve built and shipped, from a platform that reached 10,769 visitors in the last 28 days to my first full-stack builds.',
  list: [
    {
      name: 'SendMyMail',
      tagline: 'Email marketing for Nepali agencies',
      year: '2026',
      description:
        'An Express 5 and PostgreSQL API with 24 Prisma models for agencies, client workspaces, roles and an audit log. Sends through 11 email platforms, compiles a drag-and-drop editor’s JSON to MJML, and tracks opens, clicks and unsubscribes.',
      stack: ['Express 5', 'TypeScript', 'PostgreSQL', 'Prisma', 'React 19', 'Redux Toolkit'],
      links: [
        { label: 'Backend', href: 'https://github.com/adarshthapa111/SendMyMail-Backend' },
        { label: 'Frontend', href: 'https://github.com/adarshthapa111/SendMyMail-Frontend' },
      ],
    },
    {
      name: 'Immersive 3D Portfolio',
      tagline: 'The first version of this site',
      year: '2026',
      description:
        'One Three.js scene where scrolling flies the camera from the solar system down to my home in Thapa Colony, with project cards opened by raycasting and a debug mode with live lighting controls.',
      stack: ['Three.js', 'TypeScript', 'Vite', 'WebGL'],
      links: [{ label: 'Source', href: 'https://github.com/adarshthapa111/3d-portfolio-website' }],
    },
    {
      name: 'Book My Room',
      early: true,
      tagline: 'Hotel room rental system',
      year: '2024',
      description: 'A room booking site where guests explore rooms and book a stay, built end to end in JavaScript.',
      stack: ['JavaScript', 'Full stack'],
      links: [{ label: 'Source', href: 'https://github.com/adarshthapa111/Hotel_Room_Rental_System' }],
      image: '/images/projects/book-my-room.webp',
      imageAlt: 'Book My Room home page: "Discover your Perfect Stay" next to a hotel bedroom photo.',
    },
    {
      name: 'Khana Aau',
      early: true,
      tagline: 'Restaurant website',
      year: '2024',
      description:
        'A restaurant site for Nepali cuisine with a menu, a nutrition calculator and table booking, built end to end in JavaScript.',
      stack: ['JavaScript', 'Full stack'],
      links: [{ label: 'Source', href: 'https://github.com/adarshthapa111/Restaurant_Management_Website' }],
      image: '/images/projects/khana-aau.webp',
      imageAlt: 'Khana Aau home page: "Welcome to Our Restaurant" with dishes arranged around an orange plate.',
    },
    {
      name: 'Hamro Furniture',
      early: true,
      tagline: 'Furniture shop',
      year: '2024',
      description:
        'An online furniture shop with room categories, search, a wishlist and a cart, built end to end in JavaScript.',
      stack: ['JavaScript', 'Full stack'],
      live: 'https://hamrofurniture.vercel.app',
      links: [{ label: 'Source', href: 'https://github.com/adarshthapa111/Furniture-Website' }],
      image: '/images/projects/hamro-furniture.webp',
      imageAlt:
        'Hamro Furniture home page with a discount banner and living room, bedroom, dining and office categories.',
    },
    {
      name: 'School Website',
      early: true,
      tagline: 'Website for a private school',
      year: '2024',
      description: 'A website for a private school, built end to end in JavaScript.',
      stack: ['JavaScript', 'Full stack'],
      links: [{ label: 'Source', href: 'https://github.com/adarshthapa111/schoolWebsite' }],
    },
  ] satisfies Project[],
}

export interface SkillGroup {
  tone: FlagTone
  element: string
  elementDeva: string
  title: string
  items: string[]
}

export const skills = {
  title: 'The kit',
  lead: 'Five prayer flags for the five elements, and the tools I carry under each.',
  groups: [
    {
      tone: 'blue',
      element: 'Sky',
      elementDeva: 'आकाश',
      title: 'Languages & front end',
      items: [
        'TypeScript',
        'JavaScript',
        'React',
        'Next.js',
        'Redux',
        'Redux-Saga',
        'Zustand',
        'Tailwind CSS',
        'HTML & CSS',
      ],
    },
    {
      tone: 'white',
      element: 'Wind',
      elementDeva: 'वायु',
      title: 'Back end & APIs',
      items: ['Node.js', 'Express', 'REST', 'WebSockets', 'Zod validation', 'JWT', 'Argon2'],
    },
    {
      tone: 'red',
      element: 'Fire',
      elementDeva: 'अग्नि',
      title: 'Integrations',
      items: ['OAuth 2.0', 'Webhooks', 'Figma Plugin API', 'MJML', 'HubSpot', 'Marketo', 'Braze', '30+ platforms'],
    },
    {
      tone: 'green',
      element: 'Water',
      elementDeva: 'जल',
      title: 'Data & cloud',
      items: ['PostgreSQL', 'Prisma', 'Supabase', 'AWS S3', 'DynamoDB', 'Cloudflare Pages'],
    },
    {
      tone: 'yellow',
      element: 'Earth',
      elementDeva: 'पृथ्वी',
      title: 'Quality & delivery',
      items: ['Unit testing', 'E2E (Puppeteer)', 'Debugging', 'GitHub Actions', 'Git & GitHub', 'Technical writing'],
    },
  ] satisfies SkillGroup[],
}

export const contact = {
  title: 'Let’s build something together.',
  lead: 'Have a product to build, a problem to untangle, or just want to say नमस्ते? My inbox is open.',
}
