export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "humma-fullstack",
    company: "PT Humma Teknologi Indonesia",
    role: "Fullstack Developer",
    duration: "Sep 2022 - Now",
    description: "Developed and maintained end-to-end digital solutions across web, mobile, and cloud environments, covering the entire software development lifecycle from planning and implementation to deployment and maintenance. Built responsive web applications, cross-platform mobile applications, backend services, and API integrations while ensuring performance, scalability, security, and maintainability. Managed server infrastructure, containerized applications, and CI/CD pipelines to streamline development and deployment processes, while collaborating with cross-functional teams to deliver reliable, user-focused solutions that support business objectives and operational efficiency.",
    technologies: ["Laravel", "ReactJs", "NextJs", "Flutter", "Docker", "Python", "C#", "Firebase"],
  },
  {
    id: "expinc-freelance",
    company: "ExpInc",
    role: "Freelance - Fullstack Developer & UI/UX Designer",
    duration: "Apr 2023 - Sep 2023",
    description: "Developing website-based applications using the ReactJs framework and creating game application displays using Figma",
    technologies: ["ReactJs", "Figma", "Firebase"],
  },
  {
    id: "humma-intern",
    company: "PT Humma Teknologi Indonesia",
    role: "Intern - Fullstack Developer",
    duration: "Jul 2019 - Dec 2019",
    description: "Developing website-based applications using the Laravel and Codeigniter3 frameworks",
    technologies: ["Laravel", "Codeigniter3", "MySQL", "Bootstrap"],
  }
];
