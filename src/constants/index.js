import {
  amazon,
  architech,
  gssoc,
  samavedalogo,
  wisenest,
  ibm,
  review,
  nutri,
  guidelyai,
  mindnest,
  citizencare,
  devcollab,
  auditoragent,
  jobit,
  tripguide,
} from "../assets";

export const profile = {
  name: "Pratyaksh",
  role: "Software Engineer & AI Builder",
  currentStatus: "SDE Intern @ Architech Labs",
  education: "B.Tech IT · USICT, GGSIPU",
  location: "New Delhi, India",
  availability: "Available for SDE & AI Engineer roles",
  email: "pratyaksh1594@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1J89NbWHbkg9PKcaBhe-qsu38JQQ3n7P1/view?usp=drive_link",
  socials: {
    github: "https://github.com/PRATYAKSH15",
    linkedin: "https://www.linkedin.com/in/pratyaksh-989922256/",
    leetcode: "https://leetcode.com/PRATYAKSH1594/",
    code360: "https://www.naukri.com/code360/profile/PRATYAKSH",
    twitter: "https://x.com/Pratyaksh_1509",
  },
};

export const navLinks = [
  { id: "home", title: "Home" },
  { id: "experience", title: "Experience" },
  { id: "work", title: "Projects" },
  { id: "tech", title: "Skills" },
  { id: "achievements", title: "Achievements" },
  { id: "contact", title: "Contact" },
];

export const heroStats = [
  { value: "5+", label: "Production AI & RAG Workflows" },
  { value: "10+", label: "Full-Stack APIs & Features" },
  { value: "700+", label: "DSA Problems Solved" },
  { value: "Top 5%", label: "Amazon MLSS (65K+ Applicants)" },
];

