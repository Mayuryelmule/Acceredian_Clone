// This is the Next.js API route — it runs on the SERVER side.
// Think of it like a "receptionist" who receives form data and saves it.
// In a real app, this would connect to a database like MongoDB or PostgreSQL.

import { NextResponse } from 'next/server'

// In-memory store (resets on server restart — fine for demo/interview)
// In production: replace with database call
const leads = []

// POST /api/leads — receive new lead
export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, company, message, source } = body

    // Basic validation — like a bouncer at the door
    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Create lead object with timestamp
    const lead = {
      id: Date.now(),
      name:    name    || 'Anonymous',
      email,
      company: company || 'Not provided',
      message: message || '',
      source:  source  || 'unknown',
      createdAt: new Date().toISOString(),
    }

    leads.push(lead)

    console.log('[Lead Captured]', lead)  // Server log — visible in terminal

    return NextResponse.json(
      { success: true, message: 'Lead captured!', id: lead.id },
      { status: 201 }
    )
  } catch (err) {
    console.error('[Lead Error]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

// GET /api/leads — retrieve all leads (for admin view)
export async function GET() {
  return NextResponse.json({
    success: true,
    count: leads.length,
    leads,
  })
}
