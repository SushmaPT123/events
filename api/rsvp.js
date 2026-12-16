// Vercel serverless function. Receives RSVPs from the form.
// Replace the console.log with a write to Google Sheets, Airtable or Supabase.
// Example: POST to a Google Apps Script web-app URL stored in RSVP_WEBHOOK_URL.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, attending } = req.body || {};
  if (!name || !['yes', 'no'].includes(attending)) {
    return res.status(400).json({ error: 'Invalid RSVP' });
  }

  const entry = { name: String(name).slice(0, 100), attending, at: new Date().toISOString() };

  if (process.env.RSVP_WEBHOOK_URL) {
    await fetch(process.env.RSVP_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
  } else {
    console.log('RSVP', entry);
  }
  return res.status(200).json({ ok: true });
}
