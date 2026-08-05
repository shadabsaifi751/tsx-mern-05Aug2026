export interface User {
  id: string;
  username: string;
  name: string;
  role: 'Jedi Master' | 'Padawan' | 'Galactic Explorer' | 'Sith Lord';
  avatar: string;
}

export interface JWTPayload {
  sub: string;
  username: string;
  name: string;
  role: string;
  iat: number;
  exp: number; // Unix timestamp in seconds
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // Unix timestamp in ms
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
