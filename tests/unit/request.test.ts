import { describe, expect, it } from 'vitest';
import { looksLikeSpam, memoryRateLimit, referrerHost } from '@/lib/server/request';

describe('looksLikeSpam', () => {
  it('rejects filled honeypots and instant submissions', () => {
    expect(looksLikeSpam({ website: 'http://x', startedAt: Date.now() - 10_000 })).toBe(true);
    expect(looksLikeSpam({ website: '', startedAt: Date.now() })).toBe(true);
  });
  it('rejects link-stuffed messages but accepts normal ones', () => {
    const links = Array.from({ length: 6 }, (_, i) => `https://x${i}.test`).join(' ');
    expect(looksLikeSpam({ startedAt: Date.now() - 10_000, message: links })).toBe(true);
    expect(looksLikeSpam({ startedAt: Date.now() - 10_000, message: 'A real letter to the editor.' })).toBe(false);
  });
});

describe('memoryRateLimit', () => {
  it('allows up to the limit in a window', () => {
    const key = `k-${Math.random()}`;
    expect(memoryRateLimit(key, 2)).toBe(true);
    expect(memoryRateLimit(key, 2)).toBe(true);
    expect(memoryRateLimit(key, 2)).toBe(false);
  });
});

describe('referrerHost', () => {
  it('extracts a host and tolerates garbage', () => {
    expect(referrerHost('https://news.google.com/x?y=1')).toBe('news.google.com');
    expect(referrerHost('not a url')).toBeNull();
    expect(referrerHost(null)).toBeNull();
  });
});