export const experiences = [
  {
    title: "Software Development Engineer (SDE) Intern",
    company_name: "Architech Labs",
    icon: architech,
    iconBg: "#0D0E13",
    date: "Nov 2026 – Present",
    location: "Gurugram · On-site",
    points: [
      "Shipping scalable, responsive full-stack features across Next.js, React.js, and TypeScript.",
      "Building Node.js backend APIs paired with Supabase and PostgreSQL for structured data modeling and operations.",
      "Deploying serverless edge logic via Cloudflare Workers while containerizing dev workflows with Docker and GitHub.",
    ],
    tags: ["Next.js", "React.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Cloudflare Workers", "Docker"],
  },
  {
    title: "Full-Stack Developer",
    company_name: "WiseNest Wealth",
    icon: wisenest,
    iconBg: "#ffffff",
    date: "Aug 2026 – Oct 2026",
    location: "New Delhi",
    points: [
      "Designed and launched the production web platform for WiseNest Wealth, an AMFI-registered mutual fund and wealth advisory firm.",
      "Crafted interactive SIP step-up calculators, goal-based portfolio planners, and risk-profiling workflows for retail investors.",
      "Developed responsive product showcases across mutual funds, corporate FDs, and insurance with SEO and fast page performance.",
    ],
    tags: ["Full Stack", "Web Platform", "Interactive Calculators", "SEO", "Performance"],
  },
  {
    title: "Software Development Engineer (SDE) Intern",
    company_name: "Samaveda Capital",
    icon: samavedalogo,
    date: "Jan 2026 – June 2026",
    location: "Production AI & Full Stack",
    points: [
      "Built 5+ AI workflows using RAG, LangChain, and Gemini/OpenAI APIs for deal automation.",
      "Developed 10+ full-stack features and APIs with Next.js, FastAPI, PostgreSQL, and MongoDB.",
      "Deployed 3+ services via Docker, Vercel, and Render, improving performance by 30%.",
    ],
    tags: ["RAG", "LangChain", "Next.js", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    title: "ML Trainee",
    company_name: "Amazon MLSS",
    icon: amazon,
    date: "Aug 2025 – Sep 2025",
    location: "Top 5% of 65,000+ Applicants",
    points: [
      "Selected from 65,000+ applicants for an intensive program focused on Deep Learning, NLP, and Generative AI.",
      "Designed and implemented 10+ LLM-based & agentic AI pipelines, improving model reasoning accuracy by 35%.",
      "Applied prompt engineering, model evaluation, and optimization to build scalable ML workflows.",
    ],
    tags: ["Deep Learning", "NLP", "Generative AI", "Agentic Pipelines", "LLM Eval"],
  },
  {
    title: "Full Stack Developer",
    company_name: "GirlScript Summer of Code (GSSoC)",
    icon: gssoc,
    date: "Jul 2025 – Aug 2025",
    location: "Open Source · Mentor",
    points: [
      "Engineered and optimized features using React, Next.js, Express.js, and REST APIs across 3 open-source projects.",
      "Reviewed and merged 100+ pull requests while mentoring 25+ contributors, ensuring code quality.",
      "Collaborated across distributed teams using Git workflows to improve delivery speed.",
    ],
    tags: ["React", "Next.js", "Express.js", "REST APIs", "Code Review"],
  },
  {
    title: "Web Developer Intern",
    company_name: "IBM SkillsBuild Program",
    icon: ibm,
    date: "Jun 2024 – Aug 2024",
    location: "Cloud & Web Engineering",
    points: [
      "Produced and optimized responsive web applications using React, Node.js, and modern JavaScript frameworks.",
      "Implemented automated CI/CD deployments using Vercel and Render, reducing load times by 30%.",
      "Completed 30+ industry-aligned modules on cloud computing, web development, and software deployment.",
    ],
    tags: ["React", "Node.js", "CI/CD", "Vercel", "Cloud"],
  },
];

export const projects = [
  {
    name: "CitizenCare",
    subtitle: "AI-Powered Civic Issue Platform",
    featured: true,
    categories: ["AI & LLMs", "Full Stack"],
    description:
      "Citizens report problems, AI analyses and prioritizes them via Groq LLM, and admins resolve them in real time. Includes geolocation & photo reporting, Socket.io notifications, role-based access (Citizen, Dept Admin, Main Admin), India choropleth map, analytics, and CSV export.",
    highlights: [
      "Issue reporting with photo capture, location tagging, and a dedicated My Issues dashboard.",
      "Automated issue analysis powered by Groq LLM paired with role-based Citizen, Dept Admin, and Main Admin portals.",
      "Real-time Socket.io status notifications, India choropleth issue map, analytics, and CSV export.",
    ],
    architecture: [
      { layer: "Client Interface", tech: "React 19 · Vite · Tailwind CSS v4", detail: "Reporting flows, India choropleth map & role-gated dashboards" },
      { layer: "API & Realtime", tech: "Node.js · Socket.io", detail: "Role-based access control & live notification broadcast" },
      { layer: "AI Analysis", tech: "Groq LLM", detail: "Automated classification and contextual issue analysis" },
      { layer: "Persistence", tech: "MongoDB", detail: "Issue tracking, analytics aggregation & CSV export" },
    ],
    tags: [
      { name: "React 19" },
      { name: "Vite" },
      { name: "Tailwind CSS v4" },
      { name: "Node.js" },
      { name: "MongoDB" },
      { name: "Socket.io" },
      { name: "Groq AI" },
    ],
    image: citizencare,
    source_code_link: "https://github.com/PRATYAKSH15/CitizenCare",
    demo_link: "",
  },
  {
    name: "DevCollab",
    subtitle: "Developer Matchmaking & Workspace",
    featured: true,
    categories: ["AI & LLMs", "Full Stack"],
    description:
      "Full-stack collaboration platform where developers find teammates via Jaccard similarity, build together, and ship from one workspace. Includes Socket.IO chat, Kanban boards, milestone tracking, Groq AI tools, Redis rate limiting, and BullMQ background jobs.",
    highlights: [
      "Smart teammate matching using Jaccard similarity alongside public project discovery pages.",
      "Unified project workspace with Kanban boards, milestone progress tracking, and Socket.IO real-time chat.",
      "Integrated Groq AI tools, Redis rate limiting, and BullMQ background job queues.",
    ],
    architecture: [
      { layer: "Web Workspace", tech: "Next.js 14 · TypeScript · Tailwind", detail: "Kanban boards, milestones & public project pages" },
      { layer: "Matching & Chat", tech: "Jaccard Similarity · Socket.IO", detail: "Skill-based teammate discovery & live team messaging" },
      { layer: "AI & Async Jobs", tech: "Groq AI · BullMQ", detail: "AI developer utilities & queued background workflows" },
      { layer: "Cache & Limits", tech: "Redis", detail: "API rate limiting and BullMQ queue state" },
    ],
    tags: [
      { name: "Next.js 14" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Socket.IO" },
      { name: "Redis" },
      { name: "BullMQ" },
      { name: "Groq AI" },
    ],
    image: devcollab,
    source_code_link: "https://github.com/PRATYAKSH15/DevCollab",
    demo_link: "",
  },
  {
    name: "Auditor Agent",
    subtitle: "Forensic Financial Document AI",
    featured: true,
    categories: ["AI & LLMs"],
    description:
      "Forensic document audit in minutes instead of months. Ingests GST returns, ITRs, bank statements, and Tally exports, cross-verifying documents and surfacing red flags with cited evidence.",
    highlights: [
      "Multi-source financial ingestion across GST returns, ITRs, bank statements, and Tally exports.",
      "Automated cross-document verification to detect discrepancies and anomalies.",
      "Surfaces audit red flags backed by cited evidence for rapid due diligence.",
    ],
    architecture: [
      { layer: "Document Ingestion", tech: "GST · ITR · Bank · Tally", detail: "Structured parsing across multi-format financial filings" },
      { layer: "Forensic Engine", tech: "Document AI · Groq", detail: "Cross-document verification & discrepancy detection" },
      { layer: "Evidence Layer", tech: "Citation Grounding", detail: "Surfaces red flags tied to exact source citations" },
      { layer: "Production Delivery", tech: "Samaveda Capital", detail: "Deployed live for accelerated diligence workflows" },
    ],
    tags: [
      { name: "AI Forensics" },
      { name: "Document AI" },
      { name: "Groq" },
    ],
    image: auditoragent,
    source_code_link: "",
    demo_link: "https://www.samavedacapital.in/auditor",
  },
  {
    name: "Elevatr",
    subtitle: "AI Career & Profile Enhancement SaaS",
    featured: true,
    categories: ["AI & LLMs", "Full Stack"],
    description:
      "Modern profile-enhancing platform built with Next.js, PostgreSQL, and Clerk that generates AI-crafted profile summaries, skill suggestions, cold emails, cover letters, and resume analyses.",
    highlights: [
      "AI-generated profile summaries, skill recommendations, cold emails, and tailored cover letters.",
      "Comprehensive resume analysis designed for job seekers and professionals.",
      "Authenticated SaaS architecture backed by Clerk and PostgreSQL.",
    ],
    architecture: [
      { layer: "Frontend & SSR", tech: "Next.js · TypeScript", detail: "Interactive resume analysis & content generation flows" },
      { layer: "Authentication", tech: "Clerk", detail: "User sessions and protected workspace routes" },
      { layer: "Data Store", tech: "PostgreSQL", detail: "Persistent user profiles and generated career assets" },
    ],
    tags: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "PostgreSQL" },
      { name: "Clerk" },
    ],
    image: review,
    source_code_link: "https://github.com/PRATYAKSH15/Elevatr",
    demo_link: "https://elevatr-sable.vercel.app",
  },
  {
    name: "GuidelyAI",
    subtitle: "Personalized AI Career Navigator",
    featured: false,
    categories: ["AI & LLMs", "Full Stack"],
    description:
      "AI-powered career guide built with Next.js, PostgreSQL, Clerk, and Inngest delivering personalized career recommendations and structured industry insights.",
    highlights: [
      "Personalized career guidance and structured recommendations.",
      "Background workflow orchestration via Inngest.",
      "Full-stack Next.js application backed by PostgreSQL and Clerk JWT.",
    ],
    architecture: [
      { layer: "App Layer", tech: "Next.js", detail: "Career assessment and insight dashboards" },
      { layer: "Workflows", tech: "Inngest", detail: "Asynchronous background insight generation" },
      { layer: "Auth & Storage", tech: "Clerk JWT · PostgreSQL", detail: "Secure session handling and relational persistence" },
    ],
    tags: [
      { name: "Next.js" },
      { name: "PostgreSQL" },
      { name: "Clerk JWT" },
      { name: "Inngest" },
    ],
    image: guidelyai,
    source_code_link: "https://github.com/PRATYAKSH15/GuidelyAI",
    demo_link: "https://guidely-ai-teal.vercel.app",
  },
  {
    name: "MediSync",
    subtitle: "RAG Clinical Insights Platform",
    featured: false,
    categories: ["AI & LLMs", "Full Stack"],
    description:
      "AI-powered healthcare platform leveraging LangChain RAG with vector embeddings and OpenAI to deliver real-time, grounded medical insights.",
    highlights: [
      "Retrieval-Augmented Generation pipeline built with LangChain and vector embeddings.",
      "Grounded medical insight generation powered by OpenAI.",
      "Full-stack MERN architecture for responsive query delivery.",
    ],
    architecture: [
      { layer: "Web Interface", tech: "MERN Stack", detail: "Interactive medical query and insight interface" },
      { layer: "RAG Pipeline", tech: "LangChain · Vector Embeddings", detail: "Semantic retrieval over medical knowledge sources" },
      { layer: "Generation", tech: "OpenAI", detail: "Context-grounded real-time synthesis" },
    ],
    tags: [
      { name: "MERN" },
      { name: "LangChain RAG" },
      { name: "OpenAI" },
    ],
    image: tripguide,
    source_code_link: "https://github.com/PRATYAKSH15/MediSync.git",
    demo_link: "",
  },
  {
    name: "NutriTrack",
    subtitle: "Multimodal AI Nutrition Assistant",
    featured: false,
    categories: ["AI & LLMs"],
    description:
      "AI-powered nutritionist built with Python and Gemini 1.5 Flash offering personalized meal insights and diet plans from uploaded food images and dietary goals.",
    highlights: [
      "Multimodal food image analysis powered by Gemini 1.5 Flash.",
      "Personalized meal insights and diet plans aligned to user dietary goals.",
      "Lightweight Python backend with SQLite persistence.",
    ],
    architecture: [
      { layer: "Input & Goals", tech: "Python", detail: "Food image uploads & dietary preference intake" },
      { layer: "Vision LLM", tech: "Gemini 1.5 Flash", detail: "Multimodal meal analysis & nutrition plan generation" },
      { layer: "Storage", tech: "SQLite", detail: "Local meal and user goal tracking" },
    ],
    tags: [
      { name: "Python" },
      { name: "Gemini 1.5 Flash" },
      { name: "SQLite" },
    ],
    image: nutri,
    source_code_link: "https://github.com/PRATYAKSH15/NutriTrack",
    demo_link: "",
  },
  {
    name: "MindNest",
    subtitle: "Mental Wellness & Community Platform",
    featured: false,
    categories: ["Full Stack"],
    description:
      "Mental health companion platform featuring self-help resources, community forums, and personalized self-assessments built to foster a supportive community.",
    highlights: [
      "Self-help resource library and personalized self-assessments.",
      "Community discussion forums built for peer support.",
      "Full-stack React, Node.js, Express, MongoDB, and Clerk JWT architecture.",
    ],
    architecture: [
      { layer: "Frontend", tech: "React · Tailwind CSS", detail: "Self-assessments, resources & forum UI" },
      { layer: "Backend & Auth", tech: "Node.js · Express · Clerk JWT", detail: "Authenticated community APIs" },
      { layer: "Database", tech: "MongoDB", detail: "Forum threads, resources & assessment records" },
    ],
    tags: [
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "MongoDB" },
      { name: "Clerk JWT" },
    ],
    image: mindnest,
    source_code_link: "https://github.com/PRATYAKSH15/MindNest",
    demo_link: "https://mind-nest-nine.vercel.app",
  },
  {
    name: "ChatGO",
    subtitle: "Real-Time Messaging Application",
    featured: false,
    categories: ["Full Stack"],
    description:
      "Real-time chat application built with the MERN stack and Socket.IO supporting instant bidirectional messaging and user profile management.",
    highlights: [
      "Instant bidirectional messaging powered by Socket.IO.",
      "User profile management and conversation state.",
      "Built on React and Node.js.",
    ],
    architecture: [
      { layer: "Client", tech: "React", detail: "Live chat threads and profile views" },
      { layer: "Realtime Transport", tech: "Node.js · Socket.io", detail: "Low-latency event-driven message delivery" },
    ],
    tags: [
      { name: "React" },
      { name: "Node.js" },
      { name: "Socket.io" },
    ],
    image: jobit,
    source_code_link: "https://github.com/PRATYAKSH15/chatGO",
    demo_link: "",
  },
];

