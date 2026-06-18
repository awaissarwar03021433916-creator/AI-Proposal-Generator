"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  DollarSign,
  FileText,
  Globe,
  LayoutList,
  Quote,
  Sparkles,
  Star,
  User,
  Zap,
} from "lucide-react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG     = "var(--zl-page-bg)";
const H      = "#333D79";           // kept for backgrounds/borders (brand navy)
const H_TEXT = "var(--zl-text)";    // heading/label text — lightens in dark mode
const HMUTED = "var(--zl-text-muted)";
const HFAINT = "var(--zl-faint)";

// ─── Features data ────────────────────────────────────────────────────────────
const FEATURE_CARDS = [
  {
    Icon: Zap,
    title: "Instant Proposal Generation",
    description:
      "Describe your project in plain language and receive a fully structured proposal in seconds — no templates to fill, no hours of writing.",
  },
  {
    Icon: LayoutList,
    title: "Structured Output",
    description:
      "Every proposal is organized into clear sections: feature breakdown, phased timeline, and itemized pricing — formatted and ready to share.",
  },
  {
    Icon: Briefcase,
    title: "Business-Ready Results",
    description:
      "Output is polished and professional from the first generation — suitable to send directly to clients, stakeholders, or investors.",
  },
] as const;

// ─── Preview data ─────────────────────────────────────────────────────────────
const PREVIEW_FEATURES = [
  {
    name: "Booking System",
    note: "Online reservations with calendar sync",
  },
  {
    name: "Admin Dashboard",
    note: "Full control panel for site management",
  },
  {
    name: "Payment Integration",
    note: "Stripe & local gateway support",
  },
] as const;

const PREVIEW_TIMELINE = [
  {
    week: "Week 1",
    phase: "Design",
    tasks: ["Wireframes & UI mockups", "Brand alignment", "Client review"],
    status: "complete",
  },
  {
    week: "Week 2",
    phase: "Development",
    tasks: ["Frontend build", "Backend integration", "QA & deployment"],
    status: "in-progress",
  },
] as const;

const PREVIEW_PRICING = [
  { label: "UI/UX Design",           amount: "PKR 45,000"  },
  { label: "Frontend Development",   amount: "PKR 80,000"  },
  { label: "Backend & Integration",  amount: "PKR 60,000"  },
  { label: "Testing & Deployment",   amount: "PKR 15,000"  },
] as const;

// ─── Trust / ratings data (illustrative — sample figures, not real reviews) ──────
const RATING_HIGHLIGHTS = [
  { name: "Ease of use",    score: "4.9" },
  { name: "Output quality", score: "4.8" },
  { name: "Speed",          score: "5.0" },
] as const;

