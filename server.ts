import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_CATEGORIES = new Set([
  'Product',
  'Trading',
  'Project',
  'Partnership',
  'Other',
]);

interface InquiryRecord {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  topic?: string;
  message: string;
  receivedAt: string;
}

// In-memory store for submitted inquiries during runtime
const inquiryLog: InquiryRecord[] = [];

// Simple rate limiting map: IP -> timestamps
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

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'agronesia-multi-trading' });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error:
          'Too many inquiry requests from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check: bots filling hidden "website" field get a neutral 200 without storing
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({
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
    const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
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
      fieldErrors.phone = 'Please enter a valid WhatsApp or phone number (7–16 digits).';
    }
    if (!ALLOWED_CATEGORIES.has(category)) {
      fieldErrors.category = 'Please select an inquiry category.';
    }
    if (message.length < 10 || message.length > 2000) {
      fieldErrors.message = 'Please provide inquiry details (10–2000 characters).';
    }
    if (!privacyConsent) {
      fieldErrors.privacyConsent = 'Privacy consent is required before submitting.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `AGR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record: InquiryRecord = {
      referenceId,
      fullName,
      email,
      phone,
      category,
      ...(topic ? { topic: topic.slice(0, 120) } : {}),
      message,
      receivedAt,
    };

    inquiryLog.push(record);
    if (inquiryLog.length > 500) {
      inquiryLog.shift();
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      category,
      message:
        'Your inquiry has been received by Agronesia Multi Trading. Our team will review your message and respond through your provided contact channel.',
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Agronesia Multi Trading server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
