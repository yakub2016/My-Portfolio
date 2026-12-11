"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/lib/data";

/**
 * Intro curtain shown once per browser session. When it finishes it sets
 * `data-intro="done"` on <html> and dispatches `intro:done`, which the hero
 * listens for so its entrance animation starts after the curtain lifts.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const finish = () => {
      document.documentElement.dataset.intro = "done";
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };

    if (sessionStorage.getItem("intro-seen")) {
      finish();
      return;
    }
    const counter = { v: 0 };
    // Mark as seen only once the intro really completes (Strict Mode runs effects twice).
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("intro-seen", "1");
        finish();
      },
    });
    tl.to(bar.current, { scaleX: 1, duration: 1.3, ease: "power2.inOut" })
      .to(counter, {
        v: 100,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => setCount(Math.round(counter.v)),
      }, 0)
      .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut", delay: 0.15 })
      .set(root.current, { display: "none" });

    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
    >
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-500 font-mono text-xl font-semibold text-white">
        {profile.firstName.charAt(0)}
      </div>
      <div className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-neutral-400">{profile.name}</div>
      <div className="mt-8 h-px w-56 overflow-hidden bg-white/10">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-primary-500" />
      </div>
      <div className="mt-3 font-mono text-xs tabular-nums text-neutral-500">{String(count).padStart(3, "0")}</div>
    </div>
  );
}
