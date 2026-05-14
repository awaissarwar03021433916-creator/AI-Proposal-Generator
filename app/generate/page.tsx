"use client";

import { useState, useEffect, useRef } from "react";
import ProposalResult, { type ProposalResultProps } from "@/components/proposal-result";

// ─── Design tokens ─────────────────────────────────────────────────────────────
const BG     = "var(--zl-page-bg)";
const H      = "#333D79";
const H_TEXT = "var(--zl-text)";
const HMUTED = "var(--zl-text-muted)";
const HFAINT = "var(--zl-faint)";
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
const REQUEST_TIMEOUT = 11000;

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function GeneratePage() {

  // ── Form ref (used by retry button to re-trigger submit) ──────────────────
  const formRef = useRef<HTMLFormElement>(null);

  // ── Field state ────────────────────────────────────────────────────────────
  const [name,         setName]         = useState("");
  const [email,        setEmail]        = useState("");
  const [businessType, setBusinessType] = useState("");
  const [projectType,  setProjectType]  = useState("");
  const [budget,       setBudget]       = useState("");
  const [timeline,     setTimeline]     = useState("");
  const [description,  setDescription]  = useState("");

  // ── UI state ───────────────────────────────────────────────────────────────
  const [errors,      setErrors]      = useState<FormErrors>({});
  const [loading,     setLoading]     = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [proposal,    setProposal]    = useState<Omit<ProposalResultProps, "onBack"> | null>(null);
  const [apiError,    setApiError]    = useState<string | null>(null);

  // ── Scroll to top when result appears ─────────────────────────────────────
  useEffect(() => {
    if (proposal) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [proposal]);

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

  // ── Submit handler ─────────────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setApiError(null);

    const controller = new AbortController();
    const timeoutId  = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, businessType, projectType, budget, timeline, description }),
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

      setProposal(data);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setApiError("Request timed out. Please try again.");
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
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
        {/* ── Success banner ────────────────────────────────────────────── */}
        <div
          style={{
            display:         "flex",
            alignItems:      "center",
            justifyContent:  "center",
            gap:             "0.375rem",
            padding:         "0.625rem 1rem",
            backgroundColor: "#f0fdf4",
            borderBottom:    "1px solid #bbf7d0",
            animation:       "fadeIn 0.4s cubic-bezier(0.16,1,0.3,1) 0.45s both",
          }}
        >
          <span style={{ color: "#16a34a", fontSize: "0.8125rem", fontWeight: 600 }}>
            ✓ Proposal generated successfully
          </span>
        </div>
        <ProposalResult {...proposal} onBack={() => setProposal(null)} />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", backgroundColor: BG }}>

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <main className="flex flex-1 justify-center px-4 py-14 md:py-20">
        <div
          className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[rgba(229,231,235,0.4)] bg-white shadow-xl dark:border-[rgba(55,65,81,0.4)] dark:bg-[#1e2235]"
          style={{ animation: "fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) both" }}
        >

          {/* ── Card header ────────────────────────────────────────────────── */}
          <div
            className="px-8 py-9"
            style={{
              borderBottom: `1px solid ${H}12`,
              background:   `linear-gradient(140deg, white 55%, ${HFAINT} 100%)`,
            }}
          >
            {/* Accent pill */}
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: HFAINT, color: H }}
            >
              <span className="size-1.5 rounded-full" style={{ backgroundColor: H }} />
              AI-Powered Generator
            </div>

            <h1
              className="text-[1.75rem] font-extrabold leading-tight tracking-tight md:text-3xl"
              style={{ color: H_TEXT }}
            >
              Generate a Client-Ready Proposal in Seconds
            </h1>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-gray-500">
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

              {/* Budget */}
              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className="text-sm font-semibold" style={{ color: H_TEXT }}>
                  Budget (PKR)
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
