/**
 * All portfolio content lives here. Edit this file to update the site.
 * Items marked `placeholder: true` are shown with a "Placeholder" tag until replaced.
 */
import portrait from "@/assets/rousan-ray-portrait.jpg.asset.json";

export const profile = {
  name: "Rousan Ray",
  /** Headline shown centred at the top of the page. */
  title: "Software Engineer",
  role: "First-year BCA student",
  university: "Maulana Abul Kalam Azad University of Technology",
  universityShort: "MAKAUT",
  intro:
    "I'm a first-year BCA student learning to build software, one program and one web page at a time.",
  /** Square portrait; set to null to show the placeholder avatar. */
  photo: portrait.url as string | null,
};

export const about = {
  paragraphs: [
    "I'm currently pursuing a Bachelor of Computer Applications at Maulana Abul Kalam Azad University of Technology. I'm building a foundation in programming with C and Python, and learning how the web works with HTML, CSS and JavaScript.",
  ],
  placeholderNote:
    "Add a few lines about your interests, what you enjoy building and what you want to learn next.",
};

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Maulana Abul Kalam Azad University of Technology",
    status: "First year",
    period: "Add start year – Present",
  },
];

export const skillGroups = [
  { title: "Programming", skills: ["C programming", "Python"] },
  { title: "Web", skills: ["HTML", "CSS", "JavaScript"] },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string | null;
  placeholder: boolean;
};

export const projects: Project[] = [1, 2, 3].map((n) => ({
  title: `Project ${n}`,
  description: "Add a short description of what this project does and what you learned.",
  tags: ["Add tech used"],
  link: null,
  placeholder: true,
}));

export type Achievement = {
  kind: "Achievement" | "Workshop";
  title: string;
  detail: string;
  placeholder: boolean;
};

export const achievements: Achievement[] = [
  {
    kind: "Achievement",
    title: "Achievement title",
    detail: "Add the name, organiser and date of an achievement.",
    placeholder: true,
  },
  {
    kind: "Workshop",
    title: "Workshop title",
    detail: "Add the name, organiser and date of a workshop you attended.",
    placeholder: true,
  },
];

export type SocialKind = "email" | "github" | "linkedin" | "instagram";

export const socials: { kind: SocialKind; label: string; handle: string; href: string | null }[] = [
  {
    kind: "email",
    label: "Email",
    handle: "rousan4401@gmail.com",
    href: "mailto:rousan4401@gmail.com",
  },
  {
    kind: "github",
    label: "GitHub",
    handle: "rousan4401-arch",
    href: "https://github.com/rousan4401-arch",
  },
  // Profile link still needed: set href to the LinkedIn profile URL.
  { kind: "linkedin", label: "LinkedIn", handle: "Rousan Ray", href: null },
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
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
