/**
 * Contact form only. Every other request is a static asset.
 * The site stays `output: 'static'`; this is not an Astro API route.
 *
 * Email goes out through the EMAIL binding (Cloudflare Email Service).
 * CONTACT_TO is the inbox. The binding's destination_address must be that same
 * address, and it must be a verified destination until the sender domain can
 * send more widely.
 */

interface EmailAddress {
  email: string;
  name: string;
}

interface EmailBinding {
  send(message: {
    to: string;
    from: string | EmailAddress;
    replyTo: string;
    subject: string;
    text: string;
  }): Promise<{ messageId: string }>;
}

interface Env {
  EMAIL: EmailBinding;
  ASSETS: { fetch(input: Request): Promise<Response> };
  CONTACT_TO: string;
  CONTACT_FROM: string;
  /** Set with `wrangler secret put`. Absent means the honeypot is the only check. */
  TURNSTILE_SECRET_KEY?: string;
}

const ALLOWED_ORIGINS = new Set(['https://ranjeetdhumal.com', 'https://www.ranjeetdhumal.com']);
const EMAIL_PATTERN = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

interface Fields {
  name: string;
  email: string;
  message: string;
  company: string;
  page: string;
  turnstile: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return text(405, 'Method not allowed');
    return handleContact(request, env);
  },
};

async function handleContact(request: Request, env: Env): Promise<Response> {
  const wantsJson = request.headers.get('accept')?.includes('application/json') ?? false;
  if (!sameSite(request)) return reply(wantsJson, 403, 'Send this from ranjeetdhumal.com.');

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(wantsJson, 400, 'The form could not be read.');
  }

  const fields = readFields(form);
  if (fields.company !== '') return reply(wantsJson, 200, 'Sent.');

  const problem = validate(fields);
  if (problem) return reply(wantsJson, 400, problem);

  if (env.TURNSTILE_SECRET_KEY) {
    const passed = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, fields.turnstile, request);
    if (!passed) return reply(wantsJson, 400, 'The check failed. Try again.');
  }

  const to = env.CONTACT_TO?.trim();
  const from = env.CONTACT_FROM?.trim();
  if (!to || !from) return reply(wantsJson, 500, 'The message did not send. Use the mail link instead.');

  const sentAt = new Date().toISOString();
  const page = safePage(fields.page, request.headers.get('referer'));
  const agent = (request.headers.get('user-agent') ?? 'unknown').slice(0, 300);
  const subject = `[ranjeetdhumal.com · Contact] ${singleLine(fields.name)}`;
  const textBody = [
    `Name: ${singleLine(fields.name)}`,
    `Email: ${singleLine(fields.email)}`,
    `Page: ${page}`,
    `Sent: ${sentAt}`,
    `User-Agent: ${agent}`,
    '',
    fields.message.trim(),
  ].join('\n');

  try {
    await env.EMAIL.send({
      to,
      from: { email: from, name: 'ranjeetdhumal.com' },
      replyTo: singleLine(fields.email),
      subject,
      text: textBody,
    });
  } catch (error) {
    const code = error instanceof Error ? error.message : 'unknown';
    console.error('contact send failed', code);
    return reply(wantsJson, 502, 'The message did not send. Use the mail link instead.');
  }

  return reply(wantsJson, 200, 'Sent. It will reach the inbox.');
}

function readFields(form: FormData): Fields {
  const value = (key: string) => {
    const raw = form.get(key);
    return typeof raw === 'string' ? raw : '';
  };
  return {
    name: value('name'),
    email: value('email'),
    message: value('message') || value('body'),
    company: value('company'),
    page: value('page'),
    turnstile: value('cf-turnstile-response'),
  };
}

function validate(fields: Fields): string | undefined {
  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();
  if (name.length < 1 || name.length > 120) return 'Add your name.';
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return 'Add a valid email address.';
  if (message.length < 1 || message.length > 5000) return 'Write a message, under 5,000 characters.';
  return undefined;
}

async function verifyTurnstile(secret: string, token: string, request: Request): Promise<boolean> {
  if (!token) return false;
  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: request.headers.get('cf-connecting-ip') ?? '',
  });
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!response.ok) return false;
  const payload: unknown = await response.json();
  return typeof payload === 'object' && payload !== null && Reflect.get(payload, 'success') === true;
}

function sameSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin) return ALLOWED_ORIGINS.has(origin) || isLocal(origin);
  const site = request.headers.get('sec-fetch-site');
  return site === 'same-origin' || site === 'none';
}

function isLocal(origin: string): boolean {
  try {
    const host = new URL(origin).hostname;
    return host === 'localhost' || host === '127.0.0.1';
  } catch {
    return false;
  }
}

function safePage(page: string, referer: string | null): string {
  const candidate = page.trim() || referer || '';
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return 'unknown';
    return url.href.slice(0, 500);
  } catch {
    return 'unknown';
  }
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function reply(wantsJson: boolean, status: number, message: string): Response {
  if (wantsJson) {
    return new Response(JSON.stringify({ ok: status < 400, error: status < 400 ? undefined : message, message }), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  const title = status < 400 ? 'Sent' : 'Not sent';
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><body style="font-family:Georgia,serif;max-width:36rem;margin:4rem auto;padding:0 1.5rem"><h1>${title}</h1><p>${escapeHtml(message)}</p><p><a href="/contact">Back to contact</a></p></body></html>`;
  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function text(status: number, message: string): Response {
  return new Response(message, { status, headers: { 'cache-control': 'no-store' } });
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
