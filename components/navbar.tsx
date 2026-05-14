"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Generate", href: "/generate" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-[rgba(51,61,121,0.1)]"
      style={{ backgroundColor: "#FAEBEF" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight"
          style={{ color: "#333D79" }}
        >
          Zyverra Labs
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: "#333D79" }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/generate"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            style={{ backgroundColor: "#333D79" }}
          >
            Get Started
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-0.5 w-6 transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            style={{ backgroundColor: "#333D79" }}
          />
          <span
            className={`block h-0.5 w-6 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
            style={{ backgroundColor: "#333D79" }}
          />
          <span
            className={`block h-0.5 w-6 transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            style={{ backgroundColor: "#333D79" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="border-t border-[rgba(51,61,121,0.1)] px-6 pb-4 pt-3 md:hidden"
          style={{ backgroundColor: "#FAEBEF" }}
        >
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium transition-opacity hover:opacity-70"
                style={{ color: "#333D79" }}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/generate"
              className="w-fit rounded-lg px-4 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: "#333D79" }}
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
