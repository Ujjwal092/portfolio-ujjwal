export const personalInfo = {
  name: "Ujjwal Kumar",
  role: "Full-Stack Developer | MERN | Web3 Enthusiast",
  tagline: "Building scalable systems & real-world applications.",
  shortBio:
    "Computer Science Engineer with hands-on experience in MERN stack, backend APIs, and production-level applications. Passionate about building scalable systems, optimizing performance, and solving real-world problems.",
  email: "1dt23is172@dsatm.edu.in",
  github: "https://github.com/Ujjwal092",
  linkedin: "https://www.linkedin.com/in/ujjwalkumar0920",
  resumeUrl: "/Ujjwal_Kumar_DSATM.pdf",
  availableForWork: true,
};

export const aboutParagraphs = [
  "I’m a Computer Science student focused on building scalable full-stack applications using the MERN stack and backend systems. I enjoy solving real-world problems with clean architecture and efficient code.",
  "I have built and deployed production-level applications including an edtech platform with authentication, payments, and caching optimization, as well as a blockchain-based decentralized application.",
  "Currently, I am actively practicing DSA (350+ problems solved), improving my problem solving skills, and preparing for software engineering roles.",
];

export const stats = [
  { value: "4+", label: "Major Projects" },
  { value: "350+", label: "DSA Problems" },
  { value: "4★", label: "HackerRank" },
  { value: "50+", label: "LeetCode Streak" },
];

