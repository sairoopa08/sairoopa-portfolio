export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  context: string;
  description: string;
  features: string[];
  highlightTitle: string;
  highlightText: string;
  note?: string;
}

export interface CompetitionItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  location?: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  location?: string;
  description: string;
}

export const PROFILE = {
  fullName: 'Rimmalapudi Sai Roopa',
  shortName: 'Sai Roopa',
  eventContext: 'Hack with Hyderabad 4.0',
  headline:
    'Computer Science & AI/ML Student | Aspiring Technologist | Creative Problem Solver',
  heroIntro:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy exploring emerging technologies, developing practical solutions, participating in technical competitions, and continuously expanding my knowledge.',
  aboutParagraphs: [
    'I am currently pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at BVRIT Hyderabad College of Engineering for Women. Driven by curiosity about how intelligent systems are designed and structured, I focus on strengthening my core engineering fundamentals while exploring modern computing concepts.',
    'With a foundational background in C, Python, and Java programming alongside core concepts like Data Structures and basic Object-Oriented Programming, I enjoy breaking down real-world problems into structured, practical solutions. Building record-keeping applications and competing in timed technical events allows me to sharpen my logical thinking and learn rapidly under pressure.',
    'Beyond core programming, I am deeply interested in UI/UX design, web development, and emerging AI technologies. Participating in hackathons, technical workshops, and community forums keeps me engaged with collaborative teams and encourages continuous growth as an aspiring technologist.',
  ],
  aboutHighlights: [
    'B.Tech in CSE (AI & ML) · 2025–2029',
    'Foundation in C, Python & Java Programming',
    'Active Hackathon & Competition Participant',
    'Interest in UI/UX Design & Emerging Tech',
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    specialization:
      'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    institution: 'BVRIT Hyderabad College of Engineering for Women',
    period: '2025–2029',
    cgpa: '7.31',
  },
  technicalSkills: [
    {
      id: 'languages',
      category: 'Programming Languages',
      subtitle: 'Core syntactic foundation for problem solving',
      items: ['C', 'Python', 'Java'],
    },
    {
      id: 'concepts',
      category: 'Core Concepts',
      subtitle: 'Structured algorithmic & logical thinking',
      items: [
        'Data Structures',
        'Problem Solving',
        'Basic Object-Oriented Programming',
      ],
    },
    {
      id: 'tools',
      category: 'Tools',
      subtitle: 'Development, design & documentation workspace',
      items: [
        'Visual Studio Code',
        'Canva',
        'Microsoft Word',
        'Microsoft Excel',
        'Microsoft PowerPoint',
      ],
    },
  ] satisfies SkillGroup[],
  additionalInterests: [
    {
      title: 'Artificial Intelligence and Machine Learning',
      detail: 'Exploring foundational models, intelligent systems, and modern AI concepts.',
    },
    {
      title: 'Web Development',
      detail: 'Interested in crafting clean, responsive interfaces and accessible web experiences.',
    },
    {
      title: 'UI/UX Design',
      detail: 'Focusing on clarity, visual hierarchy, and thoughtful user flows.',
    },
    {
      title: 'Data Structures and Algorithms',
      detail: 'Practicing structured reasoning and algorithmic efficiency.',
    },
    {
      title: 'Coding Challenges',
      detail: 'Building speed and accuracy through competitive and timed exercises.',
    },
    {
      title: 'Emerging Technologies',
      detail: 'Following new developer tooling, multimodal AI, and community innovation.',
    },
  ],
  projects: [
    {
      id: 'stock-maintenance-system',
      title: 'Stock Maintenance System',
      category: 'Application Project',
      context: 'Inventory & Record Management',
      description:
        'Developed a simple inventory management application for maintaining stock records.',
      features: [
        'Add product details',
        'Update product details',
        'Search product records',
        'Delete product details',
        'Maintain stock information',
      ],
      highlightTitle: 'Problem Solving & Logical Thinking',
      highlightText:
        'Structured around clear operational flows for creating, locating, modifying, and removing product records while keeping stock information accurate and consistent across every action.',
    },
    {
      id: 'traffic-rules-prompt-wars',
      title: 'Traffic Rules – Prompt Wars',
      category: 'Technical Competition Project',
      context: 'Prompt Wars Competition',
      description:
        'Participated in Prompt Wars with a project focused on Traffic Rules.',
      features: [
        'Built specifically for the Prompt Wars technical competition',
        'Centered on Traffic Rules as the core domain theme',
        'Focused on structured prompt formulation and clear communication',
      ],
      highlightTitle: 'Competition Focus',
      highlightText:
        'Developed as a competitive entry in Prompt Wars, applying structured reasoning and clear domain framing around Traffic Rules under competition constraints.',
    },
  ] satisfies ProjectItem[],
  competitions: [
    {
      id: 'adobe-hackathon',
      title: 'Adobe University Hackathon 2026',
      organizer: 'Adobe',
      date: '2026',
      description:
        'Participated in Adobe University Hackathon 2026, a technical competition.',
    },
    {
      id: 'hackober-google',
      title: 'Hackober – Google Hackathon',
      organizer: "Google Developer's Day · GDG on Campus",
      date: 'October 2026',
      description:
        "Participated in Hackober, a Google hackathon (Google Developer's Day, GDG on Campus), October 2026.",
    },
    {
      id: 'hackober-griet',
      title: "Hacko'ber 2026 – Google Developers Day",
      organizer: 'Google Developer Group on Campus (GDGoC)',
      date: '1 October 2026',
      location:
        'Gokaraju Rangaraju Institute of Engineering and Technology, Hyderabad',
      description:
        "Participated in Hacko'ber 2026, organized by Google Developer Group on Campus (GDGoC) on 1 October 2026 at Gokaraju Rangaraju Institute of Engineering and Technology, Hyderabad.",
    },
    {
      id: 'prompt-wars',
      title: 'Prompt Wars',
      organizer: 'Technical Competition',
      date: 'Competition Entry',
      description:
        'Participated with a project focused on Traffic Rules.',
    },
  ] satisfies CompetitionItem[],
  certifications: [
    {
      id: 'ai-fluency-anthropic',
      title: 'AI Fluency',
      issuer: 'Anthropic',
      description:
        'Completed the AI Fluency certification program focused on Artificial Intelligence fundamentals.',
    },
    {
      id: 'langchain-multimodal-vcube',
      title: 'Workshop on LangChain and Multimodal AI',
      issuer: 'V Cube Software Solutions',
      date: '8–9 October 2026',
      location: 'BVRIT Hyderabad',
      description:
        'Participated in a two-day workshop conducted on 8 and 9 October 2026 at BVRIT Hyderabad.',
    },
    {
      id: 'rewire-for-success',
      title: 'Rewire for Success',
      issuer: 'Myntra x Aspire for Her',
      date: '29 September 2026',
      location: 'Virtual',
      description:
        'Participated in Episode 1 of the SheCommerce Learning Series, held virtually on 29 September 2026.',
    },
    {
      id: 'tedx-bvrit',
      title: 'TEDxBVRIT Hyderabad',
      issuer: 'BVRIT Hyderabad',
      location: 'BVRIT Hyderabad',
      description: 'Participated in the TEDx event organized at BVRIT Hyderabad.',
    },
  ] satisfies CertificationItem[],
  professionalSkills: [
    'Analytical and Logical Thinking',
    'Problem Solving',
    'Quick Learning',
    'Effective Communication',
    'Teamwork',
    'Time Management',
    'Adaptability',
    'Leadership and Collaboration',
  ],
  languages: [
    {
      language: 'English',
      proficiency: 'Professional Proficiency',
    },
    {
      language: 'Telugu',
      proficiency: 'Native Proficiency',
    },
  ],
  contact: {
    name: 'Rimmalapudi Sai Roopa',
    personalEmail: 'rimmalapudisairoopa@gmail.com',
    collegeEmail: '25wh1b6642@bvrithyderabad.edu.in',
    phone: '+91 9398330888',
    phoneHref: 'tel:+919398330888',
    linkedinUrl: 'https://linkedin.com/in/sairooparimmalapudi-23622b398',
    linkedinLabel: 'linkedin.com/in/sairooparimmalapudi-23622b398',
    githubUsername: 'sairoopa08',
    githubUrl: 'https://github.com/sairoopa08',
  },
};
