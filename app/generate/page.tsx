"use client";

import { useState, useEffect, useRef } from "react";
import ProposalResult, { type ProposalResultProps } from "@/components/proposal-result";

// ─── Design tokens ─────────────────────────────────────────────────────────────
const BG     = "var(--zl-page-bg)";
const H      = "#333D79";
const ACCENT = "var(--zl-accent)";
const H_TEXT = "var(--zl-text)";
const HMUTED = "var(--zl-text-muted)";
const HFAINT = "var(--zl-faint)";
const BORDER = "var(--zl-border)";
const HRING  = "#333D7950";
const ERR    = "#ef4444";
const ERRING = "#ef444428";

// ─── Form option data ──────────────────────────────────────────────────────────
const BUSINESS_TYPES = [
  "E-Commerce",
  "SaaS / Software",
  "Healthcare",
  "Education",
  "Real Estate",
  "Restaurant / Food",
  "Agency / Freelance",
  "Non-Profit",
  "Other",
] as const;

const PROJECT_TYPES = [
  "Web Application",
  "Mobile App",
  "Website / Landing Page",
  "API / Backend Service",
  "UI/UX Design",
  "Branding",
  "Other",
] as const;

const TIMELINES = [
  "Less than 1 month",
  "1 – 2 months",
  "2 – 3 months",
  "3 – 6 months",
  "6 months+",
  "Flexible",
] as const;

const CURRENCIES = [
  { code: "PKR", label: "PKR — Pakistani Rupee" },
  { code: "USD", label: "USD — US Dollar"       },
  { code: "EUR", label: "EUR — Euro"            },
  { code: "GBP", label: "GBP — British Pound"   },
  { code: "AED", label: "AED — UAE Dirham"      },
] as const;

const COMPLEXITY_LEVELS = [
  { value: "Basic",      note: "Simple scope, core features only"        },
  { value: "Standard",   note: "Typical production project"              },
  { value: "Premium",    note: "Advanced features & integrations"        },
  { value: "Enterprise", note: "Large scale, high reliability & support" },
] as const;

const ADDON_SERVICES = [
  "SEO Optimization",
  "Maintenance & Support",
  "Hosting & Deployment",
  "Content Writing",
  "Logo & Branding",
  "Analytics Integration",
] as const;

const TONES = [
  { value: "Professional", note: "Balanced, business-standard" },
  { value: "Formal",       note: "Corporate & precise"        },
  { value: "Friendly",     note: "Warm & approachable"        },
  { value: "Persuasive",   note: "Sales-driven & confident"   },
  { value: "Concise",      note: "Short & to the point"       },
] as const;

// ─── Base field style (border supplied per-field to reflect error state) ────────
const FIELD_STYLE: React.CSSProperties = {
  borderRadius:    "0.875rem",
  padding:         "0.75rem 1rem",
  fontSize:        "0.875rem",
  width:           "100%",
  backgroundColor: "var(--zl-surface)",
  color:           "var(--zl-text)",
  outline:         "none",
  transition:      "border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease",
};

// ─── Validation ─────────────────────────────────────────────────────────────────
type FormErrors = {
  name?:        string;
  email?:       string;
  projectType?: string;
};

const EMAIL_RE        = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Aligned with the server's 30s upstream timeout (+ headroom for retry/network).
const REQUEST_TIMEOUT = 35000;

