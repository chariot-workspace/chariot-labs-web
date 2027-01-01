// Cloudflare Pages Function: POST /api/contact
// Needs the RESEND_API_KEY secret and a Resend-verified sending domain.

const TO = 'admin@chariotlabs.in'
const FROM = 'Chariot Labs Website <website@chariotlabs.in>'
const LIMITS = { name: 100, email: 200, product: 100, message: 5000 }

const reply = (status, body) => Response.json(body, { status })

export async function onRequestPost({ request, env }) {
  let data
  try {
    data = await request.json()
  } catch {
    return reply(400, { error: 'Invalid request' })
  }

  // Honeypot: people never see this field, so only bots fill it in
  if (data?.website) return reply(200, { ok: true })

  const fields = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof data?.[key] === 'string' ? data[key].trim() : ''
    if (!value || value.length > max) return reply(400, { error: `Invalid ${key}` })
    fields[key] = value
  }
  const { name, email, product, message } = fields
  if (!/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email)) return reply(400, { error: 'Invalid email' })

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set')
    return reply(500, { error: 'Email is not configured' })
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `AI Project Inquiry: ${product.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${name}\nWork email: ${email}\nInterest: ${product}\n\n${message}`,
    }),
  })

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text())
    return reply(502, { error: 'Could not send' })
  }
  return reply(200, { ok: true })
}
