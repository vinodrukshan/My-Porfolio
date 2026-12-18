/**
 * Centralized Default Portfolio Data for VINOD RUKSHAN
 * Every field below is editable through admin.html and persisted via store.js.
 */

export const DEFAULT_PORTFOLIO_DATA = {
  version: 1,
  branding: {
    brandMark: 'VR.',
    brandFull: 'VINOD RUKSHAN',
    siteTagline: 'Creative Developer & UI/UX Designer',
    bgColor: '#070A11',
    secondaryColor: '#101827',
    accentColor: '#00D9FF',
    secondaryAccentColor: '#3478F6',
    primaryTextColor: '#FFFFFF',
    secondaryTextColor: '#A0AAB9',
  },

  profile: {
    name: 'VINOD RUKSHAN',
    title: 'Creative Developer | UI/UX Designer | Electronics & Computer Science Undergraduate',
    availabilityBadge: 'Open to Software, UI/UX & IoT Collaborations',
    heroIntro:
      'Crafting refined digital products, human-centered interfaces, and connected embedded systems—bridging aesthetic precision with real-world engineering.',
    aboutLead:
      'I am an Electronics and Computer Science undergraduate at the University of Kelaniya, focused on building products where thoughtful visual design meets reliable software and hardware engineering.',
    aboutBody:
      'From designing interactive web platforms and enterprise-ready queue systems to prototyping IoT safety hardware and visual brand identities, my work centers on clarity, utility, and craftsmanship. I co-founded QneX Web Solution to help businesses establish modern digital experiences, while continually exploring embedded intelligence, data analysis, and modern interface design.',
    journeyTitle: 'Where Hardware Thinking Meets Product Design',
    journeyBody:
      'My academic foundation in Electronics and Computer Science trains me to think across the entire stack—from microcontrollers, sensors, and circuit logic up through APIs, databases, and pixel-accurate UI/UX systems. Combined with practical banking, accounting, and freelance creative experience, I approach every project with both analytical rigor and visual sensitivity.',
    interests: [
      'Human-Centered UI/UX Architecture',
      'Full-Stack Web Engineering',
      'IoT & Smart Embedded Prototyping',
      'Design Systems & Editorial Typography',
      'Data Visualization & Operational Analytics',
      'Brand Identity & Digital Storytelling',
    ],
    // Leave empty until Vinod uploads his real photograph in the Admin Dashboard.
    // Never populate with a fake or AI-generated person.
    profileImage: '',
    profileImageAlt: 'Vinod Rukshan — Personal Portrait',
    cvFileName: 'Vinod_Rukshan_CV.html',
    cvDataUrl: '',
  },

  pageCopy: {
    homeProjectsTitle: 'Selected Works',
    homeProjectsSubtitle:
      'A curated showcase of web applications, IoT hardware prototypes, UI/UX systems, and visual design projects.',
    homeExperienceTitle: 'Experience & Milestones',
    homeExperienceSubtitle:
      'Leadership, banking operations, financial administration, and independent creative direction.',
    homeSkillsTitle: 'Core Capabilities',
    homeSkillsSubtitle:
      'Balanced fluency across software engineering, embedded hardware, and visual product design.',
    aboutPageTitle: 'Personal Profile & Background',
    aboutPageSubtitle:
      'Undergraduate engineer, creative technologist, and multidisciplinary designer.',
    projectsPageTitle: 'Project Portfolio',
    projectsPageSubtitle:
      'Case studies spanning full-stack software, smart embedded hardware, UI/UX interfaces, and graphic design.',
    experiencePageTitle: 'Professional Experience',
    experiencePageSubtitle:
      'Building real-world reliability across software entrepreneurship, banking, accounting, and design.',
    skillsPageTitle: 'Technical & Creative Skills',
    skillsPageSubtitle:
      'Tools, languages, hardware platforms, and design disciplines practiced across academic and client work.',
    servicesPageTitle: 'Services & Capabilities',
    servicesPageSubtitle:
      'End-to-end execution from interface concept and visual identity to deployed web systems and IoT prototypes.',
    contactPageTitle: 'Start a Conversation',
    contactPageSubtitle:
      'Available for product design, full-stack development, IoT prototyping, and creative collaborations.',
  },

  education: [
    {
      id: 'edu-uok',
      degree: 'BSc (Hons) in Electronics and Computer Science',
      institution: 'University of Kelaniya',
      period: 'Undergraduate — Present',
      location: 'Kelaniya, Sri Lanka',
      description:
        'Comprehensive interdisciplinary degree integrating computer science, software engineering, embedded microcontrollers, IoT systems, digital electronics, and analytical problem-solving.',
      highlights: [
        'Embedded Systems & IoT',
        'Software Architecture',
        'Data Structures & Algorithms',
        'Digital Electronics',
        'Data Analysis',
      ],
    },
  ],

  projects: [
    {
      id: 'hospital-queue-management-system',
      title: 'Hospital Queue Management System',
      category: 'Software & Web',
      date: '2026',
      featured: true,
      summary:
        'A multi-clinic digital triage, live queue orchestration, and waiting-room display platform designed to eliminate outpatient congestion.',
      description:
        'Designed and engineered a real-time clinical queue orchestration platform tailored for hospital outpatient departments. The system streamlines patient token issuance, priority triage routing, doctor consultation room displays, and live waiting-time visibility across multiple clinic counters.',
      challenge:
        'Outpatient clinics often suffer from overcrowded waiting areas, manual paper slips, lack of priority visibility, and zero real-time feedback for patients and administrative coordinators.',
      solution:
        'Architected role-separated interfaces for receptionists, clinicians, and public lobby monitors with instant state updates, structured patient flow tracking, and high-contrast accessible displays.',
      outcome:
        'Delivered a clean, responsive operational platform that reduces perceived wait anxiety, organizes multi-room clinical throughput, and provides clear queue analytics.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Supabase', 'UI/UX Design'],
      coverImage: './assets/images/projects/hospital-queue-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/hospital-queue-cover.svg',
          caption: 'Clinical Queue Orchestration & Live Counter Overview',
        },
        {
          url: './assets/images/projects/hospital-queue-screen-1.svg',
          caption: 'Waiting Room Public Token Display & Triage Status',
        },
        {
          url: './assets/images/projects/hospital-queue-screen-2.svg',
          caption: 'Department Throughput & Daily Patient Flow Analytics',
        },
      ],
      liveUrl: 'https://github.com/vinodrukshan',
      githubUrl: 'https://github.com/vinodrukshan',
    },
    {
      id: 'smart-helmet',
      title: 'Smart Helmet',
      category: 'IoT & Embedded',
      date: '2025',
      featured: true,
      summary:
        'An IoT-connected rider safety helmet featuring impact detection, alcohol interlock sensing, and automated GPS emergency alerts.',
      description:
        'Engineered an intelligent two-wheeler safety system integrating microcontroller-based sensor fusion inside a rider helmet. The unit verifies helmet wear and rider sobriety before ignition while continuously monitoring for sudden collision G-forces to dispatch live GPS coordinates.',
      challenge:
        'Delayed emergency response after motorcycle accidents and non-compliance with helmet safety laws significantly increase road fatality risks.',
      solution:
        'Combined accelerometer crash detection, MQ-3 alcohol sensing, helmet-buckle state verification, RF wireless link to the vehicle module, and GSM/GPS emergency SMS telemetry.',
      outcome:
        'Successfully demonstrated reliable ignition interlock validation and sub-second impact alert triggering in prototype field tests.',
      technologies: ['IoT', 'Embedded Systems', 'C / C++', 'Arduino / ESP32', 'GPS & GSM', 'Electronics'],
      coverImage: './assets/images/projects/smart-helmet-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/smart-helmet-cover.svg',
          caption: 'Smart Helmet Sensor Architecture & Telemetry Concept',
        },
        {
          url: './assets/images/projects/smart-helmet-screen-1.svg',
          caption: 'Hardware Block Diagram & Emergency GPS Alert Workflow',
        },
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/vinodrukshan',
    },
    {
      id: 'smart-blind-stick',
      title: 'Smart Blind Stick',
      category: 'IoT & Embedded',
      date: '2025',
      featured: true,
      summary:
        'An assistive electronic mobility cane using ultrasonic ranging, moisture sensing, and multi-modal haptic/audio alerts.',
      description:
        'Built a low-power assistive mobility device for visually impaired users that scans ahead at multiple angles for obstacles, staircases, and wet surfaces—translating distance measurements into intuitive vibration intensity and audio cues.',
      challenge:
        'Traditional white canes detect hazards only upon physical contact, leaving users vulnerable to elevated obstacles, puddles, and sudden drop-offs.',
      solution:
        'Integrated dual ultrasonic transducers, a ground-level water/moisture probe, microcontroller signal filtering, and a compact rechargeable power stage driving haptic motors and an acoustic buzzer.',
      outcome:
        'Achieved accurate obstacle detection up to 2 meters with ergonomic balance and clear tactile feedback tailored for indoor and outdoor navigation.',
      technologies: ['Electronics', 'Embedded Systems', 'Ultrasonic Sensors', 'C++', 'Hardware Prototyping'],
      coverImage: './assets/images/projects/smart-blind-stick-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/smart-blind-stick-cover.svg',
          caption: 'Assistive Cane Ultrasonic Detection & Haptic Feedback',
        },
        {
          url: './assets/images/projects/smart-blind-stick-screen-1.svg',
          caption: 'Dual-Zone Ranging & Water Hazard Detection Schematic',
        },
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/vinodrukshan',
    },
    {
      id: 'university-banking-system',
      title: 'University Banking System',
      category: 'Software & Web',
      date: '2025',
      featured: true,
      summary:
        'A structured campus banking and student ledger application built with object-oriented architecture, secure transactions, and audit trails.',
      description:
        'Developed a university financial management and student banking simulation platform supporting account creation, deposits, inter-account transfers, loan tracking, and role-based teller operations with persistent transaction logs.',
      challenge:
        'Modeling concurrent financial operations safely while preserving strict double-entry integrity, validation rules, and clear user feedback.',
      solution:
        'Implemented modular object-oriented services in Java paired with clean SQL schema design, input validation, atomic balance updates, and printable statement summaries.',
      outcome:
        'Produced a dependable, maintainable banking software system demonstrating strong software engineering patterns and financial domain accuracy.',
      technologies: ['Java', 'SQL', 'OOP Architecture', 'Data Analysis', 'UI Design'],
      coverImage: './assets/images/projects/university-banking-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/university-banking-cover.svg',
          caption: 'Campus Ledger & Student Account Architecture',
        },
        {
          url: './assets/images/projects/university-banking-screen-1.svg',
          caption: 'Teller Transfer Workflow & Transaction Audit Trail',
        },
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/vinodrukshan',
    },
    {
      id: 'buyticket-online-ticketing-website',
      title: 'BuyTicket Online Ticketing Website',
      category: 'Web & UI/UX',
      date: '2025',
      featured: true,
      summary:
        'A sleek event discovery and online ticket reservation web platform featuring interactive seat selection and fast digital checkout.',
      description:
        'Designed and built BuyTicket, a modern online event ticketing web experience allowing attendees to browse concerts, conferences, and campus events, compare ticket tiers, select seats interactively, and receive instant QR-coded e-tickets.',
      challenge:
        'Many regional event sites feel cluttered on mobile and create friction during seat selection and checkout.',
      solution:
        'Crafted a clean visual hierarchy with scannable event cards, a responsive interactive seat map, clear pricing breakdowns, and streamlined checkout steps.',
      outcome:
        'Created a conversion-focused e-ticketing interface balancing visual excitement for live events with frictionless booking usability.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design', 'Web Design'],
      coverImage: './assets/images/projects/buyticket-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/buyticket-cover.svg',
          caption: 'BuyTicket Event Discovery & Featured Pass Showcase',
        },
        {
          url: './assets/images/projects/buyticket-screen-1.svg',
          caption: 'Interactive Venue Tier Selection & Digital QR Pass',
        },
      ],
      liveUrl: 'https://github.com/vinodrukshan',
      githubUrl: 'https://github.com/vinodrukshan',
    },
    {
      id: 'graphic-design-projects',
      title: 'Graphic Design Projects',
      category: 'Graphic Design',
      date: '2024 – 2026',
      featured: false,
      summary:
        'A visual collection of brand identities, event key visuals, social media campaigns, and editorial print layouts.',
      description:
        'Curated creative direction and graphic design work produced for tech initiatives, commercial brands, and university events—encompassing logo systems, typography-led posters, product mockups, and cohesive digital marketing assets.',
      challenge:
        'Helping emerging brands and events stand out across crowded social feeds while keeping visual messaging immediately legible.',
      solution:
        'Applied Swiss-inspired grid discipline, high-contrast color direction, custom retouching in Adobe Photoshop, and scalable brand guidelines.',
      outcome:
        'Delivered cohesive visual campaigns that elevated brand recognition and audience engagement across print and digital channels.',
      technologies: ['Photoshop', 'Graphic Design', 'Brand Identity', 'Digital Marketing', 'Typography'],
      coverImage: './assets/images/projects/graphic-design-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/graphic-design-cover.svg',
          caption: 'Editorial Poster Direction & Brand Identity System',
        },
        {
          url: './assets/images/projects/graphic-design-screen-1.svg',
          caption: 'Campaign Social Visuals & Typography Grid Exploration',
        },
        {
          url: './assets/images/projects/graphic-design-screen-2.svg',
          caption: 'Logofolio & Monochrome Minimalist Marks',
        },
      ],
      liveUrl: '',
      githubUrl: '',
    },
    {
      id: 'ui-ux-design-projects',
      title: 'UI/UX Design Projects',
      category: 'Web & UI/UX',
      date: '2024 – 2026',
      featured: true,
      summary:
        'Product design case studies, interactive wireframes, mobile app flows, and scalable design systems crafted for modern web & mobile apps.',
      description:
        'A focused portfolio of user research, information architecture, design tokens, and high-fidelity interactive prototypes across fintech, e-commerce, healthcare, and SaaS dashboards.',
      challenge:
        'Translating complex multi-step workflows into calm, intuitive interfaces that feel effortless for first-time and power users alike.',
      solution:
        'Established modular component libraries, accessible contrast ratios, micro-interaction specifications, and responsive layout grids tested through iterative user walkthroughs.',
      outcome:
        'Accelerated developer handoff and improved task clarity across client web applications and mobile concepts.',
      technologies: ['UI/UX Design', 'Design Systems', 'Wireframing', 'Web Design', 'Prototyping'],
      coverImage: './assets/images/projects/uiux-design-cover.svg',
      screenshots: [
        {
          url: './assets/images/projects/uiux-design-cover.svg',
          caption: 'Design System Tokens, Component Specs & Responsive Frames',
        },
        {
          url: './assets/images/projects/uiux-design-screen-1.svg',
          caption: 'Mobile Fintech & Healthcare User Flow Wireframes',
        },
        {
          url: './assets/images/projects/uiux-design-screen-2.svg',
          caption: 'High-Fidelity Interactive Prototype & Micro-interaction Guide',
        },
      ],
      liveUrl: '',
      githubUrl: '',
    },
  ],

  experience: [
    {
      id: 'exp-qnex',
      role: 'Co-Founder',
      organization: 'QneX Web Solution',
      period: '2024 – Present',
      type: 'Entrepreneurship & Development',
      description:
        'Co-founded a digital web and creative studio delivering custom websites, UI/UX design systems, brand identity packages, and performance-focused web applications for growing businesses.',
      highlights: [
        'Lead UI/UX direction and frontend architecture across client launches',
        'Collaborate directly with clients from discovery to production deployment',
        'Combine web engineering with digital marketing and brand visuals',
      ],
    },
    {
      id: 'exp-ndb',
      role: 'Bank Trainee',
      organization: 'NDB Bank',
      period: '2023 – 2024',
      type: 'Banking & Operations',
      description:
        'Gained structured experience in retail banking operations, customer service workflows, compliance verification, and enterprise financial documentation at National Development Bank.',
      highlights: [
        'Supported front-office customer onboarding and digital banking inquiries',
        'Maintained high accuracy in transaction documentation and compliance checks',
        'Strengthened professional communication in a fast-paced financial environment',
      ],
    },
    {
      id: 'exp-alpha',
      role: 'Account Assistant',
      organization: 'Alpha Manpower',
      period: '2022 – 2023',
      type: 'Finance & Administration',
      description:
        'Managed day-to-day bookkeeping entries, invoice reconciliation, payroll support, and structured financial record keeping for workforce operations.',
      highlights: [
        'Prepared financial summaries, ledger updates, and expense reconciliations',
        'Streamlined spreadsheet reporting and administrative data accuracy',
        'Coordinated documentation between operations and finance teams',
      ],
    },
    {
      id: 'exp-creative',
      role: 'Freelance Designer & Creative Specialist',
      organization: 'Graphic Design and Creative Work',
      period: '2021 – Present',
      type: 'Creative Direction',
      description:
        'Delivered visual branding, Adobe Photoshop compositions, event promotional campaigns, and UI concepts for independent clients, startups, and university initiatives.',
      highlights: [
        'Designed cohesive visual identities, posters, and digital ad creatives',
        'Applied modern typography, color theory, and composition principles',
        'Built strong repeat client relationships through reliable creative delivery',
      ],
    },
  ],

  skills: {
    technical: [
      { id: 'sk-html', name: 'HTML', level: 95, note: 'Semantic HTML5 & Accessibility' },
      { id: 'sk-css', name: 'CSS', level: 94, note: 'Modern CSS3, Grid, Flexbox & Animations' },
      { id: 'sk-js', name: 'JavaScript', level: 90, note: 'ES6+, DOM, Async APIs & GSAP' },
      { id: 'sk-java', name: 'Java', level: 85, note: 'OOP, Desktop & Backend Systems' },
      { id: 'sk-python', name: 'Python', level: 84, note: 'Scripting, Automation & Data' },
      { id: 'sk-react', name: 'React', level: 86, note: 'Component Architecture & State' },
      { id: 'sk-elec', name: 'Electronics', level: 88, note: 'Circuit Design, Sensors & PCB Logic' },
      { id: 'sk-emb', name: 'Embedded Systems', level: 85, note: 'Microcontrollers, C/C++ & Firmware' },
      { id: 'sk-iot', name: 'IoT', level: 87, note: 'Connected Devices, Telemetry & Alerts' },
      { id: 'sk-data', name: 'Data Analysis', level: 82, note: 'Structured Insights & Visualization' },
    ],
    creative: [
      { id: 'sk-uiux', name: 'UI/UX Design', level: 94, note: 'User Flows, Wireframes & Design Systems' },
      { id: 'sk-ps', name: 'Photoshop', level: 92, note: 'Compositing, Retouching & Key Visuals' },
      { id: 'sk-gd', name: 'Graphic Design', level: 91, note: 'Brand Identity, Print & Social Media' },
      { id: 'sk-wd', name: 'Web Design', level: 93, note: 'Editorial Layouts & Responsive Craft' },
      { id: 'sk-dm', name: 'Digital Marketing', level: 83, note: 'Campaign Strategy & Visual Conversion' },
    ],
  },

  services: [
    {
      id: 'srv-web',
      number: '01',
      title: 'Full-Stack & Frontend Web Development',
      description:
        'Custom responsive websites, interactive web applications, and clean frontend architectures built with modern HTML5, CSS3, JavaScript, and React.',
      deliverables: ['Responsive Web Apps', 'Performance Optimization', 'Clean Semantic Code', 'API & Cloud Integration'],
    },
    {
      id: 'srv-uiux',
      number: '02',
      title: 'UI/UX Product & Web Design',
      description:
        'Human-centered interface design, wireframing, design systems, and high-contrast futuristic digital experiences tailored for clarity and conversion.',
      deliverables: ['User Flows & Wireframes', 'Design Systems', 'Interactive Prototypes', 'Usability Audits'],
    },
    {
      id: 'srv-iot',
      number: '03',
      title: 'IoT & Embedded Systems Prototyping',
      description:
        'Sensor-driven smart hardware prototypes combining microcontrollers, real-time telemetry, safety interlocks, and practical electronics engineering.',
      deliverables: ['Microcontroller Firmware', 'Sensor Integration', 'Hardware Proof-of-Concept', 'Telemetry Dashboards'],
    },
    {
      id: 'srv-brand',
      number: '04',
      title: 'Graphic Design & Visual Branding',
      description:
        'Cohesive brand identities, campaign posters, social media visuals, and Adobe Photoshop artwork built to communicate with unmistakable polish.',
      deliverables: ['Logo & Brand Systems', 'Campaign Key Visuals', 'Social Media Kits', 'Digital Marketing Assets'],
    },
  ],

  contact: {
    email: 'contact@vinodrukshan.dev',
    phone: '+94 77 000 0000',
    location: 'Kelaniya, Western Province, Sri Lanka',
    availability: 'Available for Freelance, Internships & Collaborations',
    responseNote: 'Typically responds within 24 hours.',
    socials: [
      { id: 'soc-github', label: 'GitHub', url: 'https://github.com/vinodrukshan', enabled: true },
      { id: 'soc-linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/vinodrukshan', enabled: true },
      { id: 'soc-behance', label: 'Behance', url: 'https://behance.net/vinodrukshan', enabled: true },
      { id: 'soc-instagram', label: 'Instagram', url: 'https://instagram.com/vinodrukshan', enabled: true },
      { id: 'soc-x', label: 'X / Twitter', url: 'https://x.com/vinodrukshan', enabled: false },
    ],
  },
};
