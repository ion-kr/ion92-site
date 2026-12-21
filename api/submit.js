// Vercel Function: validates a contact request and forwards it to the Apps Script web app.
const LIMITS = { name: 100, email: 200, message: 2000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID_RE = /^[A-Za-z0-9-]{8,64}$/;

const reply = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res) {
  if (req.method !== 'POST') return reply(res, 405, { ok: false, error: 'method_not_allowed' });

  const { APPS_SCRIPT_URL, FORM_TOKEN } = process.env;
  if (!APPS_SCRIPT_URL || !FORM_TOKEN) return reply(res, 500, { ok: false, error: 'not_configured' });

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body;
  if (!body || typeof body !== 'object') return reply(res, 400, { ok: false, error: 'invalid_body' });

  // Honeypot: bots fill the hidden field. Pretend success without storing.
  if (typeof body.website === 'string' && body.website !== '') return reply(res, 200, { ok: true });

  const { requestId, name, email, message } = body;
  for (const [key, value] of Object.entries({ name, email, message })) {
    if (typeof value !== 'string' || !value.trim() || value.length > LIMITS[key]) {
      return reply(res, 400, { ok: false, error: `invalid_${key}` });
    }
  }
  if (!EMAIL_RE.test(email.trim())) return reply(res, 400, { ok: false, error: 'invalid_email' });
  if (typeof requestId !== 'string' || !ID_RE.test(requestId)) return reply(res, 400, { ok: false, error: 'invalid_request_id' });

  try {
    const upstream = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token: FORM_TOKEN, requestId, name: name.trim(), email: email.trim(), message: message.trim() }),
      redirect: 'follow',
    });
    const result = upstream.ok ? await upstream.json().catch(() => null) : null;
    if (!result || result.ok !== true) return reply(res, 502, { ok: false, error: 'storage_failed' });
    return reply(res, 200, { ok: true });
  } catch {
    return reply(res, 502, { ok: false, error: 'storage_failed' });
  }
}

function safeParse(text) {
  try { return JSON.parse(text); } catch { return null; }
}
