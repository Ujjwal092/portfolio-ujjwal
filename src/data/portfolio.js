export const personalInfo = {
  name: "Ujjwal Kumar",
  role: "Full-Stack Developer | MERN | Web3 Enthusiast",
  tagline: "Building scalable systems & real-world applications.",
  shortBio:
    "Computer Science Engineer with hands-on experience in MERN stack, backend APIs, and production-level applications. Passionate about building scalable systems, optimizing performance, and solving real-world problems.",
  email: "1dt23is172@dsatm.edu.in",
  github: "https://github.com/Ujjwal092",
  linkedin: "https://www.linkedin.com/in/ujjwalkumar0920",
  resumeUrl: "/Ujjwal_updated.pdf",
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
    role: "Full Stack Intern",
    company: "OriginCore",
    type: "Internship",
    period: "Feb 2026 – Aug 2026",
    contributions: [
      "• Developed and optimized RESTful APIs in MERN stack, improving backend performance and scalability",
      " • Debugged and resolved real-world issues across frontend and backend, enhancing application stability",
      "• Improved UI responsiveness and user experience by optimizing component rendering and state management",
      "• Collaborated using Git for version control and streamlined development workflow",
    ],
    accentColor: "#60a5fa",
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
    icon: "🏢",
    name: "Deloitte Virtual Internship",
    issuer: "Deloitte",
    colorClass: "purple",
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
    items: ["JavaScript", "Java", "Python", "C"],
  },
  {
    category: "Frontend",
    color: "#a78bfa",
    items: ["React.js", "Redux", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    category: "Backend & APIs",
    color: "#34d399",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Redis",
      "Authentication",
      "Rate Limiting",
      "Socket.IO",
      "Razorpay, Stripe",
    ],
  },
  {
    category: "Database",
    color: "#fbbf24",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    category: "Blockchain",
    color: "#8b5cf6",
    items: ["Solidity", "Rust", "Hardhat", "Ethers.js", "MetaMask"],
  },
  {
    category: "Tools",
    color: "#60a5fa",
    items: ["Git", "GitHub", "Postman", "Cloudinary", "Figma", "VsCode"],
  },
  {
    category: "Core CS",
    color: "#a78bfa",
    items: ["DSA", "OOPs", "DBMS", "OS", "CN"],
  },
  {
    category: "Deployment",
    color: "#f472b6",
    items: ["Vercel", "Render", "Docker", "Netlify"],
  },
];
