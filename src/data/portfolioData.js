/**
 * Core portfolio data — raw, verified details without filler copy.
 */
export const PROFILE_CONFIG = {
  fullName: 'Saravana Muthu S',
  brandHandle: 'SARAVANA MUTHU S',
  roleTitle: 'Full Stack Python Developer',
  location: 'Dubai, UAE',
  availability: 'Open to Entry-Level IT Roles · Dubai, UAE',
  email: 'stsaravana01@gmail.com',
  phoneDisplay: '+971 56 730 8041',
  phoneHref: 'tel:+971567308041',
  githubUrl: 'https://github.com/stsaravana07-cmyk',
  linkedinUrl: 'https://www.linkedin.com/in/saravana-muthu-s-827891451/',
  resumeFilePath: '/Saravana_Muthu_S_Resume.pdf',
  resumeDownloadName: 'Saravana_Muthu_S_Resume.pdf',
};

export const HERO_CONTENT = {
  headlineLine1: 'Building Digital Experiences',
  headlineLine2: 'Through Code & Creativity.',
  supportingText:
    'Full Stack Python Developer passionate about creating responsive web applications, intuitive user interfaces, and practical digital solutions.',
};

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a B.Sc. Computer Science graduate with practical training in Full Stack Python Development. I have hands-on experience working with Python, Django, MySQL, HTML, CSS, JavaScript, and Bootstrap.',
    'During my internship, I gained experience in responsive web development, frontend customization, Django template integration, and website improvements. I enjoy building user-friendly applications and continuously improving my technical skills.',
  ],
  highlights: [
    {
      index: '01',
      title: 'Computer Science Graduate',
      meta: 'B.Sc. Computer Science · Kamaraj College (2024)',
    },
    {
      index: '02',
      title: 'Full Stack Python Training',
      meta: 'Python, Django, MySQL, HTML5, CSS3 & JavaScript',
    },
    {
      index: '03',
      title: 'Web Development Internship',
      meta: 'Postulate Info Tech Pvt Ltd · Aug 2023 – Feb 2024',
    },
    {
      index: '04',
      title: 'Project Development Experience',
      meta: 'E-commerce Storefronts, Django Templates & CRUD Apps',
    },
  ],
};

export const SKILL_CATEGORIES = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'Other',
];

export const SKILLS_LIST = [
  { name: 'Python', category: 'Programming', iconKey: 'python' },
  { name: 'JavaScript', category: 'Programming', iconKey: 'javascript' },
  { name: 'HTML5', category: 'Frontend', iconKey: 'html5' },
  { name: 'CSS3', category: 'Frontend', iconKey: 'css3' },
  { name: 'Bootstrap', category: 'Frontend', iconKey: 'bootstrap' },
  { name: 'Django', category: 'Backend', iconKey: 'django' },
  { name: 'MySQL', category: 'Database', iconKey: 'mysql' },
  { name: 'Git', category: 'Tools', iconKey: 'git' },
  { name: 'GitHub', category: 'Tools', iconKey: 'github' },
  { name: 'Visual Studio Code', category: 'Tools', iconKey: 'vscode' },
  { name: 'MS Excel', category: 'Other', iconKey: 'excel' },
  { name: 'AI Tools', category: 'Other', iconKey: 'ai' },
];

export const EXPERIENCE_LIST = [
  {
    id: 'postulate-intern',
    company: 'Postulate Info Tech Pvt Ltd',
    position: 'Web Development Intern',
    duration: 'August 2023 – February 2024',
    location: 'Thoothukudi, India',
    responsibilities: [
      'Developed and customized responsive webpages using HTML, CSS, JavaScript, and Django.',
      'Assisted with frontend enhancements and UI redesigns based on client requirements.',
      'Supported website updates and banner management in collaboration with the development team.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Django'],
  },
];

