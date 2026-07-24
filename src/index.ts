import type { Core } from '@strapi/strapi';

// Collection-type seed data — mirrors the original hardcoded landing page content exactly.
const collectionSeeds: Record<string, any[]> = {
  'api::stat.stat': [
    { number: '$650B+', label: 'Projected Analytics Market by 2030', order: 0 },
    { number: '7 Months', label: '6m Core + 1m Live Project Phase', order: 1 },
    { number: '15+', label: 'Modern Industry Tools Covered', order: 2 },
    { number: '80%+', label: 'Organizations Relying on Advanced Analytics', order: 3 },
  ],

  'api::curriculum-module.curriculum-module': [
    {
      moduleNumber: 1,
      title: 'Core Data Foundations & Advanced Excel',
      durationLabel: 'Month 1',
      order: 0,
      topics: [
        'Data Analytics Introduction & Analytics Landscape',
        'Data Entry, Cleaning and Advanced Formatting Techniques',
        'Logical & Lookup Functions (VLOOKUP, XLOOKUP, INDEX-MATCH)',
        'Advanced Dashboards & KPI Performance Reporting in Excel',
        'AI-Assisted Excel Analytics (ChatGPT & Copilot Integration)',
        'Automation in Excel, Macros & Macros-enabled worksheets',
      ],
    },
    {
      moduleNumber: 2,
      title: 'SQL for Structured Data Management',
      durationLabel: 'Month 2',
      order: 1,
      topics: [
        'Introduction to Relational Databases & SQL Syntax',
        'Advanced Queries (Filtering, Pattern Matching, AND/OR Conditions)',
        'Aggregate Functions (SUM, AVG, COUNT, GROUP BY, HAVING)',
        'Joins & Subqueries (Inner, Left, Right, Full Outer, Nested Queries)',
        'Database Schema design, Constraints & Key Structures',
      ],
    },
    {
      moduleNumber: 3,
      title: 'Python programming & Mathematical Foundations',
      durationLabel: 'Month 3',
      order: 2,
      topics: [
        'Python Basics: Variables, Control Flow, Operators, Loops',
        'Data Structures: Lists, Tuples, Dictionaries, Sets',
        'Functions, File Handling, Exception Handling, Modules & Packages',
        'Statistics, Probability Distributions, and Data Interpretation',
      ],
    },
    {
      moduleNumber: 4,
      title: 'Data Manipulation, Libraries & Visualization',
      durationLabel: 'Month 4',
      order: 3,
      topics: [
        '<strong>Pandas:</strong> Data Manipulation, loading, manipulation, aggregation & Time Series',
        '<strong>NumPy:</strong> Array Operations, Multi-dimensional Arrays, Math Functions',
        '<strong>Matplotlib:</strong> Basic Charts, custom palettes, Advanced Visualization',
        'Web Scraping for Data Collection & Web Scraping practical applications',
      ],
    },
    {
      moduleNumber: 5,
      title: 'Business Intelligence: Power BI & Tableau',
      durationLabel: 'Month 5',
      order: 4,
      topics: [
        '<strong>Power BI:</strong> Query Editor (ETL), Data Modeling, DAX, Custom KPI Visuals',
        '<strong>Tableau:</strong> Connections, Filters/Parameters, Calculated Fields, Dashboard Storytelling',
        'Portfolio Building: Creating and linking real-time interactive dashboards',
      ],
    },
    {
      moduleNumber: 6,
      title: 'Machine Learning Fundamentals & Deployment',
      durationLabel: 'Month 6',
      order: 5,
      topics: [
        'Introduction to Machine Learning workflows and Data Preprocessing',
        'Supervised Learning - Linear Regression & Classification Algorithms',
        'Model Evaluation Metrics (Accuracy, Precision, Recall, F1-Score)',
        'Unsupervised Learning: Clustering (K-Means) & Ensemble Techniques',
        'Streamlit deployment, Git & GitHub (Portfolio architecture)',
        'Corporate-Ready Toolkits: SDLC overview, Jira Agile Basics, Workflow boards',
      ],
    },
    {
      moduleNumber: 7,
      title: '1-Month Hands-On Industry Project Phase',
      durationLabel: 'Month 7',
      order: 6,
      topics: [
        '<strong>3 Mini Visualization Projects:</strong> Dashboard building with Power BI, Tableau & Excel for real-world business cases.',
        '<strong>1 Major Machine Learning Project:</strong> End-to-end model creation, preprocessing, evaluation & stream deployment on cloud.',
        '<strong>Outcome Portfolio:</strong> Publishing your live deployed projects directly onto GitHub.',
      ],
    },
  ],

  'api::project-milestone.project-milestone': [
    {
      badgeLabel: 'Project 1',
      badgeColor: 'var(--accent)',
      title: 'Interactive Power BI Global Performance Dashboard',
      description: 'Clean massive unstructured customer sales dataset, model variables, design KPI trackers.',
      order: 0,
    },
    {
      badgeLabel: 'Project 2',
      badgeColor: 'var(--blue)',
      title: 'Tableau Interactive Product Sales Storyboard',
      description: 'Build cross-filtering datasets to analyze product conversion trends with parameter triggers.',
      order: 1,
    },
    {
      badgeLabel: 'Project 3',
      badgeColor: 'var(--green)',
      title: 'End-to-End Predictive Machine Learning System',
      description: 'Develop an ML model using Python (regression/classification), connect Streamlit & deploy to GitHub.',
      order: 2,
    },
  ],

  'api::highlight.highlight': [
    { icon: '🤖', iconBgColor: '#e3f2fd', title: 'AI + Analytics in One', description: "We don't just teach traditional analytics. We integrate AI & Machine Learning to make you fully future-ready for the 2026 workforce.", order: 0 },
    { icon: '💻', iconBgColor: '#e8f5e9', title: '100% Practical Learning', description: 'Learn by solving actual business datasets, real case studies, and building functional analytical models. Zero pure-theory blocks.', order: 1 },
    { icon: '🛠', iconBgColor: '#fff3e0', title: '1-Month Dedicated Project Phase', description: 'Work on 3 mini visualization projects and 1 major individual Machine Learning deployment model. Publish your work to GitHub!', order: 2 },
    { icon: '💼', iconBgColor: '#fce4ec', title: 'Corporate-Ready Methodology', description: 'Master project management toolchains like SDLC phases, JIRA workflows, Business Requirements Documents (BRD), and FRD layouts.', order: 3 },
    { icon: '📊', iconBgColor: '#f3e5f5', title: 'Excel + ChatGPT Integration', description: 'Learn next-generation analytical hacks. See how to supercharge spreadsheet modeling using ChatGPT & Microsoft Copilot.', order: 4 },
    { icon: '🚀', iconBgColor: '#e0f7fa', title: 'Professional Placement Support', description: 'Build an ATS-optimized resume, perfect your LinkedIn profile, create a polished GitHub portfolio, and practice with 1:1 mock interviews.', order: 5 },
  ],

  'api::tool.tool': [
    { emoji: '📊', name: 'Advanced Excel', description: 'VLOOKUP, Pivot tables, Automations & AI Assisted Modeling', order: 0 },
    { emoji: '📈', name: 'Power BI', description: 'DAX expressions, Power Query transformations, Interactive Dashboards', order: 1 },
    { emoji: '🎨', name: 'Tableau', description: 'Advanced Storytelling with Data, Visual Analytics & Custom Parameter Filters', order: 2 },
    { emoji: '🐍', name: 'Python', description: 'Data Structures, Operators, File Handling, OOP Principles', order: 3 },
    { emoji: '🗄️', name: 'SQL', description: 'Filtering, Aggregate Queries, Joins, sub-queries & schema structures', order: 4 },
    { emoji: '🤖', name: 'AI-ML Libraries', description: 'Regression models, Classification engines, Preprocessing workflows', order: 5 },
    { emoji: '📈', name: 'Pandas & NumPy', description: 'Handling missing data values, aggregations, and array manipulations', order: 6 },
    { emoji: '🐙', name: 'Git & GitHub', description: 'Portfolio hosting, code push, Version control deployments', order: 7 },
    { emoji: '⚡', name: 'Streamlit', description: 'Rapid web deployment of Machine Learning predictive projects', order: 8 },
    { emoji: '📋', name: 'Jira Core', description: 'Agile ticket flows, sprint management & corporate workflows', order: 9 },
    { emoji: '🕸️', name: 'Web Scraping', description: 'Automate online dataset harvesting directly for data pipelines', order: 10 },
    { emoji: '💡', name: 'ChatGPT & Copilot', description: 'Using AI prompts to accelerate data cleaning & script debugging', order: 11 },
  ],

  'api::career.career': [
    { icon: '📊', title: 'Data Analyst', description: 'Transform raw records into actionable insights using Power BI, SQL, & Python.', salaryRange: '₹3.5 – 6 LPA', order: 0 },
    { icon: '🔍', title: 'Business Analyst', description: 'Define product metrics, analyze business targets, and coordinate data streams.', salaryRange: '₹4 – 7 LPA', order: 1 },
    { icon: '📋', title: 'MIS Analyst / Executive', description: 'Generate high-priority executive reports, dashboard indices, and KPI charts.', salaryRange: '₹3 – 5.5 LPA', order: 2 },
    { icon: '⚡', title: 'Junior ML Analyst', description: 'Design basic prediction algorithms, clean datasets, and train data classifiers.', salaryRange: '₹4.5 – 8 LPA', order: 3 },
    { icon: '🛠', title: 'Power BI / Tableau Dev', description: 'Become a specialized visualization expert constructing robust, interactive custom dashboards.', salaryRange: '₹4 – 7.5 LPA', order: 4 },
    { icon: '💼', title: 'Operations Analyst', description: 'Assess team conversions, optimize logistical workflows, and forecast demand metrics.', salaryRange: '₹3.5 – 6 LPA', order: 5 },
  ],

  'api::recruiter.recruiter': [
    { name: 'Deloitte', order: 0 },
    { name: 'KPMG', order: 1 },
    { name: 'EY', order: 2 },
    { name: 'Infosys BPM', order: 3 },
    { name: 'TCS', order: 4 },
    { name: 'UST Global', order: 5 },
    { name: 'IBS Group', order: 6 },
    { name: 'Federal Bank', order: 7 },
    { name: 'HDFC Bank', order: 8 },
    { name: 'Gulf Operations', order: 9 },
  ],

  'api::testimonial.testimonial': [
    {
      name: 'Arjun Rajan',
      role: 'Business Analyst | Kochi | ₹4.8 LPA',
      avatarInitials: 'AR',
      rating: 5,
      review: "I graduated in B.Sc. but didn't know coding. Finprov's modular Python & SQL curriculum was incredibly structured. I built my end-to-end ML model and deployed it via Streamlit. This portfolio got me hired as a Business Analyst in Kochi!",
      order: 0,
    },
    {
      name: 'Priya Menon',
      role: 'Data Visualization Dev | Trivandrum | ₹5.2 LPA',
      avatarInitials: 'PM',
      rating: 5,
      review: 'The combination of Power BI, Tableau, and JIRA workflows is exactly what recruiters want. Interviewers were completely impressed that I understood real corporate release patterns using SDLC and Git. Exceptional placement support from Finprov!',
      order: 1,
    },
    {
      name: 'Sreejith Kumar',
      role: 'MIS Specialist | Bengaluru | ₹4.5 LPA',
      avatarInitials: 'SK',
      rating: 5,
      review: 'I was stuck in a low-paying administrative job for years. This 7-month program completely turned my skills around. Learning how to leverage ChatGPT with SQL and Excel made my workflow extremely fast. Now working as an MIS Analyst in Bengaluru.',
      order: 2,
    },
  ],

  'api::cta-strip.cta-strip': [
    {
      heading: 'Ready to Transform Your Career?',
      subtext: 'Learn Data Analytics & AI directly from experts in Malayalam or English.',
      button1Text: 'Apply Now — Free Counselling',
      button2Text: '💬 Chat on WhatsApp',
      backgroundVariant: 'navy-blue',
      order: 0,
    },
    {
      heading: 'Accelerate Your Analytical Execution',
      subtext: 'Our practical learning curve is designed so beginners can confidently code and build ML models',
      button1Text: '📄 Download Detailed Syllabus',
      button2Text: '💬 WhatsApp Admissions Team',
      backgroundVariant: 'blue-navy',
      order: 1,
    },
  ],
};

