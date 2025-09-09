






import type { Project, Freelancer, User, Bid, PortfolioItem, ClientReview, Experience, Education, Certification, Qualification, Reference, Client, ReviewFromFreelancer, Message, Conversation, Recruiter, CandidatePipelineEntry } from './types.js';

const mockPortfolio: PortfolioItem[] = [
  { id: 1, title: 'E-commerce Platform UI', imageUrl: 'https://picsum.photos/seed/portfolio1/400/300' },
  { id: 2, title: 'SaaS Dashboard Design', imageUrl: 'https://picsum.photos/seed/portfolio2/400/300' },
  { id: 3, title: 'Mobile App Wireframes', imageUrl: 'https://picsum.photos/seed/portfolio3/400/300' },
];

const mockReviews: ClientReview[] = [
  { id: 1, clientName: 'Client Carol', clientAvatar: 'https://picsum.photos/seed/carol/100/100', rating: 5, comment: 'Alice delivered exceptional work ahead of schedule. Her React skills are top-notch. Highly recommend!', date: '2 months ago' },
  { id: 2, clientName: 'Client Dave', clientAvatar: 'https://picsum.photos/seed/dave-client/100/100', rating: 4.8, comment: 'Working with Alice was a pleasure. She is a great communicator and a very talented developer.', date: '4 months ago' },
];

const mockExperience: Experience[] = [
    { title: 'Senior Frontend Developer', company: 'Tech Solutions Inc.', period: 'Jan 2020 - Present', description: 'Led the development of a large-scale single-page application using React, TypeScript, and GraphQL. Mentored junior developers and improved code quality across the team.' },
    { title: 'UI Engineer', company: 'Innovate Co.', period: 'Jun 2017 - Dec 2019', description: 'Developed and maintained component libraries, ensuring a consistent and accessible user experience across all digital products.' },
];

const mockEducation: Education[] = [
    { degree: 'Bachelor of Science in Computer Science', institution: 'State University', period: '2013 - 2017' }
];

const mockCertifications: Certification[] = [
    { name: 'Certified JavaScript Developer', issuer: 'FreeCodeCamp', year: 2019 },
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: 2021 },
];

const mockQualifications: Qualification[] = [
    { name: 'Expert in React & Redux' },
    { name: 'Proficient in UI/UX Principles' },
    { name: 'Advanced knowledge of Web Accessibility (WCAG)' },
];

const mockReferences: Reference[] = [
    { name: 'Jane Doe', relationship: 'Former Manager at Tech Solutions Inc.', comment: '"Alice is one of the most dedicated and skilled developers I have ever worked with. Her ability to solve complex problems is unparalleled."' }
];

