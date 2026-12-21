import nodemailer from 'nodemailer'

const RECIPIENT_EMAIL = process.env.CONTACT_EMAIL || 'roopashree.ark@gmail.com'

const requiredFields = [
  'name',
  'email',
  'phone',
  'projectType',
  'projectLocation',
  'projectDetails',
]

const fieldLabels = {
  name: 'Your Name',
  email: 'Email Address',
  phone: 'Phone Number',
  projectType: 'Project Type',
  projectLocation: 'Project Location',
  estimatedBudget: 'Estimated Budget',
  startDate: 'Expected Start Date',
  preferredContact: 'Preferred Contact Method',
  projectDetails: 'Project Details',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[\d\s().-]+$/

function validateEnquiry(data) {
  const errors = {}
  const phoneDigits = String(data.phone || '').replace(/\D/g, '')

  for (const field of requiredFields) {
    if (!String(data[field] || '').trim()) {
      errors[field] = `${fieldLabels[field]} is required.`
    }
  }

  if (data.email && !emailPattern.test(String(data.email).trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (
    data.phone &&
    (!phonePattern.test(String(data.phone).trim()) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15)
  ) {
    errors.phone = 'Enter a valid phone number with 7 to 15 digits.'
  }

  return errors
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildEmailHtml(data) {
  const rows = Object.keys(fieldLabels)
    .map((key) => {
      const value = String(data[key] || '').trim()
      if (!value) return ''
      const display =
        key === 'projectDetails'
          ? `<p style="margin:0;white-space:pre-wrap">${escapeHtml(value)}</p>`
          : escapeHtml(value)
      return `
        <tr>
          <td style="padding:10px 16px;border-bottom:1px solid #E8E2D8;font-size:13px;font-weight:600;color:#55534F;width:220px;vertical-align:top">${fieldLabels[key]}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #E8E2D8;font-size:14px;color:#211F1C">${display}</td>
        </tr>`
    })
    .join('')

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#F8F5F0;font-family:Georgia,'Times New Roman',serif">
    <div style="max-width:600px;margin:0 auto;padding:32px 16px">
      <div style="background:#FFFFFF;border:1px solid #E8E2D8;border-radius:8px;overflow:hidden">
        <div style="background:#211F1C;padding:24px 32px">
          <h1 style="margin:0;font-size:18px;font-weight:400;color:#F8F5F0;letter-spacing:0.08em">NEW PROJECT ENQUIRY</h1>
          <p style="margin:8px 0 0;font-size:13px;color:#B9B4AA">GRIHAKALPA DESIGN STUDIO</p>
        </div>
        <table role="presentation" style="width:100%;border-collapse:collapse">${rows}
        </table>
        <div style="padding:16px 32px;background:#F8F5F0">
          <p style="margin:0;font-size:12px;color:#777570">Reply directly to this email to respond to ${escapeHtml(data.name)}.</p>
        </div>
      </div>
    </div>
  </body>
</html>`
}

let transporter = null

function getTransporter() {
  if (transporter) return transporter
  transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
  return transporter
}

// Naive in-memory rate limit + duplicate-submission guard (per server instance).
const recentSubmissions = new Map()
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 3
const DUPLICATE_WINDOW_MS = 10 * 60_000

function submissionKey(data) {
  return `${String(data.email).trim().toLowerCase()}|${String(data.phone).replace(/\D/g, '')}`
}

function checkRateAndDuplicate(data) {
  const now = Date.now()
  const key = submissionKey(data)

  for (const [k, timestamps] of recentSubmissions) {
    if (now - timestamps[0] > DUPLICATE_WINDOW_MS) recentSubmissions.delete(k)
  }

  const timestamps = (recentSubmissions.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  )
  if (timestamps.length >= RATE_LIMIT_MAX) {
    return 'rate'
  }

  const lastAny = recentSubmissions.get(`any|${key}`) || []
  if (lastAny.some((t) => now - t < DUPLICATE_WINDOW_MS)) {
    return 'duplicate'
  }

  timestamps.push(now)
  recentSubmissions.set(key, timestamps)
  recentSubmissions.set(`any|${key}`, [now])
  return null
}

export async function handleEnquiry(data) {
  const errors = validateEnquiry(data || {})
  if (Object.keys(errors).length > 0) {
    return {
      statusCode: 400,
      body: { ok: false, error: 'Please check the highlighted fields.', errors },
    }
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return {
      statusCode: 500,
      body: {
        ok: false,
        error: 'Email service is not configured on the server.',
      },
    }
  }

  const throttle = checkRateAndDuplicate(data)
  if (throttle === 'rate') {
    return {
      statusCode: 429,
      body: {
        ok: false,
        error: 'Too many submissions. Please wait a minute and try again.',
      },
    }
  }
  if (throttle === 'duplicate') {
    return {
      statusCode: 409,
      body: {
        ok: false,
        error: 'We already received your enquiry. We will be in touch soon.',
      },
    }
  }

  try {
    await getTransporter().sendMail({
      from: `"GRIHAKALPA DESIGN STUDIO" <${process.env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      replyTo: String(data.email).trim(),
      subject: `New Project Enquiry – ${String(data.name).trim()}`,
      html: buildEmailHtml(data),
    })

    return {
      statusCode: 200,
      body: { ok: true, message: 'Enquiry sent successfully.' },
    }
  } catch (err) {
    return {
      statusCode: 502,
      body: { ok: false, error: 'Email delivery failed. Please try again later.' },
    }
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }

  const result = await handleEnquiry(req.body || {})
  return res.status(result.statusCode).json(result.body)
}
