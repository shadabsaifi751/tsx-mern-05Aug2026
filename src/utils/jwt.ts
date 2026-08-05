import { JWTPayload, User } from '../types/auth';

/**
 * Base64Url encoding helper
 */
function base64UrlEncode(str: string): string {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Base64Url decoding helper
 */
function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  return decodeURIComponent(escape(atob(base64)));
}

/**
 * Signs a mock JWT token with header, payload, and mock signature
 */
export function createMockJWT(user: User, expiresInSeconds: number = 60): string {
  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };

  const nowInSeconds = Math.floor(Date.now() / 1000);
  const payload: JWTPayload = {
    sub: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    iat: nowInSeconds,
    exp: nowInSeconds + expiresInSeconds,
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const mockSignature = base64UrlEncode(`sig_starwars_holocron_${user.id}_${nowInSeconds}`);

  return `${encodedHeader}.${encodedPayload}.${mockSignature}`;
}

/**
 * Decodes and parses a JWT token payload
 */
export function decodeJWT(token: string): JWTPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payloadJson = base64UrlDecode(parts[1]);
    return JSON.parse(payloadJson) as JWTPayload;
  } catch (err) {
    console.error('Failed to decode JWT:', err);
    return null;
  }
}

/**
 * Checks if a JWT token is expired (or will expire within a buffer threshold in seconds)
 */
export function isTokenExpired(token: string, bufferSeconds: number = 0): boolean {
  const payload = decodeJWT(token);
  if (!payload || !payload.exp) return true;
  const nowInSeconds = Math.floor(Date.now() / 1000);
  return payload.exp - bufferSeconds <= nowInSeconds;
}

/**
 * Returns remaining seconds until token expiration
 */
export function getTokenRemainingSeconds(token: string): number {
  const payload = decodeJWT(token);
  if (!payload || !payload.exp) return 0;
  const nowInSeconds = Math.floor(Date.now() / 1000);
  return Math.max(0, payload.exp - nowInSeconds);
}
