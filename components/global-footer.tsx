import Link from "next/link";

const PRODUCT_LINKS = [
  { label: "Home",     href: "/"          },
  { label: "Generate", href: "/generate"  },
  { label: "Features", href: "/#features" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy",   href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function GlobalFooter() {
  return (
    <footer
      className="w-full"
      style={{
        background: "linear-gradient(170deg, #0f1422 0%, #0d1117 55%, #0b0f1c 100%)",
      }}
    >
      {/* Top accent line */}
      <div
        aria-hidden
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(51,61,121,0.55) 35%, rgba(255,255,255,0.14) 50%, rgba(51,61,121,0.55) 65%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 lg:px-8">

        {/* Main grid */}
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3 md:gap-16">

          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-8 items-center justify-center rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                style={{ backgroundImage: "linear-gradient(135deg, #333D79 0%, #5A66B0 55%, #C26C8E 100%)" }}
              >
                <svg viewBox="0 0 64 64" className="size-5" fill="none">
                  <path d="M20 20H44V25.5L29 43.5H44V49H20V43.5L35 25.5H20V20Z" fill="white" />
                </svg>
              </span>
              <p
                className="text-lg font-bold tracking-tight"
                style={{
                  backgroundImage: "linear-gradient(135deg, #ffffff 0%, #c7ccf0 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Zyverra Labs
              </p>
            </div>
            <p className="mt-3 max-w-[17rem] text-sm leading-relaxed text-gray-400">
              AI-powered proposal generation for modern development teams. Create
              client-ready proposals in seconds, not hours.
            </p>
          </div>

          {/* Product column */}
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.14em] text-gray-500">
              Product
            </p>
            <ul className="space-y-3.5">
              {PRODUCT_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-1 text-sm text-gray-400 transition-all duration-150 hover:translate-x-0.5 hover:text-white"
                  >
                    <span className="opacity-0 transition-opacity duration-150 group-hover:opacity-100">›</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.14em] text-gray-500">
              Legal
            </p>
            <ul className="space-y-3.5">
              {LEGAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-1 text-sm text-gray-400 transition-all duration-150 hover:translate-x-0.5 hover:text-white"
                  >
                    <span className="opacity-0 transition-opacity duration-150 group-hover:opacity-100">›</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div
          className="my-10 h-px w-full"
          style={{ background: "rgba(255,255,255,0.07)" }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Zyverra Labs. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Crafted with precision by{" "}
            <span className="font-semibold text-gray-300">Zyverra Labs</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
