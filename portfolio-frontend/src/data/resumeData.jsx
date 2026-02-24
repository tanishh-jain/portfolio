// src/data/resumeData.js
import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaAws,
  FaRocket,
  FaWordpress,
  FaPaintBrush,
  FaChartLine,
  FaVideo,
  FaPalette,
  FaPhotoVideo,
  FaPencilAlt,
  FaTshirt,
  FaCogs,
} from "react-icons/fa";
import {
  Globe,
  User,
  Wrench,
  Briefcase,
  FolderOpen,
  Award,
  Mail,
  Play,
  Star,
  Users,
  BarChart3,
  GraduationCap,
  Medal,
  Mic,
  FolderKanban,
  ShoppingBag,
  Film,
  PenTool,
  Trophy,
} from "lucide-react";

export const navItems = [
  { id: "about", icon: <User size={20} />, label: "About" },
  { id: "skills", icon: <Wrench size={20} />, label: "Skills" },
  { id: "experience", icon: <Briefcase size={20} />, label: "Experience" },
  { id: "projects", icon: <FolderOpen size={20} />, label: "Projects" },
  { id: "achievements", icon: <Award size={20} />, label: "Achievements" },
  { id: "contact", icon: <Mail size={20} />, label: "Contact" },
];

export const skillsData = {
  Frontend: [
    { name: "React.js", proficiency: 95, icon: <FaReact /> },
    { name: "HTML", proficiency: 98, icon: <FaHtml5 /> },
    { name: "CSS", proficiency: 92, icon: <FaCss3Alt /> },
    { name: "JavaScript", proficiency: 90, icon: <FaJs /> },
    { name: "Bootstrap", proficiency: 88, icon: <FaBootstrap /> },
    { name: "Tailwind CSS", proficiency: 85, icon: <FaCss3Alt /> },
  ],
  Backend: [
    { name: "Node.js", proficiency: 90, icon: <FaNodeJs /> },
    { name: "Express.js", proficiency: 85, icon: <FaNodeJs /> },
    { name: "MongoDB", proficiency: 88, icon: <FaDatabase /> },
    { name: "REST APIs", proficiency: 92, icon: <Globe /> },
  ],
  Tools: [
    { name: "Git/GitHub", proficiency: 95, icon: <FaGitAlt /> },
    { name: "AWS", proficiency: 80, icon: <FaAws /> },
    { name: "Vercel", proficiency: 85, icon: <FaRocket /> },
    { name: "WordPress", proficiency: 75, icon: <FaWordpress /> },
    { name: "Canva", proficiency: 82, icon: <FaPaintBrush /> },
    { name: "Digital Marketing", proficiency: 78, icon: <FaChartLine /> },
    { name: "Video Editing", proficiency: 80, icon: <FaVideo /> },
    { name: "Graphic Designing", proficiency: 75, icon: <FaPalette /> },
  ],
  softSkills: [
    { name: "Problem Solving", proficiency: 90 },
    { name: "Communication", proficiency: 85 },
    { name: "Time Management", proficiency: 88 },
    { name: "Creativity", proficiency: 92 },
    { name: "Adaptability", proficiency: 95 },
  ],
};

export const skillAnalytics = {
  radar: [
    { subject: "Frontend", A: 90 },
    { subject: "Backend", A: 82 },
    { subject: "Design", A: 75 },
    { subject: "Tools", A: 88 },
    { subject: "Logic", A: 92 },
  ],

  bar: [
    { name: "React", value: 95 },
    { name: "Node", value: 90 },
    { name: "MongoDB", value: 85 },
    { name: "Design", value: 78 },
    { name: "Video Editing", value: 80 },
  ],

  line: [
    { year: "2021", exp: 40 },
    { year: "2022", exp: 55 },
    { year: "2023", exp: 70 },
    { year: "2024", exp: 85 },
    { year: "2025", exp: 95 },
  ],

  donut: [
    { name: "Frontend", value: 40 },
    { name: "Backend", value: 30 },
    { name: "Design", value: 20 },
    { name: "Tools", value: 10 },
  ],
};