export const MOCK_FREELANCERS: Freelancer[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    title: 'Senior React Developer',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Next.js', 'Jest'],
    rating: 4.9,
    reviews: 124,
    hourlyRate: 75,
    avatarUrl: 'https://picsum.photos/seed/alice/100/100',
    coverPhotoUrl: 'https://picsum.photos/seed/cover-alice/1200/400',
    country: { name: 'Canada', flag: '🇨🇦' },
    joinedDate: 'June 2021',
    localTime: '10:30 AM (GMT-4)',
    verifications: { identity: 'verified', payment: 'verified', phone: 'verified', email: 'unverified' },
    portfolio: mockPortfolio,
    clientReviews: mockReviews,
    experience: mockExperience,
    education: mockEducation,
    certifications: mockCertifications,
    qualifications: mockQualifications,
    references: mockReferences,
    isOnline: true,
    withdrawalsOnHold: false,
  },
  {
    id: 2,
    name: 'Bob Williams',
    title: 'UI/UX & Brand Designer',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
    rating: 5.0,
    reviews: 98,
    hourlyRate: 90,
    avatarUrl: 'https://picsum.photos/seed/bob/100/100',
    coverPhotoUrl: 'https://picsum.photos/seed/cover-bob/1200/400',
    country: { name: 'United Kingdom', flag: '🇬🇧' },
    joinedDate: 'March 2020',
    localTime: '03:30 PM (GMT+1)',
    verifications: { identity: 'verified', payment: 'verified', phone: 'verified', email: 'verified' },
    portfolio: [],
    clientReviews: [],
    experience: [],
    education: [],
    certifications: [],
    qualifications: [],
    references: [],
    isOnline: false,
    withdrawalsOnHold: false,
  },
  {
    id: 3,
    name: 'Charlie Brown',
    title: 'Full-Stack Python Developer',
    skills: ['Python', 'Django', 'Flask', 'PostgreSQL', 'AWS'],
    rating: 4.8,
    reviews: 75,
    hourlyRate: 65,
    avatarUrl: 'https://picsum.photos/seed/charlie/100/100',
    coverPhotoUrl: 'https://picsum.photos/seed/cover-charlie/1200/400',
    country: { name: 'Australia', flag: '🇦🇺' },
    joinedDate: 'August 2022',
    localTime: '01:30 AM (GMT+10)',
    verifications: { identity: 'verified', payment: 'unverified', phone: 'verified', email: 'verified' },
    portfolio: [],
    clientReviews: [],
    experience: [],
    education: [],
    certifications: [],
    qualifications: [],
    references: [],
    isOnline: true,
    withdrawalsOnHold: true,
  },
  {
    id: 4,
    name: 'Diana Prince',
    title: 'SEO & Content Strategist',
    skills: ['SEO', 'Content Marketing', 'Copywriting', 'Google Analytics'],
    rating: 4.9,
    reviews: 150,
    hourlyRate: 55,
    avatarUrl: 'https://picsum.photos/seed/diana/100/100',
    coverPhotoUrl: 'https://picsum.photos/seed/cover-diana/1200/400',
    country: { name: 'USA', flag: '🇺🇸' },
    joinedDate: 'January 2019',
    localTime: '07:30 AM (GMT-7)',
    verifications: { identity: 'pending', payment: 'verified', phone: 'unverified', email: 'verified' },
    portfolio: [],
    clientReviews: [],
    experience: [],
    education: [],
    certifications: [],
    qualifications: [],
    references: [],
    isOnline: false,
    withdrawalsOnHold: false,
  },
  {
    id: 5,
    name: 'Eve Adams',
    title: 'Data Scientist',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
    rating: 4.7,
    reviews: 3,
    hourlyRate: 110,
    avatarUrl: 'https://picsum.photos/seed/eve/100/100',
    coverPhotoUrl: 'https://picsum.photos/seed/cover-eve/1200/400',
    country: { name: 'Germany', flag: '🇩🇪' },
    joinedDate: 'July 2023',
    localTime: '04:30 PM (GMT+2)',
    verifications: { identity: 'pending', payment: 'unverified', phone: 'unverified', email: 'verified' },
    portfolio: [],
    clientReviews: [],
    experience: [],
    education: [],
    certifications: [],
    qualifications: [],
    references: [],
    isOnline: true,
    withdrawalsOnHold: false,
  }
];

export const MOCK_RECRUITERS: Recruiter[] = [
    {
        id: 201,
        name: 'Rebecca Hunt',
        company: 'TalentLink Inc.',
        specialties: ['Tech', 'Design', 'AI Services'],
        avatarUrl: 'https://picsum.photos/seed/rebecca/100/100',
        assignedClientIds: [101, 102],
        successfulHires: 42,
        avgTimeToHireDays: 18,
    },
];

const mockReviewsFromFreelancers: ReviewFromFreelancer[] = [
    { id: 1, freelancerName: 'Alice Johnson', freelancerAvatar: 'https://picsum.photos/seed/alice/100/100', rating: 5, comment: 'Carol is an amazing client. Clear communication and prompt payment. A pleasure to work with!', date: '3 weeks ago' },
    { id: 2, freelancerName: 'Bob Williams', freelancerAvatar: 'https://picsum.photos/seed/bob/100/100', rating: 4.5, comment: 'Great project, great client. Looking forward to future collaborations.', date: '1 month ago' },
];

export const MOCK_CLIENTS: Client[] = [
    {
        id: 101,
        name: 'Client Carol',
        companyName: 'Innovate Startups',
        tagline: 'Building the future, one project at a time.',
        avatarUrl: 'https://picsum.photos/seed/carol/100/100',
        country: { name: 'USA', flag: '🇺🇸' },
        city: 'New York',
        joinedDate: 'May 2022',
        verifications: { payment: 'verified', phone: 'verified', email: 'verified', identity: 'verified', deposit: 'verified', profileCompleted: 'verified' },
        projectsPosted: 12,
        totalSpent: 25000,
        avgRating: 4.9,
        reviewsFromFreelancers: mockReviewsFromFreelancers,
        about: 'Innovate Startups is a venture studio focused on launching and scaling disruptive tech companies. We partner with top-tier freelance talent to bring our ideas to life.',
        assignedRecruiterId: 201,
    },
    {
        id: 102,
        name: 'Client Dave',
        companyName: 'Creative Solutions LLC',
        tagline: 'Design-driven solutions for complex problems.',
        avatarUrl: 'https://picsum.photos/seed/dave-client/100/100',
        country: { name: 'Canada', flag: '🇨🇦' },
        city: 'Toronto',
        joinedDate: 'September 2021',
        verifications: { payment: 'verified', phone: 'unverified', email: 'verified', identity: 'unverified', deposit: 'verified', profileCompleted: 'unverified' },
        projectsPosted: 8,
        totalSpent: 18000,
        avgRating: 4.7,
        reviewsFromFreelancers: [],
        about: 'We are a boutique design agency that helps businesses build beautiful and functional websites and applications. We value collaboration and clear communication.',
        assignedRecruiterId: 201,
    }
];

