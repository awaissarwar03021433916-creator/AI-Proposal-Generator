"use client";

import { useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

const H = "#333D79";

const NAV_LINKS = [
  { label: "Home",     href: "/"          },
  { label: "Generate", href: "/generate"  },
  { label: "Features", href: "/#features" },
  { label: "Contact",  href: "#"          },
] as const;

export default function GlobalNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle }       = useTheme();

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        backgroundColor: H,
        boxShadow: "0 1px 0 rgba(255,255,255,0.06) inset, 0 4px 24px rgba(51,61,121,0.32), 0 1px 4px rgba(0,0,0,0.12)",
      }}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          className="text-[1.15rem] font-bold tracking-tight text-white transition-opacity duration-150 hover:opacity-90"
        >
          Zyverra Labs
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="relative text-sm font-medium text-[rgba(255,255,255,0.7)] transition-colors duration-200 hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:rounded-full after:bg-[rgba(255,255,255,0.5)] after:transition-[width] after:duration-200 hover:after:w-full"
            >
              {label}
            </Link>
          ))}

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex size-9 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] text-white transition-all duration-150 hover:border-[rgba(255,255,255,0.35)] hover:bg-[rgba(255,255,255,0.18)] active:scale-95"
          >
            {theme === "dark"
              ? <Sun  className="size-[1.05rem]" />
              : <Moon className="size-[1.05rem]" />
            }
          </button>

          {/* Primary CTA — solid white for maximum contrast */}
          <Link
            href="/generate"
            className="rounded-lg bg-white px-4 py-[0.44rem] text-sm font-bold tracking-[-0.01em] shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-all duration-150 hover:-translate-y-px hover:bg-[rgba(255,255,255,0.95)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)] active:translate-y-0 active:scale-[0.98]"
            style={{ color: H }}
          >
            Get Started
          </Link>
        </nav>

        {/* Mobile right cluster */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex size-9 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] text-white active:scale-95"
          >
            {theme === "dark"
              ? <Sun  className="size-[1.05rem]" />
              : <Moon className="size-[1.05rem]" />
            }
          </button>

          <button
            className="flex flex-col gap-[5px] p-1"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-0.5 w-6 rounded-full bg-white transition-transform duration-200 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 rounded-full bg-white transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 rounded-full bg-white transition-transform duration-200 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="border-t border-[rgba(255,255,255,0.1)] px-6 pb-6 pt-5 md:hidden"
          style={{
            backgroundColor: H,
            boxShadow: "0 12px 32px rgba(51,61,121,0.35)",
          }}
        >
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium text-[rgba(255,255,255,0.7)] transition-colors hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/generate"
              className="mt-1 w-fit rounded-lg bg-white px-5 py-2 text-sm font-bold shadow-sm active:scale-[0.98]"
              style={{ color: H }}
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
