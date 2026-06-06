export interface EducationItem {
  stage: string;
  institution: string;
  specialization: string;
  duration: string;
  performance: string;
  description: string;
}

export interface SkillItem {
  name: string;
  level: number; // percentage 0-100
  category: 'Programming' | 'Web' | 'Database' | 'Core' | 'AI & ML' | 'Tools';
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  skills: string[];
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  grade?: string;
  badgeColor?: string;
  date?: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  category: 'Hackathon' | 'Technical' | 'Sports' | 'Social' | 'Academic';
  description: string;
}

export const EDUCATION_DATA: EducationItem[] = [
  {
    stage: 'SSC Board',
    institution: 'Bhashyam English Medium High School',
    specialization: 'Schooling',
    duration: 'Completed 2021',
    performance: '100%',
    description: 'Received top scores with a flawless 100% record in SSC board examinations. Set strong foundations in Mathematics and Science.'
  },
  {
    stage: 'Intermediate (11th & 12th)',
    institution: 'MCV Junior College',
    specialization: 'MPC (Maths, Physics, Chemistry)',
    duration: '2021 - 2023',
    performance: '98.6%',
    description: 'Secured high standing across Andhra Pradesh with 98.6% in intermediate board. Focus on analytical solving and logical reasoning.'
  },
  {
    stage: 'B.Tech Undergrad',
    institution: 'Madanapalle Institute of Technology & Science',
    specialization: 'CSE (Artificial Intelligence)',
    duration: '2023 - 2027',
    performance: 'Current CGPA: 9.52',
    description: 'Pursuing specialized undergraduate curriculum focusing on Machine Learning systems, Natural Language Processing, advanced algorithms, and data architectures.'
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  { name: 'Python', level: 95, category: 'Programming', description: 'Primary language. Vast experience with data structures, object-oriented logic, and AI libraries.' },
  { name: 'Java', level: 75, category: 'Programming', description: 'Intermediate knowledge. Object-oriented architecture, data structuring, and multithreading basics.' },
  
  // Web Development
  { name: 'HTML5', level: 90, category: 'Web', description: 'Semantic structures, responsive skeleton layouts.' },
  
  // Database / Concepts
  { name: 'MySQL', level: 85, category: 'Database', description: 'Writing efficient queries, joining data, index optimizations.' },
  { name: 'DBMS Concepts', level: 90, category: 'Database', description: 'Excellent foundation in ER diagrams, design Normalization, Weak entities, and database transactions.' },
  
  // Core Concepts
  { name: 'Data Structures (DSA)', level: 85, category: 'Core', description: 'Analysis of algorithms, trees, graphs, lists, stacks, and sorting efficiency.' },
  { name: 'OOP', level: 90, category: 'Core', description: 'Encapsulation, Polymorphism, Inheritance, Exception handling, and clean code principles.' },
  
  // AI & ML
  { name: 'Machine Learning', level: 88, category: 'AI & ML', description: 'Regression, Classification models, and Evaluation metrics.' },
  { name: 'NLP', level: 85, category: 'AI & ML', description: 'Natural Language Processing, Text parsing, corpus tokenizing, and text representation models.' },
  { name: 'Scikit-Learn', level: 85, category: 'AI & ML', description: 'Supervised and unsupervised models, pipelines, feature extraction.' },
  { name: 'Pandas & NumPy', level: 90, category: 'AI & ML', description: 'Data wrangling, matrix manipulation, parsing datasets, structuring arrays.' },
  { name: 'NLTK', level: 82, category: 'AI & ML', description: 'Stemming, Lemmatization, corpus analysis, and vocabulary tokenizing.' },
  
  // Tools
  { name: 'VS Code & PyCharm', level: 90, category: 'Tools', description: 'Primary code environments for full development pipelines.' },
  { name: 'GitHub', level: 85, category: 'Tools', description: 'Version control, collaborative branches, and code management.' },
  { name: 'Jupyter Notebook', level: 90, category: 'Tools', description: 'Interactive environment for rapid ML prototyping and plotting.' }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'fake-news',
    title: 'Fake News Prediction Model',
    category: 'Machine Learning (NLP)',
    skills: ['Python', 'NLP', 'NLTK', 'Scikit-Learn', 'Pandas', 'NumPy'],
    description: 'A machine learning model developed and trained to analyze news headline texts and predict deceptive, malicious, or counterfeit narratives.',
    highlights: [
      'Engineered an NLP text processing pipeline for token parsing and cleaning.',
      'Trained TF-IDF (Term Frequency-Inverse Document Frequency) vectors and binary classifiers.',
      'Analyzed model precision metrics using Scikit-Learn to verify predictive accuracy.'
    ]
  },
  {
    id: 'banking-atm',
    title: 'Banking Management & ATM Terminal',
    category: 'Software Engineering',
    skills: ['Python', 'File Handling', 'Authentication', 'CRUD Operations'],
    description: 'An interactive console-simulation of automatic teller banking processes, showcasing fundamental software architecture patterns and transactional storage.',
    highlights: [
      'Built custom secure user registration, tokenized PIN matching, and session lifecycle controls.',
      'Implemented transactional file-handling mechanics to write, append, and audit ledger balances.',
      'Features mini statements, quick cash withdrawals, deposit ledger entries, and PIN resets.'
    ]
  },
  {
    id: 'expense-tracker',
    title: 'Personal Expense Analytics System',
    category: 'Data Engineering & GUI',
    skills: ['Python', 'Data Analytics', 'JSON Storage', 'Budget Math'],
    description: 'A comprehensive budget tracking utility enabling continuous fiscal auditing, categorization, and transaction charting.',
    highlights: [
      'Categorizes daily transactions with custom markers (Food, Study, Utilities).',
      'Calculates real-time financial summaries including total expenditure, budget ceilings, and savings thresholds.',
      'Constructs relative data streams for spending percentage and month-over-month summaries.'
    ]
  },
  {
    id: 'mini-ecommerce',
    title: 'Mini E-Commerce Order Processor',
    category: 'Software Architecture',
    skills: ['Python', 'Product Catalogs', 'Order Processing', 'Invoice Gen'],
    description: 'A highly functional product management and order computation engine mapping standard transactional schemas in retail.',
    highlights: [
      'Constructs dynamic arrays for product availability, price models, and discount rules.',
      'Processes virtual checkout carts with detailed tax additions and total currency math.',
      'Outputs detailed, printable client invoice structures with transaction identifiers.'
    ]
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    category: 'Artificial Intelligence',
    skills: ['Python', 'NLP Matching', 'Rule-based Engines', 'AI Integration'],
    description: 'Standard cognitive responsive layout matching user intent to smart conversational actions.',
    highlights: [
      'Tokenizes user input matching regular expressions to map custom conversational dialog queues.',
      'Incorporates feedback learning vectors to upgrade system behavior on unrecognized inputs.'
    ]
  },
  {
    id: 'school-management',
    title: 'School Management System',
    category: 'DBMS & Administration',
    skills: ['Python', 'MySQL', 'DBMS Structures', 'Data Records'],
    description: 'A complete administrative control system to catalog school grades, student enrollment, and course tables.',
    highlights: [
      'Establishes deep query schemas matching specific Student profiles with course schedules.',
      'Creates relative joins ensuring transactional consistency matching academic standards.'
    ]
  },
  {
    id: 'tambola-game',
    title: 'Tambola Game Engine & Generator',
    category: 'Logic & Computation',
    skills: ['Python', 'Grid Generation', 'Randomization', 'Array Algebra'],
    description: 'A digital model of the classic Indian Bingo (Tambola) with automated ticket builders and caller tracking.',
    highlights: [
      'Calculates valid randomized 9x3 grid matrices fulfilling classic cell layouts and column bounds.',
      'Ensures single call tracking verifying tickets in real-time.'
    ]
  },
  {
    id: 'contact-book',
    title: 'Book Management System',
    category: 'Algorithmic Indexing',
    skills: ['Python', 'Indexing', 'Search Algorithms', 'CRUD'],
    description: 'Ultra fast personal directories indexer providing quick partial-string matching and sorted address lists.',
    highlights: [
      'Leverages fast binary search algorithms on sorted arrays to retrieve directory profiles instantly.',
      'Supports nested details (Email, Phone, Alternate Tags).'
    ]
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: 'NPTEL German Language-I',
    issuer: 'Elite + Silver Category (Score: 76%)',
    date: 'Certified NPTEL',
    badgeColor: 'from-[#7B2FFF] to-[#00F5FF]'
  },
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services (AWS)',
    date: 'AWS Certified Coursework',
    badgeColor: 'from-[#00F5FF] to-[#00FF9D]'
  },
  {
    title: 'Digital 101 Course (Gold Category)',
    issuer: 'NASSCOM Sector Skills Council',
    date: 'Academic Milestone',
    badgeColor: 'from-[#00FF9D] to-[#7B2FFF]'
  },
  {
    title: 'Freedom with AI Masterclass',
    issuer: 'AI Skill Acceleration',
    date: 'Participation Certificate',
    badgeColor: 'from-[#7B2FFF] to-[#00FF9D]'
  },
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Completed Deloitte Data Analytics Job Simulation, gaining practical experience in data analysis and forensic technology.',
    date: 'Practical Experience',
    badgeColor: 'from-[#00FF9D] to-[#00F5FF]'
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'CodeCrafting 2K24 Participant',
    event: 'National Level Technical Fest (MITS)',
    category: 'Technical',
    description: 'Tested and proven algorithm writing speed, optimizing loops and handling exception cases with core structures.'
  },
  {
    title: 'Make-A-Thon Hackathon Competitor',
    event: 'AI Prototyping Hackathon',
    category: 'Hackathon',
    description: 'Rallied to create prototypes, structuring ER relations and applying Machine Learning models to real-world target metrics.'
  },
  {
    title: 'Food Distribution Initiative',
    event: 'Active Social Volunteer Work',
    category: 'Social',
    description: 'Organized and managed community meal grids, streamlining distribution routes to support families in need.'
  }
];
