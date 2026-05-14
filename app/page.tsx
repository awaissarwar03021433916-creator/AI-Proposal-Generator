import Link from "next/link";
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
  Sparkles,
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

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="flex flex-col" style={{ backgroundColor: BG }}>

      <main className="flex-1">

        {/* ── Hero ───────────────────────────────────────────────────────────── */}
        <section
          className="relative w-full overflow-hidden"
          style={{
            background: `linear-gradient(155deg, #ffffff 0%, var(--zl-page-bg) 40%, var(--zl-page-bg) 100%)`,
          }}
        >
          {/* Radial glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-[720px] w-[1040px] -translate-x-1/2 rounded-full"
            style={{
              background: `radial-gradient(ellipse at center, ${H}26 0%, ${H}0a 48%, transparent 72%)`,
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center md:py-28 lg:py-36">
            {/* Badge */}
            <div
              className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold shadow-[0_2px_10px_rgba(51,61,121,0.12)]"
              style={{
                borderColor: `${H}30`,
                color: H,
                backgroundColor: "rgba(255,255,255,0.82)",
              }}
            >
              <Sparkles className="size-3.5" />
              Powered by AI · Zyverra Labs
            </div>

            {/* Headline */}
            <h1
              className="mb-5 max-w-3xl text-balance text-5xl font-extrabold leading-[1.08] tracking-[-0.03em] md:text-6xl lg:text-7xl"
              style={{ color: H_TEXT }}
            >
              AI Generates Complete{" "}
              <span className="relative inline-block">
                Business Proposals
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full"
                  style={{ backgroundColor: `${H}50` }}
                />
              </span>{" "}
              in Seconds
            </h1>

            {/* Subheadline */}
            <p
              className="mb-10 max-w-xl text-balance text-base leading-relaxed md:text-lg"
              style={{ color: HMUTED }}
            >
              Enter your idea and instantly receive a structured proposal —
              detailed features, a realistic project timeline, and transparent
              pricing. No consultants. No waiting.
            </p>

            {/* CTA */}
            <div className="mb-4 flex flex-col items-center gap-4 sm:flex-row">
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 rounded-xl px-10 py-4 text-lg font-semibold text-white shadow-[0_4px_18px_rgba(51,61,121,0.38)] transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_36px_rgba(51,61,121,0.52)] active:scale-100 active:translate-y-0"
                style={{ backgroundColor: H }}
              >
                <Zap className="size-4" />
                Generate Proposal
                <ArrowRight className="size-4" />
              </Link>
              <span className="text-sm" style={{ color: HMUTED }}>
                Free to try · No signup required
              </span>
            </div>

            {/* 3-step pills */}
            <div className="mb-16 mt-8 flex flex-wrap items-center justify-center gap-2">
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
            </div>

            {/* Mini proposal card */}
            <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.7)] bg-white text-left shadow-[0_24px_64px_-8px_rgba(51,61,121,0.22),0_4px_16px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-2 border-b border-gray-100 bg-[rgba(249,250,251,0.8)] px-5 py-3">
                <span className="size-3 rounded-full bg-red-300" />
                <span className="size-3 rounded-full bg-yellow-300" />
                <span className="size-3 rounded-full bg-green-300" />
                <span className="ml-3 font-mono text-xs text-gray-400">
                  zyverra.ai · generated proposal
                </span>
              </div>
              <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
                <div className="flex items-start justify-between border-b border-gray-100 pb-5 md:col-span-3">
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
                    <li className="flex items-center justify-between border-t border-gray-100 pt-2 text-xs font-semibold" style={{ color: H_TEXT }}>
                      <span>Total</span><span>$18,500</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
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
                  className="group flex flex-col gap-6 rounded-2xl border border-gray-100 bg-white p-9 shadow-[0_2px_16px_-4px_rgba(51,61,121,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#333D7926] hover:shadow-[0_20px_48px_-8px_rgba(51,61,121,0.18),0_4px_12px_rgba(0,0,0,0.05)] dark:border-[rgba(55,65,81,0.6)] dark:bg-[#1e2235] dark:shadow-[0_2px_16px_-4px_rgba(0,0,0,0.3)] dark:hover:border-[rgba(51,61,121,0.4)] dark:hover:shadow-[0_20px_48px_-8px_rgba(51,61,121,0.45)]"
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
            <div className="overflow-hidden rounded-2xl border border-[rgba(229,231,235,0.6)] bg-white shadow-[0_8px_40px_-8px_rgba(51,61,121,0.18),0_2px_8px_rgba(0,0,0,0.06)] dark:border-[rgba(55,65,81,0.4)] dark:bg-[#1e2235]">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-5 py-3">
                <span className="size-3 rounded-full bg-red-300" />
                <span className="size-3 rounded-full bg-yellow-300" />
                <span className="size-3 rounded-full bg-green-300" />
                <div className="ml-4 flex flex-1 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-1">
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

      </main>

    </div>
  );
}
