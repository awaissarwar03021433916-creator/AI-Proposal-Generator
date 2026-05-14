import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileText,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";

const BG = "#FAEBEF";
const H = "#333D79";
const HMUTED = `${H}99`;

export function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: BG }}
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[680px] w-[960px] -translate-x-1/2 rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${H}14 0%, transparent 68%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center md:py-32 lg:py-40">

        {/* Badge */}
        <div
          className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm"
          style={{
            borderColor: `${H}28`,
            color: H,
            backgroundColor: "rgba(255,255,255,0.70)",
          }}
        >
          <Sparkles className="size-3.5" />
          Powered by AI · Zyverra Labs
        </div>

        {/* Headline */}
        <h1
          className="mb-5 max-w-3xl text-balance text-4xl font-extrabold leading-[1.15] tracking-tight md:text-5xl lg:text-6xl"
          style={{ color: H }}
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
          className="mb-10 max-w-2xl text-balance text-lg leading-relaxed md:text-xl"
          style={{ color: HMUTED }}
        >
          Enter your idea and instantly receive a structured proposal — detailed
          features, a realistic project timeline, and transparent pricing. No
          consultants. No waiting.
        </p>

        {/* CTA */}
        <div className="mb-4 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/generate"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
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

        {/* How it works — 3-step pills */}
        <div className="mb-16 mt-8 flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { Icon: FileText, label: "Enter your idea" },
              { Icon: Sparkles, label: "AI builds the proposal" },
              { Icon: CheckCircle2, label: "Download & share" },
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
                className="flex items-center gap-2 rounded-full border bg-[rgba(255,255,255,0.75)] px-4 py-2 text-sm font-medium shadow-sm"
                style={{ borderColor: `${H}20`, color: H }}
              >
                <Icon className="size-3.5 opacity-60" />
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Proposal preview card */}
        <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.6)] bg-white text-left shadow-2xl">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-gray-100 bg-[rgba(249,250,251,0.8)] px-5 py-3">
            <span className="size-3 rounded-full bg-red-300" />
            <span className="size-3 rounded-full bg-yellow-300" />
            <span className="size-3 rounded-full bg-green-300" />
            <span className="ml-3 font-mono text-xs text-gray-400">
              zyverra.ai · generated proposal
            </span>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
            {/* Proposal header */}
            <div className="flex items-start justify-between border-b border-gray-100 pb-5 md:col-span-3">
              <div>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                  Generated Proposal
                </p>
                <h3 className="text-xl font-bold" style={{ color: H }}>
                  E-Commerce Mobile App
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Full-featured shopping experience with real-time inventory &amp;
                  AI-powered recommendations
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                Ready
              </span>
            </div>

            {/* Features */}
            <div>
              <div
                className="mb-3 flex items-center gap-2 text-sm font-semibold"
                style={{ color: H }}
              >
                <CheckCircle2 className="size-4 opacity-60" />
                Key Features
              </div>
              <ul className="space-y-2">
                {[
                  "User authentication",
                  "Product catalog",
                  "AI recommendations",
                  "Push notifications",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <span
                      className="size-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: `${H}60` }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline */}
            <div>
              <div
                className="mb-3 flex items-center gap-2 text-sm font-semibold"
                style={{ color: H }}
              >
                <Clock3 className="size-4 opacity-60" />
                Timeline
              </div>
              <ul className="space-y-2">
                {[
                  { phase: "Discovery", duration: "1–2 wks" },
                  { phase: "Design", duration: "2–3 wks" },
                  { phase: "Development", duration: "6–8 wks" },
                  { phase: "QA & Launch", duration: "1–2 wks" },
                ].map(({ phase, duration }) => (
                  <li
                    key={phase}
                    className="flex items-center justify-between text-xs text-gray-500"
                  >
                    <span>{phase}</span>
                    <span className="text-gray-400">{duration}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing */}
            <div>
              <div
                className="mb-3 flex items-center gap-2 text-sm font-semibold"
                style={{ color: H }}
              >
                <DollarSign className="size-4 opacity-60" />
                Pricing
              </div>
              <ul className="space-y-2">
                {[
                  { item: "Design", price: "$3,200" },
                  { item: "Frontend", price: "$8,500" },
                  { item: "Backend", price: "$6,800" },
                ].map(({ item, price }) => (
                  <li
                    key={item}
                    className="flex items-center justify-between text-xs text-gray-500"
                  >
                    <span>{item}</span>
                    <span>{price}</span>
                  </li>
                ))}
                <li
                  className="flex items-center justify-between border-t border-gray-100 pt-2 text-xs font-semibold"
                  style={{ color: H }}
                >
                  <span>Total</span>
                  <span>$18,500</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
