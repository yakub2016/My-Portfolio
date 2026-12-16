"use client";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/lib/data";
import { techIcons } from "@/lib/icons";
import type { GitHubUser } from "@/lib/github";
import Magnetic from "./Magnetic";
import CountUp from "./CountUp";

const ease = [0.22, 1, 0.36, 1] as const;

/** Splits text into per-letter spans (GSAP animates them). Words never break mid-word. */
function SplitText({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {w.split("").map((c, ci) => (
            <span key={ci} className="hero-char inline-block">
              {c}
            </span>
          ))}
          {wi < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease }}
          className="inline-block whitespace-nowrap font-medium text-white"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const orbit = ["React", "Spring Boot", "Node.js", "AWS", "TypeScript", "MongoDB", "Nginx", "Java"];

// Floating particles that rise past the avatar (position, size, timing).
const particles = [
  { left: "10%", size: 4, delay: "0s", dur: "6s" },
  { left: "26%", size: 3, delay: "2.2s", dur: "7.5s" },
  { left: "42%", size: 5, delay: "1s", dur: "8s" },
  { left: "60%", size: 3, delay: "3.4s", dur: "6.5s" },
  { left: "76%", size: 4, delay: "0.6s", dur: "7s" },
  { left: "90%", size: 3, delay: "4.2s", dur: "9s" },
];

const corners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "left-0 bottom-0 border-b-2 border-l-2",
  "right-0 bottom-0 border-b-2 border-r-2",
];