export const MOCK_USERS: User[] = [
    ...MOCK_FREELANCERS.map(f => ({id: f.id, name: f.name, title: f.title, email: `${f.name.split(' ')[0].toLowerCase()}@dev.com`, password: 'password123', role: 'freelancer' as const, avatarUrl: f.avatarUrl})),
    {
        id: 101,
        name: 'Client Carol',
        email: 'carol@client.com',
        password: 'password123',
        role: 'client',
        avatarUrl: 'https://picsum.photos/seed/carol/100/100'
    },
    {
        id: 102,
        name: 'Client Dave',
        email: 'dave@client.com',
        password: 'password123',
        role: 'client',
        avatarUrl: 'https://picsum.photos/seed/dave-client/100/100'
    },
    {
        id: 201,
        name: 'Rebecca Hunt',
        email: 'rebecca@recruiter.com',
        password: 'password123',
        role: 'recruiter',
        avatarUrl: 'https://picsum.photos/seed/rebecca/100/100',
        title: 'Senior Tech Recruiter'
    },
    {
        id: 999,
        name: 'Admin User',
        email: 'admin@devlance.com',
        password: 'adminpassword',
        role: 'admin',
        avatarUrl: 'https://picsum.photos/seed/admin/100/100'
    }
];

const MOCK_BIDS: Bid[] = [
    { id: 1, freelancerId: 1, freelancerName: 'Alice Johnson', freelancerAvatar: MOCK_FREELANCERS[0].avatarUrl, amount: 750, proposal: 'I have extensive experience in Adobe Illustrator and branding. I can deliver a high-quality branding package within your timeline.', timestamp: '2 days ago'},
    { id: 2, freelancerId: 2, freelancerName: 'Bob Williams', freelancerAvatar: MOCK_FREELANCERS[1].avatarUrl, amount: 800, proposal: 'As a UI/UX specialist, I focus on creating memorable brands. I would love to help bring your startup\'s vision to life.', timestamp: '1 day ago'},
];

const MOCK_PROJECTS_STATIC: Project[] = [
  {
    id: 1,
    clientId: 101,
    title: 'E-commerce Website for a Local Boutique',
    description: 'Build a fully functional e-commerce website using Shopify or WooCommerce. The site should be mobile-responsive and include payment gateway integration.',
    budget: 1500,
    skills: ['Shopify', 'WooCommerce', 'PHP', 'CSS', 'Payment Integration'],
    bidCount: 0,
    bids: [],
    category: 'Web Development',
    type: 'fixed-price',
    status: 'In Progress',
    freelancerId: 1, // WORK IN PROGRESS FOR ALICE
    isFeatured: true,
    isUrgent: true,
    isRecruiter: true,
    recruiterStatus: 'Hired',
    postedAt: '3 hours ago',
  },
  {
    id: 2,
    clientId: 102,
    title: 'Mobile App for a Fitness Tracker',
    description: 'Develop a cross-platform mobile app (iOS and Android) for tracking daily fitness activities, calories, and sleep patterns. Needs to sync with common fitness bands.',
    budget: 3500,
    skills: ['React Native', 'Firebase', 'Bluetooth API', 'UI/UX Design'],
    bidCount: 1,
    bids: [ // OPEN PROJECT FOR ALICE
        { id: 3, freelancerId: 1, freelancerName: 'Alice Johnson', freelancerAvatar: 'https://picsum.photos/seed/alice/100/100', amount: 3400, proposal: 'Expert in React Native, ready to build your fitness app.', timestamp: '6 hours ago'}
    ],
    category: 'Mobile Development',
    type: 'fixed-price',
    status: 'Bidding',
    isSealed: true,
    isNDA: true,
    isRecruiter: true,
    recruiterStatus: 'Interviewing',
    postedAt: '1 day ago',
  },
  {
    id: 3,
    clientId: 101,
    title: 'Company Branding and Logo Design',
    description: 'Create a complete branding package for a new tech startup, including a logo, color palette, typography, and brand guidelines document.',
    budget: 800,
    skills: ['Adobe Illustrator', 'Logo Design', 'Branding', 'Graphic Design'],
    bidCount: 2,
    bids: MOCK_BIDS,
    category: 'Design & Creative',
    type: 'hourly',
    status: 'Completed',
    freelancerId: 1, // PAST PROJECT FOR ALICE
    hasIpAgreement: true,
    postedAt: '3 days ago',
  },
  {
    id: 4,
    clientId: 102,
    title: 'Content Writing for a Tech Blog',
    description: 'Write a series of 10 high-quality blog posts (1500 words each) about AI and Machine Learning trends. SEO optimization is a must.',
    budget: 1200,
    skills: ['Content Writing', 'SEO', 'Technical Writing', 'AI'],
    bidCount: 0,
    bids: [],
    category: 'Writing & Translation',
    type: 'fixed-price',
    status: 'In Review',
    freelancerId: 4,
    isRecruiter: true,
    recruiterStatus: 'Client Review',
    postedAt: '5 days ago',
  }
];