export const achievements = [
  {
    stat: "Top 5%",
    statLabel: "3,000 / 60,000+ Applicants",
    title: "Amazon ML Summer School",
    organization: "Amazon",
    date: "2025",
    category: "Machine Learning",
    description:
      "Selected in the top 5% among 60,000+ applicants nationwide for Amazon's intensive Machine Learning, Deep Learning, and Generative AI curriculum.",
  },
  {
    stat: "Top 5%",
    statLabel: "200,000+ Participants",
    title: "Juspay Hiring Challenge",
    organization: "Juspay",
    date: "National Ranking",
    category: "Competitive Coding",
    description:
      "Ranked in the top 5% across 200,000+ engineers nationwide by clearing competitive algorithmic problem-solving rounds.",
  },
  {
    stat: "Top 10%",
    statLabel: "National Contests",
    title: "CodeClash & AlgoUtsav",
    organization: "NIT Rourkela / National",
    date: "Competitive Programming",
    category: "Algorithms & Speed",
    description:
      "Ranked in the top 10% in CodeClash and AlgoUtsav (NIT Rourkela), demonstrating algorithmic rigor and execution speed under time constraints.",
  },
  {
    stat: "90%+",
    statLabel: "Certificate of Excellence",
    title: "Data Structures & Algorithms",
    organization: "Coding Ninjas",
    date: "700+ Problems Solved",
    category: "DSA Excellence",
    description:
      "Achieved a 90%+ score in C++ Data Structures & Algorithms, earning a Certificate of Excellence alongside 700+ solved problems across LeetCode, Code360, and GFG.",
  },
];