export const projectsData = [
  {
    id: 1,
    name: "ApniNotebook App",
    description:
      "Full-stack MERN notes app with CRUD, real-time updates, and multi-format exports. Deployed on Vercel and integrated with Socket.IO for live sync.",
    tech: ["React.js", "Node.js", "MongoDB", "Socket.IO", "Vercel"],
    live: "https://apninotebook.in",
    github: "https://github.com/tanish-jainnn/apninotebook",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=ApniNotebook",
    impact: "Served 1K+ users; implemented real-time collaboration.",
    featured: true,
  },
  {
    id: 2,
    name: "Mash Clothing – Online Store",
    description:
      "Official eCommerce store of Mash Clothing featuring custom T-shirts, modern designs, and a smooth shopping experience. Built to showcase brand identity and convert visitors into customers.",
    tech: ["eCommerce", "Branding", "UI/UX", "mydukaan"],
    live: "https://mydukaan.io/mashclothing",
    github: null,
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=Mash+Clothing",
    impact:
      "Launched a real-world clothing brand with an online storefront, enabling product discovery, customer orders, and brand growth.",
  },

  {
    id: 3,
    name: "Smart Calculator",
    description:
      "Beautiful, responsive calculator built using JavaScript with clean UI and smooth operations.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://calculator-smart-frontend.netlify.app",
    github: "#",
    image: "https://via.placeholder.com/400x250/0f172a/ffffff?text=Calculator",
    impact: "Lightweight frontend project with clean UI animations.",
  },

  {
    id: 4,
    name: "Doctor4Sure",
    description:
      "Healthcare landing website with appointment booking sections, doctor info, and service listings.",
    tech: ["React.js", "TailwindCSS"],
    live: "https://enchanting-sunshine-51dfaa.netlify.app",
    github: "#",
    image: "https://via.placeholder.com/400x250/0f172a/ffffff?text=Doctor4Sure",
    impact: "Improved doctor appointment leads with structured UI.",
  },

  {
    id: 5,
    name: "Flex Website",
    description:
      "Frontend practice project showcasing responsive layouts using modern CSS and React.",
    tech: ["React.js", "CSS"],
    live: "https://flexclothing.co.in",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=Flex+Website",
    impact: "Enhanced responsive design and UI layout skills.",
  },

  {
    id: 7,
    name: "Gym Website",
    description:
      "Modern responsive gym website with membership plans, trainer profiles, and contact forms.",
    tech: ["React.js", "Tailwind"],
    live: "https://new-gym-website.netlify.app",
    github: "#",
    image: "https://via.placeholder.com/400x250/0f172a/ffffff?text=Gym+Website",
    impact: "Improved membership leads via clear CTAs.",
  },

  {
    id: 9,
    name: "News Website",
    description:
      "News portal with categories and live API integration for fetching breaking news.",
    tech: ["React.js", "NewsAPI", "Bootstrap"],
    live: "https://ephemeral-dasik-658073.netlify.app",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=News+Website",
    impact: "Implemented dynamic API-based news rendering.",
  },

  {
    id: 13,
    name: "Restaurant Website",
    description:
      "Food ordering style landing page with menu, categories, and contact info.",
    tech: ["React.js", "CSS"],
    live: "https://crazy-restaurant.netlify.app",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=Restaurant+Website",
    impact: "Designed for restaurant branding and promotions.",
  },

  {
    id: 15,
    name: "School Website",
    description:
      "Complete school website with admissions, courses, gallery, notices, and contact sections.",
    tech: ["React.js", "TailwindCSS"],
    live: "https://the-school-website.netlify.app",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=School+Website",
    impact: "Improved digital presence for educational institutions.",
  },

  {
    id: 17,
    name: "Text Utils",
    description:
      "Text transformation tool with operations like formatting, copying, trimming, etc.",
    tech: ["React.js", "Bootstrap"],
    live: "https://text-utils-app-react-js.netlify.app",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=Text+Utilities",
    impact: "Learned component-based utility building.",
  },
  {
    id: 18,
    name: "Booking Hotel Website",
    description:
      "Hotel booking UI with rooms, pricing, search, and quick booking flow. Designed for smooth UX.",
    tech: ["React.js", "CSS", "API Integration"],
    live: "https://luxurious-hotel-site.netlify.app",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=Hotel+Booking",
    impact: "Built a clean UI for hotel booking flow.",
  }, {
    id: 19,
    name: "Mash Agency – MERN Platform",
    description:
      "Production-ready MERN digital agency website with dynamic portfolio, services, contact system, admin control panel, and secure authentication.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "TailwindCSS", "JWT"],
    live: "https://mashagency.online",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=Mash+Agency",
    impact:
      "Built to generate real client leads and manage agency content through a full-stack dashboard.",
  },

  {
    id: 20,
    name: "SellSnap – AI Image Optimizer",
    description:
      "MERN SaaS platform where users upload product images and receive 20 optimized images to reduce shipping charges for Meesho, Amazon, and Flipkart. Includes Razorpay payments and authentication.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "AI Processing",
      "JWT",
    ],
    live: "https://sellsnap.netlify.app",
    github: "#",
    image:
      "https://via.placeholder.com/400x250/0f172a/ffffff?text=SellSnap",
    impact:
      "Helps eCommerce sellers lower shipping costs using automated image optimization.",
  },

];

