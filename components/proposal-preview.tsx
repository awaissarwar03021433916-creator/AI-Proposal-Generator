import {
  CheckCircle2,
  Clock3,
  DollarSign,
  Globe,
  Sparkles,
  User,
  CalendarDays,
  BadgeCheck,
  Circle,
} from "lucide-react";

const BG = "#FAEBEF";
const H = "#333D79";
const HMUTED = `${H}99`;
const HFAINT = `${H}12`;

const FEATURES = [
  "Booking System",
  "Admin Dashboard",
  "Payment Integration",
];

const TIMELINE = [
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
];

const PRICING = [
  { label: "UI/UX Design", amount: "PKR 45,000" },
  { label: "Frontend Development", amount: "PKR 80,000" },
  { label: "Backend & Integration", amount: "PKR 60,000" },
  { label: "Testing & Deployment", amount: "PKR 15,000" },
];

export function ProposalPreview() {
  return (
    <section
      id="preview"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: BG }}
    >
      <div className="mx-auto max-w-4xl px-6">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-widest"
            style={{ color: HMUTED }}
          >
            See it in action
          </p>
          <h2
            className="text-3xl font-extrabold tracking-tight md:text-4xl"
            style={{ color: H }}
          >
            Live AI Generated Proposal Preview
          </h2>
          <p
            className="mx-auto mt-4 max-w-lg text-base leading-relaxed"
            style={{ color: HMUTED }}
          >
            This is exactly what your clients receive — structured, detailed,
            and professional from the first generation.
          </p>
        </div>

        {/* Proposal card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Browser chrome bar */}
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
              className="ml-2 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold"
              style={{ borderColor: `${H}30`, color: H, backgroundColor: HFAINT }}
            >
              AI Generated
            </span>
          </div>

          <div className="p-7 md:p-10">

            {/* Proposal header */}
            <div className="mb-8 flex flex-col gap-5 border-b border-gray-100 pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: HFAINT }}
                >
                  <Globe className="size-6" style={{ color: H }} />
                </div>
                <div>
                  <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                    Proposal #ZL-2024-047
                  </p>
                  <h3
                    className="text-2xl font-extrabold leading-tight"
                    style={{ color: H }}
                  >
                    Solar System Website
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    A full-featured business website with booking, payments and
                    admin controls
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
                    <User className="size-3" />
                    Zyverra Labs
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="size-3" />
                    April 30, 2026
                  </span>
                </div>
              </div>
            </div>

            {/* Three-column grid */}
            <div className="grid gap-8 md:grid-cols-3">

              {/* Features */}
              <div>
                <div
                  className="mb-4 flex items-center gap-2 text-sm font-bold"
                  style={{ color: H }}
                >
                  <CheckCircle2 className="size-4 opacity-70" />
                  Key Features
                </div>
                <ul className="space-y-3">
                  {FEATURES.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: H }}
                      />
                      <div>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: H }}
                        >
                          {f}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-gray-400">
                          {f === "Booking System" &&
                            "Online reservations with calendar sync"}
                          {f === "Admin Dashboard" &&
                            "Full control panel for site management"}
                          {f === "Payment Integration" &&
                            "Stripe & local gateway support"}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline */}
              <div>
                <div
                  className="mb-4 flex items-center gap-2 text-sm font-bold"
                  style={{ color: H }}
                >
                  <Clock3 className="size-4 opacity-70" />
                  Timeline
                </div>
                <div className="space-y-4">
                  {TIMELINE.map(({ week, phase, tasks, status }) => (
                    <div key={week} className="relative pl-5">
                      {/* Vertical connector */}
                      <span
                        className="absolute left-1.5 top-5 h-full w-px"
                        style={{ backgroundColor: `${H}18` }}
                        aria-hidden
                      />
                      {/* Dot */}
                      <span
                        className="absolute left-0 top-1 flex size-3 items-center justify-center rounded-full"
                        style={{
                          backgroundColor:
                            status === "complete" ? H : "white",
                          border: `2px solid ${H}`,
                        }}
                      >
                        {status === "in-progress" && (
                          <Circle
                            className="size-1.5"
                            style={{ color: H }}
                            fill={H}
                          />
                        )}
                      </span>

                      <div>
                        <div className="flex items-center gap-2">
                          <p
                            className="text-sm font-semibold"
                            style={{ color: H }}
                          >
                            {week} — {phase}
                          </p>
                          {status === "in-progress" && (
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                              style={{
                                backgroundColor: HFAINT,
                                color: H,
                              }}
                            >
                              Active
                            </span>
                          )}
                        </div>
                        <ul className="mt-1.5 space-y-0.5">
                          {tasks.map((t) => (
                            <li
                              key={t}
                              className="text-xs text-gray-400"
                            >
                              · {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div>
                <div
                  className="mb-4 flex items-center gap-2 text-sm font-bold"
                  style={{ color: H }}
                >
                  <DollarSign className="size-4 opacity-70" />
                  Pricing Breakdown
                </div>
                <ul className="space-y-2.5">
                  {PRICING.map(({ label, amount }) => (
                    <li
                      key={label}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-gray-500">{label}</span>
                      <span className="font-medium" style={{ color: H }}>
                        {amount}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Divider + total */}
                <div
                  className="mt-4 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: `${H}18` }}
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: H }}
                  >
                    Total Investment
                  </span>
                  <span
                    className="text-lg font-extrabold"
                    style={{ color: H }}
                  >
                    PKR 200,000
                  </span>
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
              <Sparkles className="size-4 shrink-0 opacity-70" style={{ color: H }} />
              <p className="text-xs leading-relaxed" style={{ color: HMUTED }}>
                This proposal was generated in{" "}
                <span className="font-semibold" style={{ color: H }}>
                  under 10 seconds
                </span>{" "}
                by Zyverra Labs AI. Edit, export as PDF, or share a live link
                directly with your client.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