export const projects = [
  {
    id: 1,
    title: "StudyNotion",
    type: "Full-Stack EdTech Platform",
    description:
      "A scalable MERN-based edtech platform enabling instructors to create, manage, and monetize courses with authentication, payments, and performance optimization.",
    highlights: [
      "JWT + Google OAuth authentication",
      "Razorpay payment integration",
      "Redis caching improved performance by ~50%",
      "Resolved production issues (CORS, SMTP via Brevo API)",
    ],
    tech: ["React", "Node.js", "MongoDB", "Redis", "Razorpay", "Cloudinary"],
    liveUrl: "https://studynotion-sandy-seven.vercel.app/",
    githubUrl: "https://github.com/Ujjwal092/StudyNotion",
    accentColor: "#60a5fa",
  },
  {
    id: 2,
    title: "Vending Machine DApp",
    type: "Blockchain Application",
    description:
      "A decentralized vending machine application with smart contracts, MetaMask integration, and real on-chain transactions on Sepolia testnet.",
    highlights: [
      "Optimized smart contracts (~35k gas)",
      "MetaMask wallet integration",
      "Oracle-based dynamic pricing",
      "9+ test cases with Hardhat",
    ],
    tech: ["Solidity", "Hardhat", "Ethers.js", "React"],
    liveUrl: "https://vending-machine-hard-hat.vercel.app/",
    githubUrl: "https://github.com/Ujjwal092/Vending-Machine-HardHat",
    accentColor: "#a78bfa",
  },
  {
    id: 3,
    title: "CartSyy",
    type: "AI-Powered E-commerce Platform",
    description:
      "A full-stack e-commerce platform with AI-based product recommendations, secure payments, and scalable backend architecture.",
    highlights: [
      "Stripe payment integration",
      "AI-based recommendations",
      "Pagination & optimized APIs",
      "Admin dashboard for management",
    ],
    tech: ["MERN", "PostgreSQL", "Stripe", "AI"],
    liveUrl: "ADD_LIVE_LINK",
    githubUrl: "https://github.com/Ujjwal092/ShopMate",
    accentColor: "#34d399",
  },
  {
    id: 4,
    title: "Chatefy",
    type: "Real-Time Chat Application",
    description:
      "A real-time chat application built using MERN stack and Socket.IO, enabling seamless instant messaging with low-latency communication and secure authentication.",
    highlights: [
      "Real-time messaging using Socket.IO",
      "Low-latency bidirectional communication via WebSockets",
      "Typing indicators for enhanced user interaction",
      "JWT-based authentication and user profile management",
      "Responsive and user-friendly chat interface",
      "Deployed application with end-to-end functionality on Vercel and Render",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
    liveUrl: "https://chate-fy-mern.vercel.app",
    githubUrl: "https://github.com/Ujjwal092/Chate-fy",
    accentColor: "#22c55e",
  },
];

export const experience = [
  {
    id: 1,
    role: "Software Engineering Intern – Full Stack",
    company: "OriginCore",
    type: "Internship",
    period: "Feb 2026 – Apr 2026",
    contributions: [
      "• Developed and optimized RESTful APIs using Node.js and Express, improving backend responsiveness and system efficiency",
      "• Built a document verification pipeline by migrating from Tesseract OCR to Google Vision OCR, significantly improving text extraction accuracy for ID verification workflows",
      "• Debugged and resolved production-level frontend and backend issues, improving platform reliability and reducing workflow disruptions",
      "• Improved React frontend performance by reducing unnecessary re-renders and building reusable, responsive UI components",
    ],
    accentColor: "#60a5fa",
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Skydot Infotech",
    type: "Internship",
    period: "Nov 2025 – Feb 2026",
    contributions: [
      "• Developed responsive and scalable UI components across ERP, LMS, and ITMS platforms",
      "• Integrated REST APIs and implemented dynamic real-time data rendering to improve user interaction",
      "• Improved frontend maintainability through reusable component architecture and cleaner development practices",
      "• Collaborated with cross-functional teams to deliver production-ready web features efficiently",
    ],
    accentColor: "#34d399",
  },
];

export const achievements = [
  {
    icon: "🏆",
    title: "DSA Practice",
    desc: "Solved 350+ problems across LeetCode, HackerRank, CodeChef , takeUforward, and GeeksforGeeks",
    color: "#fbbf24",
  },
  {
    icon: "⭐",
    title: "HackerRank",
    desc: "Achieved 4★ in Problem Solving",
    color: "#60a5fa",
  },
  {
    icon: "🔥",
    title: "Consistency",
    desc: "Maintained 50+ day LeetCode streak",
    color: "#a78bfa",
  },
];

export const certifications = [
  {
    icon: "🎓",
    name: "Full Stack Web Development Bootcamp",
    issuer: "CodeHelp",
    colorClass: "blue",
  },
  {
    icon: "📘",
    name: "Agile Software Development Methodology",
    issuer: "Infosys Springboard",
    colorClass: "green",
  },
];

export const skills = [
  {
    category: "Languages",
    color: "#60a5fa",
    items: ["Java", "JavaScript", "Python", "SQL", "C++"],
  },
  {
    category: "Frontend",
    color: "#a78bfa",
    items: [
      "React.js",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Responsive UI",
    ],
  },
  {
    category: "Backend & APIs",
    color: "#34d399",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT Authentication",
      "Redis",
      "Rate Limiting",
      "Webhooks",
      "Razorpay",
      "Stripe",
      "Google OAuth",
      "Google Vision OCR",
    ],
  },
  {
    category: "Databases",
    color: "#fbbf24",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    category: "Blockchain",
    color: "#8b5cf6",
    items: [
      "Solidity",
      "Rust",
      "Smart Contracts",
      "Ethereum (EVM)",
      "Hardhat",
      "Ethers.js",
      "MetaMask",
    ],
  },
  {
    category: "AI & GenAI",
    color: "#f472b6",
    items: [
      "OpenAI (ChatGPT)",
      "Claude",
      "Prompt Engineering",
      "AI-Assisted Development",
    ],
  },
  {
    category: "Core CS",
    color: "#22c55e",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    category: "Tools & Platforms",
    color: "#60a5fa",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Chrome DevTools",
      "Cloudinary",
      "Figma",
      "Remix IDE",
    ],
  },
  {
    category: "Deployment",
    color: "#34d399",
    items: ["Vercel", "Render", "Netlify"],
  },
];
