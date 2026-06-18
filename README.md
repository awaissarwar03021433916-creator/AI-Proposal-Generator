# Zyverra Labs — AI Proposal Generator

Generate complete, client-ready business proposals in seconds with AI — structured
features, realistic timelines, deliverables, and transparent pricing. Built with
Next.js 16, React 19, and Tailwind CSS 4.

## Features

- AI-generated proposals (overview, features, deliverables, timeline, tech stack, pricing, payment terms)
- Tone, complexity, currency & add-on options
- Branded PDF export with section-aware page breaks
- Copy / Print / Regenerate, plus local "recent proposals" history
- Light + premium dark mode, glassmorphism navbar
- Master-level SEO: metadata, OG/Twitter images, sitemap, robots, manifest, JSON-LD
- Hardened: CSP + security headers, API rate limiting, input sanitization

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in OPENAI_API_KEY
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable               | Required | Purpose                                               |
| ---------------------- | -------- | ----------------------------------------------------- |
| `OPENAI_API_KEY`       | Yes      | Server-side key for proposal generation (gpt-4o-mini) |
| `NEXT_PUBLIC_SITE_URL` | Rec.     | Production domain — canonical URLs, sitemap, OG image |

> `OPENAI_API_KEY` is only read on the server (`app/api/generate`) and is never
> exposed to the browser. Never commit `.env.local`.

## Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **New Project → Import** the repo (Next.js is auto-detected).
3. Add Environment Variables: `OPENAI_API_KEY` and `NEXT_PUBLIC_SITE_URL`
   (set the latter to your Vercel domain, e.g. `https://your-app.vercel.app`).
4. **Deploy.** No extra build config is required.

After the first deploy, update `NEXT_PUBLIC_SITE_URL` to your final custom domain
and redeploy so canonical URLs, the sitemap, and the social image resolve correctly.

## Scripts

```bash
npm run dev     # local dev server
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```