// ─── Testimonials data ──────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote:
      "We cut proposal writing from half a day to under a minute. The output is clean enough to send to clients with almost no edits.",
    name: "Ayesha Khan",
    role: "Founder, Northstar Studio",
    initials: "AK",
  },
  {
    quote:
      "The structure is exactly what clients expect — features, timeline, and pricing laid out clearly. It made us look far more professional.",
    name: "Daniel Meyer",
    role: "Agency Lead, Pixelforge",
    initials: "DM",
  },
  {
    quote:
      "Finally a tool that turns a one-line brief into a real, polished proposal. The PDF export alone is worth it.",
    name: "Sara Malik",
    role: "COO, BrightLayer",
    initials: "SM",
  },
] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="flex flex-col" style={{ backgroundColor: BG }}>

      <main className="flex-1">

        {/* ── Hero ───────────────────────────────────────────────────────────── */}
        <section
          className="relative w-full overflow-hidden"
          style={{
            background: `linear-gradient(180deg, var(--zl-surface) 0%, var(--zl-page-bg) 38%, var(--zl-page-bg) 100%)`,
          }}
        >
          {/* Animated background orb — top-left */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-32 -top-24 h-[460px] w-[460px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(51,61,121,0.24) 0%, transparent 70%)" }}
            animate={{ x: [0, 30, 0], y: [0, 22, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Animated background orb — bottom-right */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -right-24 h-[520px] w-[520px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(232,166,184,0.32) 0%, transparent 70%)" }}
            animate={{ x: [0, -28, 0], y: [0, -24, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Center radial halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-[720px] w-[1040px] -translate-x-1/2 rounded-full"
            style={{
              background: `radial-gradient(ellipse at center, ${H}26 0%, ${H}0a 48%, transparent 72%)`,
            }}
          />

          {/* Subtle grid pattern, masked to fade out at edges */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(51,61,121,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(51,61,121,0.06) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, #000 30%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, #000 30%, transparent 80%)",
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center md:py-28 lg:py-36">

            {/* Floating glass stat — top-left (lg only) */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-[3%] top-[14%] hidden flex-col gap-1 rounded-2xl border px-4 py-3 text-left shadow-[0_10px_32px_-8px_rgba(51,61,121,0.25)] backdrop-blur-md lg:flex"
              style={{
                backgroundColor: "rgba(255,255,255,0.72)",
                borderColor: "rgba(255,255,255,0.7)",
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.55 },
                y:       { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="flex size-7 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "rgba(51,61,121,0.12)" }}
                >
                  <Zap className="size-3.5" style={{ color: H }} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: HMUTED }}>
                  Speed
                </span>
              </div>
              <p className="mt-0.5 text-lg font-extrabold leading-none" style={{ color: H_TEXT }}>
                10× faster
              </p>
              <p className="text-[11px]" style={{ color: HMUTED }}>
                vs manual drafting
              </p>
            </motion.div>

            {/* Floating glass stat — top-right (lg only) */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute right-[3%] top-[20%] hidden flex-col gap-1 rounded-2xl border px-4 py-3 text-left shadow-[0_10px_32px_-8px_rgba(51,61,121,0.25)] backdrop-blur-md lg:flex"
              style={{
                backgroundColor: "rgba(255,255,255,0.72)",
                borderColor: "rgba(255,255,255,0.7)",
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: [0, 9, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.7 },
                y:       { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="flex size-7 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "rgba(51,61,121,0.12)" }}
                >
                  <BadgeCheck className="size-3.5" style={{ color: H }} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: HMUTED }}>
                  Accuracy
                </span>
              </div>
              <p className="mt-0.5 text-lg font-extrabold leading-none" style={{ color: H_TEXT }}>
                98% on-target
              </p>
              <p className="text-[11px]" style={{ color: HMUTED }}>
                client-ready output
              </p>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold shadow-[0_2px_10px_rgba(51,61,121,0.14)]"
              style={{
                borderColor: `${H}30`,
                color: H,
                backgroundColor: "rgba(255,255,255,0.85)",
              }}
            >
              <span className="relative flex size-2">
                <span
                  className="absolute inset-0 animate-ping rounded-full"
                  style={{ backgroundColor: `${H}99` }}
                />
                <span
                  className="relative inline-flex size-2 rounded-full"
                  style={{ backgroundColor: H }}
                />
              </span>
              Powered by AI · Zyverra Labs
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-5 max-w-4xl text-balance text-5xl font-extrabold leading-[1.05] tracking-[-0.035em] md:text-6xl lg:text-7xl"
              style={{ color: H_TEXT }}
            >
              AI Generates Complete{" "}
              <span
                className="relative inline-block"
                style={{
                  backgroundImage: "linear-gradient(135deg, #333D79 0%, #5A66B0 45%, #C26C8E 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Business Proposals
              </span>{" "}
              in Seconds
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mb-10 max-w-xl text-balance text-base leading-relaxed md:text-lg"
              style={{ color: HMUTED }}
            >
              Enter your idea and instantly receive a structured proposal —
              detailed features, a realistic project timeline, and transparent
              pricing. No consultants. No waiting.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-4 flex flex-col items-center gap-4 sm:flex-row"
            >
              <div className="relative">
                <motion.span
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-2xl blur-2xl"
                  style={{ background: "rgba(51,61,121,0.55)" }}
                  animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.95, 1.05, 0.95] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <Link
                  href="/generate"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-10 py-4 text-lg font-semibold text-white shadow-[0_8px_24px_rgba(51,61,121,0.45)] transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_18px_44px_rgba(51,61,121,0.6)] active:scale-100 active:translate-y-0"
                  style={{ backgroundImage: "linear-gradient(135deg, #333D79 0%, #4a55a0 100%)" }}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] transition-transform duration-700 group-hover:translate-x-full"
                    style={{ background: "rgba(255,255,255,0.18)" }}
                  />
                  <Zap className="size-4" />
                  Generate Proposal
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
              <span className="text-sm" style={{ color: HMUTED }}>
                Free to try · No signup required
              </span>
            </motion.div>

            {/* 3-step pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-16 mt-8 flex flex-wrap items-center justify-center gap-2"
            >
              {(
                [
                  { Icon: FileText,     label: "Enter your idea"        },
                  { Icon: Sparkles,     label: "AI builds the proposal" },
                  { Icon: CheckCircle2, label: "Download & share"       },
                ] as const
              ).map(({ Icon, label }, i) => (
                <div key={label} className="flex items-center gap-2">
                  {i > 0 && (
                    <ArrowRight
                      className="size-3.5"
                      style={{ color: HMUTED, opacity: 0.5 }}
                    />
                  )}
                  <div
                    className="flex items-center gap-2 rounded-full border bg-[rgba(255,255,255,0.9)] px-4 py-2 text-sm font-medium shadow-[0_2px_8px_rgba(51,61,121,0.10)]"
                    style={{ borderColor: `${H}22`, color: H }}
                  >
                    <Icon className="size-3.5 opacity-60" />
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Mini proposal card — animated, with pulsing "Live" indicator */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.7)] bg-white text-left shadow-[0_24px_64px_-8px_rgba(51,61,121,0.22),0_4px_16px_rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.08)] dark:bg-[#141826] dark:shadow-[0_24px_64px_-8px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-center gap-2 border-b border-gray-100 bg-[rgba(249,250,251,0.8)] px-5 py-3 dark:border-white/10 dark:bg-white/5">
                <span className="size-3 rounded-full bg-red-300" />
                <span className="size-3 rounded-full bg-yellow-300" />
                <span className="size-3 rounded-full bg-green-300" />
                <span className="ml-3 font-mono text-xs text-gray-400">
                  zyverra.ai · generated proposal
                </span>
                <span className="ml-auto hidden items-center gap-1.5 text-[10px] font-bold tracking-wider sm:flex" style={{ color: "#16a34a" }}>
                  <span className="relative flex size-2">
                    <span
                      className="absolute inset-0 animate-ping rounded-full"
                      style={{ backgroundColor: "rgba(22,163,74,0.65)" }}
                    />
                    <span
                      className="relative inline-flex size-2 rounded-full"
                      style={{ backgroundColor: "#16a34a" }}
                    />
                  </span>
                  LIVE
                </span>
              </div>
              <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
                <div className="flex items-start justify-between border-b border-gray-100 pb-5 dark:border-white/10 md:col-span-3">
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                      Generated Proposal
                    </p>
                    <h3 className="text-xl font-bold" style={{ color: H_TEXT }}>
                      E-Commerce Mobile App
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Full-featured shopping experience with real-time inventory
                      &amp; AI-powered recommendations
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                    Ready
                  </span>
                </div>
                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold" style={{ color: H_TEXT }}>
                    <CheckCircle2 className="size-4 opacity-60" /> Key Features
                  </div>
                  <ul className="space-y-2">
                    {["User authentication","Product catalog","AI recommendations","Push notifications"].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: `${H}60` }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold" style={{ color: H_TEXT }}>
                    <Clock3 className="size-4 opacity-60" /> Timeline
                  </div>
                  <ul className="space-y-2">
                    {[
                      { phase: "Discovery",    duration: "1–2 wks" },
                      { phase: "Design",       duration: "2–3 wks" },
                      { phase: "Development",  duration: "6–8 wks" },
                      { phase: "QA & Launch",  duration: "1–2 wks" },
                    ].map(({ phase, duration }) => (
                      <li key={phase} className="flex items-center justify-between text-xs text-gray-500">
                        <span>{phase}</span>
                        <span className="text-gray-400">{duration}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold" style={{ color: H_TEXT }}>
                    <DollarSign className="size-4 opacity-60" /> Pricing
                  </div>
                  <ul className="space-y-2">
                    {[
                      { item: "Design",   price: "$3,200" },
                      { item: "Frontend", price: "$8,500" },
                      { item: "Backend",  price: "$6,800" },
                    ].map(({ item, price }) => (
                      <li key={item} className="flex items-center justify-between text-xs text-gray-500">
                        <span>{item}</span><span>{price}</span>
                      </li>
                    ))}
                    <li className="flex items-center justify-between border-t border-gray-100 pt-2 text-xs font-semibold dark:border-white/10" style={{ color: H_TEXT }}>
                      <span>Total</span><span>$18,500</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Trust / ratings strip (illustrative sample figures) ────────────── */}
        <section
          className="w-full border-y"
          style={{ borderColor: `${H}14`, backgroundColor: "var(--zl-surface)" }}
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-7 lg:px-8">
            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10">
              {/* Illustrative tag */}
              <span
                className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                style={{ borderColor: `${H}30`, color: HMUTED }}
              >
                Illustrative
              </span>

              {/* Aggregate rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-4" style={{ color: "#f5b301", fill: "#f5b301" }} />
                  ))}
                </div>
                <span className="text-sm font-bold" style={{ color: H_TEXT }}>4.9/5</span>
                <span className="text-sm" style={{ color: HMUTED }}>average rating</span>
              </div>

              {/* Divider */}
              <span className="hidden h-6 w-px sm:block" style={{ backgroundColor: `${H}18` }} />

              {/* Highlight badges */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {RATING_HIGHLIGHTS.map(({ name, score }) => (
                  <div key={name} className="flex items-center gap-1.5">
                    <span className="text-sm font-bold" style={{ color: H_TEXT }}>{name}</span>
                    <span
                      className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
                      style={{ backgroundColor: HFAINT, color: H_TEXT }}
                    >
                      <Star className="size-3" style={{ fill: "currentColor" }} />
                      {score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-[11px]" style={{ color: HMUTED }}>
              Sample figures shown for demonstration — not based on real reviews.
            </p>
          </div>
        </section>

        {/* ── Features ───────────────────────────────────────────────────────── */}
        <section id="features" className="w-full py-24 md:py-32" style={{ backgroundColor: "var(--zl-surface)" }}>
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-16 text-center">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: HMUTED }}>
                What you get
              </p>
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] md:text-4xl" style={{ color: H_TEXT }}>
                Everything You Need to Create Client-Ready Proposals
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed" style={{ color: HMUTED }}>
                Zyverra Labs turns a one-line idea into a complete, client-ready
                business proposal — instantly.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURE_CARDS.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="group flex flex-col gap-6 rounded-2xl border border-gray-100 bg-white p-9 shadow-[0_2px_16px_-4px_rgba(51,61,121,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#333D7926] hover:shadow-[0_20px_48px_-8px_rgba(51,61,121,0.18),0_4px_12px_rgba(0,0,0,0.05)] dark:border-[rgba(55,65,81,0.6)] dark:bg-[#141826] dark:shadow-[0_2px_16px_-4px_rgba(0,0,0,0.3)] dark:hover:border-[rgba(51,61,121,0.4)] dark:hover:shadow-[0_20px_48px_-8px_rgba(51,61,121,0.45)]"
                >
                  <div
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: `linear-gradient(135deg, ${HFAINT} 0%, rgba(51,61,121,0.12) 100%)`,
                    }}
                  >
                    <Icon className="size-5" style={{ color: H_TEXT }} />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-base font-bold leading-snug tracking-[-0.01em]" style={{ color: H_TEXT }}>
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: HMUTED }}>
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Preview ────────────────────────────────────────────────────────── */}
        <section id="preview" className="w-full py-24 md:py-32" style={{ backgroundColor: BG }}>
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-12 text-center">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: HMUTED }}>
                See it in action
              </p>
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] md:text-4xl" style={{ color: H_TEXT }}>
                Live AI Generated Proposal Preview
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed" style={{ color: HMUTED }}>
                This is exactly what your clients receive — structured, detailed,
                and professional from the first generation.
              </p>
            </div>

            {/* Proposal card */}
            <div className="overflow-hidden rounded-2xl border border-[rgba(229,231,235,0.6)] bg-white shadow-[0_8px_40px_-8px_rgba(51,61,121,0.18),0_2px_8px_rgba(0,0,0,0.06)] dark:border-[rgba(55,65,81,0.4)] dark:bg-[#141826]">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-5 py-3 dark:border-white/10 dark:bg-white/5">
                <span className="size-3 rounded-full bg-red-300" />
                <span className="size-3 rounded-full bg-yellow-300" />
                <span className="size-3 rounded-full bg-green-300" />
                <div className="ml-4 flex flex-1 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-1 dark:border-white/10 dark:bg-white/5">
                  <Globe className="size-3 text-gray-400" />
                  <span className="font-mono text-xs text-gray-400">
                    zyverra.ai/proposal/solar-system-website
                  </span>
                </div>
                <span
                  className="ml-2 hidden rounded-full border px-2.5 py-0.5 text-[10px] font-semibold sm:inline"
                  style={{ borderColor: `${H}30`, color: H, backgroundColor: HFAINT }}
                >
                  AI Generated
                </span>
              </div>

              <div className="p-6 md:p-10">
                {/* Proposal header */}
                <div className="mb-8 flex flex-col gap-5 border-b border-gray-100 pb-8 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: HFAINT }}
                    >
                      <Globe className="size-6" style={{ color: H_TEXT }} />
                    </div>
                    <div>
                      <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                        Proposal #ZL-2024-047
                      </p>
                      <h3 className="text-2xl font-extrabold leading-tight" style={{ color: H_TEXT }}>
                        Solar System Website
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        A full-featured business website with booking, payments
                        and admin controls
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                      <BadgeCheck className="size-3.5" />
                      Ready to Send
                    </span>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <User className="size-3" /> Zyverra Labs
                      </span>
                      <span className="flex items-center gap-1">
                        <CalendarDays className="size-3" /> April 30, 2026
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3-column grid */}
                <div className="grid gap-8 md:grid-cols-3">
                  {/* Features */}
                  <div>
                    <div className="mb-4 flex items-center gap-2 text-sm font-bold" style={{ color: H_TEXT }}>
                      <CheckCircle2 className="size-4 opacity-70" /> Key Features
                    </div>
                    <ul className="space-y-3">
                      {PREVIEW_FEATURES.map(({ name, note }) => (
                        <li key={name} className="flex items-start gap-3">
                          <span className="mt-1.5 size-2 shrink-0 rounded-full" style={{ backgroundColor: H }} />
                          <div>
                            <p className="text-sm font-semibold" style={{ color: H_TEXT }}>{name}</p>
                            <p className="mt-0.5 text-xs leading-snug text-gray-400">{note}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Timeline */}
                  <div>
                    <div className="mb-4 flex items-center gap-2 text-sm font-bold" style={{ color: H_TEXT }}>
                      <Clock3 className="size-4 opacity-70" /> Timeline
                    </div>
                    <div className="space-y-4">
                      {PREVIEW_TIMELINE.map(({ week, phase, tasks, status }) => (
                        <div key={week} className="relative pl-5">
                          <span
                            className="absolute left-1.5 top-5 h-full w-px"
                            style={{ backgroundColor: `${H}18` }}
                            aria-hidden
                          />
                          <span
                            className="absolute left-0 top-1 flex size-3 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: status === "complete" ? H : "white",
                              border: `2px solid ${H}`,
                            }}
                          >
                            {status === "in-progress" && (
                              <Circle className="size-1.5" style={{ color: H_TEXT }} fill={H} />
                            )}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-semibold" style={{ color: H_TEXT }}>
                                {week} — {phase}
                              </p>
                              {status === "in-progress" && (
                                <span
                                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                                  style={{ backgroundColor: HFAINT, color: H }}
                                >
                                  Active
                                </span>
                              )}
                            </div>
                            <ul className="mt-1.5 space-y-0.5">
                              {tasks.map((t) => (
                                <li key={t} className="text-xs text-gray-400">· {t}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing */}
                  <div>
                    <div className="mb-4 flex items-center gap-2 text-sm font-bold" style={{ color: H_TEXT }}>
                      <DollarSign className="size-4 opacity-70" /> Pricing Breakdown
                    </div>
                    <ul className="space-y-2.5">
                      {PREVIEW_PRICING.map(({ label, amount }) => (
                        <li key={label} className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">{label}</span>
                          <span className="font-medium" style={{ color: H_TEXT }}>{amount}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className="mt-4 flex items-center justify-between border-t pt-4"
                      style={{ borderColor: `${H}18` }}
                    >
                      <span className="text-sm font-bold" style={{ color: H_TEXT }}>Total Investment</span>
                      <span className="text-lg font-extrabold" style={{ color: H_TEXT }}>PKR 200,000</span>
                    </div>
                    <p className="mt-2 text-[10px] leading-snug text-gray-400">
                      50% due on project start · 50% on delivery
                    </p>
                  </div>
                </div>

                {/* Footer note */}
                <div
                  className="mt-8 flex items-center gap-2 rounded-xl border p-4"
                  style={{ borderColor: `${H}18`, backgroundColor: HFAINT }}
                >
                  <Sparkles className="size-4 shrink-0 opacity-70" style={{ color: H_TEXT }} />
                  <p className="text-xs leading-relaxed" style={{ color: HMUTED }}>
                    This proposal was generated in{" "}
                    <span className="font-semibold" style={{ color: H_TEXT }}>under 10 seconds</span>{" "}
                    by Zyverra Labs AI. Edit, export as PDF, or share a live link directly with your client.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Testimonials ───────────────────────────────────────────────────── */}
        <section className="w-full py-24 md:py-32" style={{ backgroundColor: BG }}>
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-16 text-center">
              <div className="mb-3 flex items-center justify-center gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: HMUTED }}>
                  Example testimonials
                </p>
                <span
                  className="rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                  style={{ borderColor: `${H}30`, color: HMUTED }}
                >
                  Illustrative
                </span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] md:text-4xl" style={{ color: H_TEXT }}>
                Built for Modern Teams Worldwide
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed" style={{ color: HMUTED }}>
                Made for agencies, founders, and freelancers to win clients faster.
                The quotes below are sample examples, not real customer reviews.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {TESTIMONIALS.map(({ quote, name, role, initials }) => (
                <div
                  key={name}
                  className="group flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-8 shadow-[0_2px_16px_-4px_rgba(51,61,121,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_-8px_rgba(51,61,121,0.18),0_4px_12px_rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.08)] dark:bg-[#141826] dark:shadow-[0_2px_16px_-4px_rgba(0,0,0,0.3)]"
                >
                  <div className="flex items-center justify-between">
                    <Quote className="size-7" style={{ color: `${H}33` }} />
                    <div className="flex items-center gap-0.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="size-3.5" style={{ color: "#f5b301", fill: "#f5b301" }} />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: H_TEXT }}>
                    &ldquo;{quote}&rdquo;
                  </p>

                  <div
                    className="mt-auto flex items-center gap-3 border-t border-gray-100 pt-5 dark:border-white/10"
                  >
                    <span
                      className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ backgroundImage: "linear-gradient(135deg, #333D79 0%, #C26C8E 100%)" }}
                    >
                      {initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold" style={{ color: H_TEXT }}>{name}</p>
                      <p className="text-xs" style={{ color: HMUTED }}>{role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

    </div>
  );
}
