/**
 * All portfolio content lives here. Edit this file to update the site.
 * Optional details that are not known yet are `null`; the page leaves them out.
 */
import workshopCertificate from "@/assets/kshitij-workshop-certificate.jpg.asset.json";
import legacyScreenshot from "@/assets/legacy-shopping.jpg.asset.json";
import studymateScreenshot from "@/assets/studymate-ai.jpg.asset.json";
import portrait from "@/assets/rousan-ray-portrait.jpg.asset.json";

export const githubUrl = "https://github.com/rousan4401-arch";
export const linkedinUrl = "https://www.linkedin.com/in/rousan-ray-a3416140b";

export const profile = {
  name: "Rousan Ray",
  title: "Aspiring Software Developer",
  subtitle: ["BCA Student", "Programming Enthusiast", "Technology Explorer"],
  intro: "Building my future in technology, one project and one line of code at a time.",
  university: "Maulana Abul Kalam Azad University of Technology",
  photo: portrait.url,
};

export const about = {
  paragraphs: [
    "I am a first-year Bachelor of Computer Applications (BCA) student at Maulana Abul Kalam Azad University of Technology (MAKAUT), studying at the university's in-house campus.",
    "My programming journey began with Python, and I am currently learning C programming to strengthen my understanding of programming fundamentals and problem-solving.",
    "Alongside my academics, I have approximately 3 months of experience in the BPO industry, where I developed practical skills in communication, customer interaction, teamwork and handling real-world situations.",
    "I am currently focused on building a strong foundation in computer science, improving my programming abilities and exploring different areas of technology. I believe in continuous learning and gaining practical experience through projects, workshops and hands-on development.",
  ],
};

export type EducationEntry = {
  stage: "Current" | "Previous";
  degree: string;
  institution: string;
  campus: string | null;
  /** Short facts shown as chips, e.g. period and status. */
  details: string[];
};

export const education: EducationEntry[] = [
  {
    stage: "Current",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    campus: "University In-house Campus",
    details: ["2026 – Present", "First Year"],
  },
  {
    stage: "Previous",
    degree: "Higher Secondary Education (Class XII)",
    institution: "Shree Jain Vidyalaya, Kolkata",
    campus: null,
    details: ["Completed"],
  },
  {
    stage: "Previous",
    degree: "Secondary Education (Class X)",
    institution: "Shree Jain Vidyalaya, Kolkata",
    campus: null,
    details: ["Completed"],
  },
];

export type SkillGroup = {
  title: string;
  /** `level` is an honest label such as "Beginner"; null shows the name alone. */
  skills: { name: string; level: string | null }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: "Beginner" },
      { name: "C Programming", level: "Currently Learning" },
    ],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript"].map((name) => ({ name, level: null })),
  },
  {
    title: "Professional Skills",
    skills: [
      "Communication",
      "Customer Interaction",
      "Teamwork",
      "Problem Solving",
      "Adaptability",
    ].map((name) => ({ name, level: null })),
  },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  /** Screenshot URL; null shows the card without a picture. */
  image: string | null;
  liveUrl: string;
  /** GitHub repository; null hides the button. */
  repoUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "Legacy",
    tagline: "Online Shopping Platform",
    description:
      "A modern e-commerce project focused on creating a user-friendly online shopping experience with product discovery and shopping functionality.",
    tags: ["E-commerce", "Web App", "Online Shopping"],
    image: legacyScreenshot.url,
    liveUrl: "https://legacy-mobile-e-comm-5a74.bolt.host",
    repoUrl: null,
  },
  {
    title: "StudyMate AI",
    tagline: "AI-Powered Study Assistant",
    description:
      "An AI-powered study assistant that helps students understand difficult concepts, solve maths problems, learn programming, prepare for exams and get simple explanations instantly. Its goal is to make learning easier, smarter and faster for every student.",
    tags: ["AI", "Study Assistant", "Education"],
    image: studymateScreenshot.url,
    liveUrl: "https://studymate-ai-2812.ai.studio",
    repoUrl: null,
  },
];

export const experience = [
  {
    role: "BPO / Customer Support Experience",
    duration: "Approximately 3 months",
    description:
      "Worked in the BPO industry, gaining practical experience in customer interaction, communication, teamwork and handling real-world customer situations.",
  },
];

export type Achievement = {
  title: string;
  organiser: string;
  event: string;
  date: string;
  award: string;
  /** Certificate image URL; null shows the card without a preview. */
  certificate: string | null;
};

export const achievements: Achievement[] = [
  {
    title: "Kolkata Tech Workshop",
    organiser: "Kshitij, IIT Kharagpur",
    event: "Kshitij 2027",
    date: "1 November 2026",
    award: "Certificate of Participation",
    certificate: workshopCertificate.url,
  },
];

export type SocialKind = "email" | "github" | "linkedin" | "instagram";

export const socials: { kind: SocialKind; label: string; handle: string; href: string }[] = [
  {
    kind: "email",
    label: "Email",
    handle: "rousan4401@gmail.com",
    href: "mailto:rousan4401@gmail.com",
  },
  { kind: "github", label: "GitHub", handle: "rousan4401-arch", href: githubUrl },
  { kind: "linkedin", label: "LinkedIn", handle: "Rousan Ray", href: linkedinUrl },
  {
    kind: "instagram",
    label: "Instagram",
    handle: "@__r_o_u_s_a_n__",
    href: "https://www.instagram.com/__r_o_u_s_a_n__/",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