export const miniPortfolio = [
  {
    id: "mini-1",
    title: "ApniNotebook",
    subtitle: "Notes app — 1K+ users",
    image: projectsData[0].image,
    link: projectsData[0].live,
  },
  {
    id: "mini-2",
    title: "MaSh Clothing",
    subtitle: "E-commerce storefront",
    image: projectsData[1].image,
    link: projectsData[1].live,
  },
  {
    id: "mini-3",
    title: "Gym Website",
    subtitle: "Business site for local gym",
    image: projectsData[2].image,
    link: projectsData[2].live,
  },
];

export const businesses = [
  {
    name: "MaSh Agency",
    role: "Founder",
    description:
      "Offering web development, branding, graphic design, and video editing services for clients and startups.",
    services: ["Websites", "Brand Design", "Video Editing", "Social Content"],
  },
  {
    name: "MaSh Clothing",
    role: "Founder",
    description:
      "E-commerce brand focused on custom apparel design, storefront management, and product listings.",
    services: ["Product Design", "E-commerce", "Store Management"],
    link: "https://mydukaan.io/mashclothing",
  },
];

export const creativeSkills = [
  { name: "Video Editing", icon: <FaPhotoVideo /> },
  { name: "Graphic Design", icon: <FaPencilAlt /> },
  { name: "Branding & Visuals", icon: <FaPalette /> },
  { name: "Merch Design (T-shirt)", icon: <FaTshirt /> },
  { name: "Workflow & Automation", icon: <FaCogs /> },
];

export const stats = [
  {
    icon: <Star size={20} />,
    label: "Projects",
    value: 20,
    suffix: "+",
    percent: 70,
  },
  {
    icon: <Users size={20} />,
    label: "Clients",
    value: 30,
    suffix: "+",
    percent: 85,
  },
  {
    icon: <Award size={20} />,
    label: "Certificates",
    value: 15,
    suffix: "+",
    percent: 60,
  },
];

export const interests = [
  {
    title: "Stock Trading & Investment",
    desc: "Regular market analysis and portfolio building; sharing trading insights and learnings.",
    tag: "Trading",
    icon: <FaChartLine />,
  },
];

export const certificationsData = [
  {
    name: "C-Training (Spoken Tutorial)",
    issuer: "IIT Bombay",
    date: "April 22, 2024",
    details:
      "Completed C programming training with hands-on exercises and assessments.",
  },
  {
    name: "Python Training",
    issuer: "Spoken Tutorial / IIT Bombay",
    date: "May 2024",
    details: "Introduction to Python programming and scripting for automation.",
  },
  {
    name: "Google Play Store Listing Certificate",
    issuer: "Google",
    date: "April 1, 2024",
    details:
      "App listing best practices and publishing workflow on Google Play.",
  },
  {
    name: "Internship Completion Certificate",
    issuer: "Acmegrade Company",
    date: "Dec 2023",
    details:
      "Full-time internship; contributed to product features and testing.",
  },
  {
    name: "National Technology Winner",
    issuer: "TMU / National Level",
    date: "2024",
    details: "Award for technology innovation in university competition.",
  },
  {
    name: "Award-winning Project Certificate",
    issuer: "TMU Project Competition",
    date: "2025",
    details: "Secured 3rd place — trophy & certificate for project excellence.",
  },
  {
    name: "Complete Training Certificate",
    issuer: "APP SQUADZ",
    date: "July 2024",
    details: "Front-end training completion with React.js projects.",
  },
  {
    name: "Multiple Competition Winning Certificates",
    issuer: "Various",
    date: "2022 – 2025",
    details:
      "Certificates from hackathons, design contests, and university events.",
  },
];

