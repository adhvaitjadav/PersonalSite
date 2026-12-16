import { Icons } from '@/components/icons';

type Experience = {
  title: string;
  company: string;
  description: string;
  period: string;
  technologies: string[];
  projects: {
    name: string;
    summary: string;
  }[];
};

export const links = [
  { name: 'Home', hash: '#home' },
  { name: 'About', hash: '#about' },
  { name: 'Experience', hash: '#experience' },
  { name: 'Projects', hash: '#projects' },
  { name: 'Contact', hash: '#contact' },
] as const;

export const projectsData = [
  {
    title: 'Kinetus BioLabs',
    description:
      'Custom e-commerce platform for a Canadian research peptide supplier that I built from scratch through my agency Orca Enterprises. No Shopify and no template. It has a custom storefront, a catalogue of 50+ products, cart and checkout, an admin dashboard and batch-specific Certificate of Analysis (COA) documentation. I own it end to end from architecture and code to deployment, DNS, email and keeping it running.',
    shortDescription:
      'Full-stack e-commerce platform built from scratch with a storefront, catalogue, checkout, admin and COA docs.',
    cover: '/images/kinetus/1.webp',
    screenshots: ['/images/kinetus/1.webp', '/images/kinetus/2.webp'],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Vercel Blob',
      'DigitalOcean',
      'Cloudflare',
      'SMTP2GO',
    ],
    liveUrl: 'https://kinetusbiolabs.ca',
    githubUrl: null,
    status: 'completed',
    type: 'client',
    keyFeatures: [
      'Custom storefront with no themes or page builders',
      '50+ product catalogue with categories, search, sorting and pagination',
      'Cart and checkout flow built in-house',
      'Admin dashboard for products and orders',
      'Batch-referenced COA and third-party test report system',
      'Age-verification gate and compliance-first UX',
      'Next.js image optimization with blob-hosted media',
      'Cloudflare DNS/CDN and SMTP2GO transactional email',
    ],
    challenge:
      'A regulated niche where trust decides the sale. Buyers want proof of purity for every batch and the client needed full control over the catalogue without being locked into a SaaS platform.',
    solution:
      'Engineered a custom Next.js commerce stack with a product catalogue, cart and checkout and an admin dashboard. Built a documentation system that ties every unit to a batch reference and its test reports. Deployed it on Linux infrastructure I manage myself with Cloudflare in front and transactional email through SMTP2GO.',
    impact:
      "Live in production and taking orders across Canada. The client owns the whole platform and isn't tied to a SaaS vendor or theme marketplace.",
  },
  {
    title: 'Orca Enterprises',
    description:
      'My web development studio. I founded it to build custom e-commerce platforms and fast storefronts for businesses. I run the full cycle myself from discovery and scoping through design, development, deployment and ongoing support. The studio site is a Next.js build with a project calculator, service breakdowns and a portfolio of shipped client work.',
    shortDescription:
      'My own dev studio. Shopify and custom Next.js builds for real clients from scope to launch.',
    cover: '/images/orca/1.webp',
    screenshots: ['/images/orca/2.webp', '/images/orca/1.webp'],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Shopify',
      'Cloudflare',
    ],
    liveUrl: 'https://orcaenterprises.ca',
    githubUrl: null,
    status: 'completed',
    type: 'personal',
    keyFeatures: [
      'Agency site built and deployed in Next.js',
      'Interactive project cost calculator',
      'Portfolio of shipped client work (Kinetus, Furtraits, Hodder)',
      'Clear service packages and delivery process',
      'Mobile-first and performance-tuned behind Cloudflare',
    ],
    challenge:
      'Turning freelance work into a real business. That meant finding clients, scoping fixed-price work and delivering production platforms without a team to hand tasks off to.',
    solution:
      'Built the studio brand and site, set up a repeatable discovery to launch process and shipped every client project end to end while working remote and async.',
    impact:
      'A steady pipeline of production client work led by the Kinetus BioLabs platform.',
  },
  {
    title: 'Furtraits',
    description:
      'My own pet portrait business. I built the brand, storefront, checkout, and order flow myself and launched it this year. Custom digital and physical pet portraits shipped to customers. Planning to run paid ads on TikTok, Meta, and Google to scale it up.',
    shortDescription:
      'My own pet portrait brand. Built the whole thing myself, live and shipping orders.',
    cover: '/images/furtraits/1.png',
    screenshots: ['/images/furtraits/1.png'],
    technologies: [
      'Shopify',
      'Liquid',
      'JavaScript',
      'Brand Design',
      'E-commerce',
    ],
    liveUrl: 'https://www.furtraits.com',
    githubUrl: null,
    status: 'completed',
    type: 'personal',
    keyFeatures: [
      'Custom Shopify storefront',
      'Full checkout and order flow',
      'Custom pet portrait product pages',
      'Brand design and identity',
      'Digital and physical product fulfillment',
      'Paid acquisition planned: TikTok, Meta, Google',
    ],
    challenge:
      'Starting a brand from nothing with no audience, no traffic, and no revenue, while building the whole store at the same time.',
    solution:
      'Built the storefront and order system in Shopify myself, handled all the branding, and launched it. Paid acquisition across TikTok, Meta, and Google is the next step.',
    impact:
      'Live and taking orders. Acquisition campaigns planned to launch soon.',
  },
  {
    title: 'Hodder Employee Portal',
    description:
      'Internal workforce platform for Hodder Construction at employee.hodder.ca. Employees clock in and out and log hours while managers handle staff, approvals and payroll reports. Built full-stack with role-based access control and automated PDF reporting.',
    shortDescription:
      'Full-stack workforce and time-tracking portal with RBAC and automated PDF reporting.',
    cover: '/images/employee/1.webp',
    screenshots: ['/images/employee/1.webp', '/images/employee/2.webp'],
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Tailwind CSS',
      'DigitalOcean',
    ],
    liveUrl: null,
    githubUrl: null,
    status: 'completed',
    type: 'client',
    keyFeatures: [
      'Role-based access control (employee / manager / admin)',
      'Clock in/out and real-time hours tracking',
      'Automated weekly PDF timesheet reports',
      'Digital signature capture',
      'Employee profile management',
      'Automated database backups',
    ],
    challenge:
      'Payroll ran on paper timesheets and manual data entry which was slow, error-prone and hard to audit.',
    solution:
      'Architected a React + Node.js + PostgreSQL portal with RBAC, signed digital timesheets and server-side PDF generation. It runs on a DigitalOcean Linux box I maintained.',
    impact:
      'Replaced paper timesheets with a self-serve portal and cut the admin time spent on payroll reporting.',
  },
  {
    title: 'Hodder Construction',
    description:
      'Construction company website showcasing multiple completed projects with modern design.',
    shortDescription:
      'Company landing page built with Tailwind CSS and PHP, deployed on DigitalOcean.',
    cover: '/images/hodder/1.png',
    screenshots: ['/images/hodder/1.png'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'PHP'],
    liveUrl: 'https://www.hodder.ca',
    githubUrl: null,
    status: 'completed',
    type: 'client',
    keyFeatures: [
      'Multiple finished project showcases',
      'Modern responsive design',
      'Construction portfolio gallery',
      'Contact and inquiry forms',
      'Mobile-optimized interface',
    ],
    challenge:
      'Showcasing construction projects effectively while maintaining professional appearance and fast loading.',
    solution:
      'Currently migrating from HTML/CSS to modern framework with optimized image galleries and improved UX.',
    impact:
      'Enhanced online presence for construction company with professional project showcases.',
  },
  {
    title: 'Rentals Kamloops',
    description:
      'Full-featured property listing platform with custom WordPress theme and advanced search functionality.',
    shortDescription:
      'Property listing site with PDF generation built on WordPress using the Estatik plugin.',
    cover: '/images/rentals/1.webp',
    screenshots: [
      '/images/rentals/1.webp',
      '/images/rentals/2.webp',
      '/images/rentals/3.webp',
      '/images/rentals/4.webp',
    ],
    technologies: [
      'WordPress',
      'PHP',
      'Estatik',
      'Tailwind',
      'YoastSEO',
      'SMTP',
    ],
    liveUrl: 'https://www.rentalskamloops.ca',
    githubUrl: null,
    status: 'completed',
    type: 'client',
    keyFeatures: [
      'Multiple commercial and residential listings',
      'Custom built responsive theme',
      'Advanced search and filtering',
      'SMTP email integration',
      'SEO optimized with YoastSEO',
      'Mobile-first responsive design',
      'Form submission handling',
    ],
    challenge:
      'Creating a user-friendly property search experience while maintaining fast load times with multiple high-resolution property images.',
    solution:
      'Implemented custom WordPress theme with optimized image loading, advanced caching, and intuitive search filters.',
    impact:
      'Streamlined property discovery for Kamloops rental market with improved user engagement.',
  },
  {
    title: 'Advanced Plumbing Kamloops',
    description:
      'Modern plumbing service website rebuilt from static HTML to Next.js with enhanced performance and SEO.',
    shortDescription:
      'Static website hosted on DigitalOcean with a secure contact form and PDF form submission.',
    cover: '/images/plumbing/1.webp',
    screenshots: [
      '/images/plumbing/1.webp',
      '/images/plumbing/2.webp',
      '/images/plumbing/3.webp',
      '/images/plumbing/4.webp',
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript', 'PHP'],
    liveUrl: 'https://www.advancedplumbingkamloops.ca',
    githubUrl: 'https://github.com/adhvaitjadav/plumbingkamloops',
    status: 'completed',
    type: 'client',
    keyFeatures: [
      'Migration from static HTML to Next.js',
      'Blazing fast performance optimization',
      'Mobile-responsive design',
      'SEO optimized content and structure',
      'Interactive blog section',
      'Comprehensive FAQ page',
      'Secure contact forms',
    ],
    challenge:
      'Migrating a static HTML site to modern React framework while maintaining SEO rankings and improving performance.',
    solution:
      'Carefully planned migration using Next.js with server-side rendering, maintained URL structure, and enhanced mobile experience.',
    impact:
      'Achieved superior SEO rankings with blazing fast load times and improved mobile user experience.',
  },
  {
    title: 'Tesla Pre-Owned Listings',
    description:
      'Custom Tesla vehicle marketplace with dynamic listings and responsive design.',
    shortDescription:
      'Custom site for Tesla car listings that are pre-owned with dynamic pages.',
    cover: '/images/tesla/1.png',
    screenshots: ['/images/tesla/1.png', '/images/tesla/2.png'],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Dynamic Routing'],
    liveUrl: 'https://cars.theevstore.ca',
    githubUrl: 'https://github.com/adhvaitjadav/Teslalistings',
    status: 'completed',
    type: 'client',
    keyFeatures: [
      '20+ Tesla vehicle listings',
      'Dynamic pages for each vehicle',
      'Custom coded from scratch',
      'Fully responsive design',
      'Advanced search and filtering',
      'High-quality image galleries',
      'Detailed vehicle specifications',
    ],
    challenge:
      'Creating a specialized marketplace for pre-owned Tesla vehicles with detailed specifications and appealing presentation.',
    solution:
      'Built custom Next.js application with dynamic routing, optimized image handling, and intuitive search functionality.',
    impact:
      'Provided streamlined Tesla shopping experience with detailed vehicle information and mobile-optimized interface.',
  },
  {
    title: 'The EV Store',
    description:
      'Full-stack e-commerce and inventory platform for Tesla parts with 500+ SKUs, real-time search filtering and Stripe payments.',
    shortDescription:
      'Full e-commerce store selling Tesla parts with 500+ products and integrated payment processing.',
    cover: '/images/evstore/1.png',
    screenshots: ['/images/evstore/1.png', '/images/evstore/2.png'],
    technologies: [
      'Next.js',
      'MongoDB',
      'Node.js',
      'Stripe',
      'Medusa',
      'ShipStation',
    ],
    liveUrl: null,
    githubUrl: null,
    status: 'discontinued',
    type: 'client',
    keyFeatures: [
      '500+ Tesla parts inventory',
      'Stripe payment integration',
      'ShipStation shipping automation',
      'Medusa backend architecture',
      'Advanced product search',
      'Inventory management system',
      'Order tracking and fulfillment',
    ],
    challenge:
      'Building a comprehensive e-commerce platform with complex inventory management and multiple integrations.',
    solution:
      'Implementing MERN stack with Medusa backend for scalable e-commerce operations and automated fulfillment.',
    impact:
      'Creating specialized Tesla parts marketplace with streamlined ordering and fulfillment process.',
  },
  {
    title: 'Raven Reads Books',
    description:
      'Shopify e-commerce store for Canadian Indigenous book club with custom theme modifications.',
    shortDescription:
      'Shopify theme customization, marketing pages, and QA testing for Canadian Indigenous book club.',
    cover: '/images/raven/1.webp',
    screenshots: ['/images/raven/1.webp'],
    technologies: ['Shopify', 'Dawn Theme', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: null,
    githubUrl: null,
    status: 'discontinued',
    type: 'client',
    keyFeatures: [
      'Custom Shopify Dawn theme modifications',
      'Product catalog management',
      'Marketing page development',
      'QA testing and optimization',
      'Indigenous book specialization',
    ],
    challenge:
      'Customizing Shopify theme to reflect Indigenous culture while maintaining e-commerce functionality.',
    solution:
      'Modified Dawn theme with cultural sensitivity, added custom product pages and marketing content.',
    impact:
      'Supported Canadian Indigenous book community with specialized online bookstore platform.',
  },
] as const;

export const experiencesData: Experience[] = [
  {
    title: 'Founder & Lead Full-Stack Developer',
    company: 'Orca Enterprises, Calgary AB (Remote)',
    description:
      'Founded a web development studio that designs, builds and deploys custom e-commerce platforms and storefronts. I own every project end to end from scoping and architecture to code, deployment, DNS, email and post-launch support. I work fully async with clients through written specs, recorded walkthroughs and frequent preview builds.',
    period: '2026 – Present',
    technologies: [
      'Next.js',
      'TypeScript',
      'React',
      'Node.js',
      'Shopify',
      'DigitalOcean',
      'Cloudflare',
      'SMTP2GO',
    ],
    projects: [
      {
        name: 'Kinetus BioLabs',
        summary:
          'Custom full-stack e-commerce platform with storefront, catalogue, checkout, admin and batch COA docs.',
      },
      {
        name: 'Orca Studio Site',
        summary: 'Agency site with a project calculator and portfolio.',
      },
    ],
  },
  {
    title: 'Technical & Support Specialist',
    company: 'Shopify, Remote',
    description:
      'In the platform every day debugging storefront rendering bugs, Liquid theme conflicts, Storefront and Admin GraphQL API errors, webhook failures and payment gateway integrations for high-volume merchants. I also build internal tools. I engineered "Smiley" which is a React + BigQuery analytics dashboard now used daily by multiple internal teams. I also shipped two Hack Days projects and one of them was rolled out to the whole advisor team.',
    period: 'Jul 2025 – Present',
    technologies: [
      'React',
      'BigQuery',
      'GraphQL',
      'Liquid',
      'Webhooks',
      'Claude Code',
      'Internal Tooling',
    ],
    projects: [
      {
        name: '"Smiley" Analytics Dashboard',
        summary:
          'React dashboard on BigQuery + Google Sheets showing real-time resolution metrics, adopted daily by multiple teams.',
      },
      {
        name: 'AI Advisor Swarm',
        summary:
          'Hack Days agent deployed team-wide. It drafts replies, surfaces account history and pulls Help Center articles live.',
      },
      {
        name: 'Admin Dark Mode',
        summary: 'Hack Days theme toggle adopted across the team.',
      },
    ],
  },
  {
    title: 'Founder & Shopify Developer',
    company: 'Furtraits, Remote',
    description:
      'My own direct-to-consumer brand. I designed, built and launched a custom pet portrait store on Shopify with a custom photo upload flow, checkout UX and automated fulfillment pipelines.',
    period: '2026',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'Online Store 2.0'],
    projects: [],
  },
  {
    title: 'Full-Stack Web Developer',
    company: 'Hodder Construction, Kamloops BC',
    description:
      'Sole developer owning the full SDLC from requirements to Linux deployment. I built an internal workforce platform, e-commerce and inventory systems, REST APIs and automated backup and PDF pipelines. I also refactored legacy sites into modular React + Tailwind components which cut average page load times by 40%.',
    period: 'Jul 2024 – Jul 2025',
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'MongoDB',
      'Stripe',
      'Tailwind CSS',
      'DigitalOcean',
    ],
    projects: [
      {
        name: 'Employee Portal',
        summary:
          'React + Node + PostgreSQL workforce platform with RBAC and PDF reporting.',
      },
      {
        name: 'EV Store',
        summary: 'Next.js + MongoDB + Stripe commerce for 500+ SKUs.',
      },
      {
        name: 'Rentals Kamloops',
        summary: 'Property listing platform with PDF forms.',
      },
      {
        name: 'Advanced Plumbing',
        summary: 'Next.js rebuild with SEO and secure forms.',
      },
    ],
  },
  {
    title: 'Web Developer Intern',
    company: 'Raven Reads, Kamloops BC',
    description:
      'Built reusable Liquid sections and custom JS/CSS components on Shopify Dawn, migrated 100+ SKUs with complex variant schemas and ran QA testing.',
    period: 'Feb 2023 – Sep 2023',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    projects: [],
  },
];