// --- DYNAMIC PROJECT GENERATION ---

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomSubset = <T,>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};
const getRandomInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;

const categoriesAndSkills: { [key: string]: { skills: string[], titleTemplates: string[], [key: string]: any } } = {
    'Web Development': {
        skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Node.js', 'Express', 'Django', 'Ruby on Rails', 'PHP', 'Laravel', 'WordPress', 'Shopify', 'Webflow', 'SQL', 'MongoDB', 'PostgreSQL', 'GraphQL', 'REST API'],
        titleTemplates: [
            'Build a {adj} {noun} Website with {tech}',
            'Develop a custom {noun} e-commerce platform',
            'Create a responsive landing page for {company}',
            'Backend development for a {noun} app using {tech}',
        ],
        nouns: ['SaaS', 'portfolio', 'blog', 'booking', 'social media'],
        adjectives: ['modern', 'scalable', 'fast-loading', 'interactive'],
        techs: ['React', 'Vue.js', 'Django', 'Shopify', 'WordPress'],
        companies: ['a tech startup', 'a local restaurant', 'a fitness brand']
    },
    'Mobile Development': {
        skills: ['Swift', 'Kotlin', 'Objective-C', 'Java', 'React Native', 'Flutter', 'Dart', 'SwiftUI', 'Jetpack Compose', 'Xamarin', 'Firebase'],
        titleTemplates: [
            'Develop an iOS/Android app for {purpose}',
            'Create a {tech}-based mobile app for {company}',
            'Build a cross-platform {noun} application',
        ],
        purposes: ['fitness tracking', 'food delivery', 'social networking', 'language learning'],
        techs: ['React Native', 'Flutter', 'Swift'],
        nouns: ['utility', 'game', 'e-learning'],
        companies: ['a health tech company', 'a gaming studio']
    },
    'Design & Creative': {
        skills: ['UI Design', 'UX Design', 'Graphic Design', 'Logo Design', 'Branding', 'Illustration', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe XD', 'Figma', 'Sketch', 'Video Editing', 'After Effects', '3D Modeling'],
        titleTemplates: [
            'Design a complete branding package for a {company}',
            'Create UI/UX mockups in {tech} for a new {noun}',
            'Produce an animated explainer video for our product',
            'Design a new company logo and style guide'
        ],
        companies: ['a startup', 'a podcast', 'an e-commerce store'],
        techs: ['Figma', 'Adobe XD'],
        nouns: ['mobile app', 'website']
    },
    'Writing & Translation': {
        skills: ['Content Writing', 'Copywriting', 'Technical Writing', 'Creative Writing', 'Translation', 'Proofreading', 'Editing', 'SEO Writing'],
        titleTemplates: [
            'Write SEO-optimized blog posts about {topic}',
            'Translate documents from {lang1} to {lang2}',
            'Create compelling copy for a new website',
            'Proofread and edit a {wordcount}-word manuscript'
        ],
        topics: ['AI', 'digital marketing', 'sustainable living'],
        lang1s: ['English', 'Spanish'],
        lang2s: ['French', 'German'],
        wordcounts: ['50,000', '100,000']
    },
    'Admin Support': {
        skills: ['Virtual Assistant', 'Data Entry', 'Microsoft Office', 'Google Suite', 'Project Management', 'Transcription', 'Email Management'],
        titleTemplates: [
            'Ongoing Virtual Assistant for a busy executive',
            'Data entry for a large dataset of products',
            'Transcribe {hour} hours of audio interviews'
        ],
        hours: ['10', '20']
    },
    'Customer Service': {
        skills: ['Customer Support', 'Live Chat Support', 'Zendesk', 'Intercom', 'Phone Support', 'Technical Support'],
        titleTemplates: [
            'Provide email and chat support for a {noun} platform',
            'Remote customer service agent needed for {timezone} timezone',
        ],
        nouns: ['SaaS', 'e-commerce'],
        timezones: ['EST', 'PST']
    },
    'Sales & Marketing': {
        skills: ['SEO', 'SEM', 'Social Media Marketing', 'Email Marketing', 'Content Marketing', 'Lead Generation', 'Google Analytics', 'Facebook Ads', 'Sales Funnels'],
        titleTemplates: [
            'Manage Social Media accounts for a {company}',
            'Create and manage a Google Ads campaign for {product}',
            'Develop an SEO strategy to increase organic traffic'
        ],
        companies: ['a fashion brand', 'a real estate agency'],
        products: ['a new app', 'an online course']
    },
    'Data Science & Analytics': {
        skills: ['Python', 'R', 'Machine Learning', 'Data Analysis', 'SQL', 'Pandas', 'NumPy', 'TensorFlow', 'PyTorch', 'Data Visualization', 'Tableau', 'Power BI'],
        titleTemplates: [
            'Build a machine learning model to predict {metric}',
            'Create an interactive dashboard in {tech} for sales data',
            'Perform data analysis on customer behavior data'
        ],
        metrics: ['customer churn', 'product sales'],
        techs: ['Tableau', 'Power BI']
    },
    'AI Services': {
        skills: ['LLM Development', 'Prompt Engineering', 'Generative AI', 'Computer Vision', 'NLP', 'AI Model Training', 'LangChain', 'OpenAI API'],
        titleTemplates: [
            'Fine-tune an LLM for a specific domain',
            'Develop a chatbot using {tech}',
            'Create a prompt engineering guide for our team'
        ],
        techs: ['the OpenAI API', 'LangChain']
    },
};

const clientIds = [101, 102];
const freelancerIds = [1, 2, 3, 4, 5];
const projectTypes: ('fixed-price' | 'hourly')[] = ['fixed-price', 'hourly'];
const statuses: Project['status'][] = ['Bidding', 'In Progress', 'In Review', 'Completed'];

const generateProject = (id: number): Project => {
    const categoryName = getRandomItem(Object.keys(categoriesAndSkills));
    const categoryData = categoriesAndSkills[categoryName];

    let title = getRandomItem(categoryData.titleTemplates);
    const replacements = ['adj', 'noun', 'tech', 'company', 'purpose', 'topic', 'lang1', 'lang2', 'wordcount', 'hour', 'timezone', 'product', 'metric'];
    
    for (const key of replacements) {
        if (title.includes(`{${key}}`) && categoryData[`${key}s`]) {
            title = title.replace(`{${key}}`, getRandomItem(categoryData[`${key}s`]));
        }
    }

    const description = `We are looking for a skilled freelancer to help us with: ${title}. The ideal candidate should have experience with the required skills and a strong portfolio. Please provide examples of your previous work in your proposal. This is an exciting opportunity to work with a growing team on an innovative project. We value clear communication and timely delivery. Key responsibilities include designing, developing, and deploying the solution.`;
    
    const skills = getRandomSubset(categoryData.skills, getRandomInt(3, 7));
    const status = getRandomItem(statuses);
    let freelancerId: number | undefined = undefined;
    if (status !== 'Bidding') {
        freelancerId = getRandomItem(freelancerIds);
    }
    const bidCount = (status === 'Bidding') ? getRandomInt(0, 15) : getRandomInt(5, 25);
    const postedAtHours = getRandomInt(1, 23);
    const postedAtDays = getRandomInt(2, 28);
    const postedAt = Math.random() < 0.3 ? `${postedAtHours} hours ago` : `${postedAtDays} days ago`;

    return {
        id,
        clientId: getRandomItem(clientIds),
        title,
        description,
        budget: getRandomInt(5, 200) * 50, // 250 to 10000
        skills,
        bidCount,
        bids: [], // Keep it simple, don't generate bids for mock data
        category: categoryName,
        type: getRandomItem(projectTypes),
        status,
        freelancerId,
        isFeatured: Math.random() < 0.1,
        isSealed: Math.random() < 0.05,
        isNDA: Math.random() < 0.08,
        isUrgent: Math.random() < 0.15,
        isRecruiter: Math.random() < 0.05,
        hasIpAgreement: Math.random() < 0.07,
        postedAt,
    };
};

const generatedProjects: Project[] = Array.from({ length: 300 }, (_, i) => generateProject(i + 5));

export const MOCK_PROJECTS: Project[] = [...MOCK_PROJECTS_STATIC, ...generatedProjects];


const MOCK_MESSAGES: { [key: string]: Message[] } = {
    "1-101": [
        { id: 1, senderId: 101, text: "Hi Alice, I saw your profile and was very impressed. I have a project in mind.", timestamp: "2 hours ago" },
        { id: 2, senderId: 1, text: "Hi Carol! Thanks for reaching out. I'd be happy to hear about it.", timestamp: "1 hour ago" },
        { id: 3, senderId: 101, text: "Great! It's an e-commerce platform for a local boutique. Are you familiar with Shopify?", timestamp: "30 mins ago" },
    ],
    "2-101": [
        { id: 4, senderId: 101, text: "Hi Bob, your design portfolio is fantastic. I'd like to discuss a branding project.", timestamp: "Yesterday" }
    ],
     "3-102": [
        { id: 5, senderId: 102, text: "Hello Charlie, I need a Python developer for a Django-based web app. Are you available?", timestamp: "3 days ago" },
        { id: 6, senderId: 3, text: "Hi Dave, I am. Could you provide some more details about the project scope?", timestamp: "3 days ago" },
    ],
    "4-101": [
        { id: 7, senderId: 101, text: "Hi Diana, are you available for an SEO project?", timestamp: "4 days ago" }
    ]
};

export const MOCK_CONVERSATIONS: Conversation[] = [
    {
        id: "1-101",
        participantIds: [1, 101],
        messages: MOCK_MESSAGES["1-101"],
        status: "active",
        archived: false,
        muted: false,
    },
    {
        id: "2-101",
        participantIds: [2, 101],
        messages: MOCK_MESSAGES["2-101"],
        status: "pending",
        archived: false,
        muted: false,
    },
    {
        id: "3-102",
        participantIds: [3, 102],
        messages: MOCK_MESSAGES["3-102"],
        status: "active",
        archived: false,
        muted: false,
    },
    {
        id: "4-101",
        participantIds: [4, 101],
        messages: MOCK_MESSAGES["4-101"],
        status: "pending",
        archived: true, // This represents a declined request
        muted: true,
    }
];

export const MOCK_CANDIDATE_PIPELINE: CandidatePipelineEntry[] = [
    { id: 1, projectId: 2, freelancerId: 1, status: 'Interviewing', submittedAt: '2024-07-28', notes: 'Strong technical skills, good communicator.' },
    { id: 2, projectId: 2, freelancerId: 3, status: 'Client Reviewing', submittedAt: '2024-07-29' },
    { id: 3, projectId: 4, freelancerId: 4, status: 'Offer Sent', submittedAt: '2024-07-25' },
    { id: 4, projectId: 4, freelancerId: 2, status: 'Rejected', submittedAt: '2024-07-24', notes: 'Not enough experience with technical SEO.' },
    { id: 5, projectId: 1, freelancerId: 1, status: 'Hired', submittedAt: '2024-07-20' },
];

export interface VerificationRequest {
  id: number;
  userId: number;
  userName: string;
  userAvatar: string;
  requestType: 'Identity' | 'Address';
  dateSubmitted: string;
  status: 'pending' | 'approved' | 'rejected';
}

export const MOCK_VERIFICATION_REQUESTS: VerificationRequest[] = [
  {
    id: 1,
    userId: 5,
    userName: 'Eve Adams',
    userAvatar: 'https://picsum.photos/seed/eve/100/100',
    requestType: 'Identity',
    dateSubmitted: '2024-07-28',
    status: 'pending',
  },
  {
    id: 2,
    userId: 4,
    userName: 'Diana Prince',
    userAvatar: 'https://picsum.photos/seed/diana/100/100',
    requestType: 'Identity',
    dateSubmitted: '2024-07-27',
    status: 'pending',
  },
];