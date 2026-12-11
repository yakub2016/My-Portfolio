"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const words = ["Full-stack", "REST APIs", "Razorpay", "AWS EC2", "RDS", "ElastiCache", "Spring Boot", "React", "Production"];

/** Outlined text band that drifts sideways as you scroll past it. */
export default function ScrollBand() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".band-track",
        { xPercent: 0 },
        {
          xPercent: -50,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: root },
  );

  // Two identical copies so the -50% shift loops seamlessly.
  const items = [...words, ...words];

  return (
    <div ref={root} aria-hidden className="relative overflow-hidden border-y border-white/5 py-8">
      <div className="band-track flex w-max items-center whitespace-nowrap will-change-transform">
        {items.map((w, i) => (
          <span key={i} className="flex items-center text-5xl font-semibold uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)] sm:text-7xl">
            {w}
            <span className="mx-10 text-primary-400 [-webkit-text-stroke:0]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
