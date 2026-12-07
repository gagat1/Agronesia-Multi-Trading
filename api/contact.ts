import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

const ALLOWED_CATEGORIES = new Set([
  'Product',
  'Trading',
  'Project',
  'Partnership',
  'Other',
]);

const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMax = 6;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const history = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < rateLimitWindowMs,
  );
  if (history.length >= rateLimitMax) {
    ipRequests.set(ip, history);
    return true;
  }
  history.push(now);
  ipRequests.set(ip, history);
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-().+]/g, '');
  return /^\d{7,16}$/.test(digits);
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function parseRequestBody(req: VercelRequest): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return typeof parsed === 'object' && parsed !== null
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }

  return await new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16 * 1024;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes <= maxBytes) {
        chunks.push(chunk);
      }
    });
    req.on('end', () => {
      if (totalBytes > maxBytes || chunks.length === 0) {
        resolve(null);
        return;
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        resolve(
          typeof parsed === 'object' && parsed !== null
            ? (parsed as Record<string, unknown>)
            : null,
        );
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    sendJson(res, 429, {
      ok: false,
      error:
        'Too many inquiry requests from this connection. Please wait a few minutes and try again.',
    });
    return;
  }

  const body = await parseRequestBody(req);
  if (!body) {
    sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
    return;
  }

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    sendJson(res, 200, {
      ok: true,
      referenceId: 'AGR-FILTERED',
      receivedAt: new Date().toISOString(),
    });
    return;
  }

  const fullName =
    typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const category =
    typeof body.category === 'string' ? body.category.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const privacyConsent = body.privacyConsent === true;

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = 'Please enter your full name (2–120 characters).';
  }
  if (!isValidEmail(email)) {
    fieldErrors.email = 'Please enter a valid business or personal email address.';
  }
  if (!isValidPhone(phone)) {
    fieldErrors.phone =
      'Please enter a valid WhatsApp or phone number (7–16 digits).';
  }
  if (!ALLOWED_CATEGORIES.has(category)) {
    fieldErrors.category = 'Please select an inquiry category.';
  }
  if (message.length < 10 || message.length > 2000) {
    fieldErrors.message =
      'Please provide inquiry details (10–2000 characters).';
  }
  if (!privacyConsent) {
    fieldErrors.privacyConsent =
      'Privacy consent is required before submitting.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  const referenceId = `AGR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  sendJson(res, 201, {
    ok: true,
    referenceId,
    receivedAt,
    category,
    message:
      'Your inquiry has been received by Agronesia Multi Trading. Our team will review your message and respond through your provided contact channel.',
  });
}
