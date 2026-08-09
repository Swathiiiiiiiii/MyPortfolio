import {
  Code,
  Database,
  Wrench,
  Brain,
  Server,
  Shield,
  Ambulance,
  Bug,
  Leaf,
  Lock,
  Zap,
  Trophy,
  BookOpen,
  Mic,
  Users,
  Heart,
  Clock,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * ============================================================
 *  SINGLE SOURCE OF TRUTH
 * ============================================================
 *  Every section of the portfolio AND the downloadable resume
 *  are generated from the data in this file. Update anything
 *  here (a new job, skill, achievement, project...) and it will
 *  automatically appear on the website AND in the PDF resume.
 * ============================================================
 */

export const profile = {
  name: "A N Swathi",
  initials: "AS",
  location: "Karnataka, India",
  email: "swathigowda1035@gmail.com",
  githubUser: "Swathiiiiiiiii",
  github: "https://github.com/Swathiiiiiiiii",
  linkedinUser: "swathi-gowda-7713b71bb",
  linkedin: "https://linkedin.com/in/swathi-gowda-7713b71bb",
  roles: [
    "Computer Science Engineer",
    "Machine Learning Enthusiast",
    "Blockchain Developer",
    "AI Innovator",
    "Full Stack Developer",
  ],
  // Short tagline used on the hero
  tagline:
    "Computer Science graduate crafting high-impact solutions across AI, Blockchain, and Cybersecurity with a strong focus on real-world innovation.",
  // Professional summary used at the top of the ATS resume
  summary:
    "Computer Science Engineering graduate (2026, 8.96 CGPA) and Morgan Stanley apprentice with hands-on experience in machine learning, full-stack development, and cybersecurity. Proven record of building end-to-end, real-world solutions across AI, blockchain, and data science. Strong communicator and team leader with active community and NGO involvement.",
} as const;

export interface Experience {
  type: "work";
  title: string;
  company: string;
  location: string;
  period: string;
  status?: string;
  description: string;
  skills: string[];
  featured?: boolean;
}

export const experiences: Experience[] = [
  {
    type: "work",
    title: "Technology Apprentice",
    company: "Morgan Stanley",
    location: "Bangalore, Karnataka",
    period: "2025 – Aug 2026",
    status: "Completed",
    description:
      "Completed a technology apprenticeship gaining hands-on experience in financial technology and modern software development practices at one of the world's leading fintech firms, contributing to production-grade engineering workflows.",
    skills: ["Financial Tech", "Software Development", "Problem Solving", "Agile"],
    featured: true,
  },
];

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  status?: string;
  featured?: boolean;
}

export const education: Education[] = [
  {
    degree: "B.E. in Computer Science & Engineering",
    institution: "Siddaganga Institute of Technology",
    location: "Tumkur, Karnataka",
    period: "Dec 2022 – July 2026",
    grade: "CGPA: 8.96",
    status: "Graduated",
    featured: true,
  },
  {
    degree: "Pre-University (PCMB Stream)",
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Hassan, Karnataka",
    period: "June 2020 – Mar 2022",
    grade: "93%",
  },
  {
    degree: "Secondary Education",
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Hassan, Karnataka",
    period: "June 2019 – May 2020",
    grade: "93%",
  },
];

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  skills: { name: string; level: number }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code,
    color: "text-primary",
    bgColor: "bg-primary/10",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "C", level: 75 },
      { name: "SQL", level: 85 },
      { name: "HTML/CSS", level: 90 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: Server,
    color: "text-accent",
    bgColor: "bg-accent/10",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "Flask", level: 88 },
      { name: "Streamlit", level: 85 },
      { name: "Scikit-learn", level: 90 },
      { name: "Pandas", level: 92 },
      { name: "NumPy", level: 90 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Jupyter", level: 88 },
      { name: "Google Colab", level: 85 },
    ],
  },
  {
    title: "Concepts",
    icon: Brain,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    skills: [
      { name: "Machine Learning", level: 88 },
      { name: "Data Structures", level: 90 },
      { name: "Operating Systems", level: 82 },
      { name: "Computer Networks", level: 80 },
      { name: "DBMS", level: 85 },
      { name: "Project Management", level: 78 },
    ],
  },
];

export interface SoftSkill {
  name: string;
  icon: LucideIcon;
  description: string;
}

// Additional strengths / soft skills — surfaced on the site AND the resume
export const softSkills: SoftSkill[] = [
  {
    name: "Public Speaking",
    icon: Mic,
    description:
      "Confident presenter at technical events, seminars, and college forums.",
  },
  {
    name: "Leadership",
    icon: Trophy,
    description:
      "Led project teams and coordinated peers to deliver under deadlines.",
  },
  {
    name: "Multitasking",
    icon: Zap,
    description:
      "Balances academics, apprenticeship, projects, and volunteering effectively.",
  },
  {
    name: "Team Collaboration",
    icon: Users,
    description:
      "Works fluidly in cross-functional teams and hackathon squads.",
  },
  {
    name: "Time Management",
    icon: Clock,
    description:
      "Prioritises and ships work reliably across competing commitments.",
  },
  {
    name: "Adaptability",
    icon: Sparkles,
    description:
      "Quickly picks up new tools, domains, and problem spaces.",
  },
];

