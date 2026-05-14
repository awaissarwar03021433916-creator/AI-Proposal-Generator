import type { NextRequest } from 'next/server'

interface ProposalRequest {
  name: string
  email: string
  businessType?: string
  projectType: string
  budget?: string
  timeline?: string
  description: string
}

interface Proposal {
  overview: string
  features: string[]
  timeline: string
  techStack: string[]
  pricing: string
}

export async function POST(request: NextRequest) {
  let body: ProposalRequest

  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { name, email, projectType, description, businessType, budget, timeline } = body

  if (!name || !email || !projectType || !description) {
    return Response.json(
      { error: 'Missing required fields: name, email, projectType, description' },
      { status: 400 }
    )
  }

  const systemMessage = `You are a professional business proposal writer. Return ONLY a valid JSON object with exactly these fields:
{
  "overview": "A 2-3 sentence professional summary of the project scope and goals",
  "features": ["Feature 1", "Feature 2", "Feature 3", "Feature 4", "Feature 5"],
  "timeline": "A realistic project timeline broken into phases",
  "techStack": ["Technology 1", "Technology 2", "Technology 3"],
  "pricing": "A professional pricing breakdown based on the budget and scope"
}`

  const userMessage = `Generate a structured project proposal for the following client:

Client Name: ${name}
Client Email: ${email}
Business Type: ${businessType || 'Not specified'}
Project Type: ${projectType}
Budget: ${budget || 'Not specified'}
Desired Timeline: ${timeline || 'Not specified'}
Project Description: ${description}`

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemMessage },
          { role: 'user', content: userMessage },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      }),
    })

    if (!response.ok) {
      return Response.json({ error: 'Failed to generate proposal' }, { status: 500 })
    }

    const data = await response.json()
    const content: string | undefined = data.choices?.[0]?.message?.content

    if (!content) {
      return Response.json({ error: 'Empty response from AI' }, { status: 500 })
    }

    let proposal: Proposal
    try {
      proposal = JSON.parse(content) as Proposal
    } catch {
      return Response.json({ error: 'Failed to parse proposal response' }, { status: 500 })
    }

    if (
      typeof proposal.overview !== 'string' ||
      !Array.isArray(proposal.features) ||
      typeof proposal.timeline !== 'string' ||
      !Array.isArray(proposal.techStack) ||
      typeof proposal.pricing !== 'string'
    ) {
      return Response.json({ error: 'Invalid proposal structure' }, { status: 500 })
    }

    return Response.json(proposal)
  } catch {
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
