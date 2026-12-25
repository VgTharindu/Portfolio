export const site = {
  name: "VG Tharindu Sampath",
  short: "Vg Tharindu",
  url: "https://vgtharindu-portfolio.vercel.app",
  email: "vgtharindu165@gmail.com",
  github: "https://github.com/VgTharindu",
  linkedin: "https://www.linkedin.com/in/vgtharindu",
  w3fKey: "008d013b-0c6d-494b-bc53-46cbb825ec3c",
  photo: "/images/vg.jpg",
  cv: "/assets/Tharindu_Sampath_CV.pdf",
  socials: [
    ["Email", "✉", "mailto:vgtharindu165@gmail.com"],
    ["LinkedIn", "in", "https://www.linkedin.com/in/vgtharindu"],
    ["GitHub", "</>", "https://github.com/VgTharindu"],
    ["Facebook", "f", "https://www.facebook.com/share/1aWBQVcu1p/"],
    ["Instagram", "ig", "https://www.instagram.com/vgthrindu?igsh=d2puZTRpOHJ1NTBu"],
    ["X", "𝕏", "https://x.com/VgTharindu54513"],
  ],
};

export const roles = ["Software Developer", "React Developer", "Java Developer", "Full Stack Dev", "Web Developer", "Problem Solver", "Open Source Fan"];

export const hero = {
  greeting: "Hello, world",
  tagline: "Aspiring Software Engineer. Passionate IT Student | Exploring the Boundless World of Technology",
  stats: [["4+", "Four Coding"], ["10+", "Projects Built"], ["5+", "Tech Stack"]],
};

export const about = {
  paras: [
    "Hey! I'm **VG Tharindu Sampath**, an undergraduate student at SLIATE with a deep passion for software development . I love turning complex problems into clean, functional solutions.",
    "My journey started with curiosity about how applications work under the hood. That curiosity evolved into a real love for **programming, system design, and building things** that people actually use.",
    "Currently sharpening my skills across the full stack with a strong focus on **backend systems, React development, and modern web technologies**.",
  ],
  info: [
    ["🎓", "Institute:", "SLIATE"], ["📄", "Qualification:", "HND in Information Technology"],
    ["🎯", "Goal:", "Become a Software Engineer"], ["💼", "Experience:", "Intern @ Rightmo Web Solutions"],
    ["📍", "Location:", "Sri Lanka"], ["💬", "Languages:", "Sinhala, English"],
  ],
  edu: {
    degree: "Higher National Diploma in Information Technology",
    school: "SLIATE — Sri Lanka Institute of Advanced Technological Education",
    years: "2024 - present",
    badge: "Undergraduate · In Progress",
  },
  json: `// Developer Profile
const dev = {
  name: "VG Tharindu Sampath",
  alias: "Vg Tharindu",
  education: "HND IT @ SLIATE",
  status: "Undergraduate Student",
  location: "Sri Lanka 🇱🇰",
  mainLanguage: "Java",
  currentlyDoing: [
    "Interning @ Rightmo Web Solutions",
    "Building full-stack projects",
    "Growing every day",
  ],
  passion: "Software Engineering",
  available: true,
};`,
};

export const experience = {
  role: "Software Engineer Intern",
  company: "Rightmo Web Solutions (PVT) LTD",
  date: "2026 — Present",
  desc: "Working as a Software Engineer Intern, contributing to real-world web development projects. Gaining hands-on experience with modern technologies, collaborative development workflows, and professional software engineering practices.",
  tags: ["Web Development", "Full Stack", "Git", "Agile"],
  badge: "🟢 Currently Working",
};

export const skills = [
  { title: "⚡ Programming Languages", items: [["Java", 90, true], ["JavaScript", 80], ["C#", 70], ["PHP", 65]], tags: ["IntelliJ IDEA", "OOP (Java 85%)"] },
  { title: "🌐 Web Development", items: [["HTML / CSS", 90], ["Bootstrap", 80], ["React.js", 80], ["Tailwind CSS", 75]], tags: ["JavaScript", "REST API", "Node.js"] },
  { title: "🗄️ Database & Backend", items: [["MySQL", 85], ["PostgreSQL", 65], ["Node.js", 75], ["Firebase", 70], ["Supabase", 70]], tags: ["XAMPP", "WAMP", "phpMyAdmin", "Neon"] },
  { title: "📱 Mobile Development", items: [["Flutter", 60], ["Dart", 60], ["Android (Java)", 65]], tags: ["Android Studio", "Firebase"] },
] as { title: string; items: (string | number | boolean)[][]; tags: string[] }[];

export const techStack = ["Java", "JavaScript", "React.js", "Next.js", "PHP", "Laravel", "MySQL", "PostgreSQL", "C#", "HTML", "CSS", "Bootstrap", "Tailwind CSS"];

export const tools = ["Git", "GitHub", "Postman", "Docker", "Linux", "Agile / Scrum", "DBeaver", "XAMPP", "WAMP", "Supabase", "Cloudinary", "Railway"];

type P = { name: string; desc: string; stack: string[]; status: "Completed" | "In Progress"; featured?: boolean; image: string; github?: string; live?: string; linkedin?: string; letter?: { file: string; title: string; download: string } };

