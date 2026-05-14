"use client";

import { useRef } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Code2,
  DollarSign,
  Download,
  FileText,
} from "lucide-react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG     = "var(--zl-page-bg)";
const H      = "#333D79";
const H_TEXT = "var(--zl-text)";
const HMUTED = "var(--zl-text-muted)";
const HFAINT = "var(--zl-faint)";

// ─── Types ────────────────────────────────────────────────────────────────────
export interface ProposalResultProps {
  overview:  string;
  features:  string[];
  timeline:  string;
  techStack: string[];
  pricing:   string;
  onBack?:   () => void;
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  icon: Icon,
  title,
  children,
  accent,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className="rounded-xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
      style={{
        backgroundColor: accent ? `${H}14` : "var(--zl-surface)",
        borderColor:     accent ? `${H}45` : "#e5e7eb",
        boxShadow:       accent ? `0 0 0 1px ${H}20, 0 4px 16px -4px ${H}18` : undefined,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        if (accent) {
          el.style.boxShadow = `0 0 0 1px ${H}30, 0 8px 24px -6px ${H}28`;
        } else {
          el.style.borderColor = "#d1d5db";
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        if (accent) {
          el.style.boxShadow = `0 0 0 1px ${H}20, 0 4px 16px -4px ${H}18`;
        } else {
          el.style.borderColor = "#e5e7eb";
        }
      }}
    >
      <div
        className="mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider"
        style={{ color: H_TEXT }}
      >
        <span
          className="flex size-7 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: HFAINT }}
        >
          <Icon className="size-3.5" style={{ color: H_TEXT }} />
        </span>
        {title}
      </div>
      {children}
    </div>
  );
}

