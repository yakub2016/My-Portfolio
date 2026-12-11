"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  // Title unveils from the bottom, then a rule sweeps beneath it.
  useGSAP(
    () => {
      const trigger = root.current;
      const tl = gsap.timeline({ scrollTrigger: { trigger, start: "top 85%", once: true } });
      tl.from(".sh-title", { clipPath: "inset(0 0 100% 0)", y: 30, duration: 1.1, ease: "expo.out" })
        .from(".sh-rule", { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.6")
        .from(".sh-sub", { opacity: 0, y: 12, duration: 0.8, ease: "power2.out" }, "-=0.7");
    },
    { scope: root },
  );

  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <div ref={root}>
      <span className="inline-flex items-center gap-2 rounded-full border border-primary-400/25 bg-primary-500/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-primary-300">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-400" />
        {eyebrow}
      </span>
      <h2 className="sh-title mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
      <div className="sh-rule mx-auto mt-5 h-px w-24 origin-center bg-primary-400/60" />
      {sub && <p className="sh-sub mt-5 text-base text-neutral-400 sm:text-lg">{sub}</p>}
      </div>
    </Reveal>
  );
}
