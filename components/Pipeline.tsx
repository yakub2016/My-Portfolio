"use client";
import { motion } from "framer-motion";
import { pipeline } from "@/lib/data";

export default function Pipeline() {
  return (
    <div className="relative">
      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-0">
        {pipeline.map((step, i) => (
          <div key={step.label} className="flex flex-col items-center md:flex-1 md:flex-row">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative w-full rounded-2xl px-4 py-3 text-center glass md:w-auto md:min-w-[8.5rem]"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary-300">{step.note}</div>
              <div className="mt-0.5 text-sm font-medium text-white">{step.label}</div>
            </motion.div>
            {i < pipeline.length - 1 && (
              <div className="relative my-1 h-6 w-px overflow-hidden bg-white/20 md:mx-2 md:bg-none md:bg-white/10 md:my-0 md:h-px md:w-auto md:flex-1">
                <span
                  className="absolute inset-0 w-1/3 bg-primary-400 animate-beam-x hidden md:block"
                  style={{ animationDelay: `${i * 0.4}s` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