export const PROJECTS_LIST = [
  {
    id: 'vaultx-store',
    index: '01',
    name: 'VaultX – Full Stack Merchandise Store',
    category: 'Personal Project',
    typeKey: 'personal',
    summary:
      'Full-stack e-commerce web application built with Python, Django, MySQL, HTML, CSS, and JavaScript featuring authentication, catalog filtering, cart, orders, and CRUD product management.',
    architectureFlow: ['User Auth', 'Product Catalog', 'Category Filter', 'Shopping Cart', 'Order Management', 'MySQL CRUD'],
    stack: ['Python', 'Django', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    features: [
      'User Authentication',
      'Product Catalog & Category Filtering',
      'Shopping Cart & Order Management',
      'CRUD Operations with MySQL Database Integration',
      'Responsive Desktop & Mobile Interface',
    ],
    githubUrl: 'https://github.com/stsaravana07-cmyk/VaultX-store',
    liveDemoUrl: null,
  },
  {
    id: 'everblue-india',
    index: '02',
    name: 'Everblue India – Web Application',
    category: 'Internship Project',
    typeKey: 'internship',
    company: 'Postulate Info Tech Pvt Ltd',
    summary:
      'Client web application where I developed user profile interfaces, refined responsive layouts, and integrated frontend components with Django templates.',
    architectureFlow: ['HTML / CSS / JS', 'User Profile UI', 'Responsive Grid', 'Django Templates'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Django'],
    features: [
      'Developed and customized user profile interfaces',
      'Improved responsive layouts and website usability',
      'Integrated frontend components with Django templates',
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'quzone-ecommerce',
    index: '03',
    name: 'Quzone – E-commerce Web Application',
    category: 'Internship Project',
    typeKey: 'internship',
    company: 'Postulate Info Tech Pvt Ltd',
    summary:
      'E-commerce storefront featuring Bootstrap UI components, Lottie JSON Empty Cart and Order Success animations, and banner/content updates via the admin panel.',
    architectureFlow: ['HTML & Bootstrap UI', 'Empty Cart Lottie', 'Order Success Lottie', 'Admin Banner Updates'],
    stack: ['HTML5', 'CSS3', 'Bootstrap', 'Lottie JSON'],
    features: [
      'Frontend UI development using HTML and Bootstrap',
      'Empty Cart and Order Success animations using Lottie JSON',
      'Website banner and content updates through the admin panel',
      'Responsive improvements across mobile and desktop screens',
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const EDUCATION_LIST = [
  {
    id: 'bsc-cs',
    degree: 'B.Sc. Computer Science',
    institution: 'Kamaraj College',
    year: '2024',
    location: 'Thoothukudi, India',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary',
    institution: 'Karapettai Nadar Higher Secondary School',
    year: '2021',
    location: 'Thoothukudi, India',
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    institution: 'Karapettai Nadar Higher Secondary School',
    year: '2019',
    location: 'Thoothukudi, India',
  },
];

export const CERTIFICATES_LIST = [
  {
    id: 'cert-python-stack',
    title: 'Full Stack Web Development – Python Stack',
    issuer: 'Postulate',
    program: null,
    organization: 'Postulate Info Tech Pvt Ltd',
    issueDate: '20 July 2026',
    certificateId: '5339',
    achievement: 'First Class with Distinction',
    category: 'Full Stack',
    previewImage: '/certificates/full-stack-web-development-python.jpg',
    pdfUrl: '/certificates/full-stack-web-development-python.pdf',
    skills: ['Python', 'Django', 'Full Stack', 'Web Development'],
  },
  {
    id: 'cert-cloud',
    title: 'Foundation on Cloud',
    issuer: 'Edunet Foundation',
    program: 'Naan Mudhalvan Scheme',
    organization: 'Tamil Nadu Skill Development Corporation',
    conductedBy: 'Edunet IBM SkillsBuild',
    issueDate: '15 July 2025',
    certificateId: 'NMO2324AMSU22882788877',
    achievement: null,
    category: 'Cloud Computing',
    previewImage: '/certificates/foundation-on-cloud.jpg',
    pdfUrl: '/certificates/foundation-on-cloud.pdf',
    skills: ['Cloud Computing', 'IBM SkillsBuild', 'Cloud Infrastructure'],
  },
  {
    id: 'cert-sql',
    title: 'Introduction to SQL',
    issuer: 'Simplilearn SkillUp',
    program: null,
    organization: 'Simplilearn',
    issueDate: '11 July 2025',
    certificateId: '8609544',
    achievement: null,
    category: 'Database',
    previewImage: '/certificates/introduction-to-sql.png',
    pdfUrl: '/certificates/introduction-to-sql.pdf',
    skills: ['SQL', 'Relational Databases', 'Queries'],
  },
  {
    id: 'cert-github',
    title: 'GitHub Basics',
    issuer: 'Simplilearn SkillUp',
    program: null,
    organization: 'Simplilearn',
    issueDate: '12 July 2025',
    certificateId: '8611972',
    achievement: null,
    category: 'Version Control',
    previewImage: '/certificates/github-basics.png',
    pdfUrl: '/certificates/github-basics.pdf',
    skills: ['Git', 'GitHub', 'Version Control'],
  },
  {
    id: 'cert-ms-office',
    title: 'Microsoft Office Fundamentals',
    issuer: 'Microsoft',
    program: 'Naan Mudhalvan Scheme',
    organization: 'Tamil Nadu Skill Development Corporation',
    issueDate: '29 May 2025',
    certificateId: 'NME2223AMSU22272788877',
    achievement: null,
    category: 'Productivity',
    previewImage: '/certificates/microsoft-office-fundamentals.jpg',
    pdfUrl: '/certificates/microsoft-office-fundamentals.pdf',
    skills: ['MS Office', 'Productivity', 'Documentation'],
  },
];
