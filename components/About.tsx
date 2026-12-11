"use client";
import { motion } from "framer-motion";
import { FiBriefcase, FiClock, FiMapPin, FiBookOpen } from "react-icons/fi";
import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import Reveal from "./Reveal";
import LocalTime from "./LocalTime";
import Pipeline from "./Pipeline";

const code: { k: string; v: string; c: string }[] = [
  { k: "name", v: `"${profile.name}"`, c: "text-neutral-300" },
  { k: "role", v: `"${profile.role}"`, c: "text-neutral-300" },
  { k: "backend", v: `["Spring Boot", "Express"]`, c: "text-neutral-200" },
  { k: "frontend", v: `["React", "TypeScript"]`, c: "text-neutral-200" },
  { k: "cloud", v: `["AWS", "Nginx"]`, c: "text-neutral-200" },
  { k: "coffee", v: "Infinity", c: "text-neutral-300" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="About"
        title={<>Engineer by trade, <span className="text-neutral-400">builder</span> at heart.</>}
        sub="I care about clean architecture, fast interfaces and shipping things that actually work in production."
      />

      <div className="grid gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotlightCard className="h-full">
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-neutral-400/80" />
                <span className="h-3 w-3 rounded-full bg-neutral-400/80" />
                <span className="h-3 w-3 rounded-full bg-neutral-400/80" />
                <span className="ml-3 font-mono text-xs text-neutral-500">yakub.ts</span>
              </div>
              <pre className="overflow-x-auto font-mono text-[13px] leading-7 sm:text-sm">
                <motion.code
                  className="block"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={{ show: { transition: { staggerChildren: 0.12 } } }}
                >
                  <motion.span className="block" variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}>
                    <span className="text-primary-400">const</span> <span className="text-neutral-300">developer</span>{" "}
                    <span className="text-neutral-500">=</span> {"{"}
                  </motion.span>
                  {code.map((l) => (
                    <motion.span
                      key={l.k}
                      className="block pl-5"
                      variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}
                    >
                      <span className="text-neutral-200">{l.k}</span>
                      <span className="text-neutral-500">: </span>
                      <span className={l.c}>{l.v}</span>
                      <span className="text-neutral-500">,</span>
                    </motion.span>
                  ))}
                  <motion.span className="block" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
                    {"};"}
                    <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-primary-400" />
                  </motion.span>
                </motion.code>
              </pre>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.1}>
          <SpotlightCard className="h-full">
            <div className="relative flex h-full min-h-56 flex-col justify-between overflow-hidden p-6">
              <div className="absolute -right-10 -top-10 h-48 w-48">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute inset-0 rounded-full border border-primary-400/40 animate-ping"
                    style={{ animationDuration: "3s", animationDelay: `${i}s` }}
                  />
                ))}
                <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-400 shadow-[0_0_20px_4px_rgba(59,130,246,0.7)]" />
              </div>
              <FiMapPin className="text-2xl text-primary-400" />
              <div>
                <div className="text-sm text-neutral-400">Based in</div>
                <div className="text-2xl font-semibold text-white">{profile.location}</div>
                <div className="mt-2 flex items-center gap-1.5 font-mono text-sm text-primary-300">
                  <FiClock /> <LocalTime /> IST
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.05}>
          <SpotlightCard className="h-full">
            <div className="flex h-full flex-col gap-4 p-6">
              <FiBriefcase className="text-2xl text-primary-400" />
              <div>
                <div className="text-sm text-neutral-400">Currently</div>
                <div className="text-xl font-semibold text-white">{profile.role}</div>
                <div className="text-neutral-300">@ {profile.company}</div>
                <div className="mt-3 inline-flex rounded-full border border-primary-400/25 bg-primary-500/10 px-3 py-1 text-xs text-primary-200">
                  {profile.yearsExperience}+ years of experience
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-4" delay={0.1}>
          <SpotlightCard className="h-full">
            <div className="flex h-full flex-col gap-4 p-6">
              <div className="flex items-center gap-3">
                <FiBookOpen className="text-2xl text-primary-400" />
                <span className="text-sm text-neutral-400">Levelling up in</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.learning.map((l, i) => (
                  <motion.span
                    key={l}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="rounded-full border border-neutral-300/20 bg-neutral-300/10 px-4 py-1.5 text-sm text-neutral-100"
                  >
                    {l}
                  </motion.span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-6" delay={0.1}>
          <SpotlightCard>
            <div className="p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-primary-300">How I ship</div>
                  <div className="mt-1 text-xl font-semibold text-white">From browser to database, in production</div>
                </div>
              </div>
              <Pipeline />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
