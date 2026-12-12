import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { HandlerEvent, HandlerResponse } from '@netlify/functions';

const COOKIE_NAME = 'hb_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface SessionPayload {
  iat: number;
  exp: number;
  nonce: string;
}

function getHeader(
  headers: HandlerEvent['headers'],
  name: string,
): string | undefined {
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === lower) {
      return value;
    }
  }
  return undefined;
}

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

function getAuthSecrets(): { password: string; secret: string } | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!password || !secret) {
    return null;
  }
  return { password, secret };
}

export function isAuthConfigured(): boolean {
  return getAuthSecrets() !== null;
}

export function verifyAdminPassword(candidate: string): boolean {
  const secrets = getAuthSecrets();
  if (!secrets || !candidate) {
    return false;
  }
  return timingSafeEqual(sha256(candidate), sha256(secrets.password));
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

function isSecureEnvironment(headers: HandlerEvent['headers']): boolean {
  const proto = getHeader(headers, 'x-forwarded-proto');
  if (proto === 'https') {
    return true;
  }
  const host = getHeader(headers, 'host') ?? '';
  const isLocal =
    host.startsWith('localhost') ||
    host.startsWith('127.0.0.1') ||
    host.startsWith('[::1]');
  return !isLocal;
}

export function createSessionCookie(headers: HandlerEvent['headers']): string {
  const secrets = getAuthSecrets();
  if (!secrets) {
    throw new Error('Admin authentication secrets are not configured.');
  }

  const now = Date.now();
  const payload: SessionPayload = {
    iat: now,
    exp: now + SESSION_TTL_SECONDS * 1000,
    nonce: randomBytes(12).toString('hex'),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  );
  const signature = signPayload(payloadB64, secrets.secret);
  const token = `${payloadB64}.${signature}`;

  const attributes = [
    `${COOKIE_NAME}=${token}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];

  if (isSecureEnvironment(headers)) {
    attributes.push('Secure');
  }

  return attributes.join('; ');
}

export function clearSessionCookie(headers: HandlerEvent['headers']): string {
  const attributes = [
    `${COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    'Max-Age=0',
  ];

  if (isSecureEnvironment(headers)) {
    attributes.push('Secure');
  }

  return attributes.join('; ');
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const parsed: Record<string, string> = {};
  if (!cookieHeader) {
    return parsed;
  }

  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      parsed[key] = val;
    }
  }
  return parsed;
}

export function verifySessionRequest(headers: HandlerEvent['headers']): {
  authenticated: boolean;
  configured: boolean;
} {
  const secrets = getAuthSecrets();
  if (!secrets) {
    return { authenticated: false, configured: false };
  }

  const cookies = parseCookies(getHeader(headers, 'cookie'));
  const token = cookies[COOKIE_NAME];
  if (!token) {
    return { authenticated: false, configured: true };
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return { authenticated: false, configured: true };
  }

  const [payloadB64, receivedSig] = parts;
  if (!payloadB64 || !receivedSig) {
    return { authenticated: false, configured: true };
  }

  const expectedSig = signPayload(payloadB64, secrets.secret);
  const receivedBuf = Buffer.from(receivedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');

  if (
    receivedBuf.length !== expectedBuf.length ||
    !timingSafeEqual(receivedBuf, expectedBuf)
  ) {
    return { authenticated: false, configured: true };
  }

  try {
    const raw = Buffer.from(payloadB64, 'base64url').toString('utf8');
    const payload = JSON.parse(raw) as Partial<SessionPayload>;
    if (typeof payload.exp !== 'number' || payload.exp <= Date.now()) {
      return { authenticated: false, configured: true };
    }
    return { authenticated: true, configured: true };
  } catch {
    return { authenticated: false, configured: true };
  }
}

export function jsonResponse(
  statusCode: number,
  body: unknown,
  extraHeaders?: Record<string, string>,
): HandlerResponse {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  };
}

export function requireAuthResponse(
  headers: HandlerEvent['headers'],
): HandlerResponse | null {
  const { authenticated, configured } = verifySessionRequest(headers);
  if (!configured) {
    return jsonResponse(500, {
      error:
        'Admin credentials are not configured on the server (ADMIN_PASSWORD / ADMIN_SESSION_SECRET).',
    });
  }
  if (!authenticated) {
    return jsonResponse(401, {
      error: 'Authentication required. Please log in again.',
    });
  }
  return null;
}

export function parseJsonBody<T>(event: HandlerEvent): T | null {
  if (!event.body) {
    return null;
  }
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : event.body;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