// Single-type seed data
const singleTypeSeeds: Record<string, any> = {
  'api::global-setting.global-setting': {
    whatsappNumber: '918943644444',
    whatsappMessage: 'Hi, I saw your ad on Google. Please share the details of your Data Analytics course.',
    phoneNumber: '+91 89436 44444',
    websiteUrl: 'https://finprov.com',
    footerTagline: "Kerala's Leading Data Analytics & AI Training Institute",
    copyrightText: '© 2026 Finprov Learning. All rights reserved. | Bengaluru | Kochi | Trivandrum | Kozhikode | Online',
  },

  'api::topbar.topbar': {
    announcementText: 'Advanced Data Analytics & AI Program | Batch Filling Fast!',
    highlightWord: 'Industry-Validated',
    countdownHours: 23,
    countdownMinutes: 47,
    countdownSeconds: 32,
  },

  'api::urgency-bar.urgency-bar': {
    messageText: "⚡ Only 12 seats left in the upcoming batch — Interactive AI-ML analytics modules starting soon. Don't miss out!",
  },

  'api::hero.hero': {
    badgeText: 'Most Comprehensive Data Analytics & AI Program',
    headingLine1: 'Decode Your Future.',
    headingHighlight1: 'Data Analytics',
    headingLine2: 'Supercharged with',
    headingHighlight2: 'AI & ML',
    subtitle: 'Go from absolute beginner to corporate-ready Analyst in 7 Months. Master Excel, SQL, Python, Power BI, Tableau, and Machine Learning. Get hired in high-paying global opportunities.',
    tags: [
      { icon: '⏱', label: '7 Months (6m Core + 1m Projects)' },
      { icon: '📍', label: 'Bengaluru | Kerala | Online' },
      { icon: '🎓', label: 'Industry Certifications (NSDC Approved)' },
      { icon: '🤝', label: '100% Placement Support' },
      { icon: '💬', label: 'Malayalam & English Support' },
    ],
    trustItems: [
      { icon: '🏆', label: '5000+ Students Trained' },
      { icon: '⭐', label: '4.8 Google Rating' },
      { icon: '🏢', label: '200+ Hiring Partners' },
    ],
    accreditationBadges: [
      { icon: '🎖', label: 'NSDC Approved Training Partner' },
      { icon: '✓', label: 'ISO 9001:2015 Certified' },
      { icon: '🌐', label: 'STED Council Authorized' },
    ],
  },

  'api::hero-form.hero-form': {
    formTitle: 'Get Free Career Consultation',
    formSubtitle: 'Our expert will call you within 30 minutes with a custom analytics roadmap',
    modeOptions: [
      'Online (Live Classes)',
      'Kochi Center (Offline)',
      'Trivandrum Center (Offline)',
      'Kozhikode Center (Offline)',
      'Bengaluru Center (Offline)',
    ],
    submitButtonText: '🎯 Get Counselling on WhatsApp →',
    noteText: '✅ Free Consultation • Fast WhatsApp Response',
  },

  'api::intro-section.intro-section': {
    label: 'THE 2026 EDGE',
    title: 'What is Data Analytics and the importance of AI-ML in 2026?',
    paragraph1: 'Data Analytics is the process of collecting, cleaning, analyzing, and interpreting data to generate meaningful insights for better decision-making. Organizations today produce massive amounts of data, but its real value lies in transforming it into actionable strategies that improve efficiency and profitability.',
    paragraph2: 'Using tools like Excel, SQL, Python, and Power BI, analysts identify trends and present insights through dashboards and reports. In 2026, the integration of AI and Machine Learning makes analytics even more powerful by enabling predictive and automated decision-making. Mastering AI-ML with Data Analytics ensures strong career growth in a rapidly evolving, data-driven global economy.',
    visualTitle: '📈 Explosive Market Growth',
    visualParagraph: 'The global data analytics market is projected to rise from $300+ billion in 2023 to over $650+ billion by 2030, growing at a CAGR of 13-15% annually.',
    visualBullets: [
      { icon: '⚡', label: 'AI-ML has accelerated adoption across retail, healthcare, finance & tech' },
      { icon: '⚡', label: 'Over 80% of global organizations rely on advanced predictive strategies' },
      { icon: '⚡', label: 'High scarcity of analysts who understand Python, Streamlit & automated ML models' },
    ],
  },

  'api::target-audience.target-audience': {
    label: 'TARGET AUDIENCE',
    title: 'Who is this Program Designed For?',
    audienceItems: [
      { title: 'Fresh Graduates', description: 'Kickstart your career directly in Data Analytics, Business Intelligence, or automated AI roles with no prior technical background.' },
      { title: 'Working Professionals', description: 'Upskill yourself, break away from stagnant salary caps, and transition into high-growth data operations.' },
      { title: 'Career Switchers', description: 'Engineered specially for non-technical backgrounds, with clear progressive roadmaps for a seamless shift into data careers.' },
      { title: 'MIS, Marketing, & Operations Leaders', description: 'Enhance your functional execution by backing up operations with highly accurate predictive strategies.' },
    ],
    salaryTiers: [
      { title: 'Average Salary (Freshers/Entry Level)', amount: '₹3.6 – 6 LPA', range: 'Junior Analysts, Visualisation Analysts, MIS Specialists' },
      { title: 'Mid-Level Positions (2-4 Years Exp)', amount: '₹6.5 – 12 LPA', range: 'Data Engineers, Business Intelligence Architects, Machine Learning Engineers' },
    ],
  },

  'api::final-cta.final-cta': {
    badgeText: '🎓 ADMISSIONS OPEN — JUNE 2026 BATCH',
    heading: 'Future-Proof Your Career in',
    headingHighlight: 'Data Analytics & AI',
    subtitle: 'Talk to our experts in 30 minutes and get your custom learning roadmap',
    formTitle: 'Book Your Free Counselling Session',
    formSubtitle: 'Our team will guide you on mode selection, schedules, and job assistance',
    locationOptions: ['Kochi (Offline)', 'Trivandrum (Offline)', 'Kozhikode (Offline)', 'Bengaluru (Offline)', 'Online (Live)'],
    submitButtonText: '🚀 Book Free Counselling on WhatsApp',
    noteText: '✅ 100% Free Consultation • Fast WhatsApp Response • NSDC Certified Institute',
  },

  'api::exit-popup.exit-popup': {
    badgeText: "⚡ WAIT! Don't Leave Yet",
    heading: 'Get up to 10% OFF',
    description: 'Unlock a special discount on your Data Analytics course tuition fees. Submit your details now and our admission advisors will confirm your eligibility within 30 minutes.',
    noteText: '✅ Limited offer • Only for early bird registrations',
  },
};

