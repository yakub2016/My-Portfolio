export const profile = {
  name: "Yakub Moodu",
  firstName: "Yakub",
  github: "yakub2016",
  role: "Full-Stack Developer",
  company: "Spack Solutions",
  location: "Hyderabad, India",
  email: "yakubmood2016@gmail.com",
  linkedin: "https://www.linkedin.com/in/mooduyakub/",
  x: "https://x.com/MoodYakub",
  yearsExperience: 2,
  tagline:
    "2+ years building production web applications: REST APIs, payment integrations and AWS infrastructure, from database schema to interface.",
  roles: [
    "Full-Stack Developer",
    "Spring Boot Engineer",
    "Node.js API Builder",
    "Payments Integrator",
    "AWS Deployer",
  ],
  learning: ["System Design", "Advanced TypeScript", "Cloud Architecture"],
};

export type SkillGroup = { title: string; blurb: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    blurb: "REST APIs, auth, business logic that scales.",
    items: ["Java", "Spring Boot", "Node.js", "Express"],
  },
  {
    title: "Frontend",
    blurb: "Fast, accessible, responsive interfaces.",
    items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Data",
    blurb: "Relational and document stores, modelled well.",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    blurb: "From git push to HTTPS in production.",
    items: ["AWS", "Nginx", "Linux", "Git", "GitHub"],
  },
];

export type IntegrationCategory = "Payments" | "APIs" | "AWS";

export type Integration = {
  title: string;
  category: IntegrationCategory;
  summary: string;
  /** What I actually built or configured, shown as bullets. */
  points: string[];
  tags: string[];
  /** Icon key from lib/icons.tsx `integrationIcons`. */
  icon: string;
  /** Two grays for the card artwork. */
  accent: [string, string];
  featured?: boolean;
};

// EDIT THIS LIST: adjust the wording so every line matches your real work.
export const integrations: Integration[] = [
  {
    title: "Razorpay Payments",
    category: "Payments",
    summary:
      "End-to-end online payments for Indian customers: order creation on the server, secure checkout on the client and verified confirmation.",
    points: [
      "Server-side order creation, so amounts can never be tampered with in the browser",
      "Checkout with signature verification (HMAC SHA-256) before any order is marked paid",
      "Webhook handling for payment captured / failed events, with idempotent updates",
      "Refund and payment status reconciliation against the database",
    ],
    tags: ["Razorpay", "Webhooks", "Node.js", "HMAC"],
    icon: "razorpay",
    accent: ["#262626", "#525252"],
    featured: true,
  },
  {
    title: "REST API Integration",
    category: "APIs",
    summary:
      "Connecting front ends to third-party and internal services with clean, typed clients and predictable error handling.",
    points: [
      "Typed API clients with retries, timeouts and error mapping",
      "JWT-based authentication and role checks on protected routes",
      "Pagination, filtering and input validation on the server",
    ],
    tags: ["REST", "JWT", "Spring Boot", "Express"],
    icon: "api",
    accent: ["#1f1f1f", "#737373"],
  },
  {
    title: "AWS EC2",
    category: "AWS",
    summary:
      "Hosting application servers on EC2 with a reverse proxy, SSL and a repeatable deployment process.",
    points: [
      "Launched and configured Linux instances with security groups and Elastic IPs",
      "Nginx as reverse proxy with HTTPS certificates",
      "Deployment from git with restart and rollback steps",
    ],
    tags: ["EC2", "Linux", "Nginx", "Elastic IP"],
    icon: "ec2",
    accent: ["#333333", "#a3a3a3"],
  },
  {
    title: "AWS RDS",
    category: "AWS",
    summary:
      "Managed relational databases on RDS, with the schema, backups and access rules set up for production use.",
    points: [
      "Provisioned MySQL / PostgreSQL instances inside a private subnet",
      "Schema design, migrations and indexing for query performance",
      "Automated backups and restricted access from application servers only",
    ],
    tags: ["RDS", "MySQL", "PostgreSQL", "VPC"],
    icon: "rds",
    accent: ["#2b2b2b", "#5c5c5c"],
  },
  {
    title: "AWS ElastiCache",
    category: "AWS",
    summary:
      "Redis caching with ElastiCache to cut database load and speed up frequently read data.",
    points: [
      "Cache-aside pattern for hot read endpoints",
      "TTL and invalidation rules so cached data stays correct",
      "Session and rate-limit storage kept outside the application server",
    ],
    tags: ["ElastiCache", "Redis", "Caching"],
    icon: "elasticache",
    accent: ["#3a3a3a", "#8a8a8a"],
  },
];

export type ExperienceItem = { role: string; company: string; location: string; period: string; points: string[] };

// Only facts already stated on the site. Add older roles here if you want them shown.
export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Developer",
    company: "Spack Solutions",
    location: "Hyderabad, India",
    period: "2+ years · Present",
    points: [
      "Designs and builds web applications end to end, from database schema to API to interface",
      "Builds REST APIs and payment integrations, and deploys them to production on AWS",
      "Works across Spring Boot, Node.js and React to ship features to production",
    ],
  },
];

export const pipeline = [
  { label: "React UI", note: "Client" },
  { label: "EC2 + Elastic IP", note: "AWS" },
  { label: "Nginx + SSL", note: "Reverse proxy" },
  { label: "Express / Spring", note: "API" },
  { label: "RDS + ElastiCache", note: "Data & cache" },
];