export const projects: P[] = [
  {
    name: "CareerNexus (Job Portal)",
    desc: "CareerNexus is an AI-powered campus recruitment platform built as my HND final project at SLIATE Labuduwa. The system provides three role-based portals — Student, Company, and Admin — where students can discover verified job listings and apply with AI-evaluated CVs, companies manage applicants through an intelligent Kanban pipeline, and administrators oversee platform analytics and governance. Built with React.js, Node.js, PostgreSQL, and Google Gemini AI. Deployed live on Vercel and Railway...",
    stack: ["React.js", "Node.js", "PostgreSQL", "Google Gemini AI"], status: "Completed", featured: true, image: "/images/careernexus.png",
    live: "https://careernexus-vg.vercel.app/",
    linkedin: "https://www.linkedin.com/posts/vgtharindu_careernexus-fullstackdevelopment-reactjs-activity-7507722723427631104-oGcO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEKV94QBrEzuOKrQUPFXo5gvmd7V_NKcd7c",
  },
  {
    name: "Learn.lk (LMS)",
    desc: "learn.lk is a complete educational platform designed to make online learning and student management more efficient and accessible for Advanced Level (A/L) students..",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap", "MySQL", "XAMPP"], status: "Completed", image: "/images/learnlk.png",
    github: "https://github.com/VgTharindu/Learn.lk.git",
    linkedin: "https://www.linkedin.com/posts/tharindu-sampath-0b0158272_sliate-webdevelopment-bootstrap-activity-7359614728916160514-P8Nu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEKV94QBrEzuOKrQUPFXo5gvmd7V_NKcd7c",
  },
  {
    name: "Portfolio Website",
    desc: "My personal portfolio, redesigned and rebuilt with Next.js. A responsive single-page site with a modern hero section, smooth scroll animations, in-page CV preview, a working contact form, and SEO with structured data. Deployed on Vercel.",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Vercel"], status: "In Progress", image: "/images/portfolio-nextjs.png",
    live: "https://vgtharindu-portfolio.vercel.app/",
    linkedin: "https://lnkd.in/p/gc9b4YMR",
  },
  {
    name: "E-Channeling System",
    desc: "I’m happy to share a web-based Doctor E-Channeling System that I designed and developed as a full-stack web application project. The goal of this system is to make the doctor appointment booking process easier and more efficient by allowing users to search and book doctors based on specialization, hospital, and location.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "XAMPP"], status: "Completed", image: "/images/echanneling.png",
    github: "https://github.com/VgTharindu/MediQ-e-channeling-system-.git",
    linkedin: "https://www.linkedin.com/posts/tharindu-sampath-0b0158272_fullstackdeveloper-webdevelopment-php-activity-7441704030457901056-B_3A?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEKV94QBrEzuOKrQUPFXo5gvmd7V_NKcd7c",
  },
  {
    name: "MediQ: Antibiotics Usage Analysis Website",
    desc: "MediQ, an Antibiotics Usage Analysis system designed to empower hospitals with precise, real-time antibiotic management!",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap", "MySQL"], status: "Completed", featured: true, image: "/images/mediq.jpeg",
    live: "https://mediq.42web.io/karapitiya/?i=1",
    letter: { file: "/assets/Dr_Lakmal_Fonseka_Letter.pdf", title: "Letter of Appreciation - Dr. Lakmal Fonseka", download: "Dr_Lakmal_Fonseka_Letter.pdf" },
  },
  {
    name: "QR generator",
    desc: "The goal was to create a simple, fast, and user-friendly QR generator that works directly inside the browser — no backend required.",
    stack: ["HTML", "CSS", "JavaScript"], status: "Completed", image: "/images/qr.png",
    github: "https://github.com/VgTharindu/QR-Genarator.git", live: "https://vgtharindu.github.io/QR-Genarator/",
    linkedin: "https://www.linkedin.com/posts/tharindu-sampath-0b0158272_sliate-webdevelopment-javascript-activity-7396766730645094401-Y_F6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEKV94QBrEzuOKrQUPFXo5gvmd7V_NKcd7c",
  },
];

// Skill tiles for the icon grid: [name, percent, icon key]


// Visible on the page AND used for search/AI answers. Keep every answer true and up to date.
export const faqs = [
  ["Who is VG Tharindu Sampath?", "VG Tharindu Sampath, also known as vgtharindu, is a Software Engineer Intern at Rightmo Web Solutions (PVT) LTD and an HND in Information Technology undergraduate at SLIATE, Sri Lanka."],
  ["What technologies does Tharindu Sampath work with?", `Tharindu works with ${techStack.join(", ")}. His tools include ${tools.join(", ")}.`],
  ["What projects has Tharindu Sampath built?", "His projects include CareerNexus (an AI-powered campus recruitment platform), Learn.lk (a learning management system for A/L students), an E-Channeling System, MediQ (an antibiotics usage analysis system for hospitals) and a browser-based QR generator."],
  ["How can I contact VG Tharindu Sampath?", `Email ${site.email}, or connect through LinkedIn (linkedin.com/in/vgtharindu) or GitHub (github.com/VgTharindu).`],
];
