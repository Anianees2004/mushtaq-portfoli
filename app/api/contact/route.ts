import { NextResponse } from 'next/server';

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

type RateLimitEntry = {
  count: number;
  expiresAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

const sanitize = (input: string) => input.replace(/[<>]/g, '').trim();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isRateLimited = (ip: string) => {
  const entry = rateLimitStore.get(ip);
  const now = Date.now();

  if (!entry) {
    rateLimitStore.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.expiresAt < now) {
    rateLimitStore.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);

  return entry.count > MAX_REQUESTS_PER_WINDOW;
};

export async function POST(request: Request) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('cf-connecting-ip') ??
    'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  let payload: { name?: string; email?: string; message?: string };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const name = sanitize(payload.name ?? '');
  const email = sanitize(payload.email ?? '');
  const message = sanitize(payload.message ?? '');

  if (name.length < 3 || name.length > 80) {
    return NextResponse.json(
      { success: false, error: 'Please provide a valid name.' },
      { status: 400 }
    );
  }

  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { success: false, error: 'Please provide a valid email.' },
      { status: 400 }
    );
  }

  if (message.length < 20 || message.length > 2000) {
    return NextResponse.json(
      { success: false, error: 'Message should be between 20 and 2000 characters.' },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error('CONTACT_WEBHOOK_URL is not configured');
    return NextResponse.json(
      { success: false, error: 'Contact channel is not configured. Please try later.' },
      { status: 500 }
    );
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: `📸 New contact form submission\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
      }),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to forward contact form submission', error);
    return NextResponse.json(
      { success: false, error: 'Failed to deliver your message. Please try again.' },
      { status: 502 }
    );
  }
}