export interface Project {
  title: string;
  description: string;
  icon: LucideIcon;
  tech: string[];
  github: string;
  gradient: string;
  date: string;
}

export const projects: Project[] = [
  {
    title: "Secured Evidence Chain",
    description:
      "A blockchain-based system ensuring integrity and authenticity of digital evidence with encryption and access controls. Creates an immutable ledger for secure and tamper-proof tracking.",
    icon: Shield,
    tech: ["Blockchain", "Encryption", "Access Control", "Web3"],
    github: "#",
    gradient: "from-primary to-rose-500",
    date: "Oct 2024",
  },
  {
    title: "AI Ambulance Booking",
    description:
      "AI-powered emergency response system that predicts case severity and optimizes nearest ambulance dispatch using real-time data, location tracking, and ML classification.",
    icon: Ambulance,
    tech: ["Machine Learning", "Real-time Data", "Location API", "Flask"],
    github: "#",
    gradient: "from-red-500 to-orange-500",
    date: "Nov 2024",
  },
  {
    title: "Cyber Attack Prediction",
    description:
      "ML model using Random Forest to predict cyber attacks and assess severity. Features action recommendation system for security measures with real-time Flask deployment.",
    icon: Bug,
    tech: ["Random Forest", "Flask", "Scikit-learn", "Security"],
    github: "#",
    gradient: "from-accent to-teal-600",
    date: "Sep 2024",
  },
  {
    title: "Plant Disease Detection",
    description:
      "Deep learning model using TensorFlow to detect plant diseases from leaf images. Features a Streamlit web app for user-friendly real-time disease detection.",
    icon: Leaf,
    tech: ["TensorFlow", "Deep Learning", "Streamlit", "Computer Vision"],
    github: "#",
    gradient: "from-emerald-500 to-green-600",
    date: "Oct 2024",
  },
  {
    title: "Smart Traffic Management",
    description:
      "Computer vision-based traffic analysis system using YOLO for vehicle detection and counting. Implements adaptive signal control based on real-time traffic density.",
    icon: Brain,
    tech: ["YOLO", "OpenCV", "Python", "Computer Vision"],
    github: "#",
    gradient: "from-amber-500 to-orange-500",
    date: "Aug 2024",
  },
  {
    title: "Student Performance Predictor",
    description:
      "Machine learning model to predict student academic performance using historical data. Features data visualization dashboard with Pandas and Matplotlib.",
    icon: Database,
    tech: ["Pandas", "Scikit-learn", "Matplotlib", "Flask"],
    github: "#",
    gradient: "from-yellow-500 to-amber-600",
    date: "July 2024",
  },
  {
    title: "Secure File Encryption Tool",
    description:
      "Desktop application for secure file encryption using AES-256. Features password-protected encryption with key derivation and secure file handling.",
    icon: Lock,
    tech: ["Python", "Cryptography", "AES-256", "Tkinter"],
    github: "#",
    gradient: "from-slate-600 to-zinc-700",
    date: "June 2024",
  },
  {
    title: "Real-time Sentiment Analyzer",
    description:
      "NLP-based sentiment analysis tool that analyzes text and social media data in real-time. Uses BERT for accurate sentiment classification.",
    icon: Zap,
    tech: ["NLP", "BERT", "Transformers", "Streamlit"],
    github: "#",
    gradient: "from-pink-500 to-rose-600",
    date: "May 2024",
  },
];

export interface Achievement {
  title: string;
  subtitle: string;
  organization: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const achievements: Achievement[] = [
  {
    title: "3rd Place — HackkShetra 2024",
    subtitle: "Cybersecurity Track",
    organization: "VVCE Mysore",
    icon: Trophy,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
  },
];

export interface Certification {
  title: string;
  platform: string;
  date: string;
}

export const certifications: Certification[] = [
  { title: "Data Structures & Algorithms", platform: "GeeksforGeeks", date: "Sep 2024" },
  { title: "Intro to Machine Learning", platform: "NPTEL", date: "Oct 2024" },
  { title: "Web Development Bootcamp", platform: "Udemy", date: "Jan 2024" },
  { title: "Python & GitHub Web Dev", platform: "Online", date: "July 2024" },
];

export interface Extracurricular {
  title: string;
  organization: string;
  icon: LucideIcon;
  description: string;
}

export const extracurricular: Extracurricular[] = [
  {
    title: "NGO & Community Contributions",
    organization: "Volunteering & Social Impact",
    icon: Heart,
    description:
      "Actively contributes to NGO initiatives and community outreach — organising drives, mentoring, and supporting social-impact programs.",
  },
  {
    title: "7+ Hackathons",
    organization: "National & Institutional",
    icon: Zap,
    description:
      "Active participant in national-level hackathons and coding competitions, including HackkShetra 2024.",
  },
  {
    title: "Public Speaking & Leadership",
    organization: "College Forums & Events",
    icon: Mic,
    description:
      "Presents at technical seminars and leads student teams, sharpening communication and leadership.",
  },
];

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export const contactInfo: ContactLink[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: profile.linkedinUser, href: profile.linkedin },
  { label: "GitHub", value: profile.githubUser, href: profile.github },
  { label: "Location", value: profile.location, href: "#" },
];
