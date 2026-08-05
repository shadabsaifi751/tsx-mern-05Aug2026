import { describe, it, expect } from 'vitest';
import { authService, DEMO_USERS } from '../src/services/authService';
import { createMockJWT, decodeJWT, isTokenExpired } from '../src/utils/jwt';

describe('JWT Authentication & Silent Refresh System', () => {
  const testUser = DEMO_USERS['luke.skywalker'].user;

  it('creates and decodes a mock JWT with correct claims', () => {
    const token = createMockJWT(testUser, 60);
    const parts = token.split('.');
    expect(parts.length).toBe(3);

    const payload = decodeJWT(token);
    expect(payload).not.toBeNull();
    expect(payload?.sub).toBe(testUser.id);
    expect(payload?.username).toBe(testUser.username);
    expect(payload?.role).toBe(testUser.role);
    expect(payload?.exp).toBeGreaterThan(payload?.iat || 0);
  });

  it('accurately reports token expiration', () => {
    // 2-second token
    const shortToken = createMockJWT(testUser, 2);
    expect(isTokenExpired(shortToken)).toBe(false);

    // Negative expiry token (already expired)
    const expiredToken = createMockJWT(testUser, -10);
    expect(isTokenExpired(expiredToken)).toBe(true);
  });

  it('successfully logs in with valid demo credentials and issues tokens', async () => {
    const session = await authService.login('luke.skywalker', 'force123');
    expect(session.user.username).toBe('luke.skywalker');
    expect(session.tokens.accessToken).toBeDefined();
    expect(session.tokens.refreshToken).toBeDefined();

    const decoded = decodeJWT(session.tokens.accessToken);
    expect(decoded?.name).toBe('Luke Skywalker');
  });

  it('rejects invalid credentials', async () => {
    await expect(authService.login('luke.skywalker', 'wrong-pass')).rejects.toThrow(
      'Invalid Star Wars credentials'
    );
  });

  it('silently refreshes access token using refresh token', async () => {
    const session = await authService.login('luke.skywalker', 'force123');
    const newTokens = await authService.silentRefreshToken(session.tokens.refreshToken);

    expect(newTokens.accessToken).toBeDefined();
    expect(newTokens.expiresAt).toBeGreaterThan(Date.now());
  });
});
