import type { NextRequest } from 'next/server'

// ─── Types ──────────────────────────────────────────────────────────────────
interface ProposalRequest {
  name: string
  email: string
  company?: string
  businessType?: string
  projectType: string
  complexity?: string
  tone?: string
  addons?: string[]
  budget?: string
  currency?: string
  timeline?: string
  description: string
}

interface Proposal {
  overview: string
  features: string[]
  deliverables: string[]
  timeline: string
  techStack: string[]
  pricing: string
  paymentTerms: string
}

// ─── Config ─────────────────────────────────────────────────────────────────
const OPENAI_URL    = 'https://api.openai.com/v1/chat/completions'
const MODEL         = 'gpt-4o-mini'
const UPSTREAM_TIMEOUT_MS = 30_000
const MAX_RETRIES   = 1
const MAX_FIELD_LEN = 2_000   // hard cap per text field (defensive)
const MAX_BODY_BYTES = 16_000 // reject oversized payloads outright

// ─── Lightweight in-memory rate limiter ─────────────────────────────────────
// Per-IP sliding window. On serverless this is per-instance/ephemeral, so it's
// burst protection — pair with a platform WAF / edge limit for hard guarantees.
const RATE_LIMIT   = 12          // max requests
const RATE_WINDOW  = 60_000      // per 60 seconds
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now   = Date.now()
  const start = now - RATE_WINDOW
  const arr   = (hits.get(ip) ?? []).filter((t) => t > start)
  arr.push(now)
  hits.set(ip, arr)
  if (hits.size > 5_000) hits.clear() // crude memory guard
  return arr.length > RATE_LIMIT
}

function clientIp(request: NextRequest): string {
  const fwd = request.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',')[0].trim()
  return request.headers.get('x-real-ip') ?? 'unknown'
}

// ─── Helpers ────────────────────────────────────────────────────────────────
/** Trim + collapse whitespace + clamp length so prompts can't be abused. */
function clean(value: unknown, max = MAX_FIELD_LEN): string {
  if (typeof value !== 'string') return ''
  return value.replace(/\s+/g, ' ').trim().slice(0, max)
}

/** Normalize an incoming string[] (drop blanks, clamp size). */
function cleanList(value: unknown, maxItems = 20): string[] {
  if (!Array.isArray(value)) return []
  return value
    .map((v) => clean(v, 120))
    .filter(Boolean)
    .slice(0, maxItems)
}

/** Coerce the model's array fields into clean string[] regardless of shape. */
function toStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((v) => (typeof v === 'string' ? v : String(v ?? ''))).filter(Boolean)
  }
  if (typeof value === 'string' && value.trim()) {
    return value.split(/\n|,|;/).map((s) => s.trim()).filter(Boolean)
  }
  return []
}

/** Call OpenAI with a hard timeout and a single retry on transient failure. */
async function callOpenAI(payload: unknown): Promise<Response> {
  let lastErr: unknown
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS)
    try {
      const res = await fetch(OPENAI_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      clearTimeout(timeout)
      // Retry only on transient upstream errors (429 / 5xx)
      if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
        lastErr = new Error(`Upstream ${res.status}`)
        continue
      }
      return res
    } catch (err) {
      clearTimeout(timeout)
      lastErr = err
      if (attempt >= MAX_RETRIES) throw err
    }
  }
  throw lastErr
}

