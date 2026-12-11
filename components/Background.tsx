"use client";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

export default function Background() {
  const root = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 25 });
  const sy = useSpring(y, { stiffness: 120, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}px ${sy}px, rgba(59,130,246,0.1), transparent 60%)`;

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  // The grid drifts slowly as you scroll, for depth.
  useGSAP(
    () => {
      gsap.to(".bg-grid", {
        yPercent: -15,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* grid */}
      <div className="bg-grid absolute -inset-y-[15%] inset-x-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      {/* cursor spotlight */}
      <motion.div className="absolute inset-0 hidden md:block" style={{ background: spotlight }} />
      {/* film grain */}
      <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      {/* vignette (black edges) */}
      <div className="vignette absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0a0a0a_100%)]" />
    </div>
  );
}