export const stackGroups = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Remix', 'Tailwind CSS', 'Sass'],
  },
  {
    label: 'Shopify & Commerce',
    items: [
      'Liquid / OS 2.0',
      'Storefront & Admin GraphQL',
      'Checkout UI Extensions',
      'Shopify Functions',
      'Custom Apps',
      'Webhooks',
      'Metafields',
      'Stripe',
    ],
  },
  {
    label: 'Backend & Data',
    items: [
      'Node.js',
      'Express',
      'NestJS',
      'Python',
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'BigQuery',
    ],
  },
  {
    label: 'Infra & Tooling',
    items: [
      'DigitalOcean (Linux)',
      'AWS',
      'Vercel',
      'Cloudflare',
      'Docker',
      'CI/CD',
      'Claude Code',
      'Codex',
    ],
  },
] as const;

export const workPrinciples = [
  {
    title: 'Async by default',
    body: "I've worked remotely for years and I write things down. Specs, PR descriptions, decision logs and Loom walkthroughs keep everyone in the loop across time zones.",
  },
  {
    title: 'Repo to production',
    body: 'I take work from the schema all the way to the UI and DNS. I run my own Linux servers, Cloudflare and email infrastructure so I see things through past "it works on my machine".',
  },
  {
    title: 'Commerce is my home turf',
    body: 'Liquid themes, GraphQL APIs, checkout and custom Next.js storefronts. I debug the Shopify platform daily and build on it with Orca.',
  },
  {
    title: 'AI-accelerated, not AI-dependent',
    body: 'I use Claude Code and Codex to move faster but I still read every line I ship and know why it is there.',
  },
] as const;

export const skillsData = [
  { icon: <Icons.html className="size-12" />, name: 'HTML' },
  { icon: <Icons.css className="size-12" />, name: 'CSS' },
  { icon: <Icons.tailwind className="size-12" />, name: 'Tailwind' },
  { icon: <Icons.javascript className="size-12" />, name: 'JavaScript' },
  { icon: <Icons.typescript className="size-12" />, name: 'TypeScript' },
  { icon: <Icons.react className="size-12" />, name: 'React' },
  { icon: <Icons.nextjs className="size-12" />, name: 'Next.js' },
  { icon: <Icons.nestjs className="size-12" />, name: 'NestJS' },
  { icon: <Icons.prisma className="size-12" />, name: 'Prisma' },
  { icon: <Icons.docker className="size-12" />, name: 'Docker' },
] as const;