// ─── Handler ────────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // Fail fast & clearly if the server is misconfigured.
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: 'Service unavailable: AI provider is not configured.' },
      { status: 503 },
    )
  }

  // Throttle abusive clients.
  if (rateLimited(clientIp(request))) {
    return Response.json(
      { error: 'Too many requests. Please slow down and try again shortly.' },
      { status: 429, headers: { 'Retry-After': '30' } },
    )
  }

  // Reject oversized bodies before parsing.
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: 'Request body too large' }, { status: 413 })
  }

  let raw: ProposalRequest
  try {
    raw = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  // Normalize / sanitize every incoming field.
  const name        = clean(raw.name, 120)
  const email       = clean(raw.email, 160)
  const company     = clean(raw.company, 120)
  const businessType = clean(raw.businessType, 80)
  const projectType = clean(raw.projectType, 80)
  const complexity  = clean(raw.complexity, 40)
  const tone        = clean(raw.tone, 40) || 'Professional'
  const addons      = cleanList(raw.addons)
  const budget      = clean(raw.budget, 60)
  const currency    = clean(raw.currency, 12) || 'PKR'
  const timeline    = clean(raw.timeline, 60)
  const description  = clean(raw.description, MAX_FIELD_LEN)

  if (!name || !email || !projectType || !description) {
    return Response.json(
      { error: 'Missing required fields: name, email, projectType, description' },
      { status: 400 },
    )
  }

  const systemMessage = `You are a senior business proposal writer for a software agency. Return ONLY a valid JSON object with EXACTLY these fields and no others:
{
  "overview": "A polished 2-3 sentence summary of the project scope and goals",
  "features": ["5 to 7 concrete, client-facing feature descriptions"],
  "deliverables": ["4 to 6 tangible deliverables the client receives"],
  "timeline": "A realistic timeline broken into clear phases, one phase per line as 'Week N — Phase: detail'",
  "techStack": ["4 to 6 specific technologies appropriate to the project"],
  "pricing": "A clear pricing breakdown with line items and a total, expressed in ${currency}",
  "paymentTerms": "A concise payment-terms sentence (e.g. milestone split, upfront %, on delivery)"
}
Rules: write in a ${tone} tone. Tailor everything to the project complexity and any selected add-on services. Keep all monetary values in ${currency}. Do not include markdown, comments, or text outside the JSON object.`

  const userMessage = `Generate a structured project proposal for the following client:

Client Name: ${name}
Client Email: ${email}
Company: ${company || 'Not specified'}
Business Type: ${businessType || 'Not specified'}
Project Type: ${projectType}
Project Complexity: ${complexity || 'Standard'}
Writing Tone: ${tone}
Requested Add-on Services: ${addons.length ? addons.join(', ') : 'None'}
Budget: ${budget ? `${currency} ${budget}` : 'Not specified'}
Desired Timeline: ${timeline || 'Not specified'}
Project Description: ${description}`

  let response: Response
  try {
    response = await callOpenAI({
      model: MODEL,
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 1200,
      response_format: { type: 'json_object' },
    })
  } catch (err) {
    const timedOut = err instanceof Error && err.name === 'AbortError'
    return Response.json(
      { error: timedOut ? 'The AI provider took too long to respond. Please try again.' : 'Could not reach the AI provider. Please try again.' },
      { status: timedOut ? 504 : 502 },
    )
  }

  if (!response.ok) {
    return Response.json({ error: 'Failed to generate proposal' }, { status: 502 })
  }

  let data: { choices?: { message?: { content?: string } }[] }
  try {
    data = await response.json()
  } catch {
    return Response.json({ error: 'Malformed response from AI provider' }, { status: 502 })
  }

  const content = data.choices?.[0]?.message?.content
  if (!content) {
    return Response.json({ error: 'Empty response from AI' }, { status: 502 })
  }

  let parsed: Record<string, unknown>
  try {
    parsed = JSON.parse(content)
  } catch {
    return Response.json({ error: 'Failed to parse proposal response' }, { status: 502 })
  }

  // Build a fully-normalized proposal; tolerate the model omitting newer fields.
  const proposal: Proposal = {
    overview:     clean(parsed.overview, MAX_FIELD_LEN),
    features:     toStringList(parsed.features),
    deliverables: toStringList(parsed.deliverables),
    timeline:     clean(parsed.timeline, MAX_FIELD_LEN),
    techStack:    toStringList(parsed.techStack),
    pricing:      clean(parsed.pricing, MAX_FIELD_LEN),
    paymentTerms: clean(parsed.paymentTerms, 400),
  }

  // Required-content guard: these must be present for a usable proposal.
  if (
    !proposal.overview ||
    proposal.features.length === 0 ||
    !proposal.timeline ||
    proposal.techStack.length === 0 ||
    !proposal.pricing
  ) {
    return Response.json({ error: 'Invalid proposal structure' }, { status: 502 })
  }

  return Response.json(proposal)
}
