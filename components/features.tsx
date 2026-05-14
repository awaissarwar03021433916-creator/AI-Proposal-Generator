import { Zap, LayoutList, Briefcase } from "lucide-react";

const BG = "#FAEBEF";
const H = "#333D79";
const HMUTED = `${H}99`;

const CARDS = [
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

export function Features() {
  return (
    <section
      id="features"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: BG }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-widest"
            style={{ color: HMUTED }}
          >
            What you get
          </p>
          <h2
            className="text-3xl font-extrabold tracking-tight md:text-4xl"
            style={{ color: H }}
          >
            Everything a great proposal needs
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed"
            style={{ color: HMUTED }}
          >
            Zyverra Labs turns a one-line idea into a complete, client-ready
            business proposal — instantly.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Icon badge */}
              <div
                className="flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 group-hover:opacity-90"
                style={{ backgroundColor: `${H}12` }}
              >
                <Icon className="size-5" style={{ color: H }} />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2">
                <h3
                  className="text-base font-bold leading-snug"
                  style={{ color: H }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: HMUTED }}
                >
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