export const experienceData = [
  // ---------------- PROFESSIONAL ----------------
  {
    type: "professional",
    title: "Executive Web Developer",
    company: "Ojasvin Group",
    duration: "Feb 2025 – Apr 2025",
    responsibilities: [
      "Developed and managed client websites using MERN stack, ensuring responsive design and smooth backend integration.",
      "Optimized performance, reducing load times by 25% via AWS and Vercel deployments.",
    ],
  },
  {
    type: "professional",
    title: "Intern",
    company: "Acmegrade Company",
    duration: "Oct 2023 – Dec 2023",
    responsibilities: [
      "Supported various projects, contributing to web development tasks and collaborated with the team for timely delivery.",
      "Implemented features using modern frameworks, enhancing project scalability.",
    ],
  },
  {
    type: "professional",
    title: "Front-End Developer Trainee",
    company: "APP SQUADZ",
    duration: "June 2024 – July 2024",
    responsibilities: [
      "Completed React.js training, building responsive web applications with state management and React hooks.",
      "Developed component-based architecture for 3+ apps, improving user experience.",
    ],
  },
  {
    type: "professional",
    title: "Web Development Intern",
    company: "CodeSoft & Cognifyz",
    duration: "May 2024 – June 2024",
    responsibilities: [
      "Developed responsive web pages using HTML, CSS, and JavaScript, implementing interactive elements.",
      "Enhanced overall user experience, resulting in 30% higher engagement metrics.",
    ],
  },

  // ---------------- PERSONAL ----------------
  {
    type: "personal",
    title: "Video Editor & Content Creator",
    company: "Instagram (100K+ Followers)",
    duration: "2023 – Present",
    responsibilities: [
      "Created high-retention reels using advanced cuts, effects, and creative storytelling.",
      "Grew an Instagram page to 100K+ followers with consistent content strategies.",
    ],
  },
  {
    type: "personal",
    title: "Graphic Designer & T-Shirt Artist",
    company: "MaSh Clothing",
    duration: "2022 – Present",
    responsibilities: [
      "Designed 100+ graphics, t-shirt prints, logos, and branding packages.",
      "Delivered print-ready designs and handled custom client orders.",
    ],
  },
  {
    type: "personal",
    title: "Freelance Web Developer",
    company: "MaSh Agency",
    duration: "2022 – Present",
    responsibilities: [
      "Developed portfolio websites, landing pages, and business solutions for clients.",
      "Handled complete workflow: UI/UX → frontend → backend → deployment.",
    ],
  },
  {
    type: "personal",
    title: "Stock Market Trader",
    company: "Self Learning",
    duration: "2021 – Present",
    responsibilities: [
      "Learned chart patterns, price action, and risk management strategies.",
      "Practiced disciplined trading with technical and psychological analysis.",
    ],
  },
];

export const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Teerthanker Mahaveer University, Moradabad",
    duration: "Expected 2027",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Teerthanker Mahaveer University, Moradabad",
    duration: "2022 – 2025",
    gpa: "CGPA: 8.9 / 10",
  },
  {
    degree: "Secondary and Higher Secondary Education",
    institution: "Bharampuri Senior Secondary Public School",
    duration: "2022",
  },
];