async function seedCollectionTypes(strapi: Core.Strapi) {
  for (const [uid, entries] of Object.entries(collectionSeeds)) {
    const existing = await strapi.documents(uid as any).findMany({ limit: 1 });
    if (existing.length > 0) continue;

    for (const data of entries) {
      const doc = await strapi.documents(uid as any).create({ data });
      await strapi.documents(uid as any).publish({ documentId: doc.documentId });
    }
    strapi.log.info(`[seed] Created ${entries.length} entries for ${uid}`);
  }
}

async function seedSingleTypes(strapi: Core.Strapi) {
  for (const [uid, data] of Object.entries(singleTypeSeeds)) {
    const existing = await strapi.documents(uid as any).findFirst();
    if (existing) continue;

    const doc = await strapi.documents(uid as any).create({ data });
    await strapi.documents(uid as any).publish({ documentId: doc.documentId });
    strapi.log.info(`[seed] Created single type entry for ${uid}`);
  }
}

async function setPublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  const targets: { uid: string; actions: string[] }[] = [
    ...Object.keys(collectionSeeds).map((uid) => ({ uid, actions: ['find', 'findOne'] })),
    { uid: 'api::faq.faq', actions: ['find', 'findOne'] },
    ...Object.keys(singleTypeSeeds).map((uid) => ({ uid, actions: ['find'] })),
  ];

  for (const { uid, actions } of targets) {
    for (const action of actions) {
      const actionId = `${uid}.${action}`;
      const existingPerm = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action: actionId, role: publicRole.id } });

      if (!existingPerm) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { action: actionId, role: publicRole.id },
        });
        strapi.log.info(`[seed] Granted public permission: ${actionId}`);
      }
    }
  }
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await seedCollectionTypes(strapi);
    await seedSingleTypes(strapi);
    await setPublicPermissions(strapi);
  },
};