function Photo({ src, tilt }: { src: string; tilt: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div className="relative mx-auto grid aspect-square w-64 place-items-center [container-type:inline-size] sm:w-80 lg:w-[26rem]">
      {/* blue aura behind the avatar */}
      <div className="vfx-aura absolute inset-[8%] rounded-full bg-primary-500/40 blur-3xl" />

      {/* dashed orbit ring */}
      <div className="absolute inset-[3%] rounded-full border border-dashed border-primary-400/50 animate-[spin_24s_linear_infinite]" />

      {/* tech icons orbiting */}
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-0 animate-[spin_28s_linear_infinite]">
        {orbit.map((name, i) => {
          const angle = (i / orbit.length) * Math.PI * 2;
          const { icon: Icon, color } = techIcons[name];
          return (
            <div
              key={name}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(-50%, -50%) translate(${Math.cos(angle) * 50}cqw, ${Math.sin(angle) * 50}cqw)`,
              }}
            >
              <div className="animate-[spin_28s_linear_infinite_reverse]">
                <div className="grid h-9 w-9 place-items-center rounded-xl glass sm:h-11 sm:w-11" title={name}>
                  <Icon color={color} className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* avatar, tilts toward the cursor */}
      <div className="hero-photo relative h-[68%] w-[68%]" style={{ perspective: 900 }}>
        <div ref={tilt} className="relative h-full w-full rounded-full will-change-transform">
          {/* glowing edge */}
          <div className="vfx-edge absolute -inset-[5px] rounded-full border-2 border-primary-400" />
          <div className="vfx-photo relative h-full w-full overflow-hidden rounded-full bg-ink-900">
            <Image
              src={src}
              alt={`${profile.name}, ${profile.role} in Hyderabad`}
              fill
              sizes="(max-width: 640px) 180px, 300px"
              className="object-cover"
              priority
              unoptimized
            />
            {/* scan lines */}
            <div className="vfx-lines absolute inset-0" />
            {/* scanning beam */}
            <div className="vfx-scan absolute inset-x-0 h-0.5 bg-primary-300 shadow-[0_0_14px_4px_rgba(59,130,246,0.9)]" />
          </div>
        </div>
      </div>

      {/* rising particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className="vfx-particle absolute bottom-[14%] rounded-full bg-primary-300"
          style={{ left: p.left, width: p.size, height: p.size, animationDelay: p.delay, animationDuration: p.dur }}
        />
      ))}

      {/* HUD corner brackets */}
      {corners.map((c) => (
        <span key={c} aria-hidden className={`absolute h-7 w-7 border-primary-400/80 ${c}`} />
      ))}

      {/* floating chips: outer element animates in, inner one floats */}
      <div className="hero-chip absolute -right-2 top-[18%] sm:right-0">
        <div className="rounded-2xl px-3 py-2 text-xs text-white glass animate-float">
          <span className="mr-1">⚡</span> Shipping to prod
        </div>
      </div>
      <div className="hero-chip absolute -left-2 bottom-[16%] sm:left-0">
        <div className="rounded-2xl px-3 py-2 text-xs text-white glass animate-float" style={{ animationDelay: "-3s" }}>
          <span className="mr-1">☕</span> Java + JS fluent
        </div>
      </div>
    </div>
  );
}

export default function Hero({ user }: { user: GitHubUser }) {
  const ref = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Intro: starts after the loader lifts (or immediately on repeat visits).
  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.from(".hero-char", {
        yPercent: 115,
        rotateZ: 6,
        opacity: 0,
        duration: 1.1,
        stagger: 0.022,
        transformOrigin: "0% 100%",
      })
        .from(".hero-fade", { y: 26, opacity: 0, duration: 0.9, stagger: 0.12 }, "-=0.75")
        .from(".hero-photo", { scale: 0.85, opacity: 0, duration: 1.4 }, "<")
        .from(".hero-chip", { x: (i: number) => (i === 0 ? 40 : -40), opacity: 0, duration: 0.9, stagger: 0.15 }, "-=0.9");

      const start = () => tl.play();
      if (document.documentElement.dataset.intro === "done") start();
      else window.addEventListener("intro:done", start, { once: true });
      return () => window.removeEventListener("intro:done", start);
    },
    { scope: ref },
  );

  const onPhotoMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilt.current || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    gsap.to(tilt.current, { rotationY: dx * 16, rotationX: -dy * 16, duration: 0.8, ease: "power3.out", overwrite: "auto" });
  };
  const onPhotoLeave = () => {
    if (tilt.current) gsap.to(tilt.current, { rotationX: 0, rotationY: 0, duration: 1, ease: "elastic.out(1, 0.5)" });
  };

  const stats = [
    { label: "Years experience", value: profile.yearsExperience, suffix: "+" },
    { label: "Public repos", value: user.publicRepos },
    { label: "Followers", value: user.followers },
  ].filter((s) => s.value > 0);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center pt-28 pb-16">
      <motion.div style={{ y, opacity }} className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-500/10 px-3 py-1.5 text-xs text-primary-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
            </span>
            Open to new opportunities
          </div>

          <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="block overflow-hidden pb-[0.08em]">
              <SplitText text={`Hi, I'm ${profile.firstName}.`} />
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <SplitText text="I build products" />
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <SplitText text="that" />{" "}
              <span className="inline-block text-primary-400">
                <SplitText text="ship." />
              </span>
            </span>
          </h1>

          {/* Plain-text summary for search engines and screen readers. Not visible on screen. */}
          <p className="sr-only">
            Yakub Moodu is a Full-Stack Developer based in Hyderabad, Telangana, India. He builds modern web applications
            and backend systems with Node.js, Express.js, React.js and TypeScript, including REST API development,
            database management, authentication, and deployment on AWS.
          </p>

          <p className="hero-fade mt-6 text-lg text-neutral-400 sm:text-xl">
            <RoleRotator /> <span className="text-neutral-500">at</span>{" "}
            <span className="text-neutral-200">{profile.company}</span>
          </p>

          <p className="hero-fade mx-auto mt-4 max-w-xl text-base leading-relaxed text-neutral-400 lg:mx-0">
            {profile.tagline}
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Magnetic>
              <a
                href="#integrations"
                className="shine group inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3.5 font-medium text-white transition hover:bg-primary-400"
              >
                <span>View my work</span>
                <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`https://github.com/${profile.github}`}
                target="_blank"
                rel="noreferrer"
                className="shine inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-white glass transition hover:bg-white/10"
              >
                <SiGithub /> GitHub
              </a>
            </Magnetic>
          </div>

          <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-start">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-semibold text-white">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs uppercase tracking-wider text-neutral-500">{s.label}</div>
              </div>
            ))}
            <div className="flex items-center gap-1.5 text-sm text-neutral-400">
              <FiMapPin className="text-primary-400" /> {profile.location}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2" onPointerMove={onPhotoMove} onPointerLeave={onPhotoLeave}>
          <Photo src={user.avatarUrl} tilt={tilt} />
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        style={{ opacity }}
        animate={{ y: [0, 8, 0] }}
        transition={{ y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-3 text-neutral-400 glass md:block"
      >
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
