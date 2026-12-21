// Kosmos Club enquiry form → email to the club office.
// Runs as a Vercel Function at /api/enquiry. Sends through Resend (https://resend.com).
//
// Set these in Vercel → Project → Settings → Environment Variables (Production):
//   RESEND_API_KEY  the Resend API key
//   ENQUIRY_TO      the inbox that receives enquiries; several can be comma-separated
//   ENQUIRY_FROM    optional sender, e.g. "Kosmos Club website <enquiries@kosmosclub.in>"
//                   (needs that domain verified in Resend; without it Resend's test sender is used,
//                   which can only deliver to the email address the Resend account was opened with)

const INTERESTS = { membership: 'Membership', training: 'Table Tennis Training', events: 'Events', other: 'Other' };
const hits = new Map(); // best-effort rate limit per warm instance

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  try { return JSON.parse(raw); } catch { return Object.fromEntries(new URLSearchParams(raw)); }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { ok: false, error: 'method' }); }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return send(res, 429, { ok: false, error: 'rate' });
  recent.push(now); hits.set(ip, recent);

  const b = await readBody(req);
  // Honeypot: people never see this field; bots fill it. Pretend success.
  if (clean(b.company, 100)) return send(res, 200, { ok: true });

  const d = {
    name: clean(b.name, 100),
    phone: clean(b.phone, 30),
    area: clean(b.area, 100),
    interest: INTERESTS[clean(b.interest, 20)] || '',
    message: clean(b.message, 2000),
    lang: clean(b.lang, 5) === 'kn' ? 'Kannada' : 'English',
    page: clean(b.page, 80),
  };
  const bad = [];
  if (d.name.length < 2) bad.push('name');
  if (d.phone.replace(/\D/g, '').length < 8) bad.push('phone');
  if (d.area.length < 2) bad.push('area');
  if (!d.interest) bad.push('interest');
  if (bad.length) return send(res, 400, { ok: false, error: 'invalid', fields: bad });

  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO;
  if (!key || !to) {
    console.error('Enquiry not sent: RESEND_API_KEY or ENQUIRY_TO is not set.');
    return send(res, 503, { ok: false, error: 'not_configured' });
  }

  const rows = [['Name', d.name], ['Phone', d.phone], ['Area', d.area], ['Asking about', d.interest], ['Message', d.message || '—'], ['Site language', d.lang], ['Sent from', d.page || '/']];
  const html = `<div style="font:16px/1.5 -apple-system,Helvetica,Arial,sans-serif;color:#1D1D1F">
<h2 style="margin:0 0 16px;font-size:20px">New enquiry from the website</h2>
<table cellpadding="8" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#6E6E73;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>
<p style="color:#6E6E73;font-size:13px;margin-top:20px">Please call the person back on the number above. This is an enquiry, not a membership application.</p></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || 'Kosmos Club website <onboarding@resend.dev>',
        to: to.split(',').map((s) => s.trim()).filter(Boolean),
        subject: `Enquiry: ${d.interest} · ${d.name}`,
        html, text,
      }),
    });
    if (!r.ok) {
      console.error('Resend error', r.status, (await r.text()).slice(0, 300));
      return send(res, 502, { ok: false, error: 'send_failed' });
    }
    return send(res, 200, { ok: true });
  } catch (e) {
    console.error('Resend request failed', e && e.message);
    return send(res, 502, { ok: false, error: 'send_failed' });
  }
};
