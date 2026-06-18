// ─── Central site config (used by metadata, SEO routes & OG image) ──────────
// Set NEXT_PUBLIC_SITE_URL in your environment (e.g. Vercel) to your real domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zyverra-labs.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Zyverra Labs";
export const SITE_TITLE = "Zyverra Labs | AI Proposal Generator";
export const SITE_DESCRIPTION =
  "Generate complete, client-ready business proposals in seconds with AI — structured features, realistic timelines, and transparent pricing. No signup required.";
export const SITE_KEYWORDS = [
  "AI proposal generator",
  "business proposal maker",
  "client proposal tool",
  "project proposal generator",
  "AI proposal writer",
  "freelance proposal template",
  "agency proposal software",
  "Zyverra Labs",
];
