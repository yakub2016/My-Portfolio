"use client";
import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { techIcons } from "@/lib/icons";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import Reveal from "./Reveal";

const all = Object.keys(techIcons);
const rowA = all.slice(0, Math.ceil(all.length / 2));
const rowB = all.slice(Math.ceil(all.length / 2));

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden mask-fade-x py-2">
      <div
        className={`flex shrink-0 gap-4 pr-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused]`}
      >
        {loop.map((name, i) => {
          const { icon: Icon, color } = techIcons[name];
          return (
            <div
              key={`${name}-${i}`}
              className="flex items-center gap-3 rounded-2xl px-5 py-3 glass transition hover:-translate-y-1 hover:bg-white/10"
            >
              <Icon color={color} className="h-6 w-6" />
              <span className="whitespace-nowrap text-sm font-medium text-neutral-200">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title={<>A full stack, <span className="text-primary-400">end to end</span>.</>}
          sub="The tools I reach for every day to design, build and deploy."
        />
      </div>

      <div className="space-y-4">
        <Marquee items={rowA} />
        <Marquee items={rowB} reverse />
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.08}>
            <SpotlightCard tilt className="h-full">
              <div className="flex h-full flex-col p-6">
                <div className="font-mono text-xs text-primary-400">0{gi + 1}</div>
                <h3 className="mt-2 text-xl font-semibold text-white">{g.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{g.blurb}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((name, i) => {
                    const t = techIcons[name];
                    const Icon = t?.icon;
                    return (
                      <motion.span
                        key={name}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.06, type: "spring", stiffness: 300, damping: 18 }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-neutral-200"
                      >
                        {Icon && <Icon color={t.color} />}
                        {name}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
