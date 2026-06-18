"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Code2,
  Copy,
  DollarSign,
  Download,
  FileText,
  Hash,
  Package,
  Printer,
  RefreshCw,
  User,
  Wallet,
} from "lucide-react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG      = "var(--zl-page-bg)";
const H       = "#333D79";
const ACCENT  = "var(--zl-accent)";    // lightens in dark mode for contrast
const H_TEXT  = "var(--zl-text)";
const HMUTED  = "var(--zl-text-muted)";
const HFAINT  = "var(--zl-faint)";
const BORDER  = "var(--zl-border)";

// ─── Types ────────────────────────────────────────────────────────────────────
export interface ProposalResultProps {
  overview:      string;
  features:      string[];
  deliverables?: string[];
  timeline:      string;
  techStack:     string[];
  pricing:       string;
  paymentTerms?: string;
  /** Client meta — used for the proposal header & PDF filename. */
  clientName?:   string;
  company?:      string;
  proposalId?:   string;
  proposalDate?: string;
  validUntil?:   string;
  onBack?:       () => void;
  /** Re-runs the AI with the same inputs. */
  onRegenerate?: () => void;
  regenerating?: boolean;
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
        backgroundColor: accent ? "var(--zl-faint)" : "var(--zl-surface)",
        borderColor:     accent ? ACCENT : BORDER,
        boxShadow:       accent ? `0 0 0 1px ${ACCENT}, 0 4px 16px -4px rgba(51,61,121,0.18)` : undefined,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        if (!accent) el.style.borderColor = ACCENT;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        if (!accent) el.style.borderColor = BORDER;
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
            style={{ backgroundColor: ACCENT }}
          />
          <span className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{item}</span>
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
            style={{ backgroundColor: HFAINT, color: ACCENT }}
          >
            {"<>"}
          </span>
          <span className="text-sm font-medium leading-relaxed text-gray-700 dark:text-gray-200">{item}</span>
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
    return <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{text}</p>;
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
              <span className="leading-relaxed text-gray-600 dark:text-gray-300">{match[2].trim()}</span>
            </li>
          );
        }
        return (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full"
              style={{ backgroundColor: ACCENT }}
            />
            <span className="leading-relaxed text-gray-600 dark:text-gray-300">{seg}</span>
          </li>
        );
      })}
    </ul>
  );
}

