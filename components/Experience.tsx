"use client";
import { useRef } from "react";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

/** Timeline of roles. The line draws itself as you scroll down it. */
export default function Experience() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".exp-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section id="experience" className="relative mx-auto max-w-4xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="Experience"
        title={<>Where I&apos;ve <span className="text-primary-400">worked</span>.</>}
        sub="The roles where I build and ship production software."
      />

      <div ref={root} className="relative pl-8 sm:pl-12">
        {/* track and drawn line */}
        <div className="absolute left-2 top-2 bottom-2 w-px bg-white/10 sm:left-4" />
        <div className="exp-line absolute left-2 top-2 bottom-2 w-px origin-top bg-primary-400 sm:left-4" />

        <div className="space-y-10">
          {experience.map((job) => (
            <div key={`${job.company}-${job.role}`} className="relative">
              {/* node on the line */}
              <span className="absolute -left-8 top-6 grid h-5 w-5 place-items-center rounded-full bg-ink-950 ring-2 ring-primary-400 sm:-left-12 sm:h-6 sm:w-6">
                <span className="h-2 w-2 rounded-full bg-primary-400" />
              </span>

              <SpotlightCard>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                      <div className="mt-1 flex items-center gap-2 text-neutral-300">
                        <FiBriefcase className="text-primary-400" /> {job.company}
                      </div>
                    </div>
                    <span className="rounded-full border border-primary-400/25 bg-primary-500/10 px-3 py-1 font-mono text-xs text-primary-200">
                      {job.period}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-sm text-neutral-500">
                    <FiMapPin /> {job.location}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
