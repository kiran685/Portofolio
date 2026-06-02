export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, message } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY
  const TO_EMAIL = process.env.TO_EMAIL || 'sskiran961@gmail.com'

  if (!SENDGRID_API_KEY) {
    return res.status(501).json({ error: 'No SENDGRID_API_KEY configured. See README for setup instructions.' })
  }

  const payload = {
    personalizations: [
      {
        to: [{ email: TO_EMAIL }],
        subject: `Portfolio message from ${name}`
      }
    ],
    from: { email: 'portfolio@yourdomain.com', name: 'Portfolio Website' },
    reply_to: { email },
    content: [
      {
        type: 'text/plain',
        value: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      }
    ]
  }

  try {
    const r = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (!r.ok) {
      const text = await r.text()
      return res.status(502).json({ error: 'SendGrid error', details: text })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    return res.status(500).json({ error: 'Server error', details: String(err) })
  }
}