export const achievementsData = [
  {
    title: "Instagram Growth",
    year: 2023,
    level: 75,
    metric: "100K+ Followers",
    desc: "Achieved 100k+ followers on Instagram through impactful content creation, video editing, and social media strategy.",
    icon: <Play size={20} />,
  },
  {
    title: "TMU Project Competition",
    year: 2024,
    level: 70,
    metric: "3rd Place",
    desc: "Secured 3rd place in the TMU Project Competition for outstanding innovation.",
    icon: <Award size={20} />,
  },
  {
    title: "Google Certification",
    year: 2024,
    level: 78,
    metric: "Google Certified",
    desc: "Awarded the Google Play Store Listing Certificate by Google.",
    icon: <BarChart3 size={20} />,
  },
  {
    title: "BCA Completion",
    year: 2025,
    level: 82,
    metric: "8.9 CGPA",
    desc: "Completed Bachelor of Computer Applications (BCA) with 8.9 CGPA from TMU.",
    icon: <GraduationCap size={20} />,
  },
  {
    title: "National Technology Winner",
    year: 2024,
    level: 85,
    metric: "Best Project Award",
    desc: "Winner in National Technology Day Competition for Best Project.",
    icon: <Medal size={20} />,
  },
  {
    title: "Speech Master",
    year: 2023,
    level: 60,
    metric: "Round 2 Qualified",
    desc: "Qualified for the Speech Master Competition at TMU.",
    icon: <Mic size={20} />,
  },
  {
    title: "Internships",
    year: 2024,
    level: 80,
    metric: "Internship Completed",
    desc: "Successfully completed multiple internships including MERN Stack Development.",
    icon: <Briefcase size={20} />,
  },
  {
    title: "Freelance Projects",
    year: 2025,
    level: 90,
    metric: "20+ Projects",
    desc: "Delivered 20+ freelance projects including websites, design work, and custom solutions.",
    icon: <FolderKanban size={20} />,
  },
  {
    title: "MaSh Clothing",
    year: 2025,
    level: 88,
    metric: "Brand Sales",
    desc: "Built and scaled MaSh Clothing brand through Instagram marketing.",
    icon: <ShoppingBag size={20} />,
  },
  {
    title: "Video Editing",
    year: 2024,
    level: 85,
    metric: "100+ Videos",
    desc: "Edited 100+ professional videos including promotional and marketing content.",
    icon: <Film size={20} />,
  },
  {
    title: "Graphic Designing",
    year: 2024,
    level: 87,
    metric: "200+ Designs",
    desc: "Designed 200+ graphics including posters, banners, and brand creatives.",
    icon: <PenTool size={20} />,
  },
  {
    title: "Awards & Trophies",
    year: 2025,
    level: 92,
    metric: "Multiple Wins",
    desc: "Received multiple trophies and medals in technology and creativity competitions.",
    icon: <Trophy size={20} />,
  },
];

export const summary =
  "I’m Tanish Jain — a Full-Stack MERN developer and founder of MaSh Agency & MaSh Clothing. I build production-ready web apps (React, Node, MongoDB), design brand-focused UI/UX, and create video content. I combine design, product thinking, and backend engineering to ship polished, scalable products.";

export const whatIDo = [
  "Build production-ready MERN applications (React, Node, MongoDB)",
  "Create responsive UI/UX and brand design (video editing & graphic design)",
  "Implement real-time features (Socket.IO) & payments (Razorpay)",
  "Deploy & scale apps on Vercel / AWS",
  "Run agency operations & e-commerce for MaSh Clothing",
];

export const currentFocus =
  "Improving ApniNoteBook with AI features and real-time collaboration, scaling Mash Clothing storefront, and leveling up AWS deployment skills.";

export const contactInfo = {
  email: "jaintanishh257@gmail.com",
  phone: "+91 9654338441",
  location: "New Delhi, India",
  linkedin: "https://www.linkedin.com/in/tanish-jain-2b374027a",
  github: "https://github.com/tanish-jainnn",
  instagram: "https://instagram.com/tanishjain08",
  whatsapp: "https://wa.me/919654338441",
  portfolio: "https://tanishjain.in",
};

export const softSkills = [
  {
    title: "Problem Solving",
    desc: "Analyze issues quickly and implement fixes.",
  },
  { title: "Communication", desc: "Clear updates and client collaboration." },
  {
    title: "Time Management",
    desc: "Deliver on deadlines and manage priorities.",
  },
  { title: "Creativity", desc: "Design-first thinking for UI & branding." },
  { title: "Adaptability", desc: "Pick up new tools and workflows fast." },
];

export const languages = ["English", "Hindi"];
