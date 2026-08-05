import { User, AuthTokens } from '../types/auth';
import { createMockJWT, decodeJWT, isTokenExpired } from '../utils/jwt';

export const DEMO_USERS: Record<string, { user: User; passwordHash: string }> = {
  'luke.skywalker': {
    user: {
      id: 'usr_luke_1',
      username: 'luke.skywalker',
      name: 'Luke Skywalker',
      role: 'Jedi Master',
      avatar: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=150&auto=format&fit=crop&q=80',
    },
    passwordHash: 'force123',
  },
  'leia.organa': {
    user: {
      id: 'usr_leia_2',
      username: 'leia.organa',
      name: 'Princess Leia Organa',
      role: 'Galactic Explorer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    passwordHash: 'rebel123',
  },
  'darth.vader': {
    user: {
      id: 'usr_vader_3',
      username: 'darth.vader',
      name: 'Darth Vader',
      role: 'Sith Lord',
      avatar: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=150&auto=format&fit=crop&q=80',
    },
    passwordHash: 'darkside123',
  },
  'admin': {
    user: {
      id: 'usr_admin_0',
      username: 'admin',
      name: 'Jedi Grandmaster',
      role: 'Jedi Master',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    },
    passwordHash: 'admin123',
  },
};

const ACCESS_TOKEN_EXPIRY_SECONDS = 60; // 60 seconds to demonstrate silent refresh smoothly
const REFRESH_TOKEN_EXPIRY_SECONDS = 60 * 60 * 24 * 7; // 7 days

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'sw_access_token',
  REFRESH_TOKEN: 'sw_refresh_token',
  USER: 'sw_user',
};

class AuthService {
  async login(username: string, password: string): Promise<{ user: User; tokens: AuthTokens }> {
    // Artificial latency for realism
    await new Promise((resolve) => setTimeout(resolve, 600));

    const cleanUsername = username.trim().toLowerCase();
    const account = DEMO_USERS[cleanUsername];

    if (!account || account.passwordHash !== password) {
      throw new Error('Invalid Star Wars credentials. Try luke.skywalker / force123 or admin / admin123');
    }

    const accessToken = createMockJWT(account.user, ACCESS_TOKEN_EXPIRY_SECONDS);
    const refreshToken = createMockJWT(account.user, REFRESH_TOKEN_EXPIRY_SECONDS);
    const decoded = decodeJWT(accessToken);
    const expiresAt = (decoded?.exp || 0) * 1000;

    const tokens: AuthTokens = {
      accessToken,
      refreshToken,
      expiresAt,
    };

    this.saveSession(account.user, tokens);
    return { user: account.user, tokens };
  }

  async silentRefreshToken(refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken || isTokenExpired(refreshToken)) {
      this.clearSession();
      throw new Error('Refresh token has expired. Please log in again.');
    }

    const payload = decodeJWT(refreshToken);
    if (!payload) {
      this.clearSession();
      throw new Error('Invalid refresh token.');
    }

    const user: User = {
      id: payload.sub,
      username: payload.username,
      name: payload.name,
      role: (payload.role as any) || 'Galactic Explorer',
      avatar: DEMO_USERS[payload.username]?.user.avatar || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=150&auto=format&fit=crop&q=80',
    };

    // Issue new access token
    const newAccessToken = createMockJWT(user, ACCESS_TOKEN_EXPIRY_SECONDS);
    const decoded = decodeJWT(newAccessToken);
    const expiresAt = (decoded?.exp || 0) * 1000;

    const tokens: AuthTokens = {
      accessToken: newAccessToken,
      refreshToken, // Refresh token rotation or reuse
      expiresAt,
    };

    this.saveSession(user, tokens);
    return tokens;
  }

  logout(): void {
    this.clearSession();
  }

  getSavedSession(): { user: User; tokens: AuthTokens } | null {
    try {
      const accessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      const userJson = localStorage.getItem(STORAGE_KEYS.USER);

      if (!accessToken || !refreshToken || !userJson) {
        return null;
      }

      const user = JSON.parse(userJson) as User;
      const decoded = decodeJWT(accessToken);
      const expiresAt = (decoded?.exp || 0) * 1000;

      return {
        user,
        tokens: {
          accessToken,
          refreshToken,
          expiresAt,
        },
      };
    } catch {
      this.clearSession();
      return null;
    }
  }

  private saveSession(user: User, tokens: AuthTokens): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (e) {
      console.warn('LocalStorage error saving auth session:', e);
    }
  }

  private clearSession(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (e) {
      console.warn('LocalStorage error clearing auth session:', e);
    }
  }
}

export const authService = new AuthService();
