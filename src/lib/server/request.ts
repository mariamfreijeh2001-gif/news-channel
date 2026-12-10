import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';

/** Best-effort client IP behind Vercel / proxies. Never stored raw. */
export function clientIp(request: NextRequest): string {
  const fwd = request.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] ?? request.headers.get('x-real-ip') ?? '0.0.0.0').trim();
}

/** Stable per-day hash of IP + user agent. Rotates daily so it cannot track across days. */
export function visitorHash(request: NextRequest): string {
  const day = new Date().toISOString().slice(0, 10);
  const secret = process.env.CRON_SECRET ?? 'local';
  return createHash('sha256').update(`${clientIp(request)}|${request.headers.get('user-agent') ?? ''}|${day}|${secret}`).digest('hex').slice(0, 32);
}

/** Longer-lived hash used only for rate limiting (no day salt). */
export function ipHash(request: NextRequest): string {
  const secret = process.env.CRON_SECRET ?? 'local';
  return createHash('sha256').update(`${clientIp(request)}|${secret}`).digest('hex').slice(0, 32);
}

export function deviceOf(request: NextRequest): string {
  const ua = request.headers.get('user-agent') ?? '';
  if (/bot|crawl|spider|slurp|facebookexternalhit|whatsapp/i.test(ua)) return 'bot';
  if (/Mobi|Android|iPhone/i.test(ua)) return 'mobile';
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  return 'desktop';
}

export function referrerHost(ref: string | null | undefined): string | null {
  if (!ref) return null;
  try {
    return new URL(ref).hostname;
  } catch {
    return null;
  }
}

/** Simple in-memory limiter used when no database is configured (one process, best effort). */
const memory = new Map<string, { count: number; reset: number }>();
export function memoryRateLimit(key: string, limit: number, windowMs = 3600_000): boolean {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.reset < now) {
    memory.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

/** Shared spam checks for public forms: honeypot, minimum fill time, size. */
export function looksLikeSpam(body: { website?: unknown; startedAt?: unknown; message?: unknown; body?: unknown }): boolean {
  if (typeof body.website === 'string' && body.website.trim() !== '') return true;
  if (typeof body.startedAt === 'number' && Date.now() - body.startedAt < 2000) return true;
  const text = String(body.message ?? body.body ?? '');
  const links = (text.match(/https?:\/\//g) ?? []).length;
  return links > 5;
}

export function verifyCronAuth(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return process.env.NODE_ENV !== 'production';
  const header = request.headers.get('authorization');
  return header === `Bearer ${secret}`;
}
