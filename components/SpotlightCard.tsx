"use client";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
};

export default function SpotlightCard({ children, className, tilt = false }: Props) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], tilt ? [7, -7] : [0, 0]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], tilt ? [-7, 7] : [0, 0]), { stiffness: 200, damping: 20 });
  const px = useTransform(mx, (v) => `${v * 100}%`);
  const py = useTransform(my, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${px} ${py}, rgba(59,130,246,0.14), transparent 45%)`;
  const border = useMotionTemplate`radial-gradient(260px circle at ${px} ${py}, rgba(96,165,250,0.9), rgba(59,130,246,0.25) 40%, transparent 70%)`;

  return (
    <motion.div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={clsx("group relative rounded-3xl p-px", className)}
    >
      {/* static border */}
      <div className="absolute inset-0 rounded-3xl bg-white/[0.08]" />
      {/* animated border on hover */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: border }}
      />
      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-ink-900/90 backdrop-blur-xl">
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glow }}
        />
        <div className="relative h-full">{children}</div>
      </div>
    </motion.div>
  );
}
