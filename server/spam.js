/**
 * Spam checks for the public forms. They email whatever address is typed, so without these a bot
 * could use them to send mail to strangers. Returns a reason to refuse, or null if it looks fine.
 *
 * Limits are kept in memory, so each running copy of the server counts separately: this slows bots
 * down rather than stopping a determined one. If spam gets through, add a Cloudflare Turnstile check.
 */
const ALLOWED_ORIGINS =
  /^https:\/\/((www\.)?acumeet\.ai|[a-z0-9-]+\.vercel\.app|[a-z0-9.-]+\.azurestaticapps\.net)$|^http:\/\/localhost(:\d+)?$/;
const LINK = /https?:|www\.|\/\//i;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_VISITOR = 10; // an office can share one address
const MAX_PER_EMAIL = 4;

const seen = new Map();

function overLimit(key, max) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const recent = (seen.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  seen.set(key, recent);
  return recent.length > max;
}

/** The visitor's address: Cloudflare's header first, then the first hop any other proxy reports. */
const visitor = (headers) =>
  headers.get('cf-connecting-ip') ?? headers.get('x-forwarded-for')?.split(',')[0].trim();

export function spamReason(request, body) {
  if (!ALLOWED_ORIGINS.test(request.headers.get('origin') ?? '')) return 'origin';
  if (body.extraNote) return 'hidden field'; // people never see this field; bots fill it in
  const names = [body.name, body.firstName, body.lastName, body.organisation, body.company];
  if (names.some((v) => typeof v === 'string' && LINK.test(v))) return 'link in name';
  const ip = visitor(request.headers);
  if (ip && overLimit(`ip:${ip}`, MAX_PER_VISITOR)) return 'too many from visitor';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email && overLimit(`email:${email}`, MAX_PER_EMAIL)) return 'too many to email';
  return null;
}
