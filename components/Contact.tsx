"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { FiCheck, FiCopy, FiMail, FiSend, FiLoader } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { profile } from "@/lib/data";
import { ContactNotConfiguredError, sendContact, validateContact, type ContactErrors } from "@/lib/emailjs";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const socials = [
  { label: "GitHub", href: `https://github.com/${profile.github}`, icon: SiGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedin },
  { label: "X", href: profile.x, icon: FaXTwitter },
];

type Fields = { name: string; email: string; phone: string; message: string };
type Errors = ContactErrors;
type Status = "idle" | "sending" | "sent" | "error";

const empty: Fields = { name: "", email: "", phone: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-500 transition focus:border-primary-500/70 focus:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-primary-500/25 aria-[invalid=true]:border-neutral-400/60";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-400">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 block text-xs text-neutral-300"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, must stay empty

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    // Honeypot filled: a bot. Pretend it worked, send nothing.
    if (website) {
      setStatus("sent");
      return;
    }

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("error");
      setServerError("Please fix the highlighted fields.");
      return;
    }

    setStatus("sending");
    try {
      await sendContact(values);
      setStatus("sent");
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof ContactNotConfiguredError
          ? "The contact form isn't set up yet. Please email me directly."
          : "Could not send your message. Please try again, or email me directly.",
      );
    }
  };

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-[26rem] flex-col items-center justify-center gap-4 text-center"
      >
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-primary-500/15 text-3xl text-primary-300 ring-1 ring-primary-400/40"
        >
          <FiCheck />
        </motion.span>
        <h3 className="text-2xl font-semibold text-white">Message sent</h3>
        <p className="max-w-xs text-neutral-400">Thanks for reaching out. I usually reply within a day.</p>
        <button onClick={() => setStatus("idle")} className="mt-2 text-sm text-primary-300 hover:text-white">
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            className={inputClass}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Phone (optional)" error={errors.phone}>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          value={values.phone}
          onChange={set("phone")}
          aria-invalid={!!errors.phone}
          className={inputClass}
        />
      </Field>

      <Field label="Message" error={errors.message}>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell me about your project, role or idea…"
          value={values.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          className={`${inputClass} resize-y`}
        />
      </Field>

      {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <AnimatePresence>
        {status === "error" && serverError && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="rounded-xl border border-neutral-400/30 bg-neutral-400/10 px-4 py-3 text-sm text-neutral-200"
          >
            {serverError}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* <p className="text-xs text-neutral-500">Your details are only used to reply to you.</p> */}
        <Magnetic>
          <button
            type="submit"
            disabled={status === "sending"}
            className="shine group inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary-500 px-7 py-3.5 font-medium text-white transition hover:bg-primary-400 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              {status === "sending" ? (
                <>
                  <FiLoader className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <FiSend className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /> Send message
                </>
              )}
            </span>
          </button>
        </Magnetic>
      </div>
    </form>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] p-px">
          <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-ink-900 px-6 py-14 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-neutral-600/30 blur-3xl" />

            <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
              {/* left: intro + direct contact */}
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-300">Contact</span>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Let&apos;s build something <span className="text-primary-400">great</span> together.
                </h2>
                <p className="mt-5 max-w-md text-neutral-400">
                  Have a project, a role or just an idea? Send a message and I usually reply within a day.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-neutral-200 glass transition hover:bg-white/10"
                  >
                    <FiMail /> Prefer email?
                  </a>
                  <button
                    onClick={copy}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-sm text-neutral-200 glass transition hover:bg-white/10"
                  >
                    <span className="max-w-[14rem] truncate">{profile.email}</span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "ok" : "copy"}
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                        className={copied ? "text-neutral-400" : "text-neutral-400"}
                      >
                        {copied ? <FiCheck /> : <FiCopy />}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </div>

                <div className="mt-8 flex gap-3">
                  {socials.map((s, i) => (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      whileHover={{ y: -4, scale: 1.08 }}
                      className="grid h-12 w-12 place-items-center rounded-2xl text-lg text-neutral-200 glass transition-colors hover:text-white"
                    >
                      <s.icon />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* right: the form */}
              <div className="rounded-3xl bg-white/[0.03] p-5 ring-1 ring-white/10 sm:p-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
