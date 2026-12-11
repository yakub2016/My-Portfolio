import { profile, skillGroups, integrations, pipeline, type Integration } from "./data";

/*
 * Portfolio assistant. Every answer is written from the facts in lib/data.ts,
 * so the bot only says what the site already says. Questions are matched to
 * topics by keywords; a question that matches nothing gets an honest fallback
 * instead of a guess.
 */

type Entry = { keys: string[]; answer: string; smallTalk?: boolean };

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const padded = (s: string) => ` ${key(s)} `;

const groupOf = (title: string) => skillGroups.find((g) => g.title === title);
const itemsOf = (title: string) => groupOf(title)?.items.join(", ") ?? "";

const awsTitles = integrations.filter((i) => i.category === "AWS").map((i) => i.title);
const joinList = (list: string[]) =>
  list.length <= 1 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;

const integrationEntry = (i: Integration): Entry => ({
  keys: [
    i.title,
    ...i.tags,
    ...(i.category === "Payments" ? ["payment", "payments", "payment gateway", "pay"] : []),
    ...(i.category === "APIs" ? ["api", "apis", "rest"] : []),
  ].map(key),
  answer: `${i.summary}\n\nWhat he has done with it:\n${i.points.map((p) => `• ${p}`).join("\n")}`,
});

const entries: Entry[] = [
  // Small talk: only used when nothing else matches.
  {
    smallTalk: true,
    keys: ["hi", "hello", "hey", "hiya", "greetings", "good morning", "good afternoon", "good evening"],
    answer: `Hi there! I'm the assistant on ${profile.name}'s portfolio. Ask me about his skills, experience, integrations or how to get in touch.`,
  },
  {
    smallTalk: true,
    keys: ["thanks", "thank you", "thx", "cheers"],
    answer: "You're welcome! Anything else you'd like to know?",
  },
  {
    smallTalk: true,
    keys: ["bye", "goodbye", "see you", "cya"],
    answer: "Thanks for stopping by! Come back anytime, and the contact form is always there if you'd like to reach out.",
  },

  // About the assistant and the person
  {
    keys: ["are you a bot", "are you ai", "are you real", "are you human", "who are you", "what are you", "chatbot"],
    answer:
      "I'm an assistant built into this portfolio. I only answer from what's published on this site. For anything beyond that, the contact form is the best way to reach Yakub.",
  },
  {
    keys: ["who is yakub", "who is he", "about yakub", "about him", "introduce yourself", "introduction", "who is this"],
    answer: `${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.tagline}`,
  },
  {
    keys: ["experience", "experienced", "how long", "how many years", "years", "career"],
    answer: `${profile.firstName} has ${profile.yearsExperience}+ years of experience building production web applications. He is currently working at ${profile.company} as a ${profile.role}.`,
  },
  {
    keys: ["where", "location", "based", "located", "city", "country", "live", "where is he"],
    answer: `He's based in ${profile.location}.`,
  },
  {
    keys: ["hire", "hiring", "available", "availability", "open to", "job", "freelance", "recruit", "opportunity", "opportunities"],
    answer: `Yes, he's open to new opportunities. The quickest way to start a conversation is the contact form on this page, or you can email him at ${profile.email}.`,
  },
  {
    keys: ["contact", "email", "mail", "reach", "get in touch", "message"],
    answer: `The easiest way is the contact form in the Contact section. You can also email him directly at ${profile.email}.`,
  },
  {
    keys: ["phone", "phone number", "number", "call", "whatsapp", "mobile"],
    answer: `I don't have a phone number listed on the site. The contact form or email (${profile.email}) is the best way to reach him.`,
  },
  {
    keys: ["github", "repos", "repositories", "source code", "code"],
    answer: `You can see his code on GitHub: https://github.com/${profile.github}`,
  },
  {
    keys: ["linkedin"],
    answer: `You can find him on LinkedIn: ${profile.linkedin}`,
  },
  {
    keys: ["twitter", "x account", "x profile"],
    answer: `You can follow him on X: ${profile.x}`,
  },

  // Skills
  {
    keys: ["skills", "skill", "stack", "tech stack", "technologies", "tools", "what can he do"],
    answer: `Here's his stack, grouped the way he works:\n${skillGroups.map((g) => `• ${g.title}: ${g.items.join(", ")}`).join("\n")}`,
  },
  {
    keys: ["backend", "back end", "server side", "spring boot", "java", "node", "node js", "express"],
    answer: `On the backend he works with ${itemsOf("Backend")}. ${groupOf("Backend")?.blurb ?? ""}`,
  },
  {
    keys: ["frontend", "front end", "react", "typescript", "javascript", "tailwind", "ui"],
    answer: `On the frontend he works with ${itemsOf("Frontend")}. ${groupOf("Frontend")?.blurb ?? ""}`,
  },
  {
    keys: ["database", "databases", "sql", "mysql", "postgres", "postgresql", "mongodb", "mongo", "redis"],
    answer: `For data he works with ${itemsOf("Data")}. ${groupOf("Data")?.blurb ?? ""}`,
  },
  {
    keys: ["devops", "linux", "nginx"],
    answer: `For deployment and infrastructure he uses ${itemsOf("Cloud & DevOps")}. ${groupOf("Cloud & DevOps")?.blurb ?? ""}`,
  },
  {
    keys: ["learning", "currently learning", "studying"],
    answer: `He's currently learning ${profile.learning.join(", ")}.`,
  },

  // AWS (overall, then each service through the integration entries below)
  {
    keys: ["aws", "amazon", "amazon web services", "cloud"],
    answer: `Yes, he does. He has deployed production applications on AWS. He has worked with ${joinList(
      awsTitles,
    )}, and runs the servers with Nginx and Linux.`,
  },

  // Each integration (Razorpay, REST APIs, EC2, RDS, ElastiCache) is generated from lib/data.ts
  ...integrations.map(integrationEntry),

  // Architecture and projects
  {
    keys: ["architecture", "how do you deploy", "deploy", "deployment", "production setup", "how it fits together", "pipeline", "how it works"],
    answer: `A typical setup looks like this: ${pipeline.map((p) => `${p.label} (${p.note})`).join(" → ")}.`,
  },
  {
    keys: ["projects", "project", "portfolio", "built", "worked on", "examples", "what has he made"],
    answer: `His main work is in the Integrations section: ${integrations.map((i) => i.title).join(", ")}.`,
  },
];

const FALLBACK =
  "I'm not sure about that one, and I'd rather not guess. I can answer questions about Yakub's skills, experience, AWS work, payment integrations, REST APIs, or how to get in touch.";

export const suggestions = [
  "Does Yakub know AWS?",
  "What are his skills?",
  "Tell me about the Razorpay work",
  "How can I contact him?",
];

function score(entry: Entry, q: string) {
  let n = 0;
  for (const k of entry.keys) {
    if (k && q.includes(` ${k} `)) n += k.includes(" ") ? 2 : 1;
  }
  return n;
}

/** Answers a visitor's question using only the portfolio's own data. */
export function answer(question: string): string {
  const q = padded(question);
  const scored = entries.map((e) => ({ e, s: score(e, q) })).filter((x) => x.s > 0);
  if (scored.length === 0) return FALLBACK;

  // Small talk only counts when nothing else matched ("hi, does he know AWS" gets the AWS answer).
  const topical = scored.filter((x) => !x.e.smallTalk);
  const pool = topical.length ? topical : scored;
  pool.sort((a, b) => b.s - a.s);
  const best = pool[0].s;
  return pool
    .filter((x) => x.s === best)
    .slice(0, 2)
    .map((x) => x.e.answer)
    .join("\n\n");
}