// ─── Secondary action button (Copy / Print / Regenerate) ───────────────────────
function SecondaryAction({
  onClick,
  disabled,
  children,
}: {
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-150 hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
      style={{ color: H_TEXT, borderColor: BORDER, backgroundColor: "transparent" }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.backgroundColor = HFAINT; }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
    >
      {children}
    </button>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ProposalResult({
  overview,
  features,
  deliverables,
  timeline,
  techStack,
  pricing,
  paymentTerms,
  clientName,
  company,
  proposalId,
  proposalDate,
  validUntil,
  onBack,
  onRegenerate,
  regenerating,
}: ProposalResultProps) {
  // Only the printable card is captured — the action bar lives OUTSIDE this ref
  // so the Back / Download buttons never end up inside the exported PDF.
  const proposalRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [copied,      setCopied]      = useState(false);

  function safeFileName() {
    const base = (clientName || company || "proposal")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `proposal-${base || "zyverra"}.pdf`;
  }

  /** Build a clean plain-text version of the proposal for clipboard. */
  function asPlainText() {
    const lines: string[] = [];
    if (proposalId) lines.push(`Proposal ${proposalId}`);
    if (clientName || company) lines.push(`Prepared for: ${[clientName, company].filter(Boolean).join(" · ")}`);
    if (proposalDate) lines.push(`Date: ${proposalDate}`);
    if (validUntil) lines.push(`Valid until: ${validUntil}`);
    lines.push("", "PROJECT OVERVIEW", overview);
    lines.push("", "KEY FEATURES", ...features.map((f) => `• ${f}`));
    if (deliverables?.length) lines.push("", "DELIVERABLES", ...deliverables.map((d) => `• ${d}`));
    lines.push("", "TECH STACK", ...techStack.map((t) => `• ${t}`));
    lines.push("", "PROJECT TIMELINE", timeline);
    lines.push("", "PRICING", pricing);
    if (paymentTerms) lines.push("", "PAYMENT TERMS", paymentTerms);
    lines.push("", "— Generated by Zyverra Labs AI");
    return lines.join("\n");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(asPlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  function handlePrint() {
    window.print();
  }

  async function handleDownload() {
    const root = proposalRef.current;
    if (!root || downloading) return;
    setDownloading(true);
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(root, {
        scale:           2,
        useCORS:         true,
        backgroundColor: "#ffffff",
      });

      const pdf        = new jsPDF({ unit: "in", format: "a4", orientation: "portrait" });
      const pageWidth  = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin     = 0.4;
      const footerBand = 0.4;                               // reserved clear space for the footer
      const contentW   = pageWidth - margin * 2;
      const usableH    = pageHeight - margin - footerBand;  // inches available for content per page

      // Map CSS px → canvas px → output inches.
      const pxScale    = canvas.width / root.offsetWidth;   // canvas px per CSS px
      const pxPerInch  = canvas.width / contentW;           // canvas px per output inch
      const usablePx   = usableH * pxPerInch;               // content height budget per page (canvas px)

      // Collect section boundaries so a page break never falls inside one.
      const rootTop = root.getBoundingClientRect().top;
      const blocks  = Array.from(root.querySelectorAll<HTMLElement>("[data-pdf-block]"))
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { top: (r.top - rootTop) * pxScale, bottom: (r.bottom - rootTop) * pxScale };
        })
        .sort((a, b) => a.top - b.top);

      // Build page slices [y0, y1) in canvas px, breaking between blocks.
      const slices: { y0: number; y1: number }[] = [];
      let pageStart = 0;
      let i = 0;
      while (i < blocks.length) {
        const limit = pageStart + usablePx;
        let lastFit = -1;
        for (let j = i; j < blocks.length; j++) {
          if (blocks[j].bottom <= limit) lastFit = j;
          else break;
        }
        if (lastFit < i) {
          // A single block is taller than one page — slice it (rare fallback).
          slices.push({ y0: pageStart, y1: Math.min(blocks[i].bottom, limit) });
          pageStart = limit;
          if (blocks[i].bottom <= pageStart) i++;
        } else {
          slices.push({ y0: pageStart, y1: blocks[lastFit].bottom });
          pageStart = blocks[lastFit].bottom;
          i = lastFit + 1;
        }
      }
      if (slices.length === 0) slices.push({ y0: 0, y1: canvas.height });
      // Include the card's bottom padding on the final page (as much as fits).
      const last = slices[slices.length - 1];
      last.y1 = Math.min(canvas.height, last.y0 + usablePx);

      // Render each slice onto its own page.
      for (let s = 0; s < slices.length; s++) {
        const { y0, y1 } = slices[s];
        const sliceH = Math.max(1, y1 - y0);
        const sub    = document.createElement("canvas");
        sub.width    = canvas.width;
        sub.height   = sliceH;
        const ctx    = sub.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, sub.width, sub.height);
        ctx.drawImage(canvas, 0, y0, canvas.width, sliceH, 0, 0, canvas.width, sliceH);

        const img  = sub.toDataURL("image/jpeg", 0.98);
        const imgH = sliceH / pxPerInch;
        if (s > 0) pdf.addPage();
        pdf.addImage(img, "JPEG", margin, margin, contentW, imgH);
      }

      // ── Branded footer in the reserved band (never overlaps content) ──
      const pages    = pdf.getNumberOfPages();
      const leftTxt  = ["Zyverra Labs", proposalId].filter(Boolean).join("  ·  ");
      const validTxt = validUntil ? `Valid until ${validUntil}` : "";
      const footerY  = pageHeight - footerBand / 2;
      for (let p = 1; p <= pages; p++) {
        pdf.setPage(p);
        // hairline divider above the footer
        pdf.setDrawColor(225, 227, 235);
        pdf.setLineWidth(0.008);
        pdf.line(margin, pageHeight - footerBand, pageWidth - margin, pageHeight - footerBand);
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(8);
        pdf.setTextColor(150, 150, 160);
        pdf.text(leftTxt, margin, footerY);
        if (validTxt) pdf.text(validTxt, pageWidth / 2, footerY, { align: "center" });
        pdf.text(`Page ${p} of ${pages}`, pageWidth - margin, footerY, { align: "right" });
      }

      pdf.save(safeFileName());

      // Clear the displayed proposal 3s after the download completes.
      setTimeout(() => onBack?.(), 3000);
    } finally {
      setDownloading(false);
    }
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
          <div id="zl-printable" ref={proposalRef} className="overflow-hidden rounded-2xl border border-[rgba(229,231,235,0.5)] bg-white shadow-[0_28px_72px_-10px_rgba(51,61,121,0.18)] dark:border-[rgba(255,255,255,0.08)] dark:bg-[#141826] dark:shadow-[0_28px_72px_-10px_rgba(0,0,0,0.6)]">

            {/* ── Card header ────────────────────────────────────────────────── */}
            <div
              data-pdf-block
              className="px-8 py-8 md:px-12 md:py-10"
              style={{
                borderBottom: `1px solid ${H}12`,
                background:   `linear-gradient(140deg, var(--zl-surface) 55%, ${HFAINT} 100%)`,
              }}
            >
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: HFAINT, color: ACCENT }}
                >
                  <FileText className="size-3" />
                  Generated Proposal
                </div>
                {proposalId && (
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
                    style={{ borderColor: BORDER, color: HMUTED }}
                  >
                    <Hash className="size-3" />
                    {proposalId}
                  </div>
                )}
              </div>
              <h1
                className="text-2xl font-extrabold leading-tight tracking-tight md:text-3xl"
                style={{ color: H_TEXT }}
              >
                Your Client-Ready Proposal is Generated
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                Review the sections below and download or share with your client.
              </p>

              {/* ── Proposal meta ────────────────────────────────────────────── */}
              {(clientName || company || proposalDate || validUntil) && (
                <div
                  className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t pt-5 text-xs"
                  style={{ borderColor: `${H}12` }}
                >
                  {(clientName || company) && (
                    <div className="flex items-center gap-2">
                      <User className="size-3.5" style={{ color: ACCENT }} />
                      <span style={{ color: HMUTED }}>Prepared for</span>
                      <span className="font-semibold" style={{ color: H_TEXT }}>
                        {clientName}
                        {clientName && company ? " · " : ""}
                        {company}
                      </span>
                    </div>
                  )}
                  {proposalDate && (
                    <div className="flex items-center gap-2">
                      <CalendarDays className="size-3.5" style={{ color: ACCENT }} />
                      <span style={{ color: HMUTED }}>Date</span>
                      <span className="font-semibold" style={{ color: H_TEXT }}>{proposalDate}</span>
                    </div>
                  )}
                  {validUntil && (
                    <div className="flex items-center gap-2">
                      <Clock3 className="size-3.5" style={{ color: ACCENT }} />
                      <span style={{ color: HMUTED }}>Valid until</span>
                      <span className="font-semibold" style={{ color: H_TEXT }}>{validUntil}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ── Sections (each [data-pdf-block] is kept whole across PDF pages) ── */}
            <div className="flex flex-col gap-6 p-8 md:p-12">

              {/* Overview */}
              <div data-pdf-block>
                <Section icon={FileText} title="Project Overview">
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{overview}</p>
                </Section>
              </div>

              {/* Features + Tech — one row, broken together */}
              <div data-pdf-block className="grid gap-6 md:grid-cols-2">
                <Section icon={CheckCircle2} title="Key Features">
                  <BulletList items={features} />
                </Section>
                <Section icon={Code2} title="Tech Stack">
                  <TechList items={techStack} />
                </Section>
              </div>

              {/* Deliverables (optional) */}
              {deliverables && deliverables.length > 0 && (
                <div data-pdf-block>
                  <Section icon={Package} title="Deliverables">
                    <BulletList items={deliverables} />
                  </Section>
                </div>
              )}

              {/* Timeline */}
              <div data-pdf-block>
                <Section icon={Clock3} title="Project Timeline">
                  <TimelineLines text={timeline} />
                </Section>
              </div>

              {/* Pricing — accented */}
              <div data-pdf-block>
                <Section icon={DollarSign} title="Pricing" accent>
                  <p
                    className="text-lg font-bold leading-relaxed"
                    style={{ color: H_TEXT }}
                  >
                    {pricing}
                  </p>
                </Section>
              </div>

              {/* Payment Terms (optional) */}
              {paymentTerms && (
                <div data-pdf-block>
                  <Section icon={Wallet} title="Payment Terms">
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{paymentTerms}</p>
                  </Section>
                </div>
              )}

            </div>
          </div>
          {/* ↑ end of printable card (proposalRef) — action bar is intentionally
              kept outside so it is never captured into the PDF. */}

          {/* ── Action bar ─────────────────────────────────────────────────── */}
          <div
            className="mt-6 flex flex-col gap-3 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            style={{
              borderColor:     BORDER,
              backgroundColor: "var(--zl-surface)",
              boxShadow:       `0 8px 24px -12px rgba(51,61,121,0.33)`,
            }}
          >

            {/* Back button */}
            <button
              type="button"
              onClick={onBack}
              className="flex items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all duration-150 hover:-translate-y-px"
              style={{ color: H_TEXT, borderColor: BORDER, backgroundColor: "transparent" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = HFAINT)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <ArrowLeft className="size-4" />
              Back
            </button>

            {/* Right action cluster */}
            <div className="flex flex-wrap items-center gap-2.5">

              {/* Copy */}
              <SecondaryAction onClick={handleCopy}>
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? "Copied!" : "Copy"}
              </SecondaryAction>

              {/* Print */}
              <SecondaryAction onClick={handlePrint}>
                <Printer className="size-4" />
                Print
              </SecondaryAction>

              {/* Regenerate */}
              {onRegenerate && (
                <SecondaryAction onClick={onRegenerate} disabled={regenerating}>
                  <RefreshCw className={`size-4 ${regenerating ? "animate-spin" : ""}`} />
                  {regenerating ? "Regenerating…" : "Regenerate"}
                </SecondaryAction>
              )}

              {/* Download (primary) */}
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl px-7 py-2.5 text-sm font-bold text-white transition-all duration-150"
                style={{
                  backgroundColor: H,
                  boxShadow: `0 6px 20px -4px ${H}55, 0 2px 6px ${H}30`,
                  opacity:   downloading ? 0.75 : 1,
                  cursor:    downloading ? "wait" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (downloading) return;
                  Object.assign(e.currentTarget.style, {
                    transform: "translateY(-2px) scale(1.02)",
                    boxShadow: `0 16px 36px -6px ${H}65, 0 6px 12px ${H}40`,
                  });
                }}
                onMouseLeave={(e) => {
                  if (downloading) return;
                  Object.assign(e.currentTarget.style, {
                    transform: "translateY(0) scale(1)",
                    boxShadow: `0 6px 20px -4px ${H}55, 0 2px 6px ${H}30`,
                  });
                }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-[rgba(255,255,255,0.08)] transition-transform duration-700 group-hover:translate-x-full"
                />
                {downloading ? (
                  <>
                    <span className="inline-block size-4 animate-spin rounded-full border-2 border-[rgba(255,255,255,0.35)] border-t-white" />
                    Preparing PDF…
                  </>
                ) : (
                  <>
                    <Download className="size-4" />
                    Download PDF
                  </>
                )}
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
