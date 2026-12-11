import type { IconType } from "react-icons";
import {
  SiSpringboot, SiNodedotjs, SiExpress, SiReact, SiTypescript, SiJavascript,
  SiTailwindcss, SiHtml5, SiCss, SiMysql, SiPostgresql, SiMongodb,
  SiNginx, SiLinux, SiGit, SiGithub, SiRedis, SiRazorpay,
} from "react-icons/si";
import { FaJava, FaAws, FaServer, FaDatabase, FaBolt, FaPlug } from "react-icons/fa";

export const techIcons: Record<string, { icon: IconType; color: string }> = {
  Java: { icon: FaJava, color: "#d4d4d4" },
  "Spring Boot": { icon: SiSpringboot, color: "#d4d4d4" },
  "Node.js": { icon: SiNodedotjs, color: "#d4d4d4" },
  Express: { icon: SiExpress, color: "#d4d4d4" },
  React: { icon: SiReact, color: "#d4d4d4" },
  TypeScript: { icon: SiTypescript, color: "#d4d4d4" },
  JavaScript: { icon: SiJavascript, color: "#d4d4d4" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#d4d4d4" },
  HTML5: { icon: SiHtml5, color: "#d4d4d4" },
  CSS3: { icon: SiCss, color: "#d4d4d4" },
  MySQL: { icon: SiMysql, color: "#d4d4d4" },
  PostgreSQL: { icon: SiPostgresql, color: "#d4d4d4" },
  MongoDB: { icon: SiMongodb, color: "#d4d4d4" },
  AWS: { icon: FaAws, color: "#d4d4d4" },
  Nginx: { icon: SiNginx, color: "#d4d4d4" },
  Linux: { icon: SiLinux, color: "#d4d4d4" },
  Git: { icon: SiGit, color: "#d4d4d4" },
  GitHub: { icon: SiGithub, color: "#d4d4d4" },
  Redis: { icon: SiRedis, color: "#d4d4d4" },
};

/** Icons for the integration cards (lib/data.ts `Integration.icon`). */
export const integrationIcons: Record<string, { icon: IconType; color: string }> = {
  razorpay: { icon: SiRazorpay, color: "#d4d4d4" },
  api: { icon: FaPlug, color: "#d4d4d4" },
  ec2: { icon: FaServer, color: "#d4d4d4" },
  rds: { icon: FaDatabase, color: "#d4d4d4" },
  elasticache: { icon: FaBolt, color: "#d4d4d4" },
};

