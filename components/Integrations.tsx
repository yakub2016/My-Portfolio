"use client";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import clsx from "clsx";
import { integrations, profile, type Integration, type IntegrationCategory } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import Magnetic from "./Magnetic";
import {
  ApiArt,
  ArchitectureArt,
  ElastiCacheArt,
  Ec2Art,
  RazorpayArt,
  RdsArt,
} from "./IntegrationArt";

const ease = [0.22, 1, 0.36, 1] as const;
const filters: ("All" | IntegrationCategory)[] = ["All", "Payments", "APIs", "AWS"];

const artFor = {
  razorpay: RazorpayArt,
  api: ApiArt,
  ec2: Ec2Art,
  rds: RdsArt,
  elasticache: ElastiCacheArt,
} as const;

/** Black panel with the custom SVG illustration for this integration. */
function IntegrationArt({ item, uid, featured }: { item: Integration; uid: string; featured?: boolean }) {
  const Art = artFor[item.icon as keyof typeof artFor];
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-ink-950 bg-grid",
        featured ? "h-60" : "h-44",
      )}
    >
      <div className="absolute inset-0 p-4">{Art && <Art uid={uid} />}</div>
      <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
        {item.category}
      </span>
      <span className="absolute right-3 top-3 flex items-center gap-1.5 font-mono text-[10px] text-neutral-400">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-400" />
        live
      </span>
    </div>
  );
}

function IntegrationCard({ item, index }: { item: Integration; index: number }) {
  return (
    <SpotlightCard tilt className="h-full">
      <div className="flex h-full flex-col gap-5 p-5 sm:p-6">
        <IntegrationArt item={item} uid={`int-${index}`} featured={item.featured} />

        <div className="flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
            <span className="font-mono text-xs text-neutral-500">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.summary}</p>
          <ul className="mt-4 space-y-2">
            {item.points.map((pt) => (
              <li key={pt} className="flex gap-2 text-sm text-neutral-300">
                <FiCheck className="mt-0.5 shrink-0 text-primary-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-300 ring-1 ring-white/10">
              {t}
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function Integrations() {
  const [filter, setFilter] = useState<"All" | IntegrationCategory>("All");
  const visible = filter === "All" ? integrations : integrations.filter((p) => p.category === filter);

  return (
    <section id="integrations" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="Integrations"
        title={<>APIs, payments & <span className="text-primary-400">AWS</span>.</>}
        sub="The services I connect and run in production: payment gateways, third-party APIs and AWS infrastructure."
      />

      {/* Architecture overview */}
      <div className="glass mx-auto mb-14 rounded-3xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary-300">Architecture</div>
            <div className="mt-1 text-lg font-semibold text-white">How the pieces connect</div>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400" /> signal flow
          </div>
        </div>
        <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-ink-950 bg-grid p-3 sm:h-64">
          <ArchitectureArt />
        </div>
      </div>

      <LayoutGroup>
        <div className="mb-10 flex justify-center">
          <div role="tablist" aria-label="Filter integrations" className="flex gap-1 rounded-full p-1 glass">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={clsx(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  filter === f ? "text-white" : "text-neutral-400 hover:text-white",
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="integration-filter"
                    className="absolute inset-0 rounded-full bg-primary-500/25 ring-1 ring-primary-400/40"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.li
                key={item.title}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                transition={{ duration: 0.6, ease }}
                className={clsx("group", item.featured && "sm:col-span-2 lg:col-span-2")}
              >
                <IntegrationCard item={item} index={integrations.indexOf(item)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <div className="mt-14 flex justify-center">
        <Magnetic>
          <a
            href={`https://github.com/${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-white glass transition hover:bg-white/10"
          >
            <SiGithub /> See my code on GitHub
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