// ─── Recent proposals (localStorage, no backend) ────────────────────────────────
const RECENT_KEY = "zl-recent-proposals";
type ProposalData = Omit<ProposalResultProps, "onBack" | "onRegenerate" | "regenerating">;
interface RecentItem {
  id:    string;
  title: string;
  date:  string;
  data:  ProposalData;
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function GeneratePage() {

  // ── Form ref (used by retry button to re-trigger submit) ──────────────────
  const formRef = useRef<HTMLFormElement>(null);

  // ── Field state ────────────────────────────────────────────────────────────
  const [name,         setName]         = useState("");
  const [email,        setEmail]        = useState("");
  const [company,      setCompany]      = useState("");
  const [businessType, setBusinessType] = useState("");
  const [projectType,  setProjectType]  = useState("");
  const [complexity,   setComplexity]   = useState("Standard");
  const [tone,         setTone]         = useState("Professional");
  const [addons,       setAddons]       = useState<string[]>([]);
  const [budget,       setBudget]       = useState("");
  const [currency,     setCurrency]     = useState("PKR");
  const [timeline,     setTimeline]     = useState("");
  const [description,  setDescription]  = useState("");

  // ── Toggle an add-on service on/off ─────────────────────────────────────────
  function toggleAddon(service: string) {
    setAddons((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service],
    );
  }

  // ── UI state ───────────────────────────────────────────────────────────────
  const [errors,       setErrors]       = useState<FormErrors>({});
  const [loading,      setLoading]      = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [activeField,  setActiveField]  = useState<string | null>(null);
  const [proposal,     setProposal]     = useState<ProposalData | null>(null);
  const [apiError,     setApiError]     = useState<string | null>(null);
  const [recent,       setRecent]       = useState<RecentItem[]>([]);
  const [toast,        setToast]        = useState(false);

  // ── Scroll to top when result appears ─────────────────────────────────────
  useEffect(() => {
    if (proposal) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [proposal]);

  // ── Auto-dismiss the success toast after ~2 seconds ────────────────────────
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // ── Load recent proposals from localStorage on mount ───────────────────────
  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (raw) setRecent(JSON.parse(raw) as RecentItem[]);
    } catch {
      /* corrupt/unavailable storage — ignore */
    }
  }, []);

  // ── Persist a freshly generated proposal to recent history ──────────────────
  function saveRecent(full: ProposalData) {
    const title = [full.company, projectType].filter(Boolean).join(" — ") || "Proposal";
    const item: RecentItem = {
      id:    full.proposalId ?? `ZL-${Date.now()}`,
      title,
      date:  full.proposalDate ?? "",
      data:  full,
    };
    setRecent((prev) => {
      const next = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 6);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }

  function clearRecent() {
    setRecent([]);
    try { localStorage.removeItem(RECENT_KEY); } catch { /* ignore */ }
  }

  // ── Generate a human-friendly proposal ID (ZL-2026-####) ────────────────────
  function makeProposalId() {
    const year = new Date().getFullYear();
    const n    = Math.floor(1000 + Math.random() * 9000);
    return `ZL-${year}-${n}`;
  }

  // ── Derived validity (real-time — drives button disabled) ──────────────────
  const isFormValid =
    name.trim() !== "" &&
    EMAIL_RE.test(email.trim()) &&
    projectType !== "";

  // ── Validation (run on submit) ─────────────────────────────────────────────
  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!name.trim())
      errs.name = "Full name is required.";
    if (!email.trim())
      errs.email = "Email address is required.";
    else if (!EMAIL_RE.test(email.trim()))
      errs.email = "Please enter a valid email address.";
    if (!projectType)
      errs.projectType = "Please select a project type.";
    return errs;
  }

  // ── Core generation (shared by submit + regenerate) ─────────────────────────
  async function runGenerate(isRegen = false) {
    setApiError(null);
    if (isRegen) setRegenerating(true);
    else         setLoading(true);

    const controller = new AbortController();
    const timeoutId  = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, email, company, businessType, projectType,
          complexity, tone, addons, budget, currency, timeline, description,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error("api_error");

      const data = await res.json();

      const isValid =
        typeof data.overview === "string" &&
        typeof data.timeline === "string" &&
        typeof data.pricing  === "string" &&
        Array.isArray(data.features)   && data.features.length  > 0 &&
        data.features.every( (f: unknown) => typeof f === "string") &&
        Array.isArray(data.techStack)  && data.techStack.length > 0 &&
        data.techStack.every((t: unknown) => typeof t === "string");

      if (!isValid) {
        setApiError("Invalid response from server.");
        return;
      }

      // Attach client meta (computed locally) so the result + PDF show a
      // proper header, a branded proposal ID, and a 30-day validity window.
      const today      = new Date();
      const validUntil = new Date(today);
      validUntil.setDate(validUntil.getDate() + 30);
      const fmt = (d: Date) =>
        d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

      const full: ProposalData = {
        ...data,
        clientName:   name.trim(),
        company:      company.trim() || undefined,
        proposalId:   makeProposalId(),
        proposalDate: fmt(today),
        validUntil:   fmt(validUntil),
      };

      setProposal(full);
      saveRecent(full);
      setToast(true);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setApiError("Request timed out. Please try again.");
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    } finally {
      clearTimeout(timeoutId);
      if (isRegen) setRegenerating(false);
      else         setLoading(false);
    }
  }

  // ── Submit handler ─────────────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    await runGenerate(false);
  }

  // ── Per-field interaction handlers (close over errors + activeField) ────────
  // fieldKey is only provided for validated fields so hover/focus border colours
  // reflect error state correctly.
  function makeHandlers(fieldKey?: keyof FormErrors) {
    const hasError = fieldKey ? !!errors[fieldKey] : false;

    return {
      onMouseEnter(e: React.MouseEvent<HTMLElement>) {
        const el = e.currentTarget as HTMLElement;
        // Don't override error border with hover tint when there's an error
        if (!hasError) el.style.borderColor = `${H}55`;
      },
      onMouseLeave(e: React.MouseEvent<HTMLElement>) {
        const el = e.currentTarget as HTMLElement;
        // Only reset if field is not currently focused
        if (activeField !== fieldKey) {
          el.style.borderColor = hasError ? ERR : "var(--zl-border)";
        }
      },
      onFocus(e: React.FocusEvent<HTMLElement>) {
        setActiveField(fieldKey ?? null);
        const el = e.currentTarget as HTMLElement;
        Object.assign(el.style, {
          borderColor:     hasError ? ERR : H,
          boxShadow:       hasError
            ? `0 0 0 3px ${ERRING}`
            : `0 0 0 3px ${HRING}`,
          backgroundColor: `${H}05`,  // subtle active-field tint
        });
      },
      onBlur(e: React.FocusEvent<HTMLElement>) {
        setActiveField(null);
        const el = e.currentTarget as HTMLElement;
        Object.assign(el.style, {
          borderColor:     hasError ? ERR : "var(--zl-border)",
          boxShadow:       "none",
          backgroundColor: "var(--zl-surface)",
        });
      },
    };
  }

  // ── Helpers for error-aware border ─────────────────────────────────────────
  function borderFor(fieldKey?: keyof FormErrors) {
    return `1.5px solid ${fieldKey && errors[fieldKey] ? ERR : "var(--zl-border)"}`;
  }

  // ───────────────────────────────────────────────────────────────────────────
  if (proposal) {
    return (
      <div style={{ animation: "fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.25s both" }}>
        {/* ── Success toast (small, auto-dismisses) ─────────────────────── */}
        {toast && (
          <div
            role="status"
            style={{
              position:        "fixed",
              top:             "5.5rem",
              left:            "50%",
              zIndex:          60,
              display:         "flex",
              alignItems:      "center",
              gap:             "0.5rem",
              maxWidth:        "calc(100vw - 2rem)",
              padding:         "0.625rem 1rem",
              borderRadius:    "0.75rem",
              backgroundColor: "var(--zl-surface)",
              border:          "1px solid rgba(34,197,94,0.35)",
              boxShadow:       "0 12px 32px -8px rgba(16,185,129,0.45), 0 4px 10px rgba(0,0,0,0.10)",
              animation:       "zl-toast-in 0.3s cubic-bezier(0.16,1,0.3,1) both",
            }}
          >
            <span
              style={{
                display:         "flex",
                alignItems:      "center",
                justifyContent:  "center",
                width:           "1.25rem",
                height:          "1.25rem",
                borderRadius:    "9999px",
                backgroundColor: "#16a34a",
                flexShrink:      0,
              }}
            >
              <svg viewBox="0 0 16 16" width="11" height="11" fill="none">
                <path d="M3.5 8.5l3 3 6-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span style={{ color: "var(--zl-text)", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap" }}>
              Proposal generated successfully
            </span>
          </div>
        )}
        <ProposalResult
          {...proposal}
          onBack={() => setProposal(null)}
          onRegenerate={() => runGenerate(true)}
          regenerating={regenerating}
        />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", backgroundColor: BG }}>

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <main className="flex flex-1 flex-col items-center px-4 py-14 md:py-20">
        <div
          className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[rgba(229,231,235,0.4)] bg-white shadow-xl dark:border-[rgba(255,255,255,0.08)] dark:bg-[#141826]"
          style={{ animation: "fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) both" }}
        >

          {/* ── Card header ────────────────────────────────────────────────── */}
          <div
            className="px-8 py-9"
            style={{
              borderBottom: `1px solid ${BORDER}`,
              background:   `linear-gradient(140deg, var(--zl-surface) 55%, ${HFAINT} 100%)`,
            }}
          >
            {/* Accent pill */}
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: HFAINT, color: ACCENT }}
            >
              <span className="size-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
              AI-Powered Generator
            </div>

            <h1
              className="text-[1.75rem] font-extrabold leading-tight tracking-tight md:text-3xl"
              style={{ color: H_TEXT }}
            >
              Generate a Client-Ready Proposal in Seconds
            </h1>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              Tell us about your project and we'll produce a structured,
              professional proposal — ready to send to your client instantly.
            </p>
          </div>

          {/* ── Form body ──────────────────────────────────────────────────── */}
          <form ref={formRef} className="px-8 py-10" noValidate onSubmit={handleSubmit}>

            {/* 2-col grid */}
            <div className="grid gap-6 sm:grid-cols-2">

              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Full Name <span style={{ color: ERR }}>*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g. John Smith"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  style={{ ...FIELD_STYLE, border: borderFor("name") }}
                  {...makeHandlers("name")}
                />
                {errors.name ? (
                  <p className="text-xs font-medium" style={{ color: ERR }}>
                    {errors.name}
                  </p>
                ) : (
                  <p className="text-xs text-gray-400">Used to personalize your proposal.</p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Email Address <span style={{ color: ERR }}>*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="e.g. john@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  style={{ ...FIELD_STYLE, border: borderFor("email") }}
                  {...makeHandlers("email")}
                />
                {errors.email ? (
                  <p className="text-xs font-medium" style={{ color: ERR }}>
                    {errors.email}
                  </p>
                ) : (
                  <p className="text-xs text-gray-400">Your proposal will be sent to this address.</p>
                )}
              </div>

              {/* Company Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Company Name
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="e.g. Acme Inc."
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor() }}
                  {...makeHandlers()}
                />
                <p className="text-xs text-gray-400">Optional — shown on the proposal header.</p>
              </div>

              {/* Business Type */}
              <div className="flex flex-col gap-2">
                <label htmlFor="businessType" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Business Type
                </label>
                <select
                  id="businessType"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor(), cursor: "pointer" }}
                  {...makeHandlers()}
                >
                  <option value="" disabled>Select business type</option>
                  {BUSINESS_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Project Type */}
              <div className="flex flex-col gap-2">
                <label htmlFor="projectType" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Project Type <span style={{ color: ERR }}>*</span>
                </label>
                <select
                  id="projectType"
                  value={projectType}
                  onChange={(e) => {
                    setProjectType(e.target.value);
                    setErrors((p) => ({ ...p, projectType: undefined }));
                  }}
                  style={{ ...FIELD_STYLE, border: borderFor("projectType"), cursor: "pointer" }}
                  {...makeHandlers("projectType")}
                >
                  <option value="" disabled>Select project type</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="text-xs font-medium" style={{ color: ERR }}>
                    {errors.projectType}
                  </p>
                )}
              </div>

              {/* Project Complexity */}
              <div className="flex flex-col gap-2">
                <label htmlFor="complexity" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Project Complexity
                </label>
                <select
                  id="complexity"
                  value={complexity}
                  onChange={(e) => setComplexity(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor(), cursor: "pointer" }}
                  {...makeHandlers()}
                >
                  {COMPLEXITY_LEVELS.map(({ value }) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400">
                  {COMPLEXITY_LEVELS.find((c) => c.value === complexity)?.note}
                </p>
              </div>

              {/* Writing Tone */}
              <div className="flex flex-col gap-2">
                <label htmlFor="tone" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Writing Tone
                </label>
                <select
                  id="tone"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor(), cursor: "pointer" }}
                  {...makeHandlers()}
                >
                  {TONES.map(({ value }) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400">
                  {TONES.find((t) => t.value === tone)?.note}
                </p>
              </div>

              {/* Currency */}
              <div className="flex flex-col gap-2">
                <label htmlFor="currency" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Currency
                </label>
                <select
                  id="currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor(), cursor: "pointer" }}
                  {...makeHandlers()}
                >
                  {CURRENCIES.map(({ code, label }) => (
                    <option key={code} value={code}>{label}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400">Pricing in your proposal uses this currency.</p>
              </div>

              {/* Budget */}
              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Budget ({currency})
                </label>
                <input
                  id="budget"
                  type="text"
                  placeholder="e.g. 150,000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor() }}
                  {...makeHandlers()}
                />
                <p className="text-xs text-gray-400">Optional — helps estimate realistic scope &amp; pricing.</p>
              </div>

              {/* Timeline */}
              <div className="flex flex-col gap-2">
                <label htmlFor="timeline" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Timeline
                </label>
                <select
                  id="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  style={{ ...FIELD_STYLE, border: borderFor(), cursor: "pointer" }}
                  {...makeHandlers()}
                >
                  <option value="" disabled>Select timeline</option>
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400">Optional — used to structure your project phases.</p>
              </div>

            </div>

            {/* Description — full width */}
            <div className="mt-6 flex flex-col gap-2">
              <label htmlFor="description" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                Project Description
              </label>
              <textarea
                id="description"
                rows={6}
                placeholder="Describe your project, goals, target audience, and any specific requirements…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{
                  ...FIELD_STYLE,
                  border:     borderFor(),
                  resize:     "none",
                  lineHeight: "1.6",
                }}
                {...makeHandlers()}
              />
              <p className="text-xs text-gray-400">
                The more context you share, the more tailored and accurate your proposal will be.
              </p>
            </div>

            {/* Add-on services — full width, multi-select */}
            <div className="mt-6 flex flex-col gap-2">
              <label className="text-sm font-semibold" style={{ color: H_TEXT }}>
                Add-on Services
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ADDON_SERVICES.map((service) => {
                  const selected = addons.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleAddon(service)}
                      aria-pressed={selected}
                      className="flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-150"
                      style={{
                        borderColor:     selected ? H : "var(--zl-border)",
                        backgroundColor: selected ? `${H}0D` : "var(--zl-surface)",
                        color:           selected ? H_TEXT : "var(--zl-text-muted)",
                        boxShadow:       selected ? `0 0 0 1px ${H}30` : "none",
                      }}
                    >
                      <span
                        className="flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-150"
                        style={{
                          borderColor:     selected ? H : "var(--zl-border)",
                          backgroundColor: selected ? H : "transparent",
                        }}
                      >
                        {selected && (
                          <svg viewBox="0 0 16 16" className="size-3 text-white" fill="none">
                            <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      {service}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-gray-400">Optional — selected services are factored into scope &amp; pricing.</p>
            </div>

            {/* Divider */}
            <div className="my-8 h-px w-full" style={{ backgroundColor: `${H}0E` }} />

            {/* Submit */}
            <button
              type="submit"
              disabled={!isFormValid || loading}
              className="group relative w-full overflow-hidden rounded-2xl text-base font-bold tracking-wide text-white shadow-lg"
              style={{
                padding:         "1rem 2rem",
                backgroundColor: H,
                opacity:         !isFormValid && !loading ? 0.5 : loading ? 0.78 : 1,
                cursor:          !isFormValid || loading ? "not-allowed" : "pointer",
                transition:      "transform 220ms cubic-bezier(0.16,1,0.3,1), box-shadow 220ms cubic-bezier(0.16,1,0.3,1), opacity 220ms ease",
              }}
              onMouseEnter={(e) => {
                if (!isFormValid || loading) return;
                Object.assign(e.currentTarget.style, {
                  transform: "translateY(-2px) scale(1.02)",
                  boxShadow: `0 12px 28px -4px ${H}60, 0 4px 8px ${H}35`,
                });
              }}
              onMouseLeave={(e) => {
                if (!isFormValid || loading) return;
                Object.assign(e.currentTarget.style, {
                  transform: "translateY(0) scale(1)",
                  boxShadow: "",
                });
              }}
              onMouseDown={(e) => {
                if (!isFormValid || loading) return;
                Object.assign(e.currentTarget.style, { transform: "translateY(0) scale(1)" });
              }}
            >
              {/* Shimmer — only when active */}
              {!loading && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-[rgba(255,255,255,0.08)] transition-transform duration-700 group-hover:translate-x-full"
                />
              )}

              {loading ? (
                <span className="flex items-center justify-center gap-2.5">
                  <span
                    className="inline-block size-4 rounded-full border-2 border-[rgba(255,255,255,0.3)] border-t-white"
                    style={{ animation: "spin 0.7s linear infinite" }}
                  />
                  Generating
                  <span style={{ display: "inline-flex", gap: "3px", alignItems: "center" }}>
                    {[0, 0.18, 0.36].map((delay) => (
                      <span
                        key={delay}
                        style={{
                          display:         "inline-block",
                          width:           4,
                          height:          4,
                          borderRadius:    "50%",
                          backgroundColor: "white",
                          animation:       `pulse 1.1s ease-in-out ${delay}s infinite both`,
                        }}
                      />
                    ))}
                  </span>
                </span>
              ) : (
                "Generate Proposal"
              )}
            </button>

            {apiError && (
              <div
                style={{
                  marginTop:       "1rem",
                  padding:         "0.875rem 1rem",
                  borderRadius:    "0.875rem",
                  backgroundColor: "#fef2f2",
                  border:          `1.5px solid #fecaca`,
                  display:         "flex",
                  alignItems:      "flex-start",
                  gap:             "0.625rem",
                  animation:       "fadeIn 0.3s cubic-bezier(0.16,1,0.3,1) both",
                }}
              >
                <span style={{ color: ERR, fontSize: "1rem", lineHeight: "1.4", flexShrink: 0 }}>⚠</span>
                <div style={{ flex: 1 }}>
                  <p style={{ color: ERR, fontSize: "0.8125rem", fontWeight: 600, margin: 0 }}>
                    Generation failed
                  </p>
                  <p style={{ color: "#ef4444b3", fontSize: "0.75rem", margin: "0.125rem 0 0" }}>
                    {apiError}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => { setApiError(null); formRef.current?.requestSubmit(); }}
                  style={{
                    flexShrink:      0,
                    fontSize:        "0.75rem",
                    fontWeight:      600,
                    color:           ERR,
                    backgroundColor: "white",
                    border:          `1.5px solid #fecaca`,
                    borderRadius:    "0.5rem",
                    padding:         "0.25rem 0.625rem",
                    cursor:          "pointer",
                    transition:      "background-color 150ms ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fef2f2")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Sub-button note */}
            <p className="mt-3 text-center text-xs text-gray-400">
              No signup required &nbsp;•&nbsp; Instant results
            </p>
            <p className="mt-1.5 text-center text-xs" style={{ color: `${H}55` }}>
              <span style={{ color: ERR }}>*</span> Required fields
            </p>

          </form>
        </div>

        {/* ── Recent proposals (saved locally) ──────────────────────────────── */}
        {recent.length > 0 && (
          <div
            className="mt-6 w-full max-w-2xl overflow-hidden rounded-2xl border bg-white dark:bg-[#141826]"
            style={{ borderColor: BORDER, animation: "fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s both" }}
          >
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${BORDER}` }}>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold" style={{ color: H_TEXT }}>Recent Proposals</span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{ backgroundColor: HFAINT, color: ACCENT }}
                >
                  {recent.length}
                </span>
              </div>
              <button
                type="button"
                onClick={clearRecent}
                className="text-xs font-semibold transition-opacity hover:opacity-70"
                style={{ color: HMUTED }}
              >
                Clear
              </button>
            </div>
            <ul>
              {recent.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setProposal(item.data)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-3.5 text-left transition-colors"
                    style={{ borderTop: `1px solid ${BORDER}` }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = HFAINT)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold" style={{ color: H_TEXT }}>
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px]" style={{ color: HMUTED }}>
                        {item.id}{item.date ? ` · ${item.date}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold" style={{ color: ACCENT }}>
                      View →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      {/* Keyframes + placeholder styling */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes pulse {
          0%, 80%, 100% { opacity: 0.25; transform: scale(0.85); }
          40%           { opacity: 1;    transform: scale(1);     }
        }
        input::placeholder, textarea::placeholder, select option[disabled] {
          color: #9ca3af;
          opacity: 1;
        }
        .dark input::placeholder, .dark textarea::placeholder {
          color: #9ca3af;
        }
        select option {
          color: #111827;
          background-color: #ffffff;
        }
      `}</style>

    </div>
  );
}