// ─── Bullet list ──────────────────────────────────────────────────────────────
function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            className="mt-1.5 size-2 shrink-0 rounded-full"
            style={{ backgroundColor: H }}
          />
          <span className="text-sm leading-relaxed text-gray-600">{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── Tech stack list ──────────────────────────────────────────────────────────
function TechList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-3">
          <span
            className="flex size-6 shrink-0 items-center justify-center rounded-md text-[9px] font-extrabold leading-none"
            style={{ backgroundColor: `${H}15`, color: H }}
          >
            {"<>"}
          </span>
          <span className="text-sm font-medium leading-relaxed text-gray-700">{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── Timeline lines ───────────────────────────────────────────────────────────
function TimelineLines({ text }: { text: string }) {
  const byNewline = text.split(/\n/).map(s => s.trim()).filter(Boolean);
  const segments  = byNewline.length > 1
    ? byNewline
    : text.split(/[,;]/).map(s => s.trim()).filter(Boolean);

  if (segments.length <= 1) {
    return <p className="text-sm leading-relaxed text-gray-600">{text}</p>;
  }

  return (
    <ul className="space-y-3.5">
      {segments.map((seg, i) => {
        const match = seg.match(
          /^(Week\s+[\d]+(?:\s*[–\-]\s*\d+)?|Phase\s+\d+|Month\s+\d+(?:\s*[–\-]\s*\d+)?)\s*[—\-–:]\s*(.+)$/i,
        );
        if (match) {
          return (
            <li key={i} className="flex items-baseline gap-2 text-sm">
              <span
                className="shrink-0 min-w-[72px] font-bold"
                style={{ color: H_TEXT }}
              >
                {match[1].trim()}
              </span>
              <span className="text-gray-400 font-medium">—</span>
              <span className="leading-relaxed text-gray-600">{match[2].trim()}</span>
            </li>
          );
        }
        return (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full"
              style={{ backgroundColor: H }}
            />
            <span className="leading-relaxed text-gray-600">{seg}</span>
          </li>
        );
      })}
    </ul>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ProposalResult({
  overview,
  features,
  timeline,
  techStack,
  pricing,
  onBack,
}: ProposalResultProps) {
  const proposalRef = useRef<HTMLDivElement>(null);

  async function handleDownload() {
    if (!proposalRef.current) return;
    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
      import("html2canvas-pro"),
      import("jspdf"),
    ]);

    const canvas = await html2canvas(proposalRef.current, {
      scale:      2,
      useCORS:    true,
      background: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.98);
    const pdf     = new jsPDF({ unit: "in", format: "a4", orientation: "portrait" });

    const pageWidth  = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin     = 0.4;
    const imgWidth   = pageWidth - margin * 2;
    const imgHeight  = (canvas.height * imgWidth) / canvas.width;
    const usable     = pageHeight - margin * 2;

    let heightLeft = imgHeight;
    let position   = margin;
    pdf.addImage(imgData, "JPEG", margin, position, imgWidth, imgHeight);
    heightLeft -= usable;

    while (heightLeft > 0) {
      position = margin - (imgHeight - heightLeft);
      pdf.addPage();
      pdf.addImage(imgData, "JPEG", margin, position, imgWidth, imgHeight);
      heightLeft -= usable;
    }

    pdf.save("proposal.pdf");
  }

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: BG }}
    >

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <main className="flex flex-1 justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-5xl">

          {/* ── Success indicator ──────────────────────────────────────────── */}
          <div className="mb-5 flex items-center justify-center gap-2">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: HFAINT,
                borderColor:     `${H}25`,
                color:           H,
              }}
            >
              <CheckCircle2 className="size-3.5" />
              Generated successfully
            </span>
            <span className="text-xs" style={{ color: HMUTED }}>
              · ready in seconds
            </span>
          </div>

          {/* ── Card container ─────────────────────────────────────────────── */}
          <div ref={proposalRef} className="overflow-hidden rounded-2xl border border-[rgba(229,231,235,0.5)] bg-white shadow-[0_28px_72px_-10px_rgba(51,61,121,0.18)] dark:border-[rgba(55,65,81,0.5)] dark:bg-[#1e2235]">

            {/* ── Card header ────────────────────────────────────────────────── */}
            <div
              className="px-8 py-8 md:px-12 md:py-10"
              style={{
                borderBottom: `1px solid ${H}12`,
                background:   `linear-gradient(140deg, var(--zl-surface) 55%, ${HFAINT} 100%)`,
              }}
            >
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                style={{ backgroundColor: HFAINT, color: H }}
              >
                <FileText className="size-3" />
                Generated Proposal
              </div>
              <h1
                className="text-2xl font-extrabold leading-tight tracking-tight md:text-3xl"
                style={{ color: H_TEXT }}
              >
                Your Client-Ready Proposal is Generated
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Review the sections below and download or share with your client.
              </p>
            </div>

            {/* ── Sections grid ──────────────────────────────────────────────── */}
            <div className="grid gap-6 p-8 md:grid-cols-2 md:p-12">

              {/* Overview — full width */}
              <div className="md:col-span-2">
                <Section icon={FileText} title="Project Overview">
                  <p className="text-sm leading-relaxed text-gray-600">{overview}</p>
                </Section>
              </div>

              {/* Features */}
              <Section icon={CheckCircle2} title="Key Features">
                <BulletList items={features} />
              </Section>

              {/* Tech Stack */}
              <Section icon={Code2} title="Tech Stack">
                <TechList items={techStack} />
              </Section>

              {/* Timeline — full width */}
              <div className="md:col-span-2">
                <Section icon={Clock3} title="Project Timeline">
                  <TimelineLines text={timeline} />
                </Section>
              </div>

              {/* Pricing — full width, accented */}
              <div className="md:col-span-2">
                <Section icon={DollarSign} title="Pricing" accent>
                  <p
                    className="text-lg font-bold leading-relaxed"
                    style={{ color: H_TEXT }}
                  >
                    {pricing}
                  </p>
                </Section>
              </div>

            </div>

            {/* ── Action bar ─────────────────────────────────────────────────── */}
            <div
              className="flex flex-col-reverse items-center gap-3 border-t px-8 py-7 sm:flex-row sm:justify-between md:px-12"
              style={{ borderColor: `${H}12`, backgroundColor: `${H}04` }}
            >

              {/* Back button */}
              <button
                type="button"
                onClick={onBack}
                className="flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-all duration-150 sm:w-auto"
                style={{
                  color:           H_TEXT,
                  borderColor:     `${H}35`,
                  backgroundColor: "var(--zl-surface)",
                }}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, {
                    backgroundColor: HFAINT,
                    borderColor:     `${H}60`,
                    boxShadow:       `0 4px 12px -2px ${H}22`,
                    transform:       "translateY(-1px)",
                  });
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    backgroundColor: "var(--zl-surface)",
                    borderColor:     `${H}35`,
                    boxShadow:       "none",
                    transform:       "translateY(0)",
                  });
                }}
              >
                <ArrowLeft className="size-4" />
                Back
              </button>

              {/* Download button */}
              <button
                type="button"
                onClick={handleDownload}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-10 py-3.5 text-sm font-bold text-white transition-all duration-150 sm:w-auto"
                style={{
                  backgroundColor: H,
                  boxShadow: `0 6px 20px -4px ${H}55, 0 2px 6px ${H}30`,
                }}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, {
                    transform: "translateY(-3px) scale(1.03)",
                    boxShadow: `0 16px 36px -6px ${H}65, 0 6px 12px ${H}40`,
                  });
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    transform: "translateY(0) scale(1)",
                    boxShadow: `0 6px 20px -4px ${H}55, 0 2px 6px ${H}30`,
                  });
                }}
              >
                {/* Shimmer */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-[rgba(255,255,255,0.08)] transition-transform duration-700 group-hover:translate-x-full"
                />
                <Download className="size-4" />
                Download Proposal
              </button>

            </div>

          </div>

          {/* Footer note */}
          <p className="mt-6 text-center text-xs" style={{ color: HMUTED }}>
            Generated by{" "}
            <span className="font-semibold" style={{ color: H_TEXT }}>Zyverra Labs AI</span>
            {" "}· Proposal is ready to share with your client
          </p>
        </div>
      </main>

    </div>
  );
}
