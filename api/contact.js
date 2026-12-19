// api/contact.js
// Vercel Serverless Function: validates and records project/contact enquiries.
// Uses Supabase REST API (same backend as blog-insert.js) when configured.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};

  // Honeypot spam check: silently accept without persisting
  if (body.website && String(body.website).trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!subject) {
    return res.status(400).json({ error: 'Please select an inquiry subject.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ error: 'Please provide a brief message (at least 10 characters).' });
  }

  const payload = {
    name,
    email,
    subject,
    message,
    company: String(body.company || '').trim() || null,
    project_type: subject === 'project' ? (String(body.projectType || '').trim() || null) : null,
    budget_range: subject === 'project' ? (String(body.budget || '').trim() || null) : null,
    timeline: subject === 'project' ? (String(body.timeline || '').trim() || null) : null,
    referral_source: subject === 'project' ? (String(body.source || '').trim() || null) : null,
    created_at: new Date().toISOString()
  };

  const supabaseUrl = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const supabaseKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(503).json({
      error: 'Enquiry submission service is not configured yet. Please email contact@omnikonhub.com directly.'
    });
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
      method: 'POST',
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return res.status(502).json({
        error: 'Unable to record your enquiry right now. Please email contact@omnikonhub.com directly.'
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact enquiry error:', err);
    return res.status(502).json({
      error: 'Unable to reach enquiry service. Please email contact@omnikonhub.com directly.'
    });
  }
}
